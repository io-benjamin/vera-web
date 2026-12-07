import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

const routes: { path: string; priority: number; freq: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, freq: 'weekly' },
  { path: '/local-seo', priority: 0.9, freq: 'monthly' },
  { path: '/local-seo/google-business-profile', priority: 0.8, freq: 'monthly' },
  { path: '/ai', priority: 0.9, freq: 'monthly' },
  { path: '/websites', priority: 0.7, freq: 'monthly' },
  { path: '/pricing', priority: 0.8, freq: 'monthly' },
  { path: '/work', priority: 0.7, freq: 'monthly' },
  { path: '/work/tacontigo', priority: 0.7, freq: 'monthly' },
  { path: '/free-website-check', priority: 0.7, freq: 'monthly' },
  { path: '/about', priority: 0.5, freq: 'yearly' },
  { path: '/contact', priority: 0.6, freq: 'yearly' },
  { path: '/privacy', priority: 0.2, freq: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-07');
  return routes.map((r) => ({ url: `${site.url}${r.path}`, lastModified, changeFrequency: r.freq, priority: r.priority }));
}
