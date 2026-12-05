import Link from "next/link";
import { SubPageHeader } from "../../components/SubPageHeader";
import { BlogSection } from "../../components/BlogSection";
import { BlogTopicLinks } from "../../components/BlogTopicLinks";
import { SubPageBottomCta } from "../../components/SubPageBottomCta";
import { getSiteContent } from "../../lib/siteContent";
import { blogCards } from "../../data/blogTopics";

export default async function BlogPage() {
  const { articleEntries } = await getSiteContent();

  return (
    <>
      <SubPageHeader 
        title="Góc Kiến Thức & Kinh Nghiệm"
        lang="vi"
      />
      <BlogTopicLinks />
      <BlogSection lang="vi" isSubpage initialArticles={blogCards(articleEntries)} />
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <Link href="/rss.xml" prefetch={false} className="text-sm font-bold text-orange-800 underline underline-offset-4">Theo dõi bài mới qua RSS</Link>
      </div>
      <SubPageBottomCta lang="vi" />
    </>
  );
}
