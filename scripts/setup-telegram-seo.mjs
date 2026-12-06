import { readFileSync } from 'node:fs';

function readEnvLocal() {
  const buf = readFileSync(new URL('../.env.local', import.meta.url));
  const txt = buf[0] === 0xff && buf[1] === 0xfe ? buf.slice(2).toString('utf16le') : buf.toString('utf8');
  const map = {};
  for (const line of txt.split(/\r?\n/)) {
    const idx = line.indexOf('=');
    if (idx > 0) {
      const k = line.slice(0, idx).trim();
      const v = line.slice(idx + 1).trim().replace(/^"|"$/g, '');
      map[k] = v;
    }
  }
  return map;
}

async function main() {
  const env = readEnvLocal();
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error('Thiếu TELEGRAM_BOT_TOKEN trong .env.local');

  const commands = [
    { command: 'seo', description: 'Báo cáo tổng quan SEO (GSC + GA4 + Hệ thống + Leads)' },
    { command: 'traffic', description: 'Chi tiết truy cập Google Analytics 4 (nguồn & top trang)' },
    { command: 'tukhoa', description: 'Top 10 từ khóa & Top 5 trang đích Google (28 ngày)' },
    { command: 'speed', description: 'Đo điểm Google PageSpeed Mobile & Desktop' },
    { command: 'leads', description: 'Xem yêu cầu tư vấn & lịch hẹn chờ duyệt' },
    { command: 'index', description: 'Làm mới cache & Ping IndexNow toàn bộ Sitemap' },
    { command: 'health', description: 'Kiểm tra 7 đầu mối SEO & AI Discovery' },
    { command: 'menu', description: 'Mở bảng điều khiển SEO bằng nút bấm' },
  ];

  const res = await fetch(`https://api.telegram.org/bot${token}/setMyCommands`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ commands }),
    signal: AbortSignal.timeout(10_000),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    throw new Error(`setMyCommands thất bại: ${JSON.stringify(json)}`);
  }
  console.log('✅ Đã đăng ký menu 7 lệnh SEO cho Bot Telegram thành công!');
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
