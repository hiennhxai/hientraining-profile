import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { isSiteAdmin } from '../../../../lib/adminRole';
import { siteOrigin } from '../../../../lib/siteContent';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token || !supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !isSiteAdmin(data.user)) {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json().catch(() => ({} as { changedUrls?: unknown }));
    const rawUrls = Array.isArray(body?.changedUrls) ? body.changedUrls : [];
    const safePaths = new Set<string>([
      '/',
      '/blog',
      '/courses',
      '/services',
      '/resources',
      '/about',
      '/projects',
      '/sitemap.xml',
      '/rss.xml',
      '/llms.txt',
      '/llms-full.txt',
    ]);

    for (const item of rawUrls) {
      if (typeof item === 'string' && item.startsWith('/') && !item.startsWith('//') && item.length <= 200) {
        safePaths.add(item);
      }
    }

    // 1. Làm mới tức thì HTML, Sitemap, RSS và AI Feeds trên Vercel
    for (const path of safePaths) {
      try {
        revalidatePath(path);
      } catch (err) {
        console.warn('Revalidate skip:', path, err);
      }
    }
    revalidatePath('/article/[slug]', 'page');
    revalidatePath('/blog/chu-de/[topic]', 'page');
    revalidatePath('/course/[slug]', 'page');
    revalidatePath('/service/[slug]', 'page');

    // 2. Tự động Ping IndexNow (Bing & ChatGPT Search) nếu có INDEXNOW_KEY
    const indexNowKey = process.env.INDEXNOW_KEY?.trim();
    const indexNowResults: { endpoint: string; status: number }[] = [];

    if (indexNowKey && /^[a-z0-9-]{8,128}$/i.test(indexNowKey)) {
      const host = new URL(siteOrigin).host;
      const urlList = [...safePaths]
        .filter((p) => !p.endsWith('.xml') && !p.endsWith('.txt'))
        .map((p) => new URL(p, siteOrigin).href);

      const payload = {
        host,
        key: indexNowKey,
        keyLocation: `${siteOrigin}/indexnow.txt`,
        urlList,
      };

      await Promise.all(
        ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'].map(async (endpoint) => {
          try {
            const res = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json; charset=utf-8' },
              body: JSON.stringify(payload),
              signal: AbortSignal.timeout(5000),
            });
            indexNowResults.push({ endpoint, status: res.status });
          } catch {
            indexNowResults.push({ endpoint, status: 0 });
          }
        })
      );
    }

    return NextResponse.json({
      ok: true,
      revalidatedPaths: safePaths.size,
      indexNowResults,
    });
  } catch (err) {
    console.error('SEO sync API error:', err);
    return NextResponse.json({ ok: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
