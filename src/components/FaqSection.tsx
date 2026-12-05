import Link from 'next/link';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { JsonLd } from './JsonLd';
import { coreFaqs, faqSchema, type FaqItem } from '../lib/seo';
import { siteOrigin } from '../lib/siteContent';

interface FaqSectionProps {
  items?: FaqItem[];
  pagePath?: string;
  title?: string;
  subtitle?: string;
}

export function FaqSection({
  items = coreFaqs,
  pagePath = '/',
  title = 'Câu Hỏi Thường Gặp',
  subtitle = 'Giải đáp ngắn gọn những băn khoăn phổ biến trước khi bắt đầu lộ trình học 1 kèm 1 hoặc thiết lập phòng studio.',
}: FaqSectionProps) {
  if (!items || items.length === 0) return null;
  const pageUrl = new URL(pagePath, siteOrigin).href;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-12 sm:py-16 bg-white border-b border-slate-200"
    >
      <JsonLd nodes={[faqSchema(items, pageUrl)]} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-left sm:text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-mono text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Giải Đáp Thực Tế</span>
          </div>
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-orange-300 open:shadow-sm transition-all"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-900 text-sm sm:text-base select-none">
                <span>{item.question}</span>
                <ChevronDown className="w-4 h-4 shrink-0 text-orange-600 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 pt-1 text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-100">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 text-left sm:text-center text-xs sm:text-sm text-slate-600">
          <span>Bạn có câu hỏi riêng cho trường hợp của mình? </span>
          <Link href="/contact" className="font-bold text-orange-700 underline underline-offset-4 hover:text-orange-600">
            Gửi câu hỏi để Xuân Hiến tư vấn trực tiếp 1-1
          </Link>
        </div>
      </div>
    </section>
  );
}
