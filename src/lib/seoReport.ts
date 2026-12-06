import { google } from 'googleapis';
import { revalidatePath } from 'next/cache';
import { createBookingClient, escapeHtml } from './bookingServer';
import { siteOrigin } from './siteContent';

export interface GscPeriodStats {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscKeywordRow {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscPageRow {
  page: string;
  clicks: number;
  impressions: number;
  position: number;
}

export interface GscSitemapRow {
  path: string;
  submitted: number;
  indexed: number;
  errors: number;
  warnings: number;
}

export interface Ga4PeriodStats {
  activeUsers: number;
  sessions: number;
  pageViews: number;
  engagementRate: number;
}

export interface Ga4ReportResult {
  ok: boolean;
  propertyId?: string;
  last24h?: Ga4PeriodStats;
  current7d?: Ga4PeriodStats;
  previous7d?: Ga4PeriodStats;
  topChannels?: { channel: string; sessions: number; users: number }[];
  topPages?: { path: string; views: number; users: number }[];
  errorMessage?: string;
}

export interface GscReportResult {
  ok: boolean;
  siteUrl?: string;
  dateRange?: string;
  current7d?: GscPeriodStats;
  previous7d?: GscPeriodStats;
  topKeywords?: GscKeywordRow[];
  topPages?: GscPageRow[];
  sitemaps?: GscSitemapRow[];
  errorCode?: 'NO_CREDENTIALS' | 'NO_PERMISSION' | 'API_DISABLED' | 'ERROR';
  errorMessage?: string;
}

export interface PageSpeedMetrics {
  strategy: 'mobile' | 'desktop';
  performance: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  seo: number | null;
  fcp: string;
  lcp: string;
  tbt: string;
  cls: string;
  error?: string;
}

export interface SiteHealthResult {
  ok: boolean;
  homeStatus: number;
  homeMs: number;
  sitemapUrls: number;
  checks: { path: string; status: number }[];
  failedPaths: string[];
}

export interface LeadsSummaryResult {
  ok: boolean;
  contacts24h: number;
  contacts7d: number;
  bookingsPending: number;
  bookings7d: number;
  leads24h: number;
  leads7d: number;
  recentContacts: { name: string; phone: string; service: string | null; created_at: string }[];
  pendingBookings: { name: string; phone: string; booking_date: string; booking_time: string; meeting_type: string }[];
  error?: string;
}

export interface IndexNowSyncResult {
  ok: boolean;
  urlCount: number;
  revalidatedCount: number;
  endpoints: { endpoint: string; status: number }[];
  error?: string;
}

function formatDateYmd(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function shiftDays(base: Date, deltaDays: number): Date {
  return new Date(base.getTime() + deltaDays * 86_400_000);
}

function formatDelta(current: number, previous: number, invertColor = false): string {
  if (previous <= 0) return current > 0 ? ' (mới)' : '';
  const diffPct = ((current - previous) / previous) * 100;
  const rounded = Math.abs(diffPct) >= 10 ? Math.round(diffPct) : Number(diffPct.toFixed(1));
  if (rounded === 0) return ' (0%)';
  const improved = invertColor ? diffPct < 0 : diffPct > 0;
  const arrow = improved ? '📈' : '📉';
  const sign = diffPct > 0 ? '+' : '';
  return ` ${arrow} ${sign}${rounded}%`;
}

function getGoogleJwtAuth(scopes: string[] = ['https://www.googleapis.com/auth/webmasters.readonly']) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();
  if (!clientEmail || !privateKey) return null;
  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey.replace(/\\n/g, '\n').replace(/^"|"$/g, ''),
    scopes,
  });
}

export async function fetchGa4Report(): Promise<Ga4ReportResult> {
  const propertyId = (process.env.GA4_PROPERTY_ID || '554918336').trim();
  const auth = getGoogleJwtAuth(['https://www.googleapis.com/auth/analytics.readonly']);
  if (!auth) {
    return { ok: false, propertyId, errorMessage: 'Thiếu GOOGLE_CLIENT_EMAIL hoặc GOOGLE_PRIVATE_KEY.' };
  }

  try {
    const analyticsdata = google.analyticsdata({ version: 'v1beta', auth, timeout: 10_000 });
    const property = `properties/${propertyId}`;

    const [summaryRes, channelsRes, pagesRes] = await Promise.all([
      analyticsdata.properties.runReport({
        property,
        requestBody: {
          dateRanges: [
            { startDate: 'yesterday', endDate: 'today', name: 'last24h' },
            { startDate: '7daysAgo', endDate: 'yesterday', name: 'cur7d' },
            { startDate: '14daysAgo', endDate: '8daysAgo', name: 'prev7d' },
          ],
          metrics: [
            { name: 'activeUsers' },
            { name: 'sessions' },
            { name: 'screenPageViews' },
            { name: 'engagementRate' },
          ],
        },
      }),
      analyticsdata.properties.runReport({
        property,
        requestBody: {
          dateRanges: [{ startDate: '7daysAgo', endDate: 'yesterday' }],
          dimensions: [{ name: 'sessionDefaultChannelGroup' }],
          metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: '6',
        },
      }),
      analyticsdata.properties.runReport({
        property,
        requestBody: {
          dateRanges: [{ startDate: '7daysAgo', endDate: 'yesterday' }],
          dimensions: [{ name: 'pagePath' }],
          metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }],
          orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
          limit: '6',
        },
      }),
    ]);

    const parseRange = (rangeName: string): Ga4PeriodStats => {
      const row = (summaryRes.data.rows || []).find(r => r.dimensionValues?.[0]?.value === rangeName)
        || (summaryRes.data.rows || [])[rangeName === 'last24h' ? 0 : rangeName === 'cur7d' ? 1 : 2];
      const mv = row?.metricValues || [];
      return {
        activeUsers: Math.round(Number(mv[0]?.value || 0)),
        sessions: Math.round(Number(mv[1]?.value || 0)),
        pageViews: Math.round(Number(mv[2]?.value || 0)),
        engagementRate: Number((Number(mv[3]?.value || 0) * 100).toFixed(1)),
      };
    };

    const topChannels = (channelsRes.data.rows || []).map(r => ({
      channel: r.dimensionValues?.[0]?.value || 'Unknown',
      sessions: Math.round(Number(r.metricValues?.[0]?.value || 0)),
      users: Math.round(Number(r.metricValues?.[1]?.value || 0)),
    }));

    const topPages = (pagesRes.data.rows || []).map(r => ({
      path: r.dimensionValues?.[0]?.value || '/',
      views: Math.round(Number(r.metricValues?.[0]?.value || 0)),
      users: Math.round(Number(r.metricValues?.[1]?.value || 0)),
    }));

    return {
      ok: true,
      propertyId,
      last24h: parseRange('last24h'),
      current7d: parseRange('cur7d'),
      previous7d: parseRange('prev7d'),
      topChannels,
      topPages,
    };
  } catch (err: any) {
    return {
      ok: false,
      propertyId,
      errorMessage: String(err?.message || err || 'Lỗi kết nối GA4').slice(0, 220),
    };
  }
}

export async function fetchGscReport(): Promise<GscReportResult> {
  const auth = getGoogleJwtAuth();
  if (!auth) {
    return {
      ok: false,
      errorCode: 'NO_CREDENTIALS',
      errorMessage: 'Thiếu GOOGLE_CLIENT_EMAIL hoặc GOOGLE_PRIVATE_KEY trên server.',
    };
  }

  const searchconsole = google.searchconsole({ version: 'v1', auth, timeout: 10_000 });
  const configuredSite = process.env.GSC_SITE_URL?.trim();
  const hostname = new URL(siteOrigin).hostname.replace(/^www\./, '');
  const candidates = [
    ...(configuredSite ? [configuredSite] : []),
    `sc-domain:${hostname}`,
    `${siteOrigin}/`,
    `https://${hostname}/`,
  ];

  let siteUrl: string | undefined;
  try {
    const sitesRes = await searchconsole.sites.list();
    const accessible = (sitesRes.data.siteEntry || [])
      .map(s => s.siteUrl)
      .filter((u): u is string => Boolean(u));

    for (const candidate of candidates) {
      if (accessible.includes(candidate)) {
        siteUrl = candidate;
        break;
      }
    }
    if (!siteUrl && accessible.length > 0) {
      siteUrl = accessible.find(u => u.includes(hostname)) || accessible[0];
    }
    if (!siteUrl) {
      return {
        ok: false,
        errorCode: 'NO_PERMISSION',
        errorMessage: `Tài khoản dịch vụ chưa được cấp quyền trên Search Console. Hãy thêm email ${process.env.GOOGLE_CLIENT_EMAIL} vào Cài đặt → Người dùng và quyền.`,
      };
    }
  } catch (err: any) {
    const msg = String(err?.message || err || '');
    if (msg.includes('has not been used in project') || msg.includes('disabled') || msg.includes('SERVICE_DISABLED')) {
      return {
        ok: false,
        errorCode: 'API_DISABLED',
        errorMessage: 'Google Search Console API chưa được bật trên Google Cloud Console.',
      };
    }
    if (msg.includes('403') || msg.includes('permission') || msg.includes('Forbidden')) {
      return {
        ok: false,
        errorCode: 'NO_PERMISSION',
        errorMessage: `Chưa có quyền đọc Search Console cho ${process.env.GOOGLE_CLIENT_EMAIL}.`,
      };
    }
    return {
      ok: false,
      errorCode: 'ERROR',
      errorMessage: msg.slice(0, 220),
    };
  }

  // Search Console has a standard 2–3 day processing lag
  const now = new Date();
  const endCur = shiftDays(now, -3);
  const startCur = shiftDays(now, -9);
  const endPrev = shiftDays(now, -10);
  const startPrev = shiftDays(now, -16);
  const start28d = shiftDays(now, -30);

  try {
    const [curRes, prevRes, kwRes, pageRes, smRes] = await Promise.all([
      searchconsole.searchanalytics.query({
        siteUrl,
        requestBody: {
          startDate: formatDateYmd(startCur),
          endDate: formatDateYmd(endCur),
          rowLimit: 1,
        },
      }),
      searchconsole.searchanalytics.query({
        siteUrl,
        requestBody: {
          startDate: formatDateYmd(startPrev),
          endDate: formatDateYmd(endPrev),
          rowLimit: 1,
        },
      }),
      searchconsole.searchanalytics.query({
        siteUrl,
        requestBody: {
          startDate: formatDateYmd(start28d),
          endDate: formatDateYmd(endCur),
          dimensions: ['query'],
          rowLimit: 10,
        },
      }),
      searchconsole.searchanalytics.query({
        siteUrl,
        requestBody: {
          startDate: formatDateYmd(start28d),
          endDate: formatDateYmd(endCur),
          dimensions: ['page'],
          rowLimit: 5,
        },
      }),
      searchconsole.sitemaps.list({ siteUrl }).catch(() => ({ data: { sitemap: [] } })),
    ]);

    const toPeriod = (rows?: Array<{ clicks?: number | null; impressions?: number | null; ctr?: number | null; position?: number | null }>): GscPeriodStats => {
      const r = rows?.[0];
      return {
        clicks: Math.round(r?.clicks || 0),
        impressions: Math.round(r?.impressions || 0),
        ctr: Number((((r?.ctr || 0) * 100)).toFixed(2)),
        position: Number((r?.position || 0).toFixed(1)),
      };
    };

    const topKeywords: GscKeywordRow[] = (kwRes.data.rows || []).map(r => ({
      query: r.keys?.[0] || '',
      clicks: Math.round(r.clicks || 0),
      impressions: Math.round(r.impressions || 0),
      ctr: Number((((r.ctr || 0) * 100)).toFixed(1)),
      position: Number((r.position || 0).toFixed(1)),
    }));

    const topPages: GscPageRow[] = (pageRes.data.rows || []).map(r => ({
      page: (r.keys?.[0] || '').replace(siteOrigin, '') || '/',
      clicks: Math.round(r.clicks || 0),
      impressions: Math.round(r.impressions || 0),
      position: Number((r.position || 0).toFixed(1)),
    }));

    const sitemaps: GscSitemapRow[] = (smRes.data.sitemap || []).map(sm => {
      const contents = sm.contents || [];
      const submitted = contents.reduce((acc, c) => acc + Number(c.submitted || 0), 0);
      const indexed = contents.reduce((acc, c) => acc + Number(c.indexed || 0), 0);
      return {
        path: (sm.path || '').replace(siteOrigin, ''),
        submitted,
        indexed,
        errors: Number(sm.errors || 0),
        warnings: Number(sm.warnings || 0),
      };
    });

    return {
      ok: true,
      siteUrl,
      dateRange: `${formatDateYmd(startCur)} → ${formatDateYmd(endCur)}`,
      current7d: toPeriod(curRes.data.rows),
      previous7d: toPeriod(prevRes.data.rows),
      topKeywords,
      topPages,
      sitemaps,
    };
  } catch (err: any) {
    return {
      ok: false,
      siteUrl,
      errorCode: 'ERROR',
      errorMessage: String(err?.message || err || 'Lỗi truy vấn Search Console').slice(0, 220),
    };
  }
}

export async function checkSiteHealth(): Promise<SiteHealthResult> {
  const endpoints = [
    '/',
    '/sitemap.xml',
    '/robots.txt',
    '/llms.txt',
    '/llms-full.txt',
    '/.well-known/ard.json',
    '/rss.xml',
  ];

  let homeStatus = 0;
  let homeMs = 0;
  let sitemapUrls = 0;
  const checks: { path: string; status: number }[] = [];

  await Promise.all(
    endpoints.map(async (path) => {
      const url = new URL(path, siteOrigin).href;
      const t0 = Date.now();
      try {
        const res = await fetch(url, {
          method: path === '/sitemap.xml' ? 'GET' : 'HEAD',
          signal: AbortSignal.timeout(7000),
          cache: 'no-store',
        });
        const elapsed = Date.now() - t0;
        if (path === '/') {
          homeStatus = res.status;
          homeMs = elapsed;
        }
        if (path === '/sitemap.xml' && res.ok) {
          const xml = await res.text();
          sitemapUrls = (xml.match(/<loc>/g) || []).length;
        }
        checks.push({ path, status: res.status });
      } catch {
        if (path === '/') homeMs = Date.now() - t0;
        checks.push({ path, status: 0 });
      }
    })
  );

  // Preserve predictable order
  checks.sort((a, b) => endpoints.indexOf(a.path) - endpoints.indexOf(b.path));
  const failedPaths = checks.filter(c => c.status !== 200).map(c => `${c.path} (${c.status || 'ERR'})`);
  return {
    ok: failedPaths.length === 0,
    homeStatus,
    homeMs,
    sitemapUrls,
    checks,
    failedPaths,
  };
}

export async function fetchPageSpeed(strategy: 'mobile' | 'desktop'): Promise<PageSpeedMetrics> {
  const apiKey = process.env.PAGESPEED_API_KEY?.trim();
  const params = new URLSearchParams({
    url: `${siteOrigin}/`,
    strategy,
  });
  params.append('category', 'performance');
  params.append('category', 'accessibility');
  params.append('category', 'best-practices');
  params.append('category', 'seo');
  if (apiKey) params.set('key', apiKey);

  try {
    const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params.toString()}`, {
      signal: AbortSignal.timeout(45_000),
      cache: 'no-store',
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return {
        strategy,
        performance: null,
        accessibility: null,
        bestPractices: null,
        seo: null,
        fcp: '-',
        lcp: '-',
        tbt: '-',
        cls: '-',
        error: `HTTP ${res.status}${text.includes('Quota') ? ' (hết quota miễn phí trong ngày, thêm PAGESPEED_API_KEY để không bị giới hạn)' : ''}`,
      };
    }
    const json = await res.json();
    const cats = json?.lighthouseResult?.categories || {};
    const audits = json?.lighthouseResult?.audits || {};
    const score = (c: any) => (typeof c?.score === 'number' ? Math.round(c.score * 100) : null);
    return {
      strategy,
      performance: score(cats.performance),
      accessibility: score(cats.accessibility),
      bestPractices: score(cats['best-practices']),
      seo: score(cats.seo),
      fcp: audits['first-contentful-paint']?.displayValue || '-',
      lcp: audits['largest-contentful-paint']?.displayValue || '-',
      tbt: audits['total-blocking-time']?.displayValue || '-',
      cls: audits['cumulative-layout-shift']?.displayValue || '-',
    };
  } catch (err: any) {
    return {
      strategy,
      performance: null,
      accessibility: null,
      bestPractices: null,
      seo: null,
      fcp: '-',
      lcp: '-',
      tbt: '-',
      cls: '-',
      error: String(err?.message || 'Timeout').slice(0, 120),
    };
  }
}

export async function fetchLeadsSummary(): Promise<LeadsSummaryResult> {
  try {
    const db = createBookingClient();
    const now = new Date();
    const since24h = shiftDays(now, -1).toISOString();
    const since7d = shiftDays(now, -7).toISOString();

    const [
      c24,
      c7,
      cRecent,
      bPending,
      b7,
      l24,
      l7,
    ] = await Promise.all([
      db.from('contact_submissions').select('id', { count: 'exact', head: true }).gte('created_at', since24h),
      db.from('contact_submissions').select('id', { count: 'exact', head: true }).gte('created_at', since7d),
      db.from('contact_submissions').select('name,phone,service,created_at').order('created_at', { ascending: false }).limit(5),
      db.from('bookings').select('name,phone,booking_date,booking_time,meeting_type', { count: 'exact' }).eq('status', 'pending').order('created_at', { ascending: false }).limit(5),
      db.from('bookings').select('id', { count: 'exact', head: true }).gte('created_at', since7d),
      db.from('leads').select('id', { count: 'exact', head: true }).gte('created_at', since24h),
      db.from('leads').select('id', { count: 'exact', head: true }).gte('created_at', since7d),
    ]);

    return {
      ok: true,
      contacts24h: c24.count || 0,
      contacts7d: c7.count || 0,
      bookingsPending: bPending.count ?? (bPending.data || []).length,
      bookings7d: b7.count || 0,
      leads24h: l24.error ? 0 : (l24.count || 0),
      leads7d: l7.error ? 0 : (l7.count || 0),
      recentContacts: (cRecent.data || []) as any[],
      pendingBookings: (bPending.data || []) as any[],
    };
  } catch (err: any) {
    return {
      ok: false,
      contacts24h: 0,
      contacts7d: 0,
      bookingsPending: 0,
      bookings7d: 0,
      leads24h: 0,
      leads7d: 0,
      recentContacts: [],
      pendingBookings: [],
      error: String(err?.message || 'Lỗi kết nối Supabase').slice(0, 160),
    };
  }
}

export async function triggerFullSeoSync(): Promise<IndexNowSyncResult> {
  const staticPaths = [
    '/',
    '/about',
    '/courses',
    '/services',
    '/projects',
    '/blog',
    '/resources',
    '/contact',
    '/sitemap.xml',
    '/rss.xml',
    '/llms.txt',
    '/llms-full.txt',
  ];

  let revalidatedCount = 0;
  for (const p of staticPaths) {
    try {
      revalidatePath(p);
      revalidatedCount++;
    } catch {
      // ignore
    }
  }
  try {
    revalidatePath('/article/[slug]', 'page');
    revalidatePath('/blog/chu-de/[topic]', 'page');
    revalidatePath('/course/[slug]', 'page');
    revalidatePath('/service/[slug]', 'page');
  } catch {
    // ignore
  }

  const indexNowKey = process.env.INDEXNOW_KEY?.trim();
  if (!indexNowKey || !/^[a-z0-9-]{8,128}$/i.test(indexNowKey)) {
    return {
      ok: false,
      urlCount: 0,
      revalidatedCount,
      endpoints: [],
      error: 'Thiếu INDEXNOW_KEY trên Vercel Production.',
    };
  }

  let urlList: string[] = [];
  try {
    const res = await fetch(`${siteOrigin}/sitemap.xml`, { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (res.ok) {
      const xml = await res.text();
      urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].trim()).filter(Boolean);
    }
  } catch {
    // fallback below
  }
  if (urlList.length === 0) {
    urlList = staticPaths
      .filter(p => !p.endsWith('.xml') && !p.endsWith('.txt'))
      .map(p => new URL(p, siteOrigin).href);
  }

  const host = new URL(siteOrigin).host;
  const payload = {
    host,
    key: indexNowKey,
    keyLocation: `${siteOrigin}/indexnow.txt`,
    urlList,
  };

  const endpoints: { endpoint: string; status: number }[] = [];
  await Promise.all(
    ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'].map(async (endpoint) => {
      try {
        const r = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(8000),
        });
        endpoints.push({ endpoint, status: r.status });
      } catch {
        endpoints.push({ endpoint, status: 0 });
      }
    })
  );

  return {
    ok: endpoints.some(e => e.status === 200 || e.status === 202),
    urlCount: urlList.length,
    revalidatedCount,
    endpoints,
  };
}

export const SEO_DASHBOARD_KEYBOARD = {
  inline_keyboard: [
    [
      { text: '📊 Tổng quan SEO', callback_data: 'seo:overview' },
      { text: '📈 Traffic GA4', callback_data: 'seo:traffic' },
    ],
    [
      { text: '🔑 Top Từ Khóa', callback_data: 'seo:keywords' },
      { text: '⚡ Đo PageSpeed', callback_data: 'seo:speed' },
    ],
    [
      { text: '👥 Leads & Lịch Hẹn', callback_data: 'seo:leads' },
      { text: '🚀 Ping IndexNow', callback_data: 'seo:index' },
    ],
    [
      { text: '🩺 Kiểm Tra Hệ Thống', callback_data: 'seo:health' },
    ],
  ],
};

export function formatSeoOverviewMessage(
  gsc: GscReportResult,
  health: SiteHealthResult,
  leads: LeadsSummaryResult,
  title = '📊 BÁO CÁO SEO & HIỆU SUẤT — HIẾN TRAINING',
  speed?: { mobile: PageSpeedMetrics; desktop: PageSpeedMetrics },
  ga4?: Ga4ReportResult
): string {
  const vnNow = new Date().toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const alerts: string[] = [];
  if (!health.ok) alerts.push(`Site/SEO lỗi: ${health.failedPaths.join(', ')}`);
  if (leads.ok && leads.bookingsPending > 0) alerts.push(`Có ${leads.bookingsPending} lịch hẹn đang chờ duyệt`);
  if (gsc.ok && gsc.current7d && gsc.previous7d && gsc.previous7d.clicks >= 10) {
    const drop = ((gsc.current7d.clicks - gsc.previous7d.clicks) / gsc.previous7d.clicks) * 100;
    if (drop <= -30) alerts.push(`Clicks GSC giảm ${Math.abs(Math.round(drop))}% so với 7 ngày trước`);
  }
  if (gsc.ok && gsc.sitemaps?.some(s => s.errors > 0)) {
    alerts.push('Sitemap có lỗi cần kiểm tra trên Google Search Console');
  }
  if (speed?.mobile.performance !== null && speed?.mobile.performance !== undefined && speed.mobile.performance < 65) {
    alerts.push(`PageSpeed Mobile tụt xuống ${speed.mobile.performance}/100`);
  }

  const lines: string[] = [
    `<b>${escapeHtml(title)}</b>`,
    `🕒 ${vnNow} (UTC+7)`,
  ];

  if (alerts.length > 0) {
    lines.push('', `🚨 <b>CẦN CHÚ Ý:</b>`);
    for (const a of alerts) lines.push(`• ${escapeHtml(a)}`);
  }

  // 1. Site Health
  lines.push(
    '',
    `🌐 <b>HỆ THỐNG & AI DISCOVERY</b>`,
    `• Trạng thái: ${health.ok ? '✅ Hoạt động tốt' : '⚠️ Có cảnh báo'} (HTTP ${health.homeStatus}, ${health.homeMs}ms)`,
    `• Sitemap: <b>${health.sitemapUrls}</b> URLs | llms.txt &amp; ARD: ${health.failedPaths.some(p => p.includes('llms') || p.includes('ard')) ? '⚠️ Lỗi' : '✅ 200 OK'}`
  );

  // 2. Google Search Console
  lines.push('', `🔍 <b>GOOGLE SEARCH CONSOLE (7 ngày)</b>`);
  if (gsc.ok && gsc.current7d && gsc.previous7d) {
    lines.push(
      `<i>(${gsc.dateRange} • ${escapeHtml(gsc.siteUrl || '')})</i>`,
      `• Lượt nhấp (Clicks): <b>${gsc.current7d.clicks}</b>${formatDelta(gsc.current7d.clicks, gsc.previous7d.clicks)}`,
      `• Hiển thị (Impressions): <b>${gsc.current7d.impressions}</b>${formatDelta(gsc.current7d.impressions, gsc.previous7d.impressions)}`,
      `• CTR: <b>${gsc.current7d.ctr}%</b> | Vị trí TB: <b>#${gsc.current7d.position || '-'}</b>${gsc.current7d.position && gsc.previous7d.position ? formatDelta(gsc.current7d.position, gsc.previous7d.position, true) : ''}`
    );
    if (gsc.sitemaps && gsc.sitemaps.length > 0) {
      const sm = gsc.sitemaps[0];
      lines.push(`• Sitemap GSC: <b>${sm.submitted}</b> gửi | Lỗi: ${sm.errors} | Cảnh báo: ${sm.warnings}`);
    }
    if (gsc.topKeywords && gsc.topKeywords.length > 0) {
      lines.push(`• Top từ khóa (28 ngày):`);
      for (const kw of gsc.topKeywords.slice(0, 5)) {
        lines.push(`  – <code>${escapeHtml(kw.query)}</code>: ${kw.clicks} click / ${kw.impressions} hiện (#${kw.position})`);
      }
    } else {
      lines.push(`• Từ khóa: <i>Google đang thu thập dữ liệu mới cho tên miền.</i>`);
    }
  } else {
    lines.push(`⚠️ ${escapeHtml(gsc.errorMessage || 'Chưa kết nối được Google Search Console.')}`);
  }

  // 2b. Google Analytics 4 (GA4)
  if (ga4) {
    lines.push('', `📈 <b>GOOGLE ANALYTICS 4 (7 ngày)</b>`);
    if (ga4.ok && ga4.current7d && ga4.previous7d) {
      lines.push(
        `• Người dùng: <b>${ga4.current7d.activeUsers}</b>${formatDelta(ga4.current7d.activeUsers, ga4.previous7d.activeUsers)} (24h: <b>${ga4.last24h?.activeUsers ?? 0}</b>)`,
        `• Phiên: <b>${ga4.current7d.sessions}</b>${formatDelta(ga4.current7d.sessions, ga4.previous7d.sessions)} | Lượt xem: <b>${ga4.current7d.pageViews}</b> | Tương tác: <b>${ga4.current7d.engagementRate}%</b>`
      );
      if (ga4.topChannels && ga4.topChannels.length > 0) {
        const ch = ga4.topChannels.slice(0, 3).map(c => `${escapeHtml(c.channel)} (${c.sessions})`).join(' · ');
        lines.push(`• Nguồn chính: ${ch}`);
      }
    } else {
      lines.push(`⚠️ ${escapeHtml(ga4.errorMessage || 'Chưa kết nối được GA4.')}`);
    }
  }

  // 3. Optional PageSpeed block
  if (speed) {
    lines.push('', `⚡ <b>PAGESPEED INSIGHTS</b>`);
    for (const m of [speed.mobile, speed.desktop]) {
      const label = m.strategy === 'mobile' ? '📱 Mobile' : '💻 Desktop';
      if (m.error) {
        lines.push(`• ${label}: ⚠️ ${escapeHtml(m.error)}`);
      } else {
        lines.push(`• ${label}: Perf <b>${m.performance}</b> | A11y <b>${m.accessibility}</b> | BP <b>${m.bestPractices}</b> | SEO <b>${m.seo}</b> (LCP ${m.lcp}, TBT ${m.tbt})`);
      }
    }
  }

  // 4. Leads & Bookings
  lines.push('', `👥 <b>KHÁCH HÀNG & LỊCH HẸN</b>`);
  if (leads.ok) {
    lines.push(
      `• Tư vấn mới: <b>${leads.contacts24h}</b> (24h) | <b>${leads.contacts7d}</b> (7 ngày)`,
      `• Lead tải tài liệu: <b>${leads.leads24h}</b> (24h) | <b>${leads.leads7d}</b> (7 ngày)`,
      `• Lịch hẹn: <b>${leads.bookingsPending}</b> chờ duyệt | <b>${leads.bookings7d}</b> trong 7 ngày`
    );
  } else {
    lines.push(`⚠️ ${escapeHtml(leads.error || 'Chưa đọc được dữ liệu Supabase.')}`);
  }

  return lines.join('\n');
}

export function formatKeywordsMessage(gsc: GscReportResult): string {
  if (!gsc.ok) {
    return `🔑 <b>TOP TỪ KHÓA &amp; TRANG (GSC)</b>\n\n⚠️ ${escapeHtml(gsc.errorMessage || 'Chưa kết nối được Google Search Console.')}`;
  }
  const lines: string[] = [
    `🔑 <b>TOP TỪ KHÓA &amp; TRANG — 28 NGÀY QUA</b>`,
    `<i>Property: ${escapeHtml(gsc.siteUrl || '')}</i>`,
    '',
    `<b>1. Top Từ Khóa Tìm Kiếm:</b>`,
  ];
  if (gsc.topKeywords && gsc.topKeywords.length > 0) {
    gsc.topKeywords.forEach((kw, idx) => {
      lines.push(`${idx + 1}. <code>${escapeHtml(kw.query)}</code> — <b>${kw.clicks}</b> click | ${kw.impressions} hiện | CTR ${kw.ctr}% | #${kw.position}`);
    });
  } else {
    lines.push('<i>Chưa có dữ liệu từ khóa trong 28 ngày gần nhất (Google đang lập chỉ mục).</i>');
  }

  lines.push('', `<b>2. Top Trang Đích:</b>`);
  if (gsc.topPages && gsc.topPages.length > 0) {
    gsc.topPages.forEach((p, idx) => {
      lines.push(`${idx + 1}. <code>${escapeHtml(p.page)}</code> — <b>${p.clicks}</b> click | ${p.impressions} hiện | #${p.position}`);
    });
  } else {
    lines.push('<i>Chưa có dữ liệu trang đích trong 28 ngày gần nhất.</i>');
  }
  return lines.join('\n');
}

export function formatPageSpeedMessage(mobile: PageSpeedMetrics, desktop: PageSpeedMetrics): string {
  const renderBlock = (m: PageSpeedMetrics) => {
    const label = m.strategy === 'mobile' ? '📱 <b>MOBILE (Di động)</b>' : '💻 <b>DESKTOP (Máy tính)</b>';
    if (m.error) return `${label}\n⚠️ ${escapeHtml(m.error)}`;
    return [
      label,
      `• Performance: <b>${m.performance}/100</b> | Accessibility: <b>${m.accessibility}/100</b>`,
      `• Best Practices: <b>${m.bestPractices}/100</b> | SEO: <b>${m.seo}/100</b>`,
      `• FCP: <code>${m.fcp}</code> | LCP: <code>${m.lcp}</code> | TBT: <code>${m.tbt}</code> | CLS: <code>${m.cls}</code>`,
    ].join('\n');
  };
  return [
    `⚡ <b>KẾT QUẢ ĐO GOOGLE PAGESPEED LIVE</b>`,
    `🌐 ${siteOrigin}/`,
    '',
    renderBlock(mobile),
    '',
    renderBlock(desktop),
  ].join('\n');
}

export function formatLeadsMessage(leads: LeadsSummaryResult): string {
  if (!leads.ok) {
    return `👥 <b>LEADS &amp; LỊCH HẸN</b>\n\n⚠️ ${escapeHtml(leads.error || 'Lỗi đọc Supabase')}`;
  }
  const lines: string[] = [
    `👥 <b>TỔNG HỢP LEADS &amp; LỊCH HẸN</b>`,
    `• Tư vấn mới: <b>${leads.contacts24h}</b> (24h) / <b>${leads.contacts7d}</b> (7 ngày)`,
    `• Tải tài liệu: <b>${leads.leads24h}</b> (24h) / <b>${leads.leads7d}</b> (7 ngày)`,
    `• Lịch hẹn chờ duyệt: <b>${leads.bookingsPending}</b>`,
  ];

  if (leads.pendingBookings.length > 0) {
    lines.push('', `⏳ <b>Lịch hẹn đang chờ duyệt:</b>`);
    for (const b of leads.pendingBookings) {
      lines.push(`• <b>${escapeHtml(b.name)}</b> (${escapeHtml(b.phone)}) — ${b.booking_date} ${b.booking_time} [${escapeHtml(b.meeting_type)}]`);
    }
  }

  if (leads.recentContacts.length > 0) {
    lines.push('', `📩 <b>5 yêu cầu tư vấn gần nhất:</b>`);
    for (const c of leads.recentContacts) {
      const dateStr = c.created_at ? new Date(c.created_at).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }) : '';
      lines.push(`• <b>${escapeHtml(c.name)}</b> (${escapeHtml(c.phone)}) — ${escapeHtml(c.service || 'Tư vấn chung')} <i>(${dateStr})</i>`);
    }
  } else {
    lines.push('', '<i>Chưa có yêu cầu tư vấn nào gần đây.</i>');
  }
  return lines.join('\n');
}

export function formatHealthMessage(health: SiteHealthResult): string {
  const lines: string[] = [
    `🩺 <b>KIỂM TRA SỨC KHỎE SEO &amp; AI DISCOVERY</b>`,
    `🌐 ${siteOrigin} • Trang chủ phản hồi <b>${health.homeMs}ms</b>`,
    `🗺️ Sitemap có <b>${health.sitemapUrls}</b> URLs`,
    '',
  ];
  for (const c of health.checks) {
    const icon = c.status === 200 ? '✅' : '❌';
    lines.push(`${icon} <code>${escapeHtml(c.path)}</code> → HTTP ${c.status || 'ERR'}`);
  }
  return lines.join('\n');
}

export function formatTrafficMessage(ga4: Ga4ReportResult): string {
  if (!ga4.ok || !ga4.current7d || !ga4.previous7d) {
    return `📈 <b>TRAFFIC GOOGLE ANALYTICS 4</b>\n\n⚠️ ${escapeHtml(ga4.errorMessage || 'Chưa kết nối được GA4.')}`;
  }
  const lines: string[] = [
    `📈 <b>GOOGLE ANALYTICS 4 — WEBSITE HIẾN TRAINING</b>`,
    `<i>Property ID: ${escapeHtml(ga4.propertyId || '')}</i>`,
    '',
    `<b>1. Tổng quan truy cập:</b>`,
    `• Hôm nay / 24h: <b>${ga4.last24h?.activeUsers ?? 0}</b> người dùng | <b>${ga4.last24h?.sessions ?? 0}</b> phiên | <b>${ga4.last24h?.pageViews ?? 0}</b> lượt xem`,
    `• 7 ngày qua: <b>${ga4.current7d.activeUsers}</b> người dùng${formatDelta(ga4.current7d.activeUsers, ga4.previous7d.activeUsers)}`,
    `• Phiên (7 ngày): <b>${ga4.current7d.sessions}</b>${formatDelta(ga4.current7d.sessions, ga4.previous7d.sessions)} | Lượt xem: <b>${ga4.current7d.pageViews}</b>${formatDelta(ga4.current7d.pageViews, ga4.previous7d.pageViews)}`,
    `• Tỷ lệ tương tác: <b>${ga4.current7d.engagementRate}%</b>`,
  ];

  if (ga4.topChannels && ga4.topChannels.length > 0) {
    lines.push('', `<b>2. Nguồn Traffic (7 ngày):</b>`);
    ga4.topChannels.forEach((c, i) => {
      lines.push(`${i + 1}. <b>${escapeHtml(c.channel)}</b> — ${c.sessions} phiên (${c.users} người)`);
    });
  }

  if (ga4.topPages && ga4.topPages.length > 0) {
    lines.push('', `<b>3. Trang xem nhiều nhất (7 ngày):</b>`);
    ga4.topPages.forEach((p, i) => {
      lines.push(`${i + 1}. <code>${escapeHtml(p.path)}</code> — <b>${p.views}</b> xem (${p.users} người)`);
    });
  }

  return lines.join('\n');
}

export function formatIndexNowMessage(res: IndexNowSyncResult): string {
  const lines: string[] = [
    `🚀 <b>ĐỒNG BỘ CACHE &amp; PING INDEXNOW</b>`,
    `• Làm mới cache Vercel: <b>${res.revalidatedCount}</b> tuyến chính`,
    `• Số URL gửi IndexNow: <b>${res.urlCount}</b> URLs`,
  ];
  if (res.error) {
    lines.push(`⚠️ ${escapeHtml(res.error)}`);
  } else {
    for (const e of res.endpoints) {
      const ok = e.status === 200 || e.status === 202;
      lines.push(`${ok ? '✅' : '⚠️'} <code>${escapeHtml(e.endpoint)}</code> → HTTP ${e.status || 'ERR'}`);
    }
  }
  return lines.join('\n');
}
