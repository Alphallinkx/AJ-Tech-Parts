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
              '</nav>$1',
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
      }
      if (name === 'ProductCard') {
        const item = evaluate(node.attributes.item, context) as Context
        return render(readTemplate(boards.ProductCard.markup), {
          ...context,
          item,
        })
          .replace(
            'href="Product.dc.html"',
            'href="' + escapeHtml(item.href) + '"',
          )
          .replace(
            'href="Contact.dc.html"',
            'href="' + escapeHtml(item.chat) + '"',
          )
          .replace(
            /(<div data-picture-slot[^>]*>)[^<]*(<\/div>)/,
            (_, start: string, end: string) =>
              start + photo(item.image, item.name) + end,
          )
      }
      return ''
    })
    .join('')
}
export function photo(url: unknown, alt: unknown = '') {
  if (typeof url !== 'string' || !/^\/(?!\/)|^https?:\/\//.test(url))
    return 'Product photo'
  return (
    '<img loading="lazy" decoding="async" class="dc-slot-image" src="' +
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
      /<div data-picture-slot[^>]*>Hero background: warehouse or JCB machine photo<\/div>/,
      '<div class="dc-home-photo" aria-hidden="true"></div>',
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
