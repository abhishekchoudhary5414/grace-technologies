import { SEO_CONFIG } from '@/lib/seo/config';
import clientsData from '@/config/clients.json';
import { BLOG_POSTS } from '@/data/blog';
import { getAllServiceConfigs } from '@/config/services';
import { cities, normalizeSegment } from '@/data/cities';

export const URLS_PER_SITEMAP = 49000;

export interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

function getBaseRoutes(baseUrl: string): SitemapEntry[] {
  const staticRoutes: SitemapEntry[] = [
    { url: `${baseUrl}`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/website-development`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/app-development`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/software-development`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/merchant-account-management`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/ai-automation`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services/digital-marketing`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/partnership`, lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/projects`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/client`, lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/llms.txt`, lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/llms-full.txt`, lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy-policy`, lastModified: '2026-10-30', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: '2026-10-30', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const blogRoutes: SitemapEntry[] = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated).toISOString(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const clientRoutes: SitemapEntry[] = clientsData.clients.map((client) => ({
    url: `${baseUrl}/client/${client.slug}`,
    lastModified: '2026-11-01',
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...blogRoutes, ...clientRoutes];
}

export function getSitemapIds(): number[] {
  const baseCount = getBaseRoutes(SEO_CONFIG.siteUrl).length;
  const servicesCount = getAllServiceConfigs().length;
  const totalUrls = baseCount + servicesCount * cities.length;
  const totalSitemaps = Math.max(1, Math.ceil(totalUrls / URLS_PER_SITEMAP));

  return Array.from({ length: totalSitemaps }, (_, i) => i);
}

export function getSitemapChunk(sitemapIndex: number): SitemapEntry[] {
  if (!Number.isInteger(sitemapIndex) || sitemapIndex < 0) {
    return [];
  }

  const baseUrl = SEO_CONFIG.siteUrl;
  const baseRoutes = getBaseRoutes(baseUrl);
  const services = getAllServiceConfigs();
  const cityCount = cities.length;
  const totalUrls = baseRoutes.length + services.length * cityCount;

  const start = sitemapIndex * URLS_PER_SITEMAP;
  if (start >= totalUrls) {
    return [];
  }

  const end = Math.min(start + URLS_PER_SITEMAP, totalUrls);
  const result: SitemapEntry[] = [];

  if (start < baseRoutes.length) {
    const baseEnd = Math.min(end, baseRoutes.length);
    for (let i = start; i < baseEnd; i++) {
      result.push(baseRoutes[i]);
    }
  }

  const locStart = Math.max(0, start - baseRoutes.length);
  const locEnd = Math.max(0, end - baseRoutes.length);

  for (let idx = locStart; idx < locEnd; idx++) {
    const serviceIdx = Math.floor(idx / cityCount);
    const cityIdx = idx % cityCount;
    const service = services[serviceIdx];
    const item = cities[cityIdx];

    const cSlug = normalizeSegment(item.city);
    const sSlug = normalizeSegment(item.state);
    const coSlug = normalizeSegment(item.country);

    result.push({
      url: `${baseUrl}/services/${service.slug}/${cSlug}/${sSlug}/${coSlug}`,
      lastModified: '2026-12-03',
      changeFrequency: 'weekly',
      priority: 0.75,
    });
  }

  return result;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
