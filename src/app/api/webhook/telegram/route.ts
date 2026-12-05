import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { google, type calendar_v3 } from 'googleapis';
import nodemailer from 'nodemailer';
import { bookingStart, createBookingClient, telegram } from '../../../../lib/bookingServer';

type Booking = {
  id: string | number;
  name: string;
  phone: string;
  email: string | null;
  booking_date: string;
  booking_time: string;
  meeting_type: string;
  meeting_location: string | null;
};

type TelegramMessage = {
  chat: { id: number };
  message_id: number;
  text?: string;
  caption?: string;
};

async function createCalendarEvent(booking: Booking) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'xuanhien.info@gmail.com';
  if (!clientEmail || !privateKey) return null;

  const start = bookingStart(booking.booking_date, booking.booking_time);
  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey.replace(/\\n/g, '\n').replace(/^"|"$/g, ''),
    scopes: ['https://www.googleapis.com/auth/calendar.events'],
  });
  const calendar = google.calendar({ version: 'v3', auth, timeout: 8000 });
  const eventId = createHash('sha256').update('booking:' + booking.id).digest('hex');
  const requestBody: calendar_v3.Schema$Event = {
    id: eventId,
    summary: 'Tư vấn - ' + booking.name,
    description: 'SĐT: ' + booking.phone + (booking.email ? '\nEmail: ' + booking.email : ''),
    start: { dateTime: start.toISOString() },
    end: { dateTime: new Date(start.getTime() + 3_600_000).toISOString() },
    location: booking.meeting_location,
    conferenceData: booking.meeting_type === 'Online' ? {
      createRequest: { requestId: eventId, conferenceSolutionKey: { type: 'hangoutsMeet' } },
    } : undefined,
  };
  try {
    const { data } = await calendar.events.insert({ calendarId, requestBody, conferenceDataVersion: 1 });
    return data;
  } catch (error) {
    if ((error as { code?: number })?.code !== 409) throw error;
    const { data } = await calendar.events.get({ calendarId, eventId });
    return data;
  }
}

async function findLegacyBooking(db: ReturnType<typeof createBookingClient>, phone: string, original: string) {
  const slot = original.match(/Lịch hẹn:\s*(\d{4}-\d{2}-\d{2})\s*lúc\s*(\d{2}:\d{2})/);
  if (!slot) return undefined;
  const { data, error } = await db.from('bookings').select('id').eq('phone', phone)
    .eq('booking_date', slot[1]).eq('booking_time', slot[2]).eq('status', 'pending').limit(2);
  if (error) throw error;
  return data.length === 1 ? data[0].id : undefined;
}

async function decideBooking(approval: boolean, bookingId: string, legacy: boolean, original: string) {
  const db = createBookingClient();
  const id = legacy ? await findLegacyBooking(db, bookingId, original) : bookingId;
  if (!id) return 'Không xác định được một lịch hẹn duy nhất. Vui lòng kiểm tra danh sách đặt lịch.';

  const status = approval ? 'approved' : 'rejected';
  const { data: booking, error } = await db.from('bookings').update({ status })
    .eq('id', id).eq('status', 'pending')
    .select('id,name,phone,email,booking_date,booking_time,meeting_type,meeting_location')
    .maybeSingle<Booking>();
  if (error) throw error;
  if (!booking) return 'Lịch hẹn đã được xử lý hoặc không còn tồn tại.';

  let meetLink: string | undefined;
  let result = approval ? '✅ Đã phê duyệt lịch hẹn.' : '❌ Đã từ chối lịch hẹn.';
  if (approval) {
    try {
      const event = await createCalendarEvent(booking);
      meetLink = event?.conferenceData?.entryPoints?.find(entry => entry.entryPointType === 'video')?.uri;
      result += event ? ' Đã lưu vào Google Calendar.' : ' Google Calendar chưa được cấu hình.';
      if (meetLink) result += '\n🔗 ' + meetLink;
    } catch (error) {
      const reverted = await db.from('bookings').update({ status: 'pending' }).eq('id', id).eq('status', 'approved');
      if (reverted.error) console.error('Could not restore pending status', reverted.error);
      throw error;
    }
  }

  if (booking.email && process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
    try {
      const smtp = nodemailer.createTransport({
        service: 'gmail', auth: { user: process.env.SMTP_EMAIL, pass: process.env.SMTP_PASSWORD },
        connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000,
      });
      const slot = bookingStart(booking.booking_date, booking.booking_time)
        .toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
      await smtp.sendMail({
        from: process.env.SMTP_EMAIL,
        to: booking.email,
        subject: approval ? 'Xác nhận lịch hẹn — Hiến Training' : 'Phản hồi đặt lịch — Hiến Training',
        text: approval
          ? ['Lịch hẹn của bạn đã được xác nhận.', 'Thời gian: ' + slot, meetLink || booking.meeting_location].filter(Boolean).join('\n')
          : 'Hiến Training chưa thể xác nhận khung giờ bạn chọn. Đội ngũ sẽ liên hệ để trao đổi thêm.',
      });
    } catch (error) {
      console.error('Could not email booking decision', error);
      result += ' ⚠️ Chưa gửi được email cho khách.';
    }
  }
  return result;
}

export async function POST(request: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const supplied = Buffer.from(request.headers.get('x-telegram-bot-api-secret-token') || '');
  const expected = Buffer.from(secret || '');
  if (!secret || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  const chatId = process.env.TELEGRAM_CHAT_ID;
  const callback = body.callback_query as { id: string; data: string; message?: TelegramMessage } | undefined;
  if (!callback && body.message?.text === '/start' && String(body.message.chat?.id) === chatId) {
    await telegram('sendMessage', { chat_id: chatId, text: 'Bot Hiến Training đã sẵn sàng nhận yêu cầu.' });
    return NextResponse.json({ success: true });
  }
  if (!callback?.message || !chatId || String(callback.message.chat.id) !== chatId || typeof callback.data !== 'string') {
    return NextResponse.json({ success: true });
  }

  const message = callback.message;
  const original = (message.caption ?? message.text ?? '').split('\n\nTrạng thái:')[0];
  const bookingAction = /^(?:booking:(approve|reject):([a-zA-Z0-9-]{1,45})|(approve|reject)_([\d+ ().-]{7,24}))$/.exec(callback.data);
  const leadAction = /^(called|accept1|reject1|met_accept|met_reject)_([\d+ ().-]{7,24})$/.exec(callback.data);
  let responseText: string;
  let replyMarkup: { inline_keyboard: { text: string; callback_data: string }[][] } = { inline_keyboard: [] };
  try {
    if (bookingAction) {
      responseText = await decideBooking((bookingAction[1] || bookingAction[3]) === 'approve',
        bookingAction[2] || bookingAction[4], Boolean(bookingAction[3]), original);
      if (responseText.startsWith('Không xác định') || responseText.startsWith('Lịch hẹn đã được xử lý')) {
        return acknowledge(callback.id, responseText);
      }
      if (responseText.startsWith('✅')) {
        replyMarkup = { inline_keyboard: [[
          { text: '🎓 Đã gặp xong - CHỐT HỌC', callback_data: 'booking:met-accept' },
          { text: '🛑 Đã gặp xong - TỪ CHỐI', callback_data: 'booking:met-reject' },
        ]] };
      }
    } else if (leadAction || callback.data === 'booking:met-accept' || callback.data === 'booking:met-reject') {
      const action = leadAction?.[1] || callback.data;
      if (action === 'called') {
        const phone = leadAction![2];
        responseText = '📞 Đã gọi điện tư vấn.';
        replyMarkup = { inline_keyboard: [[
          { text: '✅ Khách xác nhận học', callback_data: 'accept1_' + phone },
          { text: '❌ Khách từ chối', callback_data: 'reject1_' + phone },
        ]] };
      } else {
        responseText = ['accept1', 'met_accept', 'booking:met-accept'].includes(action)
          ? '🎓 Khách đã xác nhận học.' : '🛑 Khách đã từ chối.';
      }
    } else {
      return acknowledge(callback.id, 'Nút này không còn khả dụng.');
    }
  } catch (error) {
    console.error('Could not process Telegram booking', error);
    return acknowledge(callback.id, 'Chưa xử lý được lịch. Vui lòng thử lại.');
  }

  const field = message.caption !== undefined ? 'caption' : 'text';
  const limit = field === 'caption' ? 1024 : 4096;
  const statusText = '\n\nTrạng thái: ' + responseText;
  try {
    await telegram(field === 'caption' ? 'editMessageCaption' : 'editMessageText', {
      chat_id: chatId, message_id: message.message_id, reply_markup: replyMarkup,
      [field]: original.slice(0, limit - statusText.length) + statusText,
    });
  } catch (error) {
    console.error('Could not update Telegram message', error);
  }
  return acknowledge(callback.id, responseText);
}

async function acknowledge(id: string, message: string) {
  try {
    await telegram('answerCallbackQuery', { callback_query_id: id, text: message.slice(0, 200) });
  } catch (error) {
    console.error('Could not acknowledge Telegram callback', error);
  }
  return NextResponse.json({ success: true });
}
