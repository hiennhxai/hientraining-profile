import { readFileSync } from 'node:fs';
import { parse } from 'dotenv';

const webhookUrl = 'https://hientraining.vercel.app/api/webhook/telegram';
const mode = process.argv[2] || 'status';

async function main() {
  if (!['status', 'register'].includes(mode)) {
    throw new Error('Cách dùng: node scripts/telegram-webhook.mjs [status|register]');
  }
  const env = parse(readFileSync(new URL('../.env.local', import.meta.url)));
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error('Thiếu TELEGRAM_BOT_TOKEN trong .env.local.');

  async function telegram(method, body) {
    const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body ?? {}),
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error('Telegram ' + method + ' thất bại (HTTP ' + response.status + ').');
    }
    return result.result;
  }

  const current = await telegram('getWebhookInfo');
  if (mode === 'status') {
    const target = current.url ? new URL(current.url) : null;
    console.log('Máy chủ đang dùng:', target?.hostname || 'Chưa đăng ký');
    console.log('Đúng endpoint Hiến Training:', current.url === webhookUrl ? 'Có' : 'Không');
    console.log('Cập nhật đang chờ:', current.pending_update_count);
    if (current.last_error_date) console.log('Lần lỗi ghi nhận gần nhất:', new Date(current.last_error_date * 1000).toISOString());
    return;
  }

  const secret = env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || !/^[A-Za-z0-9_-]{1,256}$/.test(secret)) {
    throw new Error('Thiếu hoặc sai định dạng TELEGRAM_WEBHOOK_SECRET trong .env.local.');
  }
  if (current.url && current.url !== webhookUrl) {
    throw new Error('Bot đang trỏ tới endpoint khác. Hãy xác minh dự án trước khi đổi webhook.');
  }

  const request = (headers) => fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: '{}',
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
  const denied = await request({});
  if (denied.status !== 403) {
    throw new Error('Endpoint chưa từ chối yêu cầu thiếu mã xác thực. Hãy triển khai bản sửa trước.');
  }
  const accepted = await request({ 'X-Telegram-Bot-Api-Secret-Token': secret });
  if (!accepted.ok || (await accepted.json()).success !== true) {
    throw new Error('Endpoint chưa chấp nhận mã cục bộ. Kiểm tra biến Production và bản triển khai Vercel.');
  }

  await telegram('setWebhook', {
    url: webhookUrl,
    secret_token: secret,
    drop_pending_updates: false,
    ...(current.allowed_updates ? { allowed_updates: current.allowed_updates } : {}),
    ...(current.max_connections ? { max_connections: current.max_connections } : {}),
  });
  const verified = await telegram('getWebhookInfo');
  if (verified.url !== webhookUrl) throw new Error('Telegram chưa xác nhận đúng endpoint.');
  console.log('Đã đăng ký webhook. Cập nhật còn chờ:', verified.pending_update_count);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
