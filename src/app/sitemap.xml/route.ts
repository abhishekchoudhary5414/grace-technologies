import { SEO_CONFIG } from '@/lib/seo/config';
import { escapeXml, getSitemapIds } from '@/lib/seo/sitemap';

export async function GET() {
  const baseUrl = SEO_CONFIG.siteUrl;
  const lastMod = new Date('2026-11-09').toISOString();
  const ids = getSitemapIds();

  const entries = ids
    .map(
      (id) => `  <sitemap>
    <loc>${escapeXml(`${baseUrl}/sitemap/${id}.xml`)}</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  });
}
