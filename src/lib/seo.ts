import type { Metadata } from 'next';
import { siteOrigin } from './siteContent';

export const siteName = 'Hiến Training';
export const organizationId = `${siteOrigin}/#organization`;
export const personId = `${siteOrigin}/#xuan-hien`;

export const publicPages = {
  '/': {
    title: 'Đào tạo kỹ năng 1 kèm 1 & Studio Livestream',
    description: 'Học dẫn chương trình, luyện giọng và livestream 1 kèm 1 cùng MC Xuân Hiến. Hiến Training tư vấn setup và sản xuất livestream tại TP.HCM và online.',
  },
  '/about': {
    title: 'Giới thiệu MC Nguyễn Hồng Xuân Hiến',
    description: 'Tìm hiểu kinh nghiệm dẫn chương trình truyền hình, đào tạo kỹ năng và sản xuất livestream của MC Nguyễn Hồng Xuân Hiến.',
  },
  '/courses': {
    title: 'Khóa học kỹ năng 1 kèm 1 tại TP.HCM và online',
    description: 'Xem các khóa học MC, luyện giọng, bán hàng livestream, setup studio và kỹ năng ứng dụng AI. Tìm lộ trình học 1 kèm 1 phù hợp cùng Hiến Training.',
  },
  '/resources': {
    title: 'Tài liệu học viên và mẫu kịch bản livestream',
    description: 'Khám phá kho tài liệu thực hành của Hiến Training, gồm ebook, biểu mẫu và tài liệu liên quan đến kỹ năng và livestream.',
  },
  '/services': {
    title: 'Dịch vụ setup studio và sản xuất livestream tại TP.HCM',
    description: 'Xem các dịch vụ tư vấn setup studio, triển khai livestream và sản xuất nội dung truyền thông của Hiến Training. Liên hệ để trao đổi về dự án.',
  },
  '/projects': {
    title: 'Dự án MC, truyền thông và livestream',
    description: 'Xem các dự án và hình ảnh hoạt động dẫn chương trình, sản xuất nội dung và livestream của MC Xuân Hiến và Hiến Training.',
  },
  '/blog': {
    title: 'Kiến thức MC, luyện giọng và livestream',
    description: 'Đọc bài hướng dẫn và kinh nghiệm thực hành về dẫn chương trình, giọng nói, bán hàng livestream và xây dựng nội dung.',
  },
  '/contact': {
    title: 'Liên hệ tư vấn khóa học và dịch vụ studio',
    description: 'Liên hệ Hiến Training để được tư vấn lộ trình đào tạo 1 kèm 1 hoặc trao đổi về dự án studio và livestream tại TP.HCM và online.',
  },
  '/quyen-rieng-tu': {
    title: 'Quyền riêng tư',
    description: 'Cách Hiến Training sử dụng thông tin tư vấn, đặt lịch và đăng ký tải tài liệu, cùng cách liên hệ về dữ liệu của bạn.',
  },
} as const;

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

export function pageMetadata({ path, title, description, image, article }: {
  path: string;
  title: string;
  description: string;
  image?: string;
  article?: { publishedTime?: string; authors?: string[] };
}): Metadata {
  const pageTitle = `${seoText(title)} | ${siteName}`;
  const summary = seoText(description) || seoText(title);
  const url = new URL(path, siteOrigin).href;
  const imageUrl = seoImage(image);

  return {
    title: pageTitle,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description: summary,
      url,
      siteName,
      locale: 'vi_VN',
      images: [{ url: imageUrl, alt: seoText(title) }],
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
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Trang chủ', path: '/' },
      { name: publicPages[parent].title, path: parent },
      { name: seoText(label), path },
    ].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteOrigin).href,
    })),
  };
}
