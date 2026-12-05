"use client";
import { use } from "react";
import { ArticleReaderModal } from "../../../../components/ArticleReaderModal";
import { useRouter } from "next/navigation";

export default function ArticleModalIntercept({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();

  return (
    <ArticleReaderModal 
      slug={slug}
      lang="vi"
      onClose={() => router.back()}
    />
  );
}
