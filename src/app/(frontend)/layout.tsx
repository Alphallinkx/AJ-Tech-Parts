import Link from 'next/link'
import Image from 'next/image'
import localFont from 'next/font/local'
import {
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { Metadata } from 'next'
import { getEntries, getSite, mediaUrl, siteUrl } from '@/lib/payload'
import { whatsapp } from '@/lib/whatsapp'
import { Header } from '@/components/header'
import { SiteMotion } from '@/components/motion'
import '@/styles/globals.css'
import '@/styles/catalog-design.css'

const jakarta = localFont({
  src: '../../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  variable: '--font-display-loaded',
  display: 'swap',
  weight: '200 800',
})
const inter = localFont({
  src: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-body-loaded',
  display: 'swap',
  weight: '100 900',
})
const mono = localFont({
  src: '../../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-mono-loaded',
  display: 'swap',
  weight: '100 800',
  preload: false,
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSite()
  const title = settings.seo?.title || settings.company
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${settings.company}` },
    description:
      settings.seo?.description ||
      'Find replacement parts for JCB and earthmoving machinery by part number, category or machine model.',
    robots: process.env.DATABASE_URL
      ? undefined
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: settings.company,
      images: [mediaUrl(settings.seo?.image) || '/logo.png'],
    },
    twitter: { card: 'summary_large_image' },
    icons: { icon: '/icon.svg' },
    other: { 'page-type': 'product', 'site-kind': 'tech' },
  }
}

export default async function Layout({ children }: { children: ReactNode }) {
  const [
    { settings, nav, theme, footer, announcement },
    categories,
    machines,
    destinations,
  ] = await Promise.all([
    getSite(),
    getEntries('categories'),
    getEntries('machines'),
    getEntries('destinations'),
  ])
  const chat = whatsapp(settings.whatsapp, settings.generalTemplate)
  const logo = mediaUrl(settings.logo)
  const themeStyle = Object.fromEntries(
    Object.entries({
      '--color-ink': theme.primary,
      '--color-red': theme.accent,
      '--color-paper': theme.background,
      '--color-text': theme.text,
    }).filter(([, v]) => v),
  ) as CSSProperties
  const menu = nav.map((item) => ({
    ...item,
    children: item.children?.length
      ? item.children
      : item.href === '/products'
        ? categories
            .slice(0, 6)
            .map((c) => ({ label: c.name, href: '/parts/' + c.slug }))
        : item.href === '/machines'
          ? machines.map((m) => ({
              label: m.name,
              href: '/machines/' + m.slug,
            }))
          : undefined,
  }))
  const columns = footer.length
    ? footer
    : [
        {
          title: 'Parts',
          links: categories
            .slice(0, 5)
            .map((c) => ({ label: c.name, href: '/parts/' + c.slug })),
        },
        {
          title: 'Machines',
          links: machines
            .slice(0, 5)
            .map((m) => ({ label: m.name, href: '/machines/' + m.slug })),
        },
        {
          title: 'Export',
          links: destinations
            .slice(0, 5)
            .map((m) => ({ label: m.name, href: '/export/' + m.slug })),
        },
        {
          title: 'Company',
          links: [
            { label: 'About', href: '/about' },
            { label: 'Technical guides', href: '/resources' },
            { label: 'Contact', href: '/contact' },
            { label: 'Request a quote', href: '/rfq' },
          ],
        },
      ]
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: settings.company,
        url: siteUrl,
        logo: new URL(logo || '/logo.png', siteUrl).href,
      },
      {
        '@type': 'WebSite',
        name: settings.company,
        url: siteUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: siteUrl + '/search?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  }
  return (
    <html
      lang="en"
      data-type="product"
      className={[jakarta.variable, inter.variable, mono.variable].join(' ')}
      style={themeStyle}
    >
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="topbar">
          <div className="wrap topbar-inner">
            <span>
              <i />
              <strong>JCB Spare Parts Supplier</strong>
              <span className="topbar-context">
                {settings.certification || settings.trustLine}
              </span>
            </span>
            <div>
              {chat.startsWith('https:') && (
                <Link prefetch={false} href={chat}>
                  <MessageCircle size={14} />
                  WhatsApp
                </Link>
              )}
              {settings.email && (
                <a href={'mailto:' + settings.email}>
                  <Mail size={14} />
                  {settings.email}
                </a>
              )}
            </div>
          </div>
        </div>
        {announcement?.enabled && announcement.text && (
          <aside className="announcement">
            {announcement.href ? (
              <Link prefetch={false} href={announcement.href}>
                {announcement.text}
              </Link>
            ) : (
              announcement.text
            )}
          </aside>
        )}
        <Header nav={menu} logo={logo} company={settings.company} />
        <main id="content">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <div className="footer-contact">
              <Link href={chat} className="footer-channel footer-channel-chat">
                <span className="footer-icon">
                  <MessageCircle />
                </span>
                <span>
                  <small>
                    {chat === '/contact'
                      ? 'Talk to the parts team'
                      : 'WhatsApp parts desk'}
                  </small>
                  <strong>
                    {chat === '/contact' ? 'Contact us' : settings.whatsapp}
                  </strong>
                </span>
              </Link>
              <Link
                href={settings.phone ? 'tel:' + settings.phone : '/rfq'}
                className="footer-channel"
              >
                <span className="footer-icon">
                  {settings.phone ? <Phone /> : <FileText />}
                </span>
                <span>
                  <small>
                    {settings.phone
                      ? 'Call the parts desk'
                      : 'Send your parts list'}
                  </small>
                  <strong>{settings.phone || 'Request a quote'}</strong>
                </span>
              </Link>
              <Link
                href={settings.mapsUrl || '/contact'}
                className="footer-channel"
              >
                <span className="footer-icon">
                  <MapPin />
                </span>
                <span>
                  <small>Find the parts desk</small>
                  <strong>Contact &amp; location</strong>
                </span>
              </Link>
            </div>
            <div className="footer-grid">
              <div>
                <Link prefetch={false} className="brand footer-brand" href="/">
                  <Image
                    src={logo || '/images/brand-light.png'}
                    alt={settings.company}
                    width={110}
                    height={78}
                    unoptimized={Boolean(logo?.startsWith('http'))}
                  />
                </Link>
                <p>{settings.trustLine}</p>
                <Link prefetch={false} href="/contact" className="text-link">
                  Contact the parts desk <ArrowUpRight size={16} />
                </Link>
              </div>
              {columns.map((column) => (
                <div key={column.title}>
                  <h2>{column.title}</h2>
                  {column.links.map((item) => (
                    <Link prefetch={false} key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            {settings.socials?.length ? (
              <div className="footer-legal">
                {settings.socials.map((item) => (
                  <Link prefetch={false} href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
            <div className="footer-legal">
              <small>{settings.disclaimer}</small>
              <div>
                <Link prefetch={false} href="/privacy">
                  Privacy
                </Link>
                <Link prefetch={false} href="/terms">
                  Terms
                </Link>
                <Link prefetch={false} href="/disclaimer">
                  Disclaimer
                </Link>
              </div>
            </div>
          </div>
        </footer>
        {chat.startsWith('https:') && (
          <Link
            href={chat}
            aria-label="Chat on WhatsApp"
            className="floating-chat"
          >
            <MessageCircle size={23} />
          </Link>
        )}
        <SiteMotion />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(json).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  )
}
