import type { MetadataRoute } from 'next'
import { getEntries, getProducts, mediaUrl, siteUrl } from '@/lib/payload'
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [
    '/',
    '/products',
    '/machines',
    '/brands',
    '/export',
    '/export-process',
    '/resources',
    '/about',
    '/rfq',
    '/contact',
    '/privacy',
    '/terms',
    '/disclaimer',
  ].map((path) => ({ url: new URL(path, siteUrl).href }))
  const sections = [
    ['categories', '/parts'],
    ['machines', '/machines'],
    ['brands', '/brands'],
    ['destinations', '/export'],
    ['guides', '/resources'],
  ] as const
  const data = await Promise.all(
    sections.map(async ([collection, prefix]) =>
      (await getEntries(collection)).map((entry) => ({
        url: new URL(prefix + '/' + entry.slug, siteUrl).href,
      })),
    ),
  )
  const first = await getProducts({ limit: 100 })
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.totalPages - 1) }, (_, i) =>
      getProducts({ page: i + 2, limit: 100 }),
    ),
  )
  const products = [first, ...rest].flatMap((data) =>
    data.docs.map((product) => ({
      url: new URL('/products/' + product.slug, siteUrl).href,
      images: product.images?.flatMap(({ image }) => {
        const src = mediaUrl(image)
        return src ? [new URL(src, siteUrl).href] : []
      }),
    })),
  )
  return [...routes, ...data.flat(), ...products]
}
