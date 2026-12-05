import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Language, ArticleCategory, Article } from '../types';
import { translations } from '../data/translations';
import { useAdminData } from '../hooks/useAdminData';
import { articleDate, relatedArticles, topicForCategory } from '../data/blogTopics';
import { sanitizeBasic, sanitizeHtml } from '../lib/sanitize';

interface ArticleReaderModalProps {
  slug: string | null;
  lang: Language;
  onClose: () => void;
  overrideArticle?: Article | null;
  standalone?: boolean;
  readingList?: { slug: string; title: string }[];
}

const getCategoryInfo = (cat: ArticleCategory, isVi: boolean) => {
  const map: Record<ArticleCategory, { cls: string; label: string }> = {
    livestream: { cls: 'bg-orange-50 text-orange-600 border border-orange-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: 'LIVESTREAM' },
    lighting: { cls: 'bg-amber-50 text-amber-600 border border-amber-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'ÁNH SÁNG' : 'STUDIO LIGHTING' },
    audio: { cls: 'bg-sky-50 text-sky-600 border border-sky-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'ÂM THANH & MIC' : 'AUDIO & MIC' },
    mc: { cls: 'bg-purple-50 text-purple-600 border border-purple-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'MC & TỰ TIN' : 'MC & STAGE' },
    skills: { cls: 'bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'KỸ NĂNG MỀM' : 'SOFT SKILLS' },
    kienthuc: { cls: 'bg-blue-50 text-blue-600 border border-blue-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'KIẾN THỨC' : 'KNOWLEDGE' },
    setup: { cls: 'bg-indigo-50 text-indigo-600 border border-indigo-200 px-2.5 py-1 rounded-md font-mono text-xs font-bold', label: isVi ? 'SETUP' : 'TECHNICAL SETUP' },
  };
  return map[cat];
};

export function ArticleReaderModal({ slug, lang, onClose, overrideArticle, standalone = false, readingList }: ArticleReaderModalProps) {
  const t = translations[lang];
  const adminData = useAdminData();
  const article = overrideArticle || (slug ? adminData.articles[slug]
    || Object.values(adminData.articles).find(item => item.slug === slug) : null);
  const isVi = lang === 'vi';
  const d = article ? (article[lang] || article.vi || article.en) : null;
  const [copiedSlug, setCopiedSlug] = useState<string>();
  const [manualShareSlug, setManualShareSlug] = useState<string>();

  useEffect(() => {
    if (standalone || !d) return;
    const previousTitle = document.title;
    if (article && d) {
      document.body.classList.add('reader-lock');
      document.title = `${d.title} | Hiến Training`;
    } else {
      document.body.classList.remove('reader-lock');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (slug || overrideArticle)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('reader-lock');
      document.title = previousTitle;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [slug, overrideArticle, onClose, article, d, standalone]);

  if (!article || !d) return null;

  const catInfo = getCategoryInfo(article.cat, isVi);
  const articleSlug = article.slug || slug;
  const topic = topicForCategory(article.cat);
  const suggestions = readingList ?? relatedArticles(Object.entries(adminData.articles), article, articleSlug || '');
  const ArticleHeading = standalone ? 'h1' : 'h2';
  const SectionHeading = standalone ? 'h2' : 'h3';
  const coverImage = d.coverImage || article.coverImage;
  const permalink = articleSlug ? new URL(`/article/${encodeURIComponent(articleSlug)}`, process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hientraining.com').href : '';
  const renderArticleHtml = (body: string) => sanitizeHtml(body).replace(/<(\/?)(h[12])\b/gi, (tag, slash, heading) => {
    if (standalone && heading.toLowerCase() === 'h2') return tag;
    return `<${slash}${SectionHeading}`;
  });

  const copyArticleLink = async () => {
    if (!articleSlug) return;
    try {
      await navigator.clipboard.writeText(permalink);
      setManualShareSlug(undefined);
      setCopiedSlug(articleSlug);
    } catch {
      setManualShareSlug(articleSlug);
    }
  };
  
  return (
    <>
      <div
      className={standalone ? 'flex justify-center p-3 sm:p-6' : 'fixed inset-0 z-[150] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn'}
      id="reader"
      onClick={(e) => {
        if (!standalone && e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className={`bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl flex flex-col overflow-hidden relative text-slate-800 ${standalone ? '' : 'max-h-[90vh] animate-scaleUp'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header */}
        <div className="reader-bar bg-slate-900 text-white px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
          {standalone ? (
            <Link href="/blog" className="text-orange-400 hover:text-orange-300 font-bold text-xs flex items-center gap-1.5">
              <span aria-hidden="true">←</span> {isVi ? 'Góc kiến thức' : 'Knowledge hub'}
            </Link>
          ) : <button type="button"
            className="text-orange-400 hover:text-orange-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            onClick={onClose}
          >
            <span className="text-base font-bold">←</span>
            <span>{t.reader_back || 'Đóng Bài Viết'}</span>
          </button>}
          <span className="reader-progress font-mono text-xs font-bold text-slate-400">XUÂN HIẾN MEDIA / KẾT NỐI KIẾN THỨC</span>
          {!standalone && <button type="button" aria-label={isVi ? 'Đóng bài viết' : 'Close article'} onClick={onClose}
            className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>}
        </div>

        {/* Scrollable Article Body Content */}
        <div className="reader-panel overflow-y-auto p-6 sm:p-10 space-y-6">
          <div className="reader-meta flex flex-wrap items-center gap-3 mb-4">
            <span className={catInfo ? catInfo.cls : 'text-orange-600 font-mono text-xs font-bold'}>{catInfo ? catInfo.label : (article.cat || 'BLOG').toUpperCase()}</span>
            {article.date && <time dateTime={articleDate(article.date)} className="text-slate-500 font-mono text-xs font-medium">{article.date}</time>}
            {article.author && <span className="text-slate-600 text-xs font-medium">{article.author}</span>}
            <span className="text-slate-500 font-mono text-xs font-medium">· {d.readTime}</span>
          </div>

          <ArticleHeading className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug mb-4">{d.title}</ArticleHeading>
          <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed font-medium">{d.dek}</p>

          {coverImage && (
            <figure className="my-6 rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img loading="lazy" decoding="async" src={coverImage} alt={d.title} className="w-full h-auto max-h-[520px] object-cover" />
            </figure>
          )}

          {d.context && (
            <div
              className="reader-context bg-orange-50/70 border border-orange-200 rounded-xl p-4 text-slate-800 font-medium text-sm mb-8"
              data-label={t.reader_context_label}
              dangerouslySetInnerHTML={{ __html: renderArticleHtml(d.context) }}
            />
          )}

          <div className="reader-body space-y-6 text-slate-700 leading-relaxed font-normal text-base">
            {/* Render Rich Block Editor blocks if available */}
            {d.blocks && d.blocks.length > 0 && d.blocks.map((block: any, bIdx: number) => {
              if (block.type === 'heading') {
                return <SectionHeading key={bIdx} className="text-xl font-extrabold text-slate-900 mt-8 mb-3 border-b border-slate-100 pb-2">{block.content}</SectionHeading>;
              }
              if (block.type === 'text') {
                return <p key={bIdx} className="text-slate-700 leading-relaxed font-medium whitespace-pre-line">{block.content}</p>;
              }
              if (block.type === 'quote') {
                return <div key={bIdx} className="border-l-4 border-orange-500 pl-4 py-2 my-6 text-slate-900 font-semibold italic bg-orange-50/40 rounded-r-lg">&quot;{block.content}&quot;</div>;
              }
              if (block.type === 'image') {
                return (
                  <figure key={bIdx} className="my-6 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-950 text-white">
                    <img loading="lazy" decoding="async" src={block.content} alt={block.caption || 'Ảnh minh họa'} className="w-full h-auto max-h-[520px] object-cover" />
                    {block.caption && (
                      <figcaption className="p-3 bg-slate-900/90 text-center font-mono text-xs text-slate-300 border-t border-slate-800">
                        📷 {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.type === 'list' && Array.isArray(block.items)) {
                return (
                  <ul key={bIdx} className="space-y-2 my-4 pl-4 list-disc text-slate-700 font-medium">
                    {block.items.map((item: string, iIdx: number) => (
                      <li key={iIdx}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}

            {/* Render Legacy/Standard body blocks if available */}
            {d.body && d.body.map((block, idx) => {
              if (block.t === 'p') {
                return <div key={idx} className="text-slate-700 leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: renderArticleHtml(block.c) }} />;
              }
              if (block.t === 'h') {
                return (
                  <SectionHeading key={idx} className="text-xl font-extrabold text-slate-900 mt-8 mb-3">
                    {block.sn && <span className="block text-xs font-mono font-bold text-orange-600 uppercase mb-1">{block.sn}</span>}
                    <span dangerouslySetInnerHTML={{ __html: sanitizeBasic(block.c) }} />
                  </SectionHeading>
                );
              }
              if (block.t === 'quote') {
                return <div key={idx} className="border-l-4 border-orange-500 pl-4 py-2 my-6 text-slate-900 font-semibold italic bg-orange-50/40 rounded-r-lg" dangerouslySetInnerHTML={{ __html: renderArticleHtml(block.c) }} />;
              }
              if (block.t === 'stat') {
                return (
                  <div key={idx} className="grid grid-cols-2 gap-4 p-5 rounded-xl bg-slate-50 border border-slate-200 my-6">
                    {block.items.map((item, iIdx) => (
                      <div key={iIdx}>
                        <div className="text-3xl font-black text-orange-600 font-mono">{item.v}</div>
                        <div className="text-xs font-mono text-slate-600 uppercase font-semibold mt-1">{item.l}</div>
                      </div>
                    ))}
                  </div>
                );
              }
              if (block.t === 'list') {
                return (
                  <ul key={idx} className="space-y-2 my-4 pl-4 list-disc text-slate-700 font-medium">
                    {block.items.map((item, lIdx) => (
                      <li key={lIdx} dangerouslySetInnerHTML={{ __html: renderArticleHtml(item) }} />
                    ))}
                  </ul>
                );
              }
              if (block.t === 'img') {
                return (
                  <figure key={idx} className="my-6 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-950 text-white">
                    <img loading="lazy" decoding="async" src={block.url} alt={block.caption || 'Hình ảnh minh họa'} className="w-full h-auto max-h-[520px] object-cover" />
                    {block.caption && (
                      <figcaption className="p-3 bg-slate-900/90 text-center font-mono text-xs text-slate-300 border-t border-slate-800">
                        📷 {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              return null;
            })}
          </div>

          {(topic || suggestions.length > 0) && (
            <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <SectionHeading className="text-xl font-extrabold text-slate-900">{isVi ? 'Đọc tiếp' : 'Keep reading'}</SectionHeading>
              {topic && <Link href={`/blog/chu-de/${topic.slug}`} className="mt-2 inline-block font-bold text-orange-800 underline underline-offset-4">{topic.label}</Link>}
              {suggestions.length > 0 && <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {suggestions.map(item => (
                  <li key={item.slug}>
                    <Link href={`/article/${encodeURIComponent(item.slug)}`} prefetch={false} className="hover:text-orange-800 hover:underline">{item.title}</Link>
                  </li>
                ))}
              </ul>}
            </section>
          )}
          {permalink && (
            <div>
              <button type="button" onClick={copyArticleLink} className="text-sm font-bold text-orange-800 underline underline-offset-4">{isVi ? 'Sao chép liên kết bài viết' : 'Copy article link'}</button>
              {copiedSlug === articleSlug && <span role="status" className="ml-2 text-sm text-slate-700">{isVi ? 'Đã sao chép' : 'Copied'}</span>}
              {manualShareSlug === articleSlug && <input readOnly value={permalink} aria-label={isVi ? 'Địa chỉ bài viết' : 'Article URL'} onFocus={event => event.currentTarget.select()} className="mt-2 block w-full rounded-lg border border-slate-300 p-2 text-sm" />}
            </div>
          )}

          <div className="reader-cta mt-12 p-6 rounded-2xl bg-orange-50 border border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-800 text-sm font-semibold">{t.reader_cta}</p>
            <a href="tel:0813131385" className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-orange-700 transition-colors shadow-sm">
              {t.ct_b1}
            </a>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}



