import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { google, type calendar_v3 } from 'googleapis';
import nodemailer from 'nodemailer';
import { bookingStart, createBookingClient, telegram } from '../../../../lib/bookingServer';
import {
  checkSiteHealth,
  fetchGa4Report,
  fetchGscReport,
  fetchLeadsSummary,
  fetchPageSpeed,
  formatHealthMessage,
  formatIndexNowMessage,
  formatKeywordsMessage,
  formatLeadsMessage,
  formatPageSpeedMessage,
  formatSeoOverviewMessage,
  formatTrafficMessage,
  SEO_DASHBOARD_KEYBOARD,
  triggerFullSeoSync,
} from '../../../../lib/seoReport';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

type Booking = {
  id: string | number;
  name: string;
  phone: string;
  email: string | null;
  service?: string | null;
  note?: string | null;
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
  const fixedMeetLink = process.env.GOOGLE_MEET_LINK?.trim();
  const descriptionLines = [
    'SĐT: ' + booking.phone,
    booking.email ? 'Email: ' + booking.email : '',
    booking.service ? 'Dịch vụ/Khóa học: ' + booking.service : '',
    booking.note ? 'Ghi chú: ' + booking.note : '',
    booking.meeting_type === 'Online' && fixedMeetLink ? 'Link họp: ' + fixedMeetLink : '',
  ].filter(Boolean);

  const baseEvent: calendar_v3.Schema$Event = {
    id: eventId,
    summary: 'Tư vấn - ' + booking.name + (booking.service ? ' (' + booking.service.slice(0, 60) + ')' : ''),
    description: descriptionLines.join('\n'),
    start: { dateTime: start.toISOString() },
    end: { dateTime: new Date(start.getTime() + 3_600_000).toISOString() },
    location: booking.meeting_type === 'Online'
      ? (fixedMeetLink || 'Online (Google Meet / Zoom)')
      : (booking.meeting_location || undefined),
  };

  const requestBody: calendar_v3.Schema$Event = {
    ...baseEvent,
    conferenceData: booking.meeting_type === 'Online' && !fixedMeetLink ? {
      createRequest: { requestId: eventId, conferenceSolutionKey: { type: 'hangoutsMeet' } },
    } : undefined,
  };

  try {
    const { data } = await calendar.events.insert({
      calendarId,
      requestBody,
      ...(requestBody.conferenceData ? { conferenceDataVersion: 1 } : {}),
    });
    return data;
  } catch (error: any) {
    const code = error?.code ?? error?.status;
    if (code === 409) {
      const { data } = await calendar.events.get({ calendarId, eventId });
      return data;
    }
    // Consumer @gmail.com calendars reject Service Account hangoutsMeet creation (HTTP 400).
    // Automatically fall back to creating a standard calendar event so approval succeeds cleanly.
    if (requestBody.conferenceData && (code === 400 || String(error?.message || '').toLowerCase().includes('conference'))) {
      const { data } = await calendar.events.insert({ calendarId, requestBody: baseEvent });
      return data;
    }
    throw error;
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
    .select('id,name,phone,email,service,note,booking_date,booking_time,meeting_type,meeting_location')
    .maybeSingle<Booking>();
  if (error) throw error;
  if (!booking) return 'Lịch hẹn đã được xử lý hoặc không còn tồn tại.';

  let meetLink: string | undefined = process.env.GOOGLE_MEET_LINK?.trim() || undefined;
  let result = approval ? '✅ Đã phê duyệt lịch hẹn.' : '❌ Đã từ chối lịch hẹn.';
  if (approval) {
    try {
      const event = await createCalendarEvent(booking);
      meetLink = event?.conferenceData?.entryPoints?.find(entry => entry.entryPointType === 'video')?.uri || meetLink;
      result += event ? ' Đã lưu vào Google Calendar.' : ' Google Calendar chưa được cấu hình.';
      if (meetLink) result += '\n🔗 ' + meetLink;
      else if (booking.meeting_type === 'Online') result += '\nℹ️ Lịch Online: hãy gửi link Meet/Zoom cho khách trước giờ hẹn.';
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
      const locationNote = booking.meeting_type === 'Online'
        ? (meetLink ? 'Link phòng họp Online: ' + meetLink : 'Hình thức: Online (Hiến Training sẽ gửi link Google Meet/Zoom qua Zalo hoặc Email trước giờ hẹn).')
        : ('Địa điểm: ' + (booking.meeting_location || 'BILY STUDIO — 1886/91/25 Huỳnh Tấn Phát, Nhà Bè, TP.HCM'));
      await smtp.sendMail({
        from: process.env.SMTP_EMAIL,
        to: booking.email,
        subject: approval ? 'Xác nhận lịch hẹn — Hiến Training' : 'Phản hồi đặt lịch — Hiến Training',
        text: approval
          ? [
              'Chào ' + booking.name + ',',
              '',
              'Lịch hẹn tư vấn của bạn với Hiến Training đã được xác nhận.',
              'Thời gian: ' + slot,
              booking.service ? 'Nội dung quan tâm: ' + booking.service : '',
              locationNote,
              '',
              'Hotline/Zalo hỗ trợ: 0813 13 13 85',
            ].filter(Boolean).join('\n')
          : 'Chào ' + booking.name + ',\n\nHiến Training chưa thể xác nhận khung giờ bạn chọn. Đội ngũ sẽ liên hệ qua số ' + booking.phone + ' để sắp xếp khung giờ phù hợp hơn.',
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

  if (!callback && body.message?.text && chatId && String(body.message.chat?.id) === chatId) {
    const rawCmd = String(body.message.text).trim().split(/\s+/)[0].toLowerCase().split('@')[0];
    if (['/start', '/menu', '/help', '/seo', '/traffic', '/tukhoa', '/keywords', '/speed', '/leads', '/index', '/health'].includes(rawCmd)) {
      await handleSeoCommand(chatId, rawCmd);
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ success: true });
  }
  if (!callback?.message || !chatId || String(callback.message.chat.id) !== chatId || typeof callback.data !== 'string') {
    return NextResponse.json({ success: true });
  }

  if (callback.data.startsWith('seo:')) {
    const map: Record<string, string> = {
      'seo:overview': '/seo',
      'seo:traffic': '/traffic',
      'seo:keywords': '/tukhoa',
      'seo:speed': '/speed',
      'seo:leads': '/leads',
      'seo:index': '/index',
      'seo:health': '/health',
    };
    const cmd = map[callback.data];
    if (cmd) {
      await acknowledge(callback.id, cmd === '/speed' ? 'Đang đo PageSpeed (khoảng 15-25 giây)...' : 'Đang lấy dữ liệu mới nhất...');
      await handleSeoCommand(chatId, cmd);
      return NextResponse.json({ success: true });
    }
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

async function handleSeoCommand(chatId: string, cmd: string) {
  const sendHtml = (text: string, withMenu = true) =>
    telegram('sendMessage', {
      chat_id: chatId,
      text: text.slice(0, 4090),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      ...(withMenu ? { reply_markup: SEO_DASHBOARD_KEYBOARD } : {}),
    });

  try {
    if (cmd === '/start' || cmd === '/menu' || cmd === '/help') {
      const helpText = [
        `🤖 <b>TRUNG TÂM ĐIỀU KHIỂN SEO &amp; LEADS — HIẾN TRAINING</b>`,
        ``,
        `Bấm nút bên dưới hoặc gõ lệnh trực tiếp:`,
        `• /seo — Báo cáo tổng quan (Search Console + GA4 + Hệ thống + Leads)`,
        `• /traffic — Chi tiết truy cập Google Analytics 4 (nguồn &amp; top trang)`,
        `• /tukhoa — Top 10 từ khóa &amp; Top 5 trang đích Google (28 ngày)`,
        `• /speed — Đo điểm Google PageSpeed Mobile &amp; Desktop trực tiếp`,
        `• /leads — Xem yêu cầu tư vấn &amp; lịch hẹn chờ duyệt`,
        `• /index — Làm mới cache &amp; Ping IndexNow toàn bộ Sitemap`,
        `• /health — Kiểm tra 7 đầu mối SEO &amp; AI Discovery (llms.txt, ARD...)`,
        ``,
        `⏰ <i>Báo cáo tự động sẽ được gửi mỗi sáng lúc 08:00 (giờ Việt Nam).</i>`,
      ].join('\n');
      await sendHtml(helpText, true);
      return;
    }

    if (cmd === '/seo') {
      const [gsc, ga4, health, leads] = await Promise.all([
        fetchGscReport(),
        fetchGa4Report(),
        checkSiteHealth(),
        fetchLeadsSummary(),
      ]);
      await sendHtml(formatSeoOverviewMessage(gsc, health, leads, undefined, undefined, ga4), true);
      return;
    }

    if (cmd === '/traffic') {
      const ga4 = await fetchGa4Report();
      await sendHtml(formatTrafficMessage(ga4), true);
      return;
    }

    if (cmd === '/tukhoa' || cmd === '/keywords') {
      const gsc = await fetchGscReport();
      await sendHtml(formatKeywordsMessage(gsc), true);
      return;
    }

    if (cmd === '/speed') {
      const loading = await telegram('sendMessage', {
        chat_id: chatId,
        text: '⏳ Đang đo Google PageSpeed Insights cho cả Mobile và Desktop (mất khoảng 15–25 giây)...',
      }).catch(() => null);

      const [mobile, desktop] = await Promise.all([
        fetchPageSpeed('mobile'),
        fetchPageSpeed('desktop'),
      ]);
      const report = formatPageSpeedMessage(mobile, desktop);
      if (loading?.message_id) {
        await telegram('editMessageText', {
          chat_id: chatId,
          message_id: loading.message_id,
          text: report.slice(0, 4090),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
          reply_markup: SEO_DASHBOARD_KEYBOARD,
        }).catch(() => sendHtml(report, true));
      } else {
        await sendHtml(report, true);
      }
      return;
    }

    if (cmd === '/leads') {
      const leads = await fetchLeadsSummary();
      await sendHtml(formatLeadsMessage(leads), true);
      return;
    }

    if (cmd === '/health') {
      const health = await checkSiteHealth();
      await sendHtml(formatHealthMessage(health), true);
      return;
    }

    if (cmd === '/index') {
      const res = await triggerFullSeoSync();
      await sendHtml(formatIndexNowMessage(res), true);
      return;
    }
  } catch (error) {
    console.error('Telegram SEO command error:', cmd, error);
    await telegram('sendMessage', {
      chat_id: chatId,
      text: `⚠️ Không thể xử lý lệnh ${cmd} lúc này. Vui lòng thử lại sau ít giây.`,
    }).catch(() => {});
  }
}

async function acknowledge(id: string, message: string) {
  try {
    await telegram('answerCallbackQuery', { callback_query_id: id, text: message.slice(0, 200) });
  } catch (error) {
    console.error('Could not acknowledge Telegram callback', error);
  }
  return NextResponse.json({ success: true });
}
