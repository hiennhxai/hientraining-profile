"use client";

import { ArticleReaderModal } from "../../../components/ArticleReaderModal";
import { useRouter } from "next/navigation";
import type { Article } from "../../../types";

export default function ArticlePageClient({ article, canonicalSlug, readingList }: { article: Article; canonicalSlug: string; readingList: { slug: string; title: string }[] }) {
  const router = useRouter();
  
  return (
    <ArticleReaderModal 
      slug={canonicalSlug}
      overrideArticle={article}
      readingList={readingList}
      standalone
      lang="vi"
      onClose={() => router.push("/blog")}
    />
  );
}
