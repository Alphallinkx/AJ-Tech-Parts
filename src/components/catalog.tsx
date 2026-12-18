import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Search,
  Settings2,
  Layers3,
  Wrench,
} from 'lucide-react'
import {
  getSite,
  siteUrl,
  mediaAlt,
  mediaUrl,
  type Entry,
  type Media,
  type Product,
} from '@/lib/payload'
import { whatsapp } from '@/lib/whatsapp'

export function PartImage({
  image,
  title,
  priority = false,
  sizes = '(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 32vw',
}: {
  image?: Media
  title: string
  priority?: boolean
  sizes?: string
}) {
  const src = mediaUrl(image)
  return src ? (
    <Image
      src={src}
      alt={mediaAlt(image, title)}
      fill
      sizes={sizes}
      preload={priority}
      unoptimized={/^https?:\/\//.test(src)}
    />
  ) : (
    <div className="image-placeholder" aria-label="Image pending" role="img" />
  )
}
export function ProductCard({
  product,
  inquiry,
}: {
  product: Product
  inquiry: string
}) {
  const href = '/products/' + product.slug
  return (
    <article className="tile product-tile">
      <Link
        href={href}
        className="tile-image"
        aria-label={'View ' + product.name}
      >
        <ViewTransition name={'part-' + product.slug}>
          <div className="tile-picture">
            <PartImage
              image={product.images?.[0]?.image}
              title={product.name}
            />
          </div>
        </ViewTransition>
        <ArrowUpRight className="tile-corner" size={22} />
      </Link>
      <div className="tile-content">
        <div className="tile-meta">
          <span className="mono tile-reference">PN {product.partNumber}</span>
          {typeof product.category === 'object' && (
            <span>{product.category.name}</span>
          )}
        </div>
        <h3>
          <Link prefetch={false} href={href}>
            {product.name}
          </Link>
        </h3>
        {product.compatibleMachines?.length ? (
          <p className="tile-note">
            Fits{' '}
            {product.compatibleMachines
              .map((machine) => machine.name)
              .join(' · ')}
          </p>
        ) : null}
        <div className="tile-actions">
          <Link prefetch={false} className="button outline" href={href}>
            Specs &amp; Details
          </Link>
          <Link prefetch={false} className="button chat" href={inquiry}>
            <MessageCircle size={15} />{' '}
            {inquiry === '/contact' ? 'Ask for Price' : 'WhatsApp Price'}
          </Link>
        </div>
      </div>
    </article>
  )
}
export function EntryCard({
  entry,
  prefix,
  count,
  query,
  compact = false,
}: {
  entry: Entry
  prefix: string
  count?: number
  query?: string
  compact?: boolean
}) {
  return (
    <Link
      prefetch={false}
      href={prefix + '/' + entry.slug + (query ? '?' + query : '')}
      className={
        'tile entry-tile entry-' +
        prefix.slice(1) +
        (compact ? ' entry-compact' : '')
      }
    >
      {!compact && (entry.image || entry.logo) && (
        <div className="tile-image">
          <PartImage image={entry.image || entry.logo} title={entry.name} />
        </div>
      )}
      <div className="tile-content">
        {compact && (
          <span className="entry-icon">
            <Settings2 size={22} />
          </span>
        )}
        {!compact && !entry.image && !entry.logo && (
          <span className="entry-icon">
            {prefix === '/brands' ? (
              <Layers3 size={22} />
            ) : (
              <Wrench size={22} />
            )}
          </span>
        )}
        <div>
          {count !== undefined && (
            <span className="mono tile-reference">
              {count} {count === 1 ? 'part' : 'parts'}
            </span>
          )}
          <h3>{entry.name}</h3>
          {prefix === '/export' && entry.ports && (
            <p className="tile-note">{entry.ports}</p>
          )}
          {prefix === '/export' && (entry.sea || entry.air) && (
            <p className="tile-note">
              {[
                entry.sea && 'Sea: ' + entry.sea,
                entry.air && 'Air: ' + entry.air,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </div>
        <ArrowUpRight size={22} />
      </div>
    </Link>
  )
}
export async function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length)
    return (
      <p className="empty">
        No parts match this selection. Check the reference or{' '}
        <Link prefetch={false} href="/rfq">
          request a quote
        </Link>
        .
      </p>
    )
  const { settings } = await getSite()
  return (
    <div className="tile-grid product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inquiry={whatsapp(settings.whatsapp, settings.productTemplate, {
            productName: product.name,
            partNumber: product.partNumber,
            url: new URL('/products/' + product.slug, siteUrl).href,
          })}
        />
      ))}
    </div>
  )
}
export function PartSearch({
  q,
  action = '/search',
  machines,
  machine,
  label = 'Search the catalog',
}: {
  q?: string
  action?: string
  label?: string
  machines?: Entry[]
  machine?: string
}) {
  return (
    <form className="part-search" action={action}>
      <Search size={21} />
      <input
        name="q"
        aria-label={label}
        placeholder="Enter part number or keyword"
        defaultValue={q}
        maxLength={100}
      />
      {!!machines?.length && (
        <select
          aria-label="Machine model"
          name="machine"
          defaultValue={machine || ''}
        >
          <option value="">All machines</option>
          {machines.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      )}
      <button type="submit">
        Search <ArrowRight size={17} />
      </button>
    </form>
  )
}
export function ChatLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link prefetch={false} href={href} className="button chat">
      <MessageCircle size={19} />
      {href === '/contact' ? 'Contact the parts desk' : children}
    </Link>
  )
}
export function Crumbs({
  items,
}: {
  items: { title: string; href?: string }[]
}) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <Link prefetch={false} href="/">
        Home
      </Link>
      {items.map((item, i) => (
        <span key={i}>
          <span aria-hidden="true">/</span>
          {item.href ? (
            <Link prefetch={false} href={item.href}>
              {item.title}
            </Link>
          ) : (
            <span aria-current="page">{item.title}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
