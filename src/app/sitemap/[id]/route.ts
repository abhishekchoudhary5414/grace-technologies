import { escapeXml, getSitemapChunk, getSitemapIds } from '@/lib/seo/sitemap';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const match = /^(\d+)\.xml$/.exec(id);
  if (!match) {
    return new Response('Not Found', { status: 404 });
  }

  const sitemapIndex = Number(match[1]);
  const validIds = getSitemapIds();
  if (!validIds.includes(sitemapIndex)) {
    return new Response('Not Found', { status: 404 });
  }

  const entries = getSitemapChunk(sitemapIndex);
  const urlNodes = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <lastmod>${entry.lastModified}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  });
}
