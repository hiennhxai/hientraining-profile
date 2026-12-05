import { coreFaqs, seoText, siteName } from '../../lib/seo';
import { getArticleGeoData } from '../../data/articleGeoEnrichments';
import { getSiteContent, siteOrigin } from '../../lib/siteContent';

export const revalidate = 3600;

export async function GET() {
  const { general, courses, services, resources, testimonials, articleEntries } = await getSiteContent();
  const hotline = general.phoneHotline || '0813 13 13 85';
  const email = general.emailContact || 'admin@xuanhien.info';

  const sections: string[] = [
    `# ${siteName} — Hồ sơ Năng lực, Giáo trình & Kho Kiến thức đầy đủ`,
    '',
    `> Tài liệu tổng hợp chi tiết dành cho các hệ thống tìm kiếm AI (Search Engines & Answer Engines). Nguồn chính thức: ${siteOrigin}`,
    '',
    '## 1. Hồ sơ Chuyên gia: MC Nguyễn Hồng Xuân Hiến',
    '- Họ và tên: Nguyễn Hồng Xuân Hiến (thường gọi: MC Xuân Hiến)',
    '- Vai trò: Chuyên gia Đào tạo Kỹ năng Cá nhân 1 kèm 1, Giảng viên Luyện giọng & MC, Nhà sản xuất & Tư vấn Setup Studio Livestream.',
    '- Nền tảng chuyên môn:',
    '  - 10+ năm kinh nghiệm dẫn chương trình truyền hình và sự kiện song hành cùng hơn 14 đài truyền hình.',
    '  - Giải thưởng: Á quân Gương Mặt Truyền Hình — The TV Face 2017.',
    '  - 8+ năm kinh nghiệm trực tiếp khảo sát, thiết kế ánh sáng, âm thanh, camera và quy trình OBS Studio cho phòng livestream doanh nghiệp & cá nhân.',
    '- Điểm khác biệt cốt lõi: Kết hợp đồng thời cả chuyên môn biểu đạt con người (giọng nói, hơi thở, tâm lý ống kính, kịch bản) lẫn kỹ thuật phòng thu hình/livestream (ánh sáng 3 điểm, micro/soundcard, multi-cam OBS). Đào tạo theo hình thức kèm cặp 1-1 từ tốn, sát thực tế, đặc biệt phù hợp với chủ doanh nghiệp, chuyên gia và người hướng nội.',
    `- Liên hệ: Hotline/Zalo ${hotline} | Email: ${email} | Địa điểm: TP. Hồ Chí Minh & Online toàn quốc.`,
    '',
    '## 2. Chi tiết Giáo trình các Khóa học 1 kèm 1',
  ];

  for (const course of courses) {
    const url = `${siteOrigin}/course/${encodeURIComponent(course.id)}`;
    sections.push(
      `### ${seoText(course.code)} — ${seoText(course.title)}`,
      `- URL: ${url}`,
      `- Mục tiêu: ${seoText(course.subtitle)}`,
      `- Thời lượng: ${seoText(course.duration)}`,
      `- Hình thức Offline: ${seoText(course.formatOffline)}`,
      `- Hình thức Online: ${seoText(course.formatOnline)}`,
      `- Học phí / Tư vấn: ${seoText(course.feeNotice)}`,
      '- Nội dung các buổi học:'
    );
    for (const lesson of course.lessons || []) {
      sections.push(`  - **${seoText(lesson.lessonTitle)}**${lesson.duration ? ` (${seoText(lesson.duration)})` : ''}: ${(lesson.points || []).map(p => seoText(p)).join('; ')}`);
    }
    sections.push('');
  }

  sections.push('## 3. Chi tiết Dịch vụ Tư vấn Studio & Sản xuất Livestream');
  for (const service of services) {
    const url = `${siteOrigin}/service/${encodeURIComponent(service.id)}`;
    sections.push(
      `### ${seoText(service.title)}`,
      `- URL: ${url}`,
      `- Mô tả: ${seoText(service.description)}`,
      `- Hạng mục chuyên môn: ${seoText(service.tags)}`,
      ''
    );
  }

  if (resources.length > 0) {
    sections.push('## 4. Tài liệu & Biểu mẫu Chia sẻ Miễn phí');
    for (const res of resources) {
      sections.push(`- **${seoText(res.title)}** (${res.fileType}): ${seoText(res.description)} — Tải tại: ${siteOrigin}/resources`);
    }
    sections.push('');
  }

  if (testimonials.length > 0) {
    sections.push('## 5. Phản hồi từ Học viên & Đối tác');
    for (const item of testimonials.slice(0, 8)) {
      sections.push(`- **${seoText(item.name)}** (${seoText(item.role)}): "${seoText(item.content)}"`);
    }
    sections.push('');
  }

  sections.push('## 6. Câu Hỏi Thường Gặp Về Đào Tạo 1 Kèm 1 & Setup Studio');
  for (const faq of coreFaqs) {
    sections.push(`- **${faq.question}**`, `  ${faq.answer}`);
  }
  sections.push('');

  sections.push('## 7. Tổng hợp Bài viết Kiến thức Chuyên môn (Kèm Tóm Tắt Nhanh & FAQ)');
  for (const [key, article] of articleEntries) {
    const tr = article.vi ?? article.en!;
    const slug = article.slug || key;
    const url = `${siteOrigin}/article/${encodeURIComponent(slug)}`;
    const geo = getArticleGeoData(slug);
    const headings = (tr.body || [])
      .filter((b): b is { t: 'h'; sn?: string; c: string } => b.t === 'h')
      .map(h => seoText(h.c));

    sections.push(
      `### ${seoText(tr.title)}`,
      `- URL: ${url}`,
      `- Chuyên mục: ${article.cat} | Ngày đăng: ${article.date || '2026'}`,
      `- Tóm tắt nhanh: ${seoText(tr.quickAnswer || geo?.quickAnswer || tr.dek || article.excerpt)}`,
      ...(headings.length > 0 ? [`- Các ý chính: ${headings.join(' · ')}`] : []),
      ...(geo?.faqs?.length
        ? ['- Hỏi đáp ngắn:', ...geo.faqs.map(f => `  - Q: ${f.question} → A: ${f.answer}`)]
        : []),
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
