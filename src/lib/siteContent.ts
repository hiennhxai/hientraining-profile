import { cache } from 'react';
import { supabase } from './supabase';
import { defaultAdminData, type FullAdminData } from '../data/adminStore';
import { updateLegacyCourseCover } from '../data/courses';
import type { Article } from '../types';

export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hientraining.com').origin;

export const getSiteContent = cache(async () => {
  const { data, error } = await supabase.from('site_config').select('*').eq('id', 1)
    .abortSignal(AbortSignal.timeout(8000)).single();
  let config: Partial<FullAdminData> = {};
  if (!error && data) {
    const value = data.data_json ?? data.data;
    try {
      config = (typeof value === 'string' ? JSON.parse(value) : value) ?? {};
    } catch (error) {
      console.error('Could not read site configuration', error);
    }
  }

  const savedCourses = Array.isArray(config.courses) ? config.courses.map(updateLegacyCourseCover) : [];
  const courses = [...savedCourses, ...defaultAdminData.courses.filter(course => !savedCourses.some(saved => saved.id === course.id))];
  const savedArticles = config.articles;
  const articles = savedArticles && Object.keys(savedArticles).length ? savedArticles : defaultAdminData.articles;
  const articleEntries: [string, Article][] = Array.isArray(articles)
    ? articles.filter(article => typeof article?.slug === 'string').map(article => [article.slug, article])
    : Object.entries(articles);

  return {
    general: { ...defaultAdminData.general, ...config.general },
    courses,
    services: Array.isArray(config.services) && config.services.length > 0 ? config.services : defaultAdminData.services,
    articleEntries: articleEntries.filter(([, article]) => Boolean(article?.vi || article?.en)),
    resources: Array.isArray(config.resources) && config.resources.length > 0 ? config.resources : (defaultAdminData.resources || []),
    projects: config.projects || defaultAdminData.projects,
    testimonials: Array.isArray(config.testimonials) && config.testimonials.length > 0 ? config.testimonials : (defaultAdminData.testimonials || []),
    socialLinks: Array.isArray(config.socialLinks) && config.socialLinks.length > 0 ? config.socialLinks : defaultAdminData.socialLinks,
    brandLogos: Array.isArray(config.brandLogos) && config.brandLogos.length > 0 ? config.brandLogos : defaultAdminData.brandLogos,
  };
});

export const findCourse = cache(async (slug: string) => {
  const { courses } = await getSiteContent();
  return courses.find(course => course.id === slug || course.slug === slug);
});

export const findService = cache(async (slug: string) => {
  const { services } = await getSiteContent();
  return services.find(service => service.id === slug || service.slug === slug);
});

export const findArticle = cache(async (slug: string) => {
  const { articleEntries } = await getSiteContent();
  return articleEntries.find(([key, article]) => key === slug || article.slug === slug)?.[1];
});
