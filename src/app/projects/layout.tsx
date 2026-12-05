import type { ReactNode } from 'react';
import { pageMetadata, publicPages } from '../../lib/seo';

export const metadata = pageMetadata({ path: '/projects', ...publicPages['/projects'] });

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
