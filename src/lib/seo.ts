import type { Metadata } from 'next';
import type { SocialLinkItem } from '../types';
import { siteOrigin } from './siteContent';

export const siteName = 'Hiến Training';
export const organizationId = `${siteOrigin}/#organization`;
export const personId = `${siteOrigin}/#xuan-hien`;

export const publicPages = {
  '/': {
    title: 'Đào Tạo MC, Luyện Giọng & Livestream 1-1 — MC Xuân Hiến',
    description: 'Học MC, luyện giọng nói và livestream bán hàng 1 kèm 1 cùng MC Xuân Hiến. Tư vấn setup studio livestream chuẩn tại TP.HCM & Online.',
  },
  '/about': {
    title: 'Giới Thiệu MC Nguyễn Hồng Xuân Hiến',
    description: 'Hành trình 10+ năm MC truyền hình (Á quân TV Face 2017), đào tạo kỹ năng 1 kèm 1 và 8+ năm tư vấn setup studio livestream của MC Xuân Hiến.',
  },
  '/courses': {
    title: 'Khóa Học MC, Luyện Giọng & Livestream 1 Kèm 1',
    description: 'Lộ trình kèm 1-1: luyện giọng nói hay, kỹ năng MC, bán hàng livestream đa nền tảng và kỹ thuật setup studio tại TP.HCM & Online.',
  },
  '/resources': {
    title: 'Kho Tài Liệu & Mẫu Kịch Bản Livestream Miễn Phí',
    description: 'Tải miễn phí mẫu kịch bản livestream bán hàng, bài tập luyện hơi thở giọng nói và checklist thiết bị phòng studio từ Hiến Training.',
  },
  '/services': {
    title: 'Dịch Vụ Setup Studio & Sản Xuất Livestream TP.HCM',
    description: 'Khảo sát, thiết kế ánh sáng, âm thanh, camera, cấu hình OBS Multi-cam cho phòng studio tại TP.HCM và vận hành phiên live chỉn chu.',
  },
  '/projects': {
    title: 'Dự Án Dẫn Chương Trình & Setup Studio Thực Tế',
    description: 'Tổng hợp dự án truyền hình, sự kiện doanh nghiệp, đào tạo kỹ năng và không gian studio livestream do MC Xuân Hiến thực hiện.',
  },
  '/blog': {
    title: 'Cẩm Nang Luyện Giọng, MC & Setup Livestream',
    description: 'Kinh nghiệm thực tế về luyện giọng nói, tự tin trước ống kính, viết kịch bản TikTok Shop, chỉnh đèn studio, micro và OBS Studio.',
  },
  '/contact': {
    title: 'Đăng Ký Tư Vấn Lộ Trình Học 1-1 & Setup Studio',
    description: 'Liên hệ trực tiếp MC Xuân Hiến qua Zalo/Hotline 0813.13.13.85 để được tư vấn lộ trình học 1 kèm 1 hoặc khảo sát phòng studio.',
  },
  '/quyen-rieng-tu': {
    title: 'Chính Sách Quyền Riêng Tư & Bảo Mật',
    description: 'Cam kết bảo mật thông tin cá nhân khi đăng ký tư vấn khóa học, đặt lịch khảo sát studio và tải tài liệu tại Hiến Training.',
  },
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const coreFaqs: FaqItem[] = [
  {
    question: 'Người hướng nội, hay run và chưa từng đứng trước ống kính có học 1 kèm 1 được không?',
    answer: 'Hoàn toàn phù hợp. Hơn 70% học viên tại Hiến Training là chủ doanh nghiệp, chuyên gia và người có xu hướng hướng nội. Hình thức kèm 1-1 kín đáo giúp bạn thoải mái thực hành, sửa từng nhịp thở, ánh mắt và cách diễn đạt tự nhiên, điềm đạm mà không bị áp lực đám đông hay lối nói hô hào gượng gạo.',
  },
  {
    question: 'Khóa học luyện giọng nói và kỹ năng livestream 1 kèm 1 kéo dài bao lâu và học ở đâu?',
    answer: 'Mỗi lộ trình thường gồm 5 đến 8 buổi thực hành chuyên sâu (tùy mục tiêu cụ thể của học viên). Bạn có thể chọn học trực tiếp (Offline 1-1) tại phòng Studio ở TP. Hồ Chí Minh để làm quen thiết bị thật, hoặc học trực tuyến (Online 1-1) qua Zoom/Google Meet với bài tập thu âm, quay video chỉnh sửa chi tiết sau từng buổi.',
  },
  {
    question: 'Phòng nhỏ tại nhà (dưới 10–15m²) có thể setup góc quay video và livestream đẹp, âm thanh sạch không?',
    answer: 'Hoàn toàn làm được với chi phí hợp lý nếu chọn đúng thiết bị. Khi tư vấn setup studio, Xuân Hiến khảo sát diện tích thực tế, độ vang âm và hướng sáng để bố trí đèn Key Light gọn gàng, micro định hướng lọc tạp âm và nền bối cảnh có chiều sâu, tránh mua thừa thiết bị đắt tiền không cần thiết.',
  },
  {
    question: 'Sự khác biệt khi đồng hành cùng MC Xuân Hiến tại Hiến Training là gì?',
    answer: 'Bạn được đồng hành trực tiếp bởi người làm nghề thực tế ở cả hai mảng: hơn 10 năm kinh nghiệm MC truyền hình (Á quân TV Face 2017, cộng tác cùng 14+ đài truyền hình) và hơn 8 năm trực tiếp thiết kế kỹ thuật phòng studio (ánh sáng, âm thanh, camera, OBS). Nhờ đó, bạn giải quyết đồng bộ cả giọng nói, phong thái lẫn chất lượng hình ảnh và âm thanh lên sóng.',
  },
  {
    question: 'Làm thế nào để biết mình nên bắt đầu từ luyện giọng, học kịch bản livestream hay setup phòng quay trước?',
    answer: 'Bạn chỉ cần liên hệ qua Zalo/Hotline 0813 13 13 85 hoặc điền biểu mẫu tư vấn trên website. Xuân Hiến sẽ trao đổi ngắn để lắng nghe hiện trạng giọng nói, mục tiêu công việc và không gian sẵn có của bạn, từ đó gợi ý lộ trình thiết thực và tiết kiệm nhất.',
  },
];

export function seoText(value?: string) {
  return value?.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() || '';
}

export function seoImage(value?: string) {
  try {
    const url = new URL(value || '/og-image.jpg', siteOrigin);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      if (url.hostname === 'hientraining.com') return new URL(url.pathname + url.search, siteOrigin).href;
      return url.href;
    }
  } catch {
    // Use the local image when an existing record has an invalid image URL.
  }
  return new URL('/og-image.jpg', siteOrigin).href;
}

const PROFILE_NETWORK_HOSTS = [
  'facebook.com', 'fb.com', 'tiktok.com', 'youtube.com', 'youtu.be', 'instagram.com',
  'linkedin.com', 'x.com', 'twitter.com', 'threads.net', 'threads.com', 'pinterest.com',
  'medium.com', 'github.com',
];

export function extractSameAsUrls(socialLinks?: SocialLinkItem[], extras?: (string | undefined)[]) {
  const candidates = [
    ...(socialLinks || []).map(item => item?.url),
    ...(extras || []),
  ];
  const valid = new Set<string>();
  for (const raw of candidates) {
    if (!raw || typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
      const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
      // Chi nhan trang ho so mang xa hoi that; bo Zalo/WhatsApp/Messenger/Telegram/Discord (kenh nhan tin, khong phai ho so cong khai)
      const isProfileNetwork = PROFILE_NETWORK_HOSTS.some(h => host === h || host.endsWith('.' + h));
      const hasProfilePath = parsed.pathname.replace(/\//g, '').length > 0;
      if (isHttp && isProfileNetwork && hasProfilePath) {
        valid.add(`${parsed.origin}${parsed.pathname.replace(/\/$/, '')}`);
      }
    } catch {
      // Ignore invalid URLs
    }
  }
  return [...valid];
}

export function faqSchema(items: FaqItem[], idUrl?: string) {
  return {
    '@type': 'FAQPage',
    ...(idUrl ? { '@id': `${idUrl}#faq` } : {}),
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: seoText(item.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: seoText(item.answer),
      },
    })),
  };
}

export function pageMetadata({ path, title, description, image, imageAlt, article, keywords }: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[]; tags?: string[] };
  keywords?: string[];
}): Metadata {
  const cleanTitle = seoText(title);
  const pageTitle = cleanTitle.includes(siteName) ? cleanTitle : `${cleanTitle} | ${siteName}`;
  const summary = seoText(description) || cleanTitle;
  const url = new URL(path, siteOrigin).href;
  const imageUrl = seoImage(image);

  return {
    title: pageTitle,
    description: summary,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
      types: {
        'application/rss+xml': `${siteOrigin}/rss.xml`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: summary,
      url,
      siteName,
      locale: 'vi_VN',
      images: [{ url: imageUrl, alt: imageAlt || cleanTitle }],
      ...(article ? { type: 'article' as const, ...article } : { type: 'website' as const }),
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: summary,
      images: [imageUrl],
    },
  };
}

export function breadcrumb(parent: '/blog' | '/courses' | '/services', label: string, path: string) {
  const parentNames: Record<'/blog' | '/courses' | '/services', string> = {
    '/blog': 'Góc kiến thức',
    '/courses': 'Khóa học 1 kèm 1',
    '/services': 'Dịch vụ Studio & Livestream',
  };
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Trang chủ', path: '/' },
      { name: parentNames[parent], path: parent },
      { name: seoText(label), path },
    ].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteOrigin).href,
    })),
  };
}
