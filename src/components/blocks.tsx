import Link from 'next/link'
import Image from 'next/image'
import {
  FileText,
  Settings2,
  ArrowUpRight,
  Camera,
  CircleCheck,
  Search,
  ClipboardList,
  PackageCheck,
  Truck,
} from 'lucide-react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  getEntries,
  getProducts,
  relationId,
  mediaUrl,
  type PageBlock,
  type Settings,
} from '@/lib/payload'
import { normalizePart } from '@/lib/demo'
import { whatsapp } from '@/lib/whatsapp'
import {
  ChatLink,
  EntryCard,
  PartImage,
  PartSearch,
  ProductGrid,
} from './catalog'

const headings: Record<string, [string, string]> = {
  categoryGrid: ['categories', '/parts'],
  machineGrid: ['machines', '/machines'],
  guidesTeaser: ['guides', '/resources'],
  exportNetwork: ['destinations', '/export'],
}
const sectionLinks: Record<string, [string, string]> = {
  productGrid: ['View catalog', '/products'],
  categoryGrid: ['All categories', '/products'],
  machineGrid: ['All machines', '/machines'],
  guidesTeaser: ['All guides', '/resources'],
  exportNetwork: ['Shipping process', '/export-process'],
}
const steps = [
  ['Search', 'Find a part number or machine model.', Search],
  ['Inquire', 'Send your references, quantities or a photo.', Camera],
  ['Quote', 'Confirm fitment, pricing and shipping.', ClipboardList],
  ['Dispatch', 'Approve the order for packing and dispatch.', PackageCheck],
] as const

export function Lexical({ content }: { content: unknown }) {
  if (!content || typeof content !== 'object' || !('root' in content))
    return null
  return <RichText data={content as SerializedEditorState} />
}

export async function Hero({
  block,
  settings,
  isHome,
}: {
  block: PageBlock
  settings: Settings
  isHome?: boolean
}) {
  const image = mediaUrl(block.image) || '/images/hero.webp'
  const hasSearch = block.blockType === 'searchHero'
  const [quick, machines] = hasSearch
    ? await Promise.all([
        getProducts({ featured: true, limit: 6 }).then((result) => result.docs),
        getEntries('machines'),
      ])
    : [[], []]
  const photo = whatsapp(settings.whatsapp, settings.photoTemplate)
  const chat = whatsapp(settings.whatsapp, settings.generalTemplate)
  const Heading = isHome ? 'h1' : 'h2'
  return (
    <>
      <section
        className={hasSearch ? 'hero hero-with-search' : 'hero'}
        data-enter
        id={block.anchor}
      >
        {image === '/images/hero.webp' ||
        image === '/api/media/file/hero.webp' ? (
          <picture>
            <source
              media="(max-width: 680px)"
              srcSet="/images/hero-mobile.avif"
              type="image/avif"
            />
            <source
              media="(max-width: 1120px)"
              srcSet="/images/hero-tablet.avif"
              type="image/avif"
            />
            <source srcSet="/images/hero-desktop.avif" type="image/avif" />
            <Image
              src="/images/hero.webp"
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              unoptimized
              className="hero-photo"
            />
          </picture>
        ) : (
          <Image
            src={image}
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            unoptimized={/^https?:\/\//.test(image)}
            className="hero-photo"
          />
        )}
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            {block.eyebrow && (
              <div className="eyebrow">
                <i />
                {block.eyebrow}
              </div>
            )}
            <Heading tabIndex={-1}>
              {block.title?.split('\n').map((line, i) => (
                <span key={i}>{line} </span>
              ))}
            </Heading>
            <p>{block.body}</p>
            <div className="hero-actions">
              <Link
                prefetch={false}
                className="button primary"
                href={block.href || '/rfq'}
              >
                <FileText size={18} />{' '}
                {block.linkLabel || 'Send Parts List for Quote'}
              </Link>
              <ChatLink href={chat}>WhatsApp Parts Desk</ChatLink>
            </div>
          </div>
        </div>
      </section>
      {hasSearch && (
        <section
          className="wrap hero-search"
          aria-labelledby="hero-search-title"
        >
          <div className="search-panel-head">
            <div className="search-panel-mark">
              <span>
                <Settings2 size={25} />
              </span>
              <strong>Find your part</strong>
            </div>
            <div>
              <h2 id="hero-search-title">Search Parts Catalog</h2>
              <p>By part number, product name or machine model</p>
            </div>
            <Link prefetch={false} className="button outline" href={photo}>
              <Camera size={17} /> Send a photo instead
            </Link>
          </div>
          <PartSearch machines={machines} />
          {quick.length > 0 && (
            <div className="trending">
              <strong>Fast-moving parts</strong>
              {quick.map((part) => (
                <Link
                  key={part.id}
                  prefetch={false}
                  href={'/products/' + part.slug}
                >
                  {part.partNumber} <span>{part.name}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  )
}
export async function Blocks({
  blocks,
  settings,
  home = false,
}: {
  blocks: PageBlock[]
  settings: Settings
  home?: boolean
}) {
  const enabled = blocks.filter((block) => !block.disabled)
  return (
    <>
      {enabled.map((block, i) => (
        <Block
          key={i}
          block={block}
          settings={settings}
          isHome={home && i === 0}
          home={home}
        />
      ))}
    </>
  )
}
async function Block({
  block,
  settings,
  isHome,
  home,
}: {
  block: PageBlock
  settings: Settings
  isHome: boolean
  home: boolean
}) {
  const {
    blockType,
    eyebrow,
    title,
    body,
    items,
    href,
    linkLabel,
    image,
    limit,
    background,
    padding,
    width,
    entrance,
    delay,
    anchor,
  } = block
  if (blockType === 'hero' || blockType === 'searchHero')
    return <Hero block={block} settings={settings} isHome={isHome} />
  if (blockType === 'quickLinks') {
    if (home && !items?.length && title === 'Popular searches') return null
    const parts = (await getProducts({ featured: true, limit: limit || 5 }))
      .docs
    return (
      <nav aria-label={title || 'Popular parts'} className="quick-links wrap">
        {(items?.length
          ? items
          : parts.map((p) => ({
              label: p.partNumber,
              href: '/search?q=' + normalizePart(p.partNumber),
            }))
        ).map((item, i) => (
          <Link
            key={i}
            prefetch={false}
            href={item.href || '/search?q=' + encodeURIComponent(item.label)}
          >
            {item.label}
            <ArrowUpRight size={15} />
          </Link>
        ))}
      </nav>
    )
  }
  if (blockType === 'marquee') {
    if (home && !items?.length && title === 'Machine coverage') return null
    const names =
      items?.map((item) => item.label) ||
      (await getEntries('machines')).map((m) => m.name)
    return (
      <section className="machine-strip" id={anchor || 'machine-coverage'}>
        <div className="wrap strip-inner">
          <span className="mono strip-label">
            <i /> {title}
          </span>
          <div className="marquee">
            <div className="marquee-track">
              {[...names, ...names].map((name, i) => (
                <span key={i} aria-hidden={i >= names.length}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }
  if (blockType === 'divider') return <hr className="wrap rule" id={anchor} />
  if (blockType === 'trustBadges')
    return (
      <div className="trust-band" id={anchor}>
        <div className="trust-row wrap">
          {items?.map((item) => (
            <span key={item.label}>
              <CircleCheck size={18} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    )
  const sectionLink = sectionLinks[blockType]
  const link = href || sectionLink?.[1]
  const label = linkLabel || sectionLink?.[0]
  let content: React.ReactNode
  const listing = headings[blockType]
  if (listing) {
    const [entity, prefix] = listing
    const docs = (
      await getEntries(
        entity as 'categories' | 'machines' | 'guides' | 'destinations',
      )
    ).slice(0, limit || 6)
    const counts =
      entity === 'categories'
        ? await Promise.all(
            docs.map((entry) => getProducts({ category: entry.id, limit: 1 })),
          )
        : []
    content = (
      <div className={'tile-grid entry-grid entry-grid-' + entity}>
        {docs.map((entry, i) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            prefix={prefix}
            compact={entity === 'categories'}
            count={counts[i]?.totalDocs}
          />
        ))}
      </div>
    )
  } else if (blockType === 'productGrid') {
    const selected = block.products
      ?.map(relationId)
      .filter((value): value is string | number => value !== undefined)
    const products = await getProducts({
      limit: limit || 6,
      featured: !block.source || block.source === 'Featured',
      category: relationId(block.category),
      machine: relationId(block.machine),
      ids: block.source === 'Manual' ? selected || [] : undefined,
    })
    const categories = (await getEntries('categories')).slice(0, 8)
    content = (
      <>
        {home && categories.length > 0 && (
          <nav
            className="catalog-chips"
            aria-label="Featured parts by category"
          >
            <Link href="/products" className="chip-active">
              All parts
            </Link>
            {categories.map((category) => (
              <Link key={category.id} href={'/parts/' + category.slug}>
                {category.name}
              </Link>
            ))}
          </nav>
        )}
        <ProductGrid products={products.docs} />
      </>
    )
  } else if (blockType === 'whatsAppPhotoCTA') {
    content = (
      <ChatLink href={whatsapp(settings.whatsapp, settings.photoTemplate)}>
        Send a photo on WhatsApp
      </ChatLink>
    )
  } else if (blockType === 'stats') {
    content = (
      <div className="stats">
        {items?.map((item) => (
          <div key={item.label}>
            <strong data-count>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    )
  } else if (blockType === 'faq') {
    content = (
      <div className="details">
        {items?.map((item) => (
          <details key={item.label}>
            <summary>{item.label}</summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
    )
  } else if (blockType === 'capabilities' || blockType === 'steps') {
    content = (
      <div className="steps">
        {(items?.length
          ? items.map((item) => [item.label, item.body || '', Truck] as const)
          : steps
        ).map(([label, text, Icon], i) => (
          <article key={label}>
            <Icon size={24} />
            <span className="mono">0{i + 1} /</span>
            <h3>{label}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    )
  } else if (blockType === 'certificates') {
    const certificates = await getEntries('certificates')
    content = (
      <div className="tile-grid">
        {certificates.map((item) => {
          const src = mediaUrl(item.image)
          return (
            src && (
              <a
                key={item.id}
                className="tile"
                target="_blank"
                rel="noreferrer"
                href={src}
              >
                <div className="tile-image">
                  <PartImage image={item.image} title={item.name} />
                </div>
                <div className="tile-content">{item.name}</div>
              </a>
            )
          )
        })}
      </div>
    )
  } else if (blockType === 'gallery') {
    content = (
      <div className="tile-grid">
        {items?.map((item) => (
          <div key={item.label} className="tile-image">
            <PartImage image={item.image} title={item.label} />
          </div>
        ))}
      </div>
    )
  } else if (blockType === 'richText') {
    content = <Lexical content={block.content} />
  } else if (image) {
    content = (
      <div className="editorial-photo">
        <PartImage image={image} title={title || settings.company} />
      </div>
    )
  }
  const defaultDark = ['whatsAppPhotoCTA', 'ctaBand'].includes(blockType)
  const theme = background?.toLowerCase() || (defaultDark ? 'black' : 'white')
  return (
    <section
      id={anchor}
      className={[
        'section',
        'section-' + theme,
        'padding-' + (padding || 'L'),
        block.hideOnMobile && 'hide-mobile',
        block.hideOnDesktop && 'hide-desktop',
        'block-' + blockType,
        blockType === 'whatsAppPhotoCTA' && 'photo-cta',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={
          'wrap section-inner ' + (width ? 'width-' + width.toLowerCase() : '')
        }
        data-reveal={entrance === 'None' ? undefined : entrance || 'Fade up'}
        data-delay={delay}
      >
        <div className="section-head">
          <div>
            {eyebrow && (
              <div className="eyebrow">
                <i />
                {eyebrow}
              </div>
            )}
            {title && <h2>{title}</h2>}
            {body && <p>{body}</p>}
          </div>
          {link && label && (
            <Link
              className={
                blockType === 'ctaBand' ? 'button primary' : 'text-link'
              }
              href={link}
            >
              {label} <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
        {content}
        {blockType === 'ctaBand' && (
          <ChatLink
            href={whatsapp(settings.whatsapp, settings.generalTemplate)}
          >
            WhatsApp Parts Desk
          </ChatLink>
        )}
      </div>
    </section>
  )
}
