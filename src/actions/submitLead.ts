"use server";

import { supabase } from "../lib/supabase";
import { createBookingClient, escapeHtml, telegram } from "../lib/bookingServer";
import { headers } from "next/headers";

// In-memory rate limiter for server actions (3 requests per 5 minutes)
const RATE_LIMIT_WINDOW = 5 * 60 * 1000;
const MAX_REQUESTS = 3;
const leadRateLimitMap = new Map<string, { count: number; resetTime: number }>();

export async function submitLead(name: string, phone: string, source: string, email?: string) {
  try {
    // SECURITY 0: Rate Limiting
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'anonymous_lead';
    const now = Date.now();
    const userRate = leadRateLimitMap.get(ip);
    
    if (userRate) {
      if (now > userRate.resetTime) {
        leadRateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
      } else {
        if (userRate.count >= MAX_REQUESTS) {
          throw new Error("Bạn đã đăng ký quá nhiều lần. Vui lòng thử lại sau 5 phút.");
        }
        userRate.count += 1;
        leadRateLimitMap.set(ip, userRate);
      }
    } else {
      leadRateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    }

    // Cleanup to prevent Memory Leak
    if (leadRateLimitMap.size > 500) {
      for (const [key, value] of leadRateLimitMap.entries()) {
        if (now > value.resetTime) {
          leadRateLimitMap.delete(key);
        }
      }
    }

    // SECURITY 1: Basic length limits
    if (name?.length > 100) throw new Error("Tên quá dài");
    if (phone?.length > 20) throw new Error("Số điện thoại không hợp lệ");
    if (source?.length > 200) throw new Error("Nguồn quá dài");
    if (email && email.length > 100) throw new Error("Email quá dài");

    // SECURITY 2: Basic HTML strip (Sanitization) to prevent XSS payloads
    const sanitize = (str: string) => str ? str.replace(/[<>]/g, '').trim() : '';
    const safeName = sanitize(name);
    const safePhone = sanitize(phone);
    const safeSource = sanitize(source);
    const safeEmail = sanitize(email || '');

    if (!safeName || !/^\+?[\d ().-]{7,24}$/.test(safePhone)) {
      throw new Error("Vui lòng nhập đầy đủ họ tên và số điện thoại hợp lệ.");
    }

    let dbClient = supabase;
    try {
      dbClient = createBookingClient();
    } catch {
      // Fallback to anon client if service role key is not configured locally
    }

    const { error: insertError } = await dbClient
      .from("leads")
      .insert([
        {
          name: safeName,
          phone: safePhone,
          email: safeEmail || null,
          course_interest: safeSource,
        }
      ]);

    if (insertError) {
      throw insertError;
    }

    // Notify Telegram immediately when a visitor downloads a free resource
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    if (chatId && process.env.TELEGRAM_BOT_TOKEN) {
      const msg = [
        '📥 <b>KHÁCH TẢI TÀI LIỆU MỚI</b>',
        '',
        '👤 ' + escapeHtml(safeName),
        '📱 ' + escapeHtml(safePhone),
        safeEmail ? '✉️ ' + escapeHtml(safeEmail) : '',
        '📄 ' + escapeHtml(safeSource || 'Kho Tài Liệu Miễn Phí'),
      ].filter(Boolean).join('\n');

      await telegram('sendMessage', {
        chat_id: chatId,
        text: msg,
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [
            [{ text: '📞 Đã gọi điện', callback_data: 'called_' + safePhone }],
            [
              { text: '✅ Khách xác nhận học', callback_data: 'accept1_' + safePhone },
              { text: '❌ Khách từ chối', callback_data: 'reject1_' + safePhone },
            ],
          ],
        },
      }).catch((err) => {
        console.error('Could not notify Telegram for lead capture:', err);
      });
    }

    return { success: true };
  } catch (error: any) {
    console.error("Lỗi khi lưu Lead:", error);
    return { success: false, message: error?.message || "Có lỗi xảy ra" };
  }
}
