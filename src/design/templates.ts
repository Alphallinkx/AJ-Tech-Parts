import boards from './boards.json'
import { boardPagePaths } from './routes.mjs'

export type BoardName = keyof typeof boards
export type Context = Record<string, unknown>
type Node =
  string | { tag: string; attributes: Record<string, string>; children: Node[] }

const paths: Record<BoardName, string> = {
  ...boardPagePaths,
  Header: '/',
  Footer: '/',
  ProductCard: '/products',
}
const navigation = [
  ['products', 'Products', '/products'],
  ['brands', 'Brands', '/brands'],
  ['machines', 'Machines', '/machines'],
  ['export', 'Export', '/export'],
  ['guides', 'Guides', '/resources'],
  ['facility', 'Facility', '/about'],
  ['contact', 'Contact Us', '/contact'],
]
export function escapeHtml(value: unknown) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char]!,
  )
}
function lookup(path: string, context: Context): unknown {
  return path
    .trim()
    .split('.')
    .reduce<unknown>(
      (value, field) =>
        value && typeof value === 'object' && Object.hasOwn(value, field)
          ? (value as Context)[field]
          : undefined,
      context,
    )
}
function readTemplate(markup: string): Node[] {
  const root: Node[] = []
  const stack = [{ tag: '', children: root }]
  let end = 0
  for (const token of markup.matchAll(
    /<(\/?)(sc-if|sc-for|dc-import)\b([^>]*)>/g,
  )) {
    const parent = stack.at(-1)!
    parent.children.push(markup.slice(end, token.index))
    const [whole, closing, tag, raw] = token
    if (closing) {
      if (parent.tag !== tag) throw Error('Unbalanced board directive: ' + tag)
      stack.pop()
    } else {
      const attributes = Object.fromEntries(
        [...raw.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [
          key,
          value,
        ]),
      )
      const node = { tag, attributes, children: [] }
      parent.children.push(node)
      stack.push(node)
    }
    end = token.index + whole.length
  }
  if (stack.length !== 1) throw Error('Unclosed board directive')
  root.push(markup.slice(end))
  return root
}
function evaluate(value: string | undefined, context: Context) {
  if (!value) return undefined
  const match = value.match(/^{{\s*([\w.]+)\s*}}$/)
  return match ? lookup(match[1], context) : value
}
function render(nodes: Node[], context: Context): string {
  return nodes
    .map((node) => {
      if (typeof node === 'string')
        return node.replace(/{{\s*([\w.]+)\s*}}/g, (_, key: string) =>
          escapeHtml(lookup(key, context)),
        )
      if (node.tag === 'sc-if')
        return evaluate(node.attributes.value, context)
          ? render(node.children, context)
          : ''
      if (node.tag === 'sc-for') {
        const items = evaluate(node.attributes.list, context)
        return Array.isArray(items)
          ? items
              .map((item) =>
                render(node.children, {
                  ...context,
                  [node.attributes.as]: item,
                }),
              )
              .join('')
          : ''
      }
      const name = node.attributes.name as BoardName
      if (name === 'Header') {
        const active = node.attributes.active
        const quoteCurrent =
          context.board === 'Rfq' ? ' aria-current="page"' : ''
        const contactCurrent =
          active === 'contact' ? ' aria-current="page"' : ''
        return render(readTemplate(boards.Header.markup), {
          ...context,
          links: navigation.map(([key, label, href]) => ({
            label,
            href,
            on: key === active,
            off: key !== active,
          })),
        })
          .replace('<div ', '<div class="dc-site-header" ')
          .replace(/<a href="Search.dc.html"[^>]*>[\s\S]*?<\/a>/, '')
          .replace(
            /(<a href="Main.dc.html"[^>]*>[\s\S]*?<\/a>)/,
            '$1<form class="dc-header-search" action="/search" method="get" role="search" aria-label="Search parts catalog">' +
              '<label class="sr" for="header-part-search">Search part number or name</label>' +
              '<input id="header-part-search" name="q" type="search" placeholder="Search part no. or name" maxlength="120" required>' +
              '<button type="submit">Search</button></form>' +
              '<button type="button" class="dc-menu-toggle" aria-expanded="false" aria-label="Toggle navigation menu" data-dc-action="menu">' +
              '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>' +
              '</button>',
          )
          .replace(
            '<nav aria-label="Main"',
            '<div class="dc-nav-backdrop" data-dc-action="menu-close" aria-hidden="true"></div>' +
              '<div class="dc-mobile-drawer">' +
              '<div class="dc-mobile-drawer-head">' +
              '<img src="/images/brand-dark.png" alt="AJ Tech Parts" style="height: 36px; width: auto; display: block">' +
              '<button type="button" class="dc-drawer-close" aria-label="Close menu" data-dc-action="menu-close">' +
              '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"></path></svg>' +
              '</button></div>' +
              '<nav class="dc-header-nav" aria-label="Main"',
          )
          .replace(
            'href="Rfq.dc.html"',
            'href="Rfq.dc.html" class="dc-desktop-quote"' + quoteCurrent,
          )
          .replace('Get Quote (RFQ)', 'Request a Quote (RFQ)')
          .replace(
            /(\s*<\/div>\s*<\/header>)/,
            '<nav class="dc-service-nav" aria-label="Contact and quotes">' +
              '<a href="/contact"' +
              contactCurrent +
              '>Contact Us</a>' +
              '<a href="/rfq"' +
              quoteCurrent +
              '>Request a Quote (RFQ)</a>' +
              '</nav></div>$1',
          )
      }
      if (name === 'Footer') {
        const links = context.footerLinks as Record<string, string>
        return boards.Footer.markup
          .replace(
            /href="[^"]*"([^>]*>)([^<]+)<\/a>/g,
            (full, attributes: string, label: string) =>
              links?.[label]
                ? 'href="' +
                  escapeHtml(links[label]) +
                  '"' +
                  attributes +
                  label +
                  '</a>'
                : full,
          )
          .replace('>Return Policy</a>', '>Returns inquiries</a>')
          .replace(
            'overflow: hidden">AJ TECH PARTS</div>',
            'overflow: visible" class="dc-footer-wordmark">' +
              [...'AJ TECH PARTS']
                .map((ch, i) =>
                  ch === ' '
                    ? '<span class="dc-footer-space" aria-hidden="true"></span>'
                    : '<span class="dc-footer-letter" style="--i:' +
                      i +
                      '">' +
                      ch +
                      '</span>',
                )
                .join('') +
              '</div>',
          )
          .replace(
            '</footer>',
            '</footer>' +
              '<div class="dc-mobile-bar" role="region" aria-label="Quick actions">' +
              '<a href="/rfq" class="dc-mobile-bar-rfq">' +
              '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>' +
              'Submit RFQ</a>' +
              '<a href="Contact.dc.html" class="dc-mobile-bar-wa">' +
              '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"></path></svg>' +
              'WhatsApp Quote</a>' +
              '</div>' +
              '<button type="button" class="dc-scroll-top" aria-label="Scroll to top" data-dc-action="scroll-top">' +
              '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"></path></svg>' +
              '</button>',
          )
      }
      if (name === 'ProductCard') {
        const item = evaluate(node.attributes.item, context) as Context
        return render(readTemplate(boards.ProductCard.markup), {
          ...context,
          item,
        })
          .replaceAll(
            'href="Product.dc.html"',
            'href="' + escapeHtml(item.href) + '"',
          )
          .replace(
            'href="Contact.dc.html"',
            'href="' + escapeHtml(item.chat) + '"',
          )
          .replace('Product photo', () => photo(item.image, item.name))
      }
      return ''
    })
    .join('')
}
export function photo(url: unknown, alt: unknown = '', eager = false) {
  if (typeof url !== 'string' || !/^\/(?!\/)|^https?:\/\//.test(url))
    return 'Photo available on request'
  return (
    '<img loading="' +
    (eager ? 'eager' : 'lazy') +
    '" decoding="async" class="dc-slot-image" src="' +
    escapeHtml(url) +
    '" alt="' +
    escapeHtml(alt) +
    '">'
  )
}
export function boardMarkup(
  name: BoardName,
  context: Context,
  transform?: (markup: string) => string,
) {
  const raw = boards[name].markup
    .replace(/\bonclick="/gi, 'data-dc-action="')
    .replace(/\bdefaultValue="/g, 'value="')
  const markup = render(readTemplate(transform ? transform(raw) : raw), context)
    .replace(
      /(<a\b[^>]*>)((?:<svg\b[^>]*>(?:(?!<\/svg>)[\s\S])*<\/svg>)?)(WhatsApp Price|Specs &amp; Details)<\/a>/g,
      (_, anchor: string, icon: string, label: string) =>
        anchor.replace('<a', '<a data-dc-card-action') +
        icon +
        '<span>' +
        label +
        '</span></a>',
    )
    .replace(
      /<div data-picture-slot[^>]*>Hero background: warehouse or JCB machine photo<\/div>/,
      '<div class="dc-home-photo dc-hero-slider" aria-hidden="true">' +
        '<span class="dc-hero-slide dc-hero-slide-first"><img src="/images/hero-desktop.avif" alt="" fetchpriority="high" decoding="sync"></span>' +
        '<span class="dc-hero-slide" style="background-image:url(\'/images/backhoe.webp\')"></span>' +
        '<span class="dc-hero-slide" style="background-image:url(\'/images/excavator.webp\')"></span>' +
        '<span class="dc-hero-slide" style="background-image:url(\'/images/wheel-loader.webp\')"></span>' +
        '</div>',
    )
    .replace(/style="([^"]*)"/g, (_, value: string) => {
      const style = value
        .replace(/minmax\((\d+px), 1fr\)/g, 'minmax(min(100%, $1), 1fr)')
        .replace(
          /padding: (\d+)px 24px(?: (\d+)px)?(?=;|$)/g,
          (_, top: string, bottom?: string) => {
            const responsive = (size: string) =>
              Number(size) >= 36
                ? `clamp(${Math.round(Number(size) * 0.55)}px, ${Number(size) / 12}vw, ${size}px)`
                : size + 'px'
            return (
              'padding: ' +
              responsive(top) +
              ' var(--dc-gutter)' +
              (bottom ? ' ' + responsive(bottom) : '')
            )
          },
        )
        .replace(/gap: (\d+)px(?=;|$)/g, (gap, value: string) =>
          Number(value) >= 28 ? `gap: clamp(18px, 3.5vw, ${value}px)` : gap,
        )
      return 'style="' + style + '"'
    })
    .replace(/href="([\w]+)\.dc\.html"/g, (full, key: BoardName) =>
      paths[key] ? 'href="' + paths[key] + '"' : full,
    )
    .replace(/src="\/_blob\/[^"]*"/g, (full) =>
      full.includes('b863d77')
        ? 'src="/images/brand-dark.png"'
        : 'src="/images/brand-light.png"',
    )
    .replace(/href="javascript:[^"]*"/gi, 'href="#"')
  return {
    markup,
    css: [
      boards.Header.css,
      boards.Footer.css,
      boards.ProductCard.css,
      boards[name].css,
    ].join('\n'),
  }
}
