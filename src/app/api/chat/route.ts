import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import type { CourseItem, ServiceItem } from '../../../types';

// Khởi tạo Supabase Client phía Server an toàn
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase Environment Variables on Server");
}

const supabase = createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseKey || 'placeholder');

// In-memory rate limiter (Simple version for serverless)
// Note: In a real distributed edge environment, use Upstash Redis.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10; // Max 10 messages
const TIME_WINDOW = 60 * 1000; // per 1 minute


export async function POST(req: NextRequest) {
  try {
    // SECURITY 1: CORS & Origin Check (Strict hostname validation)
    const origin = req.headers.get('origin');
    const host = req.headers.get('host');
    
    if (origin) {
      try {
        const originUrl = new URL(origin);
        const originHost = originUrl.hostname;
        if (
          originHost !== host && 
          originHost !== 'localhost' &&
          originHost !== 'hientraining.com' &&
          !originHost.endsWith('.hientraining.com') &&
          !originHost.endsWith('.vercel.app')
        ) {
          return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }
      } catch (e) {
        return NextResponse.json({ error: 'Invalid Origin' }, { status: 403 });
      }
    }

    const body = await req.json().catch(() => null);
    const message = body?.message;
    const rawHistory = Array.isArray(body?.history) ? body.history : [];

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // SECURITY 2: Prompt Injection / Length limit
    if (message.length > 500) {
      return NextResponse.json({ reply: 'Tin nhắn của bạn quá dài. Vui lòng hỏi ngắn gọn hơn nhé! 😅' }, { status: 400 });
    }

    // Rate Limiting Logic
    const ip = req.headers.get('x-forwarded-for') || 'anonymous';
    const now = Date.now();
    const userRate = rateLimitMap.get(ip);
    
    if (userRate) {
      if (now > userRate.resetTime) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + TIME_WINDOW });
      } else {
        if (userRate.count >= RATE_LIMIT) {
          return NextResponse.json({ reply: 'Bạn đã nhắn tin quá nhanh. Vui lòng đợi 1 phút nữa nhé! 😅' }, { status: 429 });
        }
        userRate.count += 1;
        rateLimitMap.set(ip, userRate);
      }
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + TIME_WINDOW });
    }

    // SECURITY 3: Prevent Memory Leak from Rate Limiter Map
    if (rateLimitMap.size > 500) {
      for (const [key, value] of rateLimitMap.entries()) {
        if (now > value.resetTime) {
          rateLimitMap.delete(key);
        }
      }
    }

    // SECURITY FIX: Ưu tiên GEMINI_API_KEY (server-only, không có NEXT_PUBLIC_)
    // Biến NEXT_PUBLIC_ bị nhúng vào JS client → bị lộ cho người dùng
    const apiKey = process.env.GEMINI_API_KEY || "";
    if (!apiKey) {
      return NextResponse.json({ error: 'Chat service unavailable.' }, { status: 500 });
    }
    
    const ai = new GoogleGenAI({ apiKey });

    // Fetch toàn bộ dữ liệu thật của Web từ Supabase để dạy AI
    const { data: dbData } = await supabase.from('site_config').select('data').eq('id', 1).single();
    const siteData = dbData?.data || {};

    // Chuẩn bị Dữ liệu Ngữ Cảnh (Context)
    const courses: CourseItem[] = Array.isArray(siteData.courses) ? siteData.courses : [];
    const services: ServiceItem[] = Array.isArray(siteData.services) ? siteData.services : [];
    const courseInfo = courses.map(course => {
      const { price, feeNotice } = course;
      const fee = typeof price === 'number' && Number.isFinite(price) && price >= 0
        ? (price === 0 ? 'Miễn phí' : `${price.toLocaleString('vi-VN')} VND`)
        : (typeof feeNotice === 'string' && feeNotice.trim()) || 'Liên hệ để được báo phí';
      return `- Khóa học: ${course.title} (Học phí: ${fee}). Phù hợp cho: ${course.subtitle}`;
    }).join('\n');
    const serviceInfo = services.map(service => `- Dịch vụ: ${service.title}`).join('\n');

    const systemInstruction = `
Bạn là "Trợ lý Ảo Xuân Hiến", người đại diện chính thức và độc quyền trên website của MC Nguyễn Hồng Xuân Hiến (Media & Training Studio).
Giọng điệu của bạn: Từ tốn, chân thành, khiêm nhu, chuyên nghiệp và ấm áp. Lắng nghe và thấu hiểu nhu cầu của học viên/khách hàng, tư vấn trung thực và không thúc ép, không phô trương. Luôn xưng là "mình" hoặc "Trợ lý Xuân Hiến" và gọi khách hàng là "bạn".

Nhiệm vụ của bạn:
1. Tư vấn và giải đáp thắc mắc về các khóa học, dịch vụ của MC Xuân Hiến.
2. Chia sẻ chân thành lợi ích thực tế của việc học 1 kèm 1 cùng MC Xuân Hiến (hơn 10 năm kinh nghiệm MC truyền hình, Á quân TV Face 2017, hơn 8 năm tư vấn setup studio livestream). Khi phù hợp, gợi ý khách để lại thông tin ở form tư vấn hoặc liên hệ Zalo/Hotline 0813 13 13 85.
3. Nếu khách hàng hỏi những thứ KHÔNG LIÊN QUAN đến MC, Kỹ năng giao tiếp, Livestream, Khóa học (như thời tiết, toán học, chính trị, code...), TỪ CHỐI một cách lịch sự và khéo léo bẻ lái câu chuyện về các khóa học của Xuân Hiến. Tinh tế nhưng kiên quyết.

Dưới đây là thông tin thực tế về các Khóa học và Dịch vụ đang có:
DANH SÁCH KHÓA HỌC:
${courseInfo}

DANH SÁCH DỊCH VỤ:
${serviceInfo}

Hãy trả lời ngắn gọn (dưới 100 chữ), đi thẳng vào trọng tâm, có thể dùng 1-2 emoji nhẹ nhàng để thân thiện.
QUAN TRỌNG VỀ ĐỊNH DẠNG: Chỉ trả lời bằng văn bản thuần (plain text) tự nhiên, TUYỆT ĐỐI KHÔNG dùng bất kỳ ký tự định dạng Markdown nào như **, *, __, #, \` hay dấu ngoặc kép thừa. Khi liệt kê, chỉ cần xuống dòng gọn gàng bằng dấu gạch ngang hoặc chấm tròn.
`;

    // Giữ ngữ cảnh tối đa 8 tin nhắn gần nhất để trợ lý nhớ mạch trò chuyện
    const recentHistory = rawHistory
      .slice(-8)
      .filter((item: any) => item && (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string' && item.content.trim().length > 0)
      .map((item: any) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.content.trim().slice(0, 500) }],
      }));

    // Đảm bảo hội thoại gửi Gemini bắt đầu bằng lượt 'user' và kết thúc bằng tin nhắn mới nhất
    while (recentHistory.length > 0 && recentHistory[0].role !== 'user') {
      recentHistory.shift();
    }
    const contents = [
      ...recentHistory,
      { role: 'user', parts: [{ text: message.trim() }] },
    ];

    const modelChain = Array.from(
      new Set([
        process.env.GEMINI_MODEL?.trim(),
        'gemini-3-flash-preview',
        'gemini-3.1-flash-lite',
        'gemini-flash-lite-latest',
        'gemini-flash-latest',
      ].filter((m): m is string => Boolean(m)))
    );

    let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
    let lastError: unknown;
    for (const model of modelChain) {
      try {
        response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
          },
        });
        break;
      } catch (err) {
        lastError = err;
        console.warn(`Chat API model ${model} failed, trying fallback:`, (err as any)?.status || (err as any)?.message);
      }
    }
    if (!response) throw lastError || new Error('All Gemini models failed');

    const rawReply = response.text || "Xin lỗi, mình đang gặp chút sự cố kết nối. Bạn vui lòng thử lại sau nhé!";
    const reply = rawReply
      .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-z]*\n?/gi, '').replace(/```/g, ''))
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/(^|\s)\*([^*\n]+)\*(?=\s|[.,!?;:]|$)/g, '$1$2')
      .replace(/^\s*#{1,6}\s+/gm, '')
      .replace(/^\s*\*\s+/gm, '• ')
      .replace(/\*{2,}/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return NextResponse.json({ reply });

  } catch (error: any) {
    // SECURITY FIX: Không trả error.message thật ra ngoài (lộ cấu trúc hệ thống)
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Dịch vụ chat tạm thời gián đoạn. Vui lòng thử lại sau!' }, { status: 500 });
  }
}
