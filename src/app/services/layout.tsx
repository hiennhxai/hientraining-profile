import type { ReactNode } from 'react';
import { pageMetadata, publicPages } from '../../lib/seo';

export const metadata = pageMetadata({ path: '/services', ...publicPages['/services'] });

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
