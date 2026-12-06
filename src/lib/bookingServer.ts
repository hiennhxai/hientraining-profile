import { createClient } from '@supabase/supabase-js';

export function createBookingClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Booking database is not configured');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function bookingStart(date: string, time: string): Date {
  return new Date(date + 'T' + time.slice(0, 5) + ':00+07:00');
}

export async function telegram(method: string, payload: object | FormData) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error('Telegram bot is not configured');
  const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'POST',
    ...(payload instanceof FormData
      ? { body: payload }
      : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }),
    signal: AbortSignal.timeout(12_000),
  });
  const json = await response.json();
  if (!response.ok || !json.ok) {
    throw new Error('Telegram rejected ' + method + ' (' + response.status + ')');
  }
  return json.result;
}
