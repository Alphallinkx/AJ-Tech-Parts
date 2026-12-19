import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  ClipboardList,
  Search as SearchIcon,
  SlidersHorizontal,
} from 'lucide-react'
import { Blocks, Lexical } from '@/components/blocks'
import {
  ChatLink,
  Crumbs,
  EntryCard,
  PartImage,
  PartSearch,
  ProductGrid,
} from '@/components/catalog'
import {
  CatalogGuidance,
  FacilityGuidance,
} from '@/components/catalog-guidance'
import { CopyAction, Gallery } from '@/components/gallery'
import {
  getEntries,
  getEntry,
  getPage,
  getProduct,
  getProducts,
  getSite,
  mediaAlt,
  mediaUrl,
  search,
  siteUrl,
  type Entry,
  type Media,
  type Product,
  type Settings,
} from '@/lib/payload'
import { whatsapp } from '@/lib/whatsapp'
import { normalizePart } from '@/lib/demo'
import { guideChecklists } from '@/lib/guide-checklists'

export type Query = Record<string, string | string[] | undefined>
type Props = {
  params: Promise<{ path?: string[] }>
  searchParams: Promise<Query>
}
type Crumb = { title: string; href?: string }
const collections = {
  parts: 'categories',
  brands: 'brands',
  machines: 'machines',
  export: 'destinations',
  resources: 'guides',
} as const
const parents = {
  parts: ['Parts catalog', '/products'],
  brands: ['Brands', '/brands'],
  machines: ['Machines', '/machines'],
  export: ['Export', '/export'],
  resources: ['Technical guides', '/resources'],
  products: ['Parts catalog', '/products'],
} as const
const overview = {
  products: ['categories', '/parts'],
  brands: ['brands', '/brands'],
  machines: ['machines', '/machines'],
  export: ['destinations', '/export'],
  resources: ['guides', '/resources'],
} as const
export function value(query: Query, key: string) {
  const v = query[key]
  return typeof v === 'string' ? v.trim().slice(0, 100) : ''
}

export async function generateStaticParams() {
  const parts = (await getProducts({ featured: true, limit: 50 })).docs
  return [{ path: [] }, ...parts.map((p) => ({ path: ['products', p.slug] }))]
}
export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const path = (await params).path || []
  const [root, slug] = path
  const canonical = '/' + path.join('/')
  if (root === 'search')
    return {
      title: 'Catalog search',
      robots: { index: false, follow: true },
      alternates: { canonical },
    }
  const data = await getDocument(root, slug)
  if (!data || path.length > 2) return {}
  const title = data.seo?.title || ('name' in data ? data.name : data.title)
  const description =
    data.seo?.description ||
    ('shortDescription' in data && data.shortDescription) ||
    (typeof data.description === 'string' ? data.description : undefined) ||
    (!root && 'layout' in data
      ? data.layout?.find((block) => block.blockType === 'searchHero')?.body
      : undefined) ||
    'Browse replacement parts for JCB and earthmoving machinery by part number, system or model.'
  const og =
    root === 'products' && slug
      ? '/api/og?part=' + encodeURIComponent(slug)
      : mediaUrl(data.seo?.image) ||
        ('image' in data ? mediaUrl(data.image) : undefined) ||
        '/logo.png'
  const query = root === 'parts' ? await searchParams : {}
  return {
    title,
    description,
    alternates: { canonical },
    ...(Object.keys(query).length
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: { title, description, url: canonical, images: [og] },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  }
}
function getDocument(root?: string, slug?: string) {
  if (!root) return getPage('home')
  if (!slug) return getPage(root)
  if (root === 'products') return getProduct(slug)
  if (Object.hasOwn(collections, root))
    return getEntry(collections[root as keyof typeof collections], slug)
}

export function Structured({
  items,
  extra,
}: {
  items: Crumb[]
  extra?: object
}) {
  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [{ title: 'Home', href: '/' }, ...items].map(
        (item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.title,
          ...(item.href ? { item: new URL(item.href, siteUrl).href } : {}),
        }),
      ),
    },
    ...(extra ? [extra] : []),
  ]
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        }).replace(/</g, '\\u003c'),
      }}
    />
  )
}
export function Intro({
  title,
  body,
  crumbs,
  actions,
  image,
  visual,
  emphasis,
}: {
  title: string
  body?: string
  crumbs: Crumb[]
  actions?: React.ReactNode
  image?: Media
  visual?: { image: Media; alt: string }
  emphasis?: string
}) {
  const heroClass = image
    ? 'page-intro image-intro'
    : visual
      ? 'page-intro split-intro'
      : 'page-intro'
  return (
    <section className={heroClass}>
      {image && (
        <div className="intro-photo" aria-hidden="true">
          <PartImage image={image} title="" sizes="100vw" />
        </div>
      )}
      <div className="wrap" data-enter>
        <div>
          <Crumbs items={crumbs} />
          <h1 tabIndex={-1}>
            {emphasis ? (
              <>
                {title.slice(0, -emphasis.length)}
                <span>{emphasis}</span>
              </>
            ) : (
              title
            )}
          </h1>
          {body && <p>{body}</p>}
          {actions && <div className="form-actions">{actions}</div>}
        </div>
        {visual && (
          <div className="intro-visual">
            <PartImage
              image={visual.image}
              title={visual.alt}
              priority
              sizes="(max-width: 680px) 100vw, 44vw"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default async function Page({ params, searchParams }: Props) {
  const [route, { settings }] = await Promise.all([params, getSite()])
  const [root, slug] = route.path || []
  if ((route.path?.length || 0) > 2) notFound()
  if (!root) {
    const page = await getPage('home')
    if (!page) notFound()
    return <Blocks blocks={page.layout || []} settings={settings} home />
  }
  if (!slug && root === 'search') {
    const query = await searchParams
    return (
      <SearchPage q={value(query, 'q')} machine={value(query, 'machine')} />
    )
  }
  if (root === 'products' && slug) {
    const product = await getProduct(slug)
    if (!product) notFound()
    return <ProductPage product={product} settings={settings} />
  }
  if (slug && Object.hasOwn(collections, root)) {
    const kind = root as keyof typeof collections
    const entry = await getEntry(collections[kind], slug)
    if (!entry) notFound()
    return (
      <EntryPage
        entry={entry}
        kind={kind}
        query={await searchParams}
        settings={settings}
      />
    )
  }
  if (slug) notFound()
  const page = await getPage(root)
  if (!page) notFound()
  const crumbs = [{ title: page.title }]
  return (
    <>
      <Intro
        title={page.title}
        body={page.description}
        crumbs={crumbs}
        image={
          root === 'export'
            ? undefined
            : page.seo?.image ||
              (root === 'export-process'
                ? '/images/export-shipment.webp'
                : '/images/warehouse.webp')
        }
        visual={
          root === 'export'
            ? {
                image: '/images/export-shipment.webp',
                alt: 'Illustrative export shipment with packed machine components',
              }
            : undefined
        }
        emphasis={
          root === 'export' && page.title.endsWith('Shipped Worldwide')
            ? 'Shipped Worldwide'
            : undefined
        }
        actions={
          root === 'export' && (
            <>
              <Link href="/rfq" className="button primary">
                Get Export Quote <ArrowUpRight size={17} />
              </Link>
              <ChatLink
                href={whatsapp(settings.whatsapp, settings.generalTemplate)}
              >
                WhatsApp Export Desk
              </ChatLink>
            </>
          )
        }
      />
      {page.layout?.length ? (
        <Blocks blocks={page.layout} settings={settings} />
      ) : null}
      {Object.hasOwn(overview, root) && (
        <Overview kind={root as keyof typeof overview} settings={settings} />
      )}
      {root === 'about' && <FacilityGuidance />}
      {!page.layout?.length && root === 'export-process' && (
        <Blocks
          settings={settings}
          blocks={[
            { blockType: 'steps', title: 'From parts list to dispatch' },
          ]}
        />
      )}
      <Structured items={crumbs} />
    </>
  )
}

async function Overview({
  kind,
  settings,
}: {
  kind: keyof typeof overview
  settings: Settings
}) {
  const [collection, prefix] = overview[kind]
  const entries = await getEntries(collection)
  const counts =
    kind === 'products'
      ? await Promise.all(
          entries.map((entry) => getProducts({ category: entry.id, limit: 1 })),
        )
      : []
  return (
    <div className="page-body">
      <div className="wrap">
        {kind === 'products' && <PartSearch />}
        {kind === 'brands' && <h2>Trusted Manufacturers</h2>}
        {kind === 'export' && <h2>Export Regions</h2>}
        {kind === 'resources' && entries[0] && (
          <article className="featured-guide">
            <div className="facility-photo">
              <PartImage image={entries[0].image} title={entries[0].name} />
            </div>
            <div>
              <p className="eyebrow">Featured guide</p>
              <h2>{entries[0].name}</h2>
              <p>{entries[0].description}</p>
              <Link
                className="button primary"
                href={prefix + '/' + entries[0].slug}
              >
                Read the guide <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        )}
        {entries.length ? (
          <div className={'tile-grid overview-grid overview-' + kind}>
            {entries.map((entry, i) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                prefix={prefix}
                count={counts[i]?.totalDocs}
                compact={kind === 'products'}
              />
            ))}
          </div>
        ) : (
          <p className="empty">No entries available yet.</p>
        )}
        {(kind === 'brands' || kind === 'machines' || kind === 'export') && (
          <CatalogGuidance kind={kind} settings={settings} />
        )}
      </div>
    </div>
  )
}

async function EntryPage({
  entry,
  kind,
  query,
  settings,
}: {
  entry: Entry
  kind: keyof typeof collections
  query: Query
  settings: Settings
}) {
  const [title, href] = parents[kind]
  const crumbs = [{ title, href }, { title: entry.name }]
  const model = kind === 'machines'
  const chat = whatsapp(
    settings.whatsapp,
    model ? settings.machineTemplate : settings.generalTemplate,
    { machineName: entry.name },
  )
  const filter = kind === 'parts' || model || kind === 'brands'
  const availability = value(query, 'availability')
  const sort = value(query, 'sort')
  const q = value(query, 'q')
  const machine = value(query, 'machine')
  const brand = value(query, 'brand')
  const page = Math.max(
    1,
    Math.min(1000, parseInt(value(query, 'page'), 10) || 1),
  )
  const [products, machines, brands, categories] = await Promise.all([
    filter
      ? getProducts({
          category: kind === 'parts' ? entry.id : undefined,
          brand: kind === 'brands' ? entry.id : brand,
          machine: model ? entry.id : machine,
          q,
          availability,
          sort,
          page,
        })
      : undefined,
    kind === 'parts' ? getEntries('machines') : [],
    kind === 'parts' ? getEntries('brands') : [],
    getEntries('categories'),
  ])
  const counts =
    model || kind === 'brands'
      ? await Promise.all(
          categories.map((category) =>
            getProducts({
              category: category.id,
              machine: model ? entry.id : undefined,
              brand: kind === 'brands' ? entry.id : undefined,
              limit: 1,
            }),
          ),
        )
      : []
  const extra =
    kind === 'resources'
      ? {
          '@type': 'Article',
          headline: entry.name,
          description: entry.description,
          datePublished: entry.publishedAt,
          author: {
            '@type': 'Organization',
            name: entry.author || settings.company,
          },
        }
      : entry.faq?.length
        ? {
            '@type': 'FAQPage',
            mainEntity: entry.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          }
        : undefined
  return (
    <>
      <Intro
        title={entry.name}
        body={entry.description}
        crumbs={crumbs}
        image={
          entry.image ||
          entry.seo?.image ||
          (kind === 'export'
            ? '/images/export-shipment.webp'
            : kind === 'resources'
              ? '/images/part-3.webp'
              : model
                ? '/images/backhoe.webp'
                : '/images/warehouse.webp')
        }
        actions={
          kind !== 'resources' && (
            <>
              <Link
                className="button primary"
                href={
                  model
                    ? '/rfq?machine=' + encodeURIComponent(entry.name)
                    : '/rfq'
                }
              >
                Request a Quote <ArrowUpRight size={17} />
              </Link>
              {chat.startsWith('https:') && (
                <ChatLink href={chat}>Ask on WhatsApp</ChatLink>
              )}
            </>
          )
        }
      />
      {kind === 'parts' && (
        <div className="category-rail">
          <nav
            className="wrap catalog-chips"
            aria-label="Browse part categories"
          >
            <Link href="/products">All categories</Link>
            <Link
              href={'/parts/' + entry.slug}
              className="chip-active"
              aria-current="page"
            >
              {entry.name}
            </Link>
            {categories
              .filter((category) => category.id !== entry.id)
              .slice(0, 6)
              .map((category) => (
                <Link key={category.id} href={'/parts/' + category.slug}>
                  {category.name}
                </Link>
              ))}
          </nav>
        </div>
      )}
      <div className="page-body">
        <div className="wrap">
          {entry.variants?.length ? (
            <section>
              <h2>Identify your variant</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Year range</th>
                    <th>Engine</th>
                    <th>Pump</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {entry.variants.map((v, i) => (
                    <tr key={i}>
                      <td>{v.years}</td>
                      <td>{v.engine}</td>
                      <td>{v.pump}</td>
                      <td>{v.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ) : null}
          {products && (
            <section
              className={
                kind === 'parts'
                  ? 'catalog-list catalog-with-sidebar'
                  : 'catalog-list'
              }
            >
              {kind === 'parts' && (
                <form
                  className="filters catalog-sidebar"
                  aria-label="Filter products"
                >
                  <h2>
                    <SlidersHorizontal size={19} /> Filter products
                  </h2>
                  <label>
                    Search category
                    <input
                      name="q"
                      defaultValue={q}
                      placeholder="Part number or name"
                    />
                  </label>
                  <label>
                    Machine
                    <select name="machine" defaultValue={machine}>
                      <option value="">All machines</option>
                      {machines.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {entry.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Brand
                    <select name="brand" defaultValue={brand}>
                      <option value="">All brands</option>
                      {brands.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {entry.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Availability
                    <select name="availability" defaultValue={availability}>
                      <option value="">Any availability</option>
                      {['In stock', 'On request', 'Out of stock'].map(
                        (item) => (
                          <option key={item}>{item}</option>
                        ),
                      )}
                    </select>
                  </label>
                  <label>
                    Sort
                    <select name="sort" defaultValue={sort}>
                      <option value="">Name A–Z</option>
                      <option value="name-desc">Name Z–A</option>
                      <option value="recent">Newest</option>
                    </select>
                  </label>
                  <button className="button primary">Apply filters</button>
                  {(q || machine || brand || availability || sort) && (
                    <Link
                      className="button outline"
                      href={'/parts/' + entry.slug}
                    >
                      Clear filters
                    </Link>
                  )}
                </form>
              )}
              <div className="catalog-results">
                <p className="list-count">
                  {products.totalDocs}{' '}
                  {products.totalDocs === 1 ? 'part' : 'parts'}
                </p>
                <ProductGrid products={products.docs} />
                {products.totalPages > 1 && (
                  <nav className="pagination" aria-label="Catalog pages">
                    {[page - 1, page, page + 1]
                      .filter((n) => n > 0 && n <= products.totalPages)
                      .map((n) => {
                        const args = new URLSearchParams(
                          Object.entries({
                            q,
                            machine,
                            brand,
                            availability,
                            sort,
                          }).filter(([, v]) => v),
                        )
                        args.set('page', String(n))
                        return (
                          <Link
                            key={n}
                            aria-current={n === page ? 'page' : undefined}
                            href={'?' + args.toString()}
                          >
                            {n}
                          </Link>
                        )
                      })}
                  </nav>
                )}
              </div>
            </section>
          )}
          {counts.some((c) => c.totalDocs > 0) && (
            <section className="related">
              <h2>Parts by system</h2>
              <div className="tile-grid">
                {categories.map(
                  (category, i) =>
                    counts[i].totalDocs > 0 && (
                      <EntryCard
                        key={category.id}
                        entry={category}
                        count={counts[i].totalDocs}
                        prefix="/parts"
                        query={new URLSearchParams({
                          [model ? 'machine' : 'brand']: String(entry.id),
                        }).toString()}
                      />
                    ),
                )}
              </div>
            </section>
          )}
          {entry.faq?.length ? (
            <section className="details">
              <h2>Fitment questions</h2>
              {entry.faq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </section>
          ) : null}
          {kind === 'export' && (
            <>
              <table className="table">
                <thead>
                  <tr>
                    <th>Port</th>
                    <th>Sea freight</th>
                    <th>Air freight</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{entry.ports}</td>
                    <td>{entry.sea}</td>
                    <td>{entry.air}</td>
                  </tr>
                </tbody>
              </table>
              <div className="form-actions">
                <Link className="text-link" href="/export-process">
                  See the shipping process <ArrowUpRight size={17} />
                </Link>
              </div>
            </>
          )}
          {kind === 'resources' && (
            <p className="list-count">
              {typeof entry.category === 'string'
                ? entry.category
                : entry.category?.name}{' '}
              ·{' '}
              {Math.max(
                1,
                Math.ceil(
                  JSON.stringify(
                    entry.content || entry.description || '',
                  ).split(/\s+/).length / 220,
                ),
              )}{' '}
              min read
            </p>
          )}
          <div className="prose">
            <Lexical content={entry.content} />
            {kind === 'resources' && guideChecklists[entry.slug] && (
              <section>
                <h2>What to include in your enquiry</h2>
                <ol>
                  {guideChecklists[entry.slug].map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <Link href="/rfq" className="button primary">
                  Send your parts list
                </Link>
              </section>
            )}
          </div>
          {kind === 'resources' && <RelatedGuides slug={entry.slug} />}
        </div>
      </div>
      <Structured items={crumbs} extra={extra} />
    </>
  )
}
async function RelatedGuides({ slug }: { slug: string }) {
  const guides = (await getEntries('guides'))
    .filter((item) => item.slug !== slug)
    .slice(0, 3)
  return guides.length ? (
    <section className="related">
      <h2>Related guides</h2>
      <div className="tile-grid">
        {guides.map((item) => (
          <EntryCard key={item.id} entry={item} prefix="/resources" />
        ))}
      </div>
    </section>
  ) : null
}

async function ProductPage({
  product,
  settings,
}: {
  product: Product
  settings: Settings
}) {
  const category =
    typeof product.category === 'object' ? product.category : undefined
  const url = new URL('/products/' + product.slug, siteUrl).href
  const chat = whatsapp(settings.whatsapp, settings.productTemplate, {
    productName: product.name,
    partNumber: product.partNumber,
    url,
  })
  const [related, fitted] = await Promise.all([
    category ? getProducts({ category: category.id, limit: 5 }) : undefined,
    product.compatibleMachines?.[0]
      ? getProducts({ machine: product.compatibleMachines[0].id, limit: 5 })
      : undefined,
  ])
  const recommended = [
    ...(product.relatedProducts || []),
    ...(related?.docs || []),
    ...(fitted?.docs || []),
  ]
  const recommendations = [
    ...new Map(
      recommended
        .filter((p) => p.slug && p.id !== product.id)
        .map((p) => [p.id, p]),
    ).values(),
  ].slice(0, 3)
  const photos =
    product.images?.flatMap(({ image }) => {
      const src = mediaUrl(image)
      return src ? [{ src, alt: mediaAlt(image, product.name) }] : []
    }) || []
  const crumbs = [
    { title: 'Parts catalog', href: '/products' },
    ...(category
      ? [{ title: category.name, href: '/parts/' + category.slug }]
      : []),
    { title: product.name },
  ]
  const meta = [
    ['Availability', product.availability],
    ['Condition', product.condition],
    ['MOQ', product.moq],
    ['Brand', product.brands?.map((b) => b.name).join(', ')],
    ['HSN', product.hsnCode],
    [
      'Cross-references',
      product.crossReferenceNumbers?.map((n) => n.number).join(', '),
    ],
  ].filter(([, v]) => v)
  return (
    <div className="page-body product-detail">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <div className="detail-layout">
          <Gallery slug={product.slug} photos={photos} />
          <div className="detail-copy">
            {category && (
              <Link href={'/parts/' + category.slug} className="eyebrow">
                <i />
                {category.name}
              </Link>
            )}
            <h1 tabIndex={-1}>{product.name}</h1>
            <div className="detail-reference">
              {product.partNumber}
              <CopyAction value={product.partNumber} />
            </div>
            <p>{product.shortDescription}</p>
            <dl className="detail-meta">
              {meta.map(([label, v]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="product-actions">
              <ChatLink href={chat}>Inquire on WhatsApp</ChatLink>
              <Link
                className="button outline"
                href={'/rfq?part=' + encodeURIComponent(product.partNumber)}
              >
                Add to RFQ
              </Link>
              <CopyAction value={url} share />
            </div>
          </div>
        </div>
        <div className="detail-lower">
          <section
            className="details product-specs"
            aria-label="Technical specifications"
          >
            <h2>Technical Specifications</h2>
            <details open>
              <summary>Description</summary>
              {product.description ? (
                <Lexical content={product.description} />
              ) : (
                <p>{product.shortDescription}</p>
              )}
            </details>
            <details open>
              <summary>Part specifications</summary>
              <table className="table">
                <tbody>
                  {[
                    ...(product.specifications || []),
                    ...[
                      ['Dimensions', product.dimensions],
                      ['Weight', product.weight],
                      ['Material', product.material],
                    ].flatMap(([label, value]) =>
                      label && value ? [{ label, value }] : [],
                    ),
                  ].map((spec, i) => (
                    <tr key={i}>
                      <th scope="row">{spec.label}</th>
                      <td>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
            <details>
              <summary>Compatible machines</summary>
              <div className="chips">
                {product.compatibleMachines
                  ?.filter((m) => m.slug)
                  .map((m) => (
                    <Link href={'/machines/' + m.slug} key={m.id}>
                      {m.name}
                    </Link>
                  ))}
              </div>
            </details>
            <details>
              <summary>Shipping and packaging</summary>
              <p>
                {product.shipping ||
                  'Packing dimensions and freight are confirmed with your quote.'}
              </p>
            </details>
          </section>
          <aside className="detail-help">
            <div className="support-card">
              <CircleHelp size={24} />
              <h3>Not sure it fits?</h3>
              <p>
                Send your machine model and serial number to confirm
                compatibility.
              </p>
              <ChatLink href={chat}>Check on WhatsApp</ChatLink>
            </div>
            <div className="support-card">
              <ClipboardList size={24} />
              <h3>Ordering in bulk?</h3>
              <p>Send your quantities and part numbers in one request.</p>
              <Link
                className="button outline"
                href={'/rfq?part=' + encodeURIComponent(product.partNumber)}
              >
                Request a quote
              </Link>
            </div>
          </aside>
        </div>
        {recommendations.length > 0 && (
          <section className="related">
            <h2>Related parts</h2>
            <ProductGrid products={recommendations} />
          </section>
        )}
      </div>
      <div className="mobile-product">
        <ChatLink href={chat}>Inquire on WhatsApp</ChatLink>
      </div>
      <Structured
        items={crumbs}
        extra={{
          '@type': 'Product',
          name: product.name,
          sku: product.partNumber,
          mpn: product.partNumber,
          url,
          description: product.shortDescription,
          image: photos.map((p) => new URL(p.src, siteUrl).href),
          brand: product.brands?.[0] && {
            '@type': 'Brand',
            name: product.brands[0].name,
          },
        }}
      />
    </div>
  )
}

async function SearchPage({ q, machine }: { q: string; machine: string }) {
  const [results, machines] = await Promise.all([
    search(q, 36, machine),
    getEntries('machines'),
  ])
  const selected = machines.find((item) => String(item.id) === machine)
  const term = q || selected?.name
  const total = Object.values(results).reduce(
    (sum, items) => sum + items.length,
    0,
  )
  const exact = q
    ? results.products.find(
        (product) => normalizePart(product.partNumber) === normalizePart(q),
      )
    : undefined
  const products = results.products.filter(
    (product) => product.id !== exact?.id,
  )
  const crumbs = [{ title: 'Catalog search' }]
  const groups = [
    ['categories', 'Matching categories', '/parts'],
    ['machines', 'Machines', '/machines'],
    ['guides', 'Related guides', '/resources'],
  ] as const
  return (
    <>
      <section className="search-intro">
        <div className="wrap">
          <Crumbs items={crumbs} />
          <PartSearch q={q} machines={machines} machine={machine} />
          <h1 tabIndex={-1}>
            {term
              ? total > 0
                ? `${total} ${total === 1 ? 'result' : 'results'} for “${term}”`
                : `No results for “${term}”`
              : 'Search the parts catalog'}
          </h1>
        </div>
      </section>
      <div className="page-body">
        <div className="wrap">
          {total > 0 && (
            <nav
              className="catalog-chips search-tabs"
              aria-label="Search results sections"
            >
              {results.products.length > 0 && (
                <a href="#search-products">
                  Products ({results.products.length})
                </a>
              )}
              {groups.map(
                ([key, label]) =>
                  results[key].length > 0 && (
                    <a href={'#search-' + key} key={key}>
                      {label} ({results[key].length})
                    </a>
                  ),
              )}
            </nav>
          )}
          {term && !total && (
            <div className="search-empty">
              <SearchIcon size={34} />
              <h2>Check the part reference</h2>
              <p>
                Try the complete part number, part name or a different machine.
              </p>
              <Link className="button outline" href="/contact">
                Ask the parts desk
              </Link>
            </div>
          )}
          {results.products.length > 0 && (
            <section id="search-products" className="search-group">
              {exact && (
                <article className="exact-result">
                  <div className="exact-image">
                    <PartImage
                      image={exact.images?.[0]?.image}
                      title={exact.name}
                    />
                  </div>
                  <div>
                    <p className="eyebrow">Exact part-number match</p>
                    <h2>
                      <Link href={'/products/' + exact.slug}>{exact.name}</Link>
                    </h2>
                    <p className="mono tile-reference">PN {exact.partNumber}</p>
                    <p>{exact.shortDescription}</p>
                  </div>
                  <Link
                    className="button primary"
                    href={'/products/' + exact.slug}
                  >
                    Specs &amp; Details <ArrowRight size={17} />
                  </Link>
                </article>
              )}
              {products.length > 0 && (
                <>
                  <h2>Products</h2>
                  <ProductGrid products={products} />
                </>
              )}
            </section>
          )}
          {groups.map(
            ([key, label, prefix]) =>
              results[key].length > 0 && (
                <section
                  key={key}
                  id={'search-' + key}
                  className="search-group"
                >
                  <h2>{label}</h2>
                  <div className="tile-grid">
                    {results[key].map((entry) => (
                      <EntryCard
                        key={entry.id}
                        entry={entry}
                        prefix={prefix}
                        compact={key === 'categories'}
                      />
                    ))}
                  </div>
                </section>
              ),
          )}
        </div>
      </div>
      <Structured items={crumbs} />
    </>
  )
}
