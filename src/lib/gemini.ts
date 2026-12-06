'use server';

import { GoogleGenAI, Type, Schema } from '@google/genai';
import { CourseItem, ServiceItem, Article } from '../types';
import { supabase } from './supabase';
import { isSiteAdmin } from './adminRole';

async function requireAdmin(token: string) {
  if (!token) throw new Error('Vui lòng đăng nhập.');
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !isSiteAdmin(data.user)) throw new Error('Cần quyền quản trị để sử dụng tính năng này.');
}

let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('Dịch vụ AI chưa được cấu hình.');
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

const GEMINI_MODEL_CHAIN = Array.from(
  new Set([
    process.env.GEMINI_MODEL?.trim(),
    'gemini-3-flash-preview',
    'gemini-3.1-flash-lite',
    'gemini-flash-lite-latest',
    'gemini-flash-latest',
  ].filter((m): m is string => Boolean(m)))
);

async function generateWithFallback(
  contents: string,
  config?: {
    systemInstruction?: string;
    responseMimeType?: string;
    responseSchema?: Schema;
  }
) {
  let lastError: unknown;
  for (const model of GEMINI_MODEL_CHAIN) {
    try {
      return await getAI().models.generateContent({
        model,
        contents,
        ...(config ? { config } : {}),
      });
    } catch (error) {
      lastError = error;
      console.warn(`Gemini model ${model} failed, trying fallback:`, (error as any)?.status || (error as any)?.message);
    }
  }
  throw lastError || new Error('All Gemini models failed');
}

/**
 * Helper to generate content with a specific JSON schema
 */
async function generateJsonContent<T>(prompt: string, schema: Schema, systemInstruction?: string): Promise<T> {
  const response = await generateWithFallback(prompt, {
    systemInstruction,
    responseMimeType: 'application/json',
    responseSchema: schema,
  });

  const text = response.text;
  if (!text) {
    throw new Error("No text returned from Gemini API");
  }

  try {
    return JSON.parse(text) as T;
  } catch (error) {
    console.error("Failed to parse Gemini response as JSON", error);
    throw new Error("Invalid JSON response from AI");
  }
}

/**
 * Generate a new Course
 */
export async function generateCourseWithAI(token: string, prompt: string): Promise<CourseItem> {
  await requireAdmin(token);
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      code: { type: Type.STRING, description: "Course code, e.g. KH-01" },
      title: { type: Type.STRING, description: "Course title" },
      subtitle: { type: Type.STRING, description: "Course subtitle/short description" },
      formatOffline: { type: Type.STRING, description: "Offline format details" },
      formatOnline: { type: Type.STRING, description: "Online format details" },
      feeNotice: { type: Type.STRING, description: "Fee or contact notice" },
      duration: { type: Type.STRING, description: "Duration, e.g. 10 buổi" },
      badge: { type: Type.STRING, description: "Badge text, e.g. Chuyên Sâu 1-1" },
      lessons: {
        type: Type.ARRAY,
        description: "List of lessons",
        items: {
          type: Type.OBJECT,
          properties: {
            lessonTitle: { type: Type.STRING },
            points: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["lessonTitle", "points"]
        }
      }
    },
    required: ["code", "title", "subtitle", "formatOffline", "formatOnline", "feeNotice", "duration", "badge", "lessons"]
  };

  const course = await generateJsonContent<Omit<CourseItem, 'id'>>(
    prompt,
    schema,
    "You are an expert course creator. Generate a structured course syllabus in Vietnamese."
  );

  return {
    ...course,
    id: `course-${Date.now()}`
  };
}

/**
 * Generate a new Service
 */
export async function generateServiceWithAI(token: string, prompt: string): Promise<ServiceItem> {
  await requireAdmin(token);
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      iconName: { type: Type.STRING, description: "Lucide icon name, e.g. Video, Mic, Tv, Award, Headphones, Sparkles" },
      title: { type: Type.STRING, description: "Service title" },
      description: { type: Type.STRING, description: "Detailed service description" },
      tags: { type: Type.STRING, description: "Tags separated by ' · ' (e.g. Tag 1 · Tag 2)" },
      thumbnailUrl: { type: Type.STRING, description: "Optional image URL, leave empty string if none" }
    },
    required: ["iconName", "title", "description", "tags"]
  };

  const service = await generateJsonContent<Omit<ServiceItem, 'id'>>(
    prompt,
    schema,
    "You are an expert service/agency copywriter. Generate structured service offerings in Vietnamese."
  );

  return {
    ...service,
    id: `sv-${Date.now()}`
  };
}

/**
 * Generate a new Article
 */
export async function generateArticleWithAI(token: string, prompt: string): Promise<Article> {
  await requireAdmin(token);
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      slug: { type: Type.STRING, description: "URL friendly slug in kebab-case, ASCII only without diacritics" },
      cat: {
        type: Type.STRING,
        description: "Must be one of: livestream, lighting, audio, mc, skills, kienthuc, setup"
      },
      tags: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "3 to 5 Vietnamese hashtags starting with #"
      },
      vi: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Clear, sincere, humble, non-clickbait SEO title in Vietnamese" },
          dek: { type: Type.STRING, description: "Concise 1-2 sentence summary in Vietnamese" },
          quickAnswer: {
            type: Type.STRING,
            description: "Direct 45-65 word factual answer to the title question for Google AI Overviews and AI search citation"
          },
          readTime: { type: Type.STRING, description: "e.g. Đọc 4 phút" },
          faqs: {
            type: Type.ARRAY,
            description: "2 to 3 practical reader questions and clear answers for FAQPage schema",
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ["question", "answer"]
            }
          },
          body: {
            type: Type.ARRAY,
            description: "Array of structured content blocks",
            items: {
              type: Type.OBJECT,
              properties: {
                t: { type: Type.STRING, description: "Type: 'p' (paragraph), 'h' (heading), or 'quote'" },
                c: { type: Type.STRING, description: "Content text or safe HTML (<strong>, <em>)" },
                sn: { type: Type.STRING, description: "Optional section number for 'h' type, e.g. '01'" }
              },
              required: ["t", "c"]
            }
          }
        },
        required: ["title", "dek", "quickAnswer", "readTime", "faqs", "body"]
      }
    },
    required: ["slug", "cat", "tags", "vi"]
  };

  const article = await generateJsonContent<Partial<Article>>(
    prompt,
    schema,
    "You are writing for MC Nguyen Hong Xuan Hien (Hien Training), an MC and Livestream Studio Mentor in Ho Chi Minh City. Use a calm, humble, sincere, practical tone (avoid exaggeration, clickbait, or pushy sales language). Include a clear quickAnswer (45-65 words), structured body sections, and 2-3 practical FAQs."
  );

  const allowedCats = new Set(['livestream', 'lighting', 'audio', 'mc', 'skills', 'kienthuc', 'setup']);
  const safeCat = allowedCats.has(article.cat || '') ? article.cat! : 'kienthuc';

  return {
    slug: article.slug || `bai-viet-${Date.now()}`,
    cat: safeCat as Article['cat'],
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    author: 'Xuân Hiến',
    initials: 'XH',
    tags: article.tags || [],
    vi: {
      title: article.vi?.title || 'Tiêu Đề Bài Viết',
      dek: article.vi?.dek || 'Tóm tắt bài viết',
      quickAnswer: article.vi?.quickAnswer,
      role: 'MC & Specialist Trainer',
      readTime: article.vi?.readTime || 'Đọc 4 phút',
      faqs: Array.isArray(article.vi?.faqs) ? article.vi.faqs : [],
      body: article.vi?.body || [{ t: 'p', c: 'Nội dung bài viết' }]
    },
    en: {
      title: article.vi?.title || 'Article Title',
      dek: article.vi?.dek || 'Summary',
      role: 'MC & Trainer',
      readTime: '4 min read',
      body: [{ t: 'p', c: 'Content' }]
    }
  };
}

/**
 * Rewrite existing text/HTML content
 */
export async function rewriteContentWithAI(token: string, content: string, instructions?: string): Promise<string> {
  await requireAdmin(token);
  const prompt = `
Please rewrite and improve the following text/HTML content.
Keep the existing HTML tags intact if there are any.
Make the tone professional, engaging, and clear.
${instructions ? `Specific instructions: ${instructions}` : ''}

Content to rewrite:
${content}
  `.trim();

  const response = await generateWithFallback(prompt);

  return response.text || content;
}

/**
 * Generate a detailed image prompt based on context
 */
export async function generateImagePromptWithAI(token: string, context: string, style?: string): Promise<string> {
  await requireAdmin(token);
  const prompt = `
You are an expert AI image prompt engineer. Based on the following article context, write a highly detailed, descriptive, and visually stunning image generation prompt in ENGLISH.

${style && style !== 'none' ? `CRITICAL INSTRUCTION: You MUST write the prompt in the exact artistic style of "${style}". Tailor the description, lighting, medium, and atmosphere to perfectly match this specific style.` : ''}

FLUX models prefer literal, physical descriptions over abstract metaphors. Follow these rules:
1. Start with the camera framing and subject (e.g., "A highly detailed, photorealistic medium shot of...").
2. Describe physical objects, their exact positions, and lighting explicitly.
3. Do NOT use abstract business metaphors (like "digital transformation" or "metaphor of the future"). Describe what is physically visible.
${style === 'photorealistic' || style === 'none' || !style ? '4. CRITICAL INSTRUCTION: You MUST append these exact keywords at the end of your prompt to ensure maximum quality: "shot on 85mm lens, f/1.8, extremely sharp focus, 8k resolution, award-winning studio photography".' : ''}
Do NOT include any explanations, just the prompt string itself.

Article Context:
${context}
  `.trim();

  const response = await generateWithFallback(prompt);

  return response.text?.trim() || 'A cinematic professional photograph, highly detailed, 8k resolution';
}
