import { cmsEnabled, siteUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export function GET() {
  const rules = cmsEnabled
    ? [
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api',
        'Disallow: /search',
        'Disallow: /preview',
      ]
    : ['Disallow: /']
  return new Response(
    [
      'User-agent: *',
      ...rules,
      'Sitemap: ' + new URL('/sitemap.xml', siteUrl).href,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
