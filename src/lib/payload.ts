import { cacheLife, cacheTag } from 'next/cache'
import type { Where } from 'payload'
import { cmsEnabled } from './cms-environment'

import {
  demoBrands,
  demoCategories,
  demoDestinations,
  demoGuides,
  demoMachines,
  demoNav,
  demoProducts,
  demoSettings,
  homeBlocks,
  normalizePart,
  pageContent,
} from './demo'

export { cmsEnabled } from './cms-environment'

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
export async function cms() {
  if (!cmsEnabled)
    throw new Error('Configure DATABASE_URL and PAYLOAD_SECRET to use Payload.')
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
}

type Relation = number | string | { id: number | string }
export type Media =
  | string
  | number
  | {
      url?: string | null
      alt?: string | null
      width?: number
      height?: number
    }
  | null
export type Entry = {
  id: number | string
  name: string
  slug: string
  description?: string
  image?: Media
  logo?: Media
  category?: Entry | string
  seo?: { title?: string; description?: string; image?: Media }
  brand?: Entry
  sea?: string
  air?: string
  ports?: string
  content?: unknown
  author?: string
  publishedAt?: string
  variants?: {
    years?: string
    engine?: string
    pump?: string
    notes?: string
  }[]
  faq?: { question: string; answer?: string }[]
  issuer?: string
}
export type Product = Omit<Entry, 'description' | 'category'> & {
  category: Entry | number
  partNumber: string
  partNumberSearch?: string
  shortDescription?: string
  description?: unknown
  brands?: Entry[]
  compatibleMachines?: Entry[]
  relatedProducts?: Product[]
  images: { image: Media }[]
  crossReferenceNumbers?: { number: string }[]
  hsnCode?: string
  dimensions?: string
  weight?: string
  material?: string
  specifications?: { label: string; value: string }[]
  availability?: string
  condition?: string
  moq?: number
  featured?: boolean
  fastMoving?: boolean
  shipping?: string
}
type MenuLink = { label: string; href: string; children?: MenuLink[] }
export type Settings = typeof demoSettings & {
  logo?: Media
  mapsUrl?: string
  mapsEmbed?: string
  certification?: string
  socials?: MenuLink[]
  seo?: Entry['seo']
}
export type PageBlock = {
  blockType: string
  title?: string
  eyebrow?: string
  body?: string
  image?: Media
  linkLabel?: string
  href?: string
  limit?: number
  items?: {
    label: string
    value?: string
    body?: string
    href?: string
    image?: Media
  }[]
  source?: string
  category?: Relation
  machine?: Relation
  products?: Relation[]
  background?: string
  padding?: string
  width?: string
  entrance?: string
  delay?: number
  hideOnMobile?: boolean
  hideOnDesktop?: boolean
  disabled?: boolean
  anchor?: string
  content?: unknown
}
type SitePage = {
  title: string
  description?: string
  seo?: Entry['seo']
  layout?: PageBlock[]
}
const listDemos = {
  categories: demoCategories,
  machines: demoMachines,
  brands: demoBrands,
  destinations: demoDestinations,
  guides: demoGuides,
  certificates: [],
}
type Entity = keyof typeof listDemos
const valid = { _status: { equals: 'published' } }

export function mediaUrl(media?: Media) {
  const value =
    typeof media === 'string'
      ? media
      : typeof media === 'object'
        ? media?.url
        : undefined
  if (!value) return
  if (/^https?:\/\//.test(value)) {
    const url = new URL(value)
    if (
      url.origin === new URL(siteUrl).origin ||
      url.pathname.startsWith('/api/media/file/')
    )
      return url.pathname + url.search
  }
  return value
}
export function mediaAlt(media: Media | undefined, fallback: string) {
  return typeof media === 'object' && media?.alt ? media.alt : fallback
}
export function relationId(value?: Relation) {
  return typeof value === 'object' ? value?.id : value
}

export async function getSite() {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  const demo = {
    settings: demoSettings as Settings,
    nav: demoNav as MenuLink[],
    footer: [] as { title: string; links: MenuLink[] }[],
    theme: {} as Record<string, string>,
    announcement: null as {
      enabled?: boolean
      text?: string
      href?: string
    } | null,
  }
  if (!cmsEnabled) return demo
  const payload = await cms()
  const [settings, header, footer, theme, announcement] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.findGlobal({ slug: 'header', depth: 1 }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
    payload.findGlobal({ slug: 'theme', depth: 1 }),
    payload.findGlobal({ slug: 'announcement', depth: 1 }),
  ])
  return {
    settings: {
      ...demo.settings,
      ...Object.fromEntries(
        Object.entries(settings).filter(
          ([, v]) => v !== null && v !== undefined,
        ),
      ),
    } as Settings,
    nav: (header.links ?? demo.nav) as MenuLink[],
    footer: (footer.columns ?? []) as typeof demo.footer,
    theme: {
      primary: theme.primary || '',
      accent: theme.accent || '',
      background: theme.background || '',
      text: theme.text || '',
    },
    announcement: announcement as typeof demo.announcement,
  }
}

export async function getEntries(
  collection: Entity,
  query = '',
): Promise<Entry[]> {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  if (!cmsEnabled)
    return listDemos[collection].filter(
      (item) => !query || item.name.toLowerCase().includes(query.toLowerCase()),
    )
  const where: Where[] = []
  if (collection === 'guides') where.push(valid)
  if (query) where.push({ name: { contains: query } })
  const result = await (
    await cms()
  ).find({
    collection,
    where: { and: where },
    pagination: false,
    depth: 1,
    sort:
      collection === 'categories'
        ? 'order'
        : collection === 'guides'
          ? '-publishedAt'
          : 'name',
  })
  return result.docs as unknown as Entry[]
}

export async function getEntry(
  collection: Entity,
  slug: string,
): Promise<Entry | undefined> {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  if (!cmsEnabled) return listDemos[collection].find((x) => x.slug === slug)
  const result = await (
    await cms()
  ).find({
    collection,
    where: {
      and: [
        { slug: { equals: slug } },
        ...(collection === 'guides' ? [valid] : []),
      ],
    },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] as unknown as Entry | undefined
}

export async function getPage(slug: string): Promise<SitePage | undefined> {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  if (!cmsEnabled) {
    if (slug === 'home')
      return { title: 'JCB & earthmoving spare parts', layout: homeBlocks }
    const data = pageContent[slug]
    return data && { title: data.title, description: data.body }
  }
  const result = await (
    await cms()
  ).find({
    collection: 'pages',
    where: { and: [valid, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] as unknown as SitePage | undefined
}

export type ProductQuery = {
  q?: string
  category?: string | number | (string | number)[]
  machine?: string | number | number[]
  brand?: string | number | number[]
  availability?: string | string[]
  sort?: string
  page?: number
  limit?: number
  featured?: boolean
  ids?: (string | number)[]
}
export async function getProducts(filters: ProductQuery = {}) {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  const {
    q,
    category,
    machine,
    brand,
    availability,
    sort,
    page = 1,
    limit = 12,
    featured,
    ids,
  } = filters
  const sortKey =
    sort === 'name-desc'
      ? '-name'
      : sort === 'recent'
        ? '-createdAt'
        : sort === 'part'
          ? 'partNumber'
          : 'name'
  const part = normalizePart(q || '')
  const categoryIds = (Array.isArray(category) ? category : [category])
    .map(Number)
    .filter((id) => Number.isSafeInteger(id) && id > 0)
  const machineIds = (Array.isArray(machine) ? machine : [machine])
    .map(Number)
    .filter((id) => Number.isSafeInteger(id) && id > 0)
  const brandIds = (Array.isArray(brand) ? brand : [brand])
    .map(Number)
    .filter((id) => Number.isSafeInteger(id) && id > 0)
  const statuses = Array.isArray(availability)
    ? availability
    : availability
      ? [availability]
      : []
  if (!cmsEnabled) {
    const docs = demoProducts.filter(
      (p) =>
        (!q ||
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          (part && p.partNumberSearch.includes(part)) ||
          p.compatibleMachines.some((m) =>
            m.name.toLowerCase().includes(q.toLowerCase()),
          ) ||
          p.brands.some((m) =>
            m.name.toLowerCase().includes(q.toLowerCase()),
          )) &&
        (!categoryIds.length || categoryIds.includes(p.category.id)) &&
        (!brandIds.length || p.brands.some((m) => brandIds.includes(m.id))) &&
        (!machineIds.length ||
          p.compatibleMachines.some((m) => machineIds.includes(m.id))) &&
        (!statuses.length || statuses.includes(p.availability)) &&
        (!featured || p.featured) &&
        (!ids || ids.map(Number).includes(p.id)),
    )
    docs.sort((a, b) =>
      sortKey === '-createdAt'
        ? b.id - a.id
        : sortKey === 'partNumber'
          ? a.partNumber.localeCompare(b.partNumber)
          : a.name.localeCompare(b.name) * (sortKey === '-name' ? -1 : 1),
    )
    return {
      docs: docs.slice((page - 1) * limit, page * limit) as Product[],
      totalDocs: docs.length,
      totalPages: Math.ceil(docs.length / limit),
    }
  }
  const instance = await cms()
  const and: Where[] = [valid]
  if (q) {
    const [brands, machines] = await Promise.all(
      (['brands', 'machines'] as const).map((collection) =>
        instance.find({
          collection,
          where: { name: { contains: q } },
          limit: 20,
          depth: 0,
        }),
      ),
    )
    and.push({
      or: [
        { name: { contains: q } },
        ...(part ? [{ partNumberSearch: { contains: part } }] : []),
        ...(brands.docs.length
          ? [{ brands: { in: brands.docs.map((d) => d.id) } }]
          : []),
        ...(machines.docs.length
          ? [{ compatibleMachines: { in: machines.docs.map((d) => d.id) } }]
          : []),
      ],
    })
  }
  if (categoryIds.length) and.push({ category: { in: categoryIds } })
  if (machineIds.length) and.push({ compatibleMachines: { in: machineIds } })
  if (brandIds.length) and.push({ brands: { in: brandIds } })
  if (statuses.length) and.push({ availability: { in: statuses } })
  if (featured) and.push({ featured: { equals: true } })
  if (ids) and.push({ id: { in: ids } })
  const result = await instance.find({
    collection: 'products',
    where: { and },
    depth: 2,
    limit,
    page,
    sort: sortKey,
  })
  return { ...result, docs: result.docs as unknown as Product[] }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  'use cache'
  cacheTag('catalog')
  cacheLife('hours')
  if (!cmsEnabled) return demoProducts.find((x) => x.slug === slug)
  const result = await (
    await cms()
  ).find({
    collection: 'products',
    where: { and: [valid, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] as unknown as Product | undefined
}

export async function dashboardCounts() {
  const instance = await cms()
  const where = { status: { equals: 'New' } }
  const [inquiries, rfqs] = await Promise.all([
    instance.count({ collection: 'inquiries', where }),
    instance.count({ collection: 'rfqs', where }),
  ])
  return { inquiries: inquiries.totalDocs, rfqs: rfqs.totalDocs }
}
export async function draftPage(slug: string, headers: Headers) {
  const instance = await cms()
  const { user } = await instance.auth({ headers })
  if (!user) return
  const result = await instance.find({
    collection: 'pages',
    draft: true,
    where: { slug: { equals: slug } },
    overrideAccess: false,
    user,
    depth: 2,
    limit: 1,
  })
  return result.docs[0] as unknown as SitePage | undefined
}

export async function search(
  q: string,
  limit = 12,
  machine?: string,
  sort?: string,
) {
  if (!q && !machine)
    return {
      products: [] as Product[],
      categories: [] as Entry[],
      machines: [] as Entry[],
      guides: [] as Entry[],
    }
  const [direct, categories, machines, guides] = await Promise.all([
    getProducts({ q, limit, machine, sort }),
    q ? getEntries('categories', q) : [],
    q ? getEntries('machines', q) : [],
    q ? getEntries('guides', q) : [],
  ])
  let products = direct.docs
  if (!products.length && categories.length) {
    products = (
      await getProducts({
        category: categories.map((c) => c.id),
        limit,
        machine,
        sort,
      })
    ).docs
  } else if (!products.length && q && q.length > 3 && /s$/i.test(q)) {
    products = (await getProducts({ q: q.slice(0, -1), limit, machine, sort }))
      .docs
  }
  return { products, categories, machines, guides }
}
