import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { telegram } from '../../../../lib/bookingServer';
import {
  checkSiteHealth,
  fetchGa4Report,
  fetchGscReport,
  fetchLeadsSummary,
  fetchPageSpeed,
  formatSeoOverviewMessage,
  SEO_DASHBOARD_KEYBOARD,
} from '../../../../lib/seoReport';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

function isAuthorizedCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const supplied = Buffer.from(token);
  const expected = Buffer.from(secret);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export async function GET(request: Request) {
  if (!isAuthorizedCron(request)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!chatId || !process.env.TELEGRAM_BOT_TOKEN) {
    return NextResponse.json({ ok: false, error: 'Telegram is not configured' }, { status: 500 });
  }

  const url = new URL(request.url);
  const includeSpeed = url.searchParams.get('speed') !== '0';

  const [gsc, ga4, health, leads, mobile, desktop] = await Promise.all([
    fetchGscReport(),
    fetchGa4Report(),
    checkSiteHealth(),
    fetchLeadsSummary(),
    includeSpeed ? fetchPageSpeed('mobile') : Promise.resolve(undefined),
    includeSpeed ? fetchPageSpeed('desktop') : Promise.resolve(undefined),
  ]);

  const message = formatSeoOverviewMessage(
    gsc,
    health,
    leads,
    '☀️ BÁO CÁO SEO TỰ ĐỘNG HẰNG NGÀY — HIẾN TRAINING',
    mobile && desktop ? { mobile, desktop } : undefined,
    ga4
  );

  await telegram('sendMessage', {
    chat_id: chatId,
    text: message.slice(0, 4090),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: SEO_DASHBOARD_KEYBOARD,
  });

  return NextResponse.json({
    ok: true,
    sentToTelegram: true,
    gscOk: gsc.ok,
    gscErrorCode: gsc.errorCode || null,
    ga4Ok: ga4.ok,
    ga4Users7d: ga4.current7d?.activeUsers ?? null,
    healthOk: health.ok,
    sitemapUrls: health.sitemapUrls,
    leadsOk: leads.ok,
    mobilePerf: mobile?.performance ?? null,
    desktopPerf: desktop?.performance ?? null,
  });
}
