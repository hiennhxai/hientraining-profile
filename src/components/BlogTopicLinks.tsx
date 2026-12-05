import Link from 'next/link';
import { blogTopics } from '../data/blogTopics';

export function BlogTopicLinks() {
  return (
    <section className="border-b border-slate-200 bg-white px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-xl font-extrabold text-slate-900">Hướng dẫn theo chủ đề</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {blogTopics.map(topic => (
            <li key={topic.slug}>
              <Link href={`/blog/chu-de/${topic.slug}`} className="block h-full rounded-xl border border-slate-200 p-4 text-sm transition-colors hover:border-orange-500">
                <span className="font-extrabold text-orange-800">{topic.label}</span>
                <span className="mt-1 block leading-relaxed text-slate-600">{topic.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
