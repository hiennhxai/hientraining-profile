import type { ReactNode } from 'react';
import { pageMetadata, publicPages } from '../../lib/seo';

const blogMetadata = pageMetadata({ path: '/blog', ...publicPages['/blog'] });

export const metadata = {
  ...blogMetadata,
  alternates: { ...blogMetadata.alternates, types: { 'application/rss+xml': '/rss.xml' } },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
