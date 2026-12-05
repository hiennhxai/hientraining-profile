const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hientraining.com').replace(/\/$/, '');

async function pingIndexNow() {
  const host = new URL(SITE_ORIGIN).host;
  const sitemapRes = await fetch(`${SITE_ORIGIN}/sitemap.xml`);
  if (!sitemapRes.ok) {
    throw new Error(`Không đọc được sitemap.xml (HTTP ${sitemapRes.status})`);
  }
  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) {
    throw new Error('Không tìm thấy URL nào trong sitemap.xml');
  }

  const keyRes = await fetch(`${SITE_ORIGIN}/indexnow.txt`);
  if (!keyRes.ok) {
    throw new Error(`Không đọc được /indexnow.txt (HTTP ${keyRes.status})`);
  }
  const key = (await keyRes.text()).trim();
  if (!key || key.length < 8) {
    throw new Error('INDEXNOW_KEY không hợp lệ hoặc chưa được cấu hình');
  }

  const payload = {
    host,
    key,
    keyLocation: `${SITE_ORIGIN}/indexnow.txt`,
    urlList,
  };

  console.log(`Đang gửi ${urlList.length} URL tới IndexNow (${host})...`);
  for (const endpoint of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    console.log(`- ${endpoint} -> HTTP ${res.status}${text ? `: ${text}` : ' (OK)'}`);
  }
}

pingIndexNow().catch((err) => {
  console.error('Lỗi IndexNow:', err.message);
  process.exit(1);
});
