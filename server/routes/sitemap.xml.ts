function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const requestUrl = getRequestURL(event)
  const origin = requestUrl.origin || 'https://geroo.dev'
  const bundle = await readPortfolioBundle()
  const lastMod = bundle.updatedAt ? bundle.updatedAt.slice(0, 10) : new Date().toISOString().slice(0, 10)

  const urls = [
    { loc: `${origin}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${origin}/about`, priority: '0.8', changefreq: 'monthly' },
    ...bundle.projects.map(project => ({
      loc: `${origin}/projects/${project.slug}`,
      priority: project.featured ? '0.9' : '0.8',
      changefreq: 'monthly',
    })),
  ]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      entry => [
        '  <url>',
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        `    <lastmod>${escapeXml(lastMod)}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].join('\n'),
    ),
    '</urlset>',
  ].join('\n')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600')
  return xml
})
