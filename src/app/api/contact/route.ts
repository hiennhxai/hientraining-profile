import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { bookingStart, createBookingClient, escapeHtml, telegram } from '../../../lib/bookingServer';

const rateLimitMap = new Map<string, number[]>();
const rateLimitWindow = 120_000;

const readText = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const calendarText = (value: string) => value.replace(/\\/g, '\\\\').replace(/[,;]/g, '\\$&').replace(/\r?\n|\r/g, '\\n');
const calendarDate = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip');

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, { status: 400 });
  }
  const isBooking = body.isBookingUpdate === true;
  if (ip) {
    const rateKey = ip + ':' + (isBooking ? 'booking' : 'contact');
    const now = Date.now();
    if (rateLimitMap.size > 500) {
      for (const [key, timestamps] of rateLimitMap) {
        if (now - timestamps[timestamps.length - 1] >= rateLimitWindow) rateLimitMap.delete(key);
      }
    }
    const recent = (rateLimitMap.get(rateKey) ?? []).filter(time => now - time < rateLimitWindow);
    if (recent.length >= 5) {
      return NextResponse.json({ error: 'Vui lòng đợi 2 phút trước khi gửi lại.' }, { status: 429 });
    }
    rateLimitMap.set(rateKey, [...recent, now]);
  }

  const name = readText(body.name, 100);
  const phone = readText(body.phone, 32);
  const email = readText(body.email, 254);
  const service = readText(body.service, 200);
  const note = readText(body.note, 1200);
  const date = readText(body.bookingDate, 10);
  const time = readText(body.bookingTime, 5);
  const meetingType = body.meetingType === 'Offline' ? 'Offline' : 'Online';
  const location = meetingType === 'Offline' ? readText(body.meetingLocation, 200) : '';
  const start = bookingStart(date, time);
  if (!name || !/^\+?[\d ().-]{7,24}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Vui lòng kiểm tra họ tên, số điện thoại và email.' }, { status: 400 });
  }
  if (isBooking && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)
    || !Number.isFinite(start.getTime()) || start.getTime() <= Date.now()
    || new Date(start.getTime() + 7 * 3_600_000).toISOString().slice(0, 16) !== date + 'T' + time
    || (meetingType === 'Offline' && !location))) {
    return NextResponse.json({ error: 'Vui lòng chọn thời gian hẹn hợp lệ và điền địa điểm nếu gặp trực tiếp.' }, { status: 400 });
  }

  try {
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    const token = readText(body.recaptchaToken, 4096);
    let captchaWarning = '';
    if (secret && token) {
      try {
        const verification = await fetch('https://www.google.com/recaptcha/api/siteverify', {
          method: 'POST',
          body: new URLSearchParams({ secret, response: token }),
          signal: AbortSignal.timeout(3500),
        });
        const result = await verification.json();
        if (!verification.ok || !result.success || result.score < 0.5) captchaWarning = '\n⚠️ reCAPTCHA chưa xác minh được yêu cầu.';
      } catch {
        captchaWarning = '\n⚠️ Không kết nối được reCAPTCHA.';
      }
    }

    const db = createBookingClient();
    const requestData = { name, phone, email, service: service || null };
    const { data: booking, error } = isBooking
      ? await db.from('bookings').insert({
          ...requestData, note: note || null, booking_date: date, booking_time: time,
          meeting_type: meetingType, meeting_location: location || null, status: 'pending',
        }).select('id').single()
      : await db.from('contact_submissions').insert({ ...requestData, note: note || null });

    if (error || (isBooking && !booking?.id)) throw error ?? new Error('No booking ID returned');

    const [safeName, safePhone, safeEmail, safeService, safeNote, safeLocation] =
      [name, phone, email, service, note, location].map(escapeHtml);
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;
    const notifications: Promise<unknown>[] = [];

    if (chatId && process.env.TELEGRAM_BOT_TOKEN) {
      const details = '👤 ' + safeName + '\n📱 ' + safePhone + '\n✉️ ' + safeEmail;
      if (isBooking) {
        const id = String(booking.id);
        const form = new FormData();
        form.append('chat_id', chatId);
        // Telegram sendDocument caption hard limit is 1024 chars
        const shortNote = safeNote.length > 350 ? safeNote.slice(0, 350) + '…' : safeNote;
        const bookingCaption = (
          '🚨 <b>YÊU CẦU ĐẶT LỊCH</b>\n\n' + details +
          '\n📚 ' + (safeService || '—') +
          (shortNote ? '\n📝 ' + shortNote : '') +
          '\n📅 ' + date + ' lúc ' + time + '\n📍 ' + meetingType + (safeLocation ? ' — ' + safeLocation : '')
        ).slice(0, 1000);
        form.append('caption', bookingCaption);
        form.append('parse_mode', 'HTML');
        form.append('reply_markup', JSON.stringify({ inline_keyboard: [[
          { text: '✅ Phê duyệt lịch', callback_data: 'booking:approve:' + id },
          { text: '❌ Từ chối lịch', callback_data: 'booking:reject:' + id },
        ]] }));
        const calendar = [
          'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HienTraining//VN', 'BEGIN:VEVENT',
          'UID:' + id + '@hientraining.com', 'DTSTAMP:' + calendarDate(new Date()),
          'DTSTART:' + calendarDate(start), 'DTEND:' + calendarDate(new Date(start.getTime() + 3_600_000)),
          'SUMMARY:' + calendarText('Hiến Training — Tư vấn ' + name),
          'DESCRIPTION:' + calendarText(['SĐT: ' + phone, 'Email: ' + email, service ? 'Dịch vụ: ' + service : '', note ? 'Ghi chú: ' + note : ''].filter(Boolean).join('\n')),
          'LOCATION:' + calendarText(location || 'Online'), 'END:VEVENT', 'END:VCALENDAR', '',
        ].join('\r\n');
        form.append('document', new Blob([calendar], { type: 'text/calendar' }), 'LichHen.ics');
        notifications.push(telegram('sendDocument', form));
      } else {
        notifications.push(telegram('sendMessage', {
          chat_id: chatId,
          text: '🚨 <b>CÓ KHÁCH ĐĂNG KÝ MỚI</b>\n\n' + details + '\n📚 ' + (safeService || '—') + '\n📝 ' + (safeNote || '—') + captchaWarning,
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: [
            [{ text: '📞 Đã gọi điện', callback_data: 'called_' + phone }],
            [{ text: '✅ Khách xác nhận học', callback_data: 'accept1_' + phone }, { text: '❌ Khách từ chối', callback_data: 'reject1_' + phone }],
          ] },
        }));
      }
    }

    if (smtpEmail && smtpPassword) {
      const smtp = nodemailer.createTransport({
        service: 'gmail', auth: { user: smtpEmail, pass: smtpPassword },
        connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000,
      });
      if (!isBooking) {
        notifications.push(smtp.sendMail({
          from: smtpEmail, to: email,
          subject: 'Xác nhận đăng ký tư vấn — Hiến Training',
          text: 'Chào ' + name + ',\n\nHiến Training đã nhận được yêu cầu tư vấn của bạn. Đội ngũ sẽ liên hệ qua ' + phone + '.',
        }));
      }
      notifications.push(smtp.sendMail({
        from: smtpEmail, to: smtpEmail,
        subject: isBooking ? 'Có yêu cầu đặt lịch mới — Hiến Training' : 'Có yêu cầu tư vấn mới — Hiến Training',
        text: [name, phone, email, service, note, isBooking ? [date, time, meetingType, location].filter(Boolean).join(' ') : ''].filter(Boolean).join('\n'),
      }));
    }

    const results = await Promise.allSettled(notifications);
    for (const result of results) {
      if (result.status === 'rejected') console.error('Could not send a notification for a saved request', result.reason);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Could not save contact request', error);
    return NextResponse.json({ error: 'Chưa lưu được yêu cầu. Vui lòng thử lại sau.' }, { status: 503 });
  }
}
