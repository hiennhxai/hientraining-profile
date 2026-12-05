import type { Article, ArticleCategory, ArticleTranslation } from '../types';

export const blogTopics: {
  slug: string;
  title: string;
  label: string;
  categories: ArticleCategory[];
  description: string;
  relatedCourseIds: string[];
  relatedServiceIds: string[];
  steps: { slug: string; label: string; detail: string }[];
}[] = [
  {
    slug: 'livestream-ban-hang',
    title: 'Livestream bán hàng và kịch bản TikTok Shop',
    label: 'Livestream bán hàng',
    categories: ['livestream', 'kienthuc'],
    description: 'Hướng dẫn chuẩn bị phiên livestream bán hàng, viết kịch bản TikTok Shop và giữ chân người xem từ những phút đầu.',
    relatedCourseIds: ['ban-hang-livestream', 'xay-dung-thuong-hieu-kinh-doanh'],
    relatedServiceIds: ['sv-3'],
    steps: [
      { slug: 'kich-ban-khai-truong-phien-live-dau-tien', label: 'Lên kịch bản cho phiên live đầu tiên', detail: 'Chọn nhóm sản phẩm cần demo, chuẩn bị câu mở đầu và xác định cách khách có thể đặt câu hỏi hoặc mua hàng.' },
      { slug: 'ky-nang-xay-dung-kich-ban-chot-don-tiktok', label: 'Viết kịch bản giới thiệu và chốt đơn', detail: 'Chuẩn bị lời giới thiệu, phần demo và câu trả lời cho các thắc mắc hay gặp. Tập nói thử để kiểm tra nhịp của từng phần.' },
      { slug: 'bi-quyet-giu-chan-nguoi-xem-5-phut-dau', label: 'Giữ chân người xem ở đầu phiên live', detail: 'Cho người xem một lý do ở lại ngay khi họ vào live, chẳng hạn một màn demo sản phẩm hoặc câu trả lời cho câu hỏi họ thường gặp.' },
    ],
  },
  {
    slug: 'setup-studio-obs',
    title: 'Setup studio livestream, OBS, ánh sáng và âm thanh',
    label: 'Setup studio và OBS',
    categories: ['setup', 'lighting', 'audio'],
    description: 'Học cách thiết lập OBS, bố trí ánh sáng, kiểm tra mic và xử lý các lỗi kỹ thuật thường gặp trước khi lên sóng.',
    relatedCourseIds: ['setup-livestream', 'build-studio-chuyen-nghiep-tai-nha'],
    relatedServiceIds: ['sv-1', 'sv-2'],
    steps: [
      { slug: 'huong-dan-dung-obs-studio-cho-nguoi-moi', label: 'Cài OBS và thử ghi hình', detail: 'Tạo một cảnh có camera và mic. Ghi thử một đoạn ngắn để kiểm tra hình, tiếng và độ trễ trước lúc phát trực tiếp.' },
      { slug: 'setup-anh-sang-livestream-30-phut', label: 'Đặt đèn chính và kiểm tra khung hình', detail: 'Chỉnh đèn chính trên hình camera theo vị trí ngồi thật. Kiểm tra bóng đổ, độ sáng khuôn mặt và phần nền trong cùng một khung hình.' },
      { slug: 'loi-am-thanh-thuong-gap-khi-live', label: 'Nghe lại và xử lý lỗi âm thanh', detail: 'Nghe bản ghi thử qua tai nghe. Tắt các nguồn tiếng trùng nhau và kiểm tra tín hiệu mic khi nói ở âm lượng bình thường.' },
    ],
  },
  {
    slug: 'luyen-giong-va-ky-nang-mc',
    title: 'Luyện giọng, kỹ năng MC và giao tiếp trước ống kính',
    label: 'Luyện giọng và kỹ năng MC',
    categories: ['mc', 'skills'],
    description: 'Bài thực hành luyện giọng, quản trị sự tự tin, kể chuyện và xử lý tình huống khi nói trước đám đông hoặc lên sóng.',
    relatedCourseIds: ['long-tieng-quang-cao', 'dan-chuong-trinh-mc'],
    relatedServiceIds: ['sv-4', 'sv-5'],
    steps: [
      { slug: 'giong-noi-quyen-luc-trong-livestream', label: 'Luyện nhịp nói và cách nhấn từ', detail: 'Thu một đoạn giới thiệu ngắn, nghe lại chỗ nói nhanh, hụt hơi hoặc thiếu điểm nhấn, rồi thử đọc lại từng câu.' },
      { slug: 'bi-quyet-quan-tri-su-tu-tin', label: 'Tập phần mở đầu trước ống kính', detail: 'Chuẩn bị ba ý chính, tập mở đầu với máy quay và chú ý ánh mắt. Dùng bản ghi để chọn một điểm cần chỉnh trong lần tập tiếp theo.' },
      { slug: 'ky-nang-xu-ly-tinh-huong-khi-dang-live', label: 'Tập ứng biến khi đang dẫn', detail: 'Thực hành xử lý một tình huống bị ngắt lời, quên ý hoặc có bình luận khó. Chuẩn bị một câu chuyển để trở lại nội dung chính.' },
    ],
  },
];

type ArticleSummary = Pick<ArticleTranslation, 'title' | 'dek' | 'coverImage' | 'readTime'>;

export type BlogCard = Pick<Article, 'slug' | 'date' | 'cat' | 'author' | 'coverImage' | 'isPinned'> & {
  vi?: ArticleSummary;
  en?: ArticleSummary;
};

function summarize(translation?: ArticleTranslation): ArticleSummary | undefined {
  if (!translation) return undefined;
  const { title, dek, coverImage, readTime } = translation;
  return { title, dek, coverImage, readTime };
}

export function blogCards(entries: [string, Article][]): BlogCard[] {
  return entries.flatMap(([key, article]) => {
    if (!article?.vi && !article?.en) return [];
    const { slug, cat, date, author, coverImage, isPinned, vi, en } = article;
    return [{ slug: slug || key, cat, date, author, coverImage, isPinned, vi: summarize(vi), en: summarize(en) }];
  });
}

export function topicForCategory(category: ArticleCategory) {
  return blogTopics.find(topic => topic.categories.includes(category));
}

export function relatedArticles(entries: [string, Article][], article: Article, slug: string) {
  const topic = topicForCategory(article.cat);
  const tags = new Set((article.tags || []).map(tag => tag.toLowerCase()));
  const related = new Map<string, { slug: string; title: string; score: number }>();

  for (const [key, candidate] of entries) {
    const candidateSlug = candidate.slug || key;
    const translation = candidate.vi ?? candidate.en;
    if (!translation?.title || candidateSlug === slug || candidate === article) continue;
    const sameCategory = candidate.cat === article.cat;
    if (!sameCategory && !topic?.categories.includes(candidate.cat)) continue;
    const sharedTags = (candidate.tags || []).filter(tag => tags.has(tag.toLowerCase())).length;
    related.set(candidateSlug, { slug: candidateSlug, title: translation.title, score: (sameCategory ? 3 : 0) + sharedTags });
  }

  return [...related.values()].sort((a, b) => b.score - a.score).slice(0, 3).map(({ slug, title }) => ({ slug, title }));
}

export function articleDate(value?: string) {
  const date = value?.replace(/\./g, '-');
  return date && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) ? date : undefined;
}
