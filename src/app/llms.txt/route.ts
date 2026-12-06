import { blogTopics } from '../../data/blogTopics';
import { seoText, siteName } from '../../lib/seo';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export const revalidate = 3600;

export async function GET() {
  const { general, courses, services, resources, articleEntries } = await getSiteContent();
  const hotline = general.phoneHotline || '0813 13 13 85';
  const email = general.emailContact || 'admin@xuanhien.info';
  const location = general.studioLocation || 'BILY STUDIO — 1886/91/25 Huỳnh Tấn Phát, Nhà Bè, TP. Hồ Chí Minh (Offline 1-1 & Online)';

  const lines: string[] = [
    `# ${siteName} — MC Nguyễn Hồng Xuân Hiến`,
    '',
    `> ${siteName} là nền tảng đào tạo kỹ năng cá nhân 1 kèm 1 (MC dẫn chương trình, luyện giọng nói, kỹ năng bán hàng livestream, quản trị sự tự tin) và dịch vụ tư vấn thiết kế, lắp đặt Studio Livestream & sản xuất truyền thông tại TP. Hồ Chí Minh và Online, do MC Nguyễn Hồng Xuân Hiến (Á quân TV Face 2017, 10+ năm kinh nghiệm MC truyền hình, 8+ năm tư vấn setup studio livestream) trực tiếp đồng hành.`,
    '',
    '## Thông tin chuyên gia & Liên hệ',
    `- Người sáng lập & Giảng viên chính: Nguyễn Hồng Xuân Hiến (MC Xuân Hiến)`,
    `- Kinh nghiệm: 10+ năm MC truyền hình (cộng tác cùng 14+ đài truyền hình), Á quân Gương Mặt Truyền Hình (TV Face 2017), 8+ năm tư vấn setup phòng studio livestream và sản xuất phiên live.`,
    `- Phương pháp đào tạo: Kèm cặp 1-1 thực hành trọng tâm, cá nhân hóa lộ trình, phong thái từ tốn, chân thành, phù hợp cho chủ doanh nghiệp, chuyên gia, người hướng nội, host livestream và MC sự kiện.`,
    `- Khu vực hoạt động: ${location}`,
    `- Hotline / Zalo: ${hotline}`,
    `- Email: ${email}`,
    `- Website chính thức: ${siteOrigin}`,
    `- Bản chi tiết đầy đủ cho AI: ${siteOrigin}/llms-full.txt`,
    `- RSS Feed: ${siteOrigin}/rss.xml`,
    '',
    '## Trang chính',
    `- [Trang chủ](${siteOrigin}/): Tổng quan đào tạo kỹ năng 1 kèm 1 & dịch vụ studio livestream`,
    `- [Giới thiệu MC Xuân Hiến](${siteOrigin}/about): Hành trình nghề nghiệp, triết lý đào tạo và thành tựu truyền hình`,
    `- [Danh sách Khóa học 1 kèm 1](${siteOrigin}/courses): Lộ trình học MC, luyện giọng, bán hàng livestream và setup studio`,
    `- [Dịch vụ Studio & Livestream](${siteOrigin}/services): Tư vấn lắp đặt phòng live, vận hành OBS multi-cam và sản xuất truyền thông tại TP.HCM`,
    `- [Kho Tài liệu & Biểu mẫu miễn phí](${siteOrigin}/resources): Ebook, mẫu kịch bản livestream và checklist thiết bị`,
    `- [Dự án & Showcase thực tế](${siteOrigin}/projects): Hình ảnh và dự án dẫn chương trình, đào tạo và vận hành studio`,
    `- [Góc Kiến thức](${siteOrigin}/blog): Cẩm nang thực hành về livestream, ánh sáng, âm thanh, OBS và giọng nói`,
    `- [Đăng ký tư vấn 1-1](${siteOrigin}/contact): Đặt lịch trao đổi lộ trình học tập hoặc khảo sát studio`,
    '',
    '## Các Khóa học 1 kèm 1 tiêu biểu',
    ...courses.map(c => {
      const url = `${siteOrigin}/course/${encodeURIComponent(c.id)}`;
      return `- [${seoText(c.title)}](${url}): ${seoText(c.subtitle)} (${seoText(c.duration)} · ${seoText(c.formatOffline)})`;
    }),
    '',
    '## Dịch vụ Tư vấn Studio & Sản xuất Livestream',
    ...services.map(s => {
      const url = `${siteOrigin}/service/${encodeURIComponent(s.id)}`;
      return `- [${seoText(s.title)}](${url}): ${seoText(s.description)}`;
    }),
    '',
    '## Chủ đề Kiến thức trọng tâm',
    ...blogTopics.map(t => `- [${t.title}](${siteOrigin}/blog/chu-de/${t.slug}): ${t.description}`),
    '',
    '## Kho Tài liệu thực hành miễn phí',
    ...resources.map(r => `- [${seoText(r.title)}](${siteOrigin}/resources): ${seoText(r.description)}`),
    '',
    '## Bài viết Hướng dẫn & Kinh nghiệm thực tế',
    ...articleEntries.map(([key, article]) => {
      const tr = article.vi ?? article.en!;
      const slug = article.slug || key;
      const url = `${siteOrigin}/article/${encodeURIComponent(slug)}`;
      return `- [${seoText(tr.title)}](${url}): ${seoText(tr.dek || article.excerpt)}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
