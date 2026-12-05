"use client";

import { ArticleReaderModal } from "../../../components/ArticleReaderModal";
import { useRouter } from "next/navigation";
import type { Article } from "../../../types";

export default function ArticlePageClient({ article }: { article: Article }) {
  const router = useRouter();
  
  return (
    <ArticleReaderModal 
      slug={article.slug}
      overrideArticle={article}
      standalone
      lang="vi"
      onClose={() => router.push("/blog")}
    />
  );
}
