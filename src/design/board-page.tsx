import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getEntries,
  getEntry,
  getProduct,
  getProducts,
  getSite,
  mediaUrl,
  search,
  siteUrl,
  type Entry,
  type Product,
  type Settings,
} from '@/lib/payload'
import { normalizePart } from '@/lib/demo'
import { whatsapp } from '@/lib/whatsapp'
import { BoardControls } from './controls'
import { fillBoardContent } from './board-content'
import {
  boardMarkup,
  escapeHtml,
  photo,
  type BoardName,
  type Context,
} from './templates'

export type Query = Record<string, string | string[] | undefined>
export type Props = {
  searchParams: Promise<Query>
  params?: Promise<{ slug: string }>
}
const queryValue = (query: Query, key: string, limit = 120) =>
  typeof query[key] === 'string' ? query[key].trim().slice(0, limit) : ''
const number = (value: string, limit: number) =>
  /^\d+$/.test(value) ? Math.min(Number(value), limit) : 0

const queryValues = (query: Query, key: string) => {
  const value = query[key]
  return Array.isArray(value) ? value : value ? [value] : []
}
const stockOptions = [
  ['In stock', 'In stock'],
  ['On request', 'Available on order'],
  ['Out of stock', 'Out of stock'],
]
const catalogSorts = [
  ['', 'Name A–Z'],
  ['recent', 'Newest first'],
  ['part', 'Part number A–Z'],
  ['name-desc', 'Name Z–A'],
]

const titles: Partial<Record<BoardName, string>> = {
  Main: 'Reliable Spare Parts for JCB Backhoe & Excavators',
  Archive: 'Parts catalog',
  Product: 'Product specifications',
  Brands: 'Brands & Part Grades',
  Machines: 'Spare Parts by JCB Machine',
  Export: 'JCB Spare Parts, Shipped Worldwide',
  Guides: 'JCB Parts Buying Guides',
  Facility: 'Inside AJ Tech Parts',
  Contact: 'Talk to Our Parts Desk',
  Rfq: 'Request a Quote (RFQ)',
  Search: 'Search Parts Catalog',
}

export function boardMetadata(name: BoardName) {
  return async ({ params }: Props): Promise<Metadata> => {
    const identifier = (await params)?.slug
    if (name === 'Product' && identifier) {
      const product = await getProduct(identifier)
      return product
        ? {
            title: product.name,
            description: product.shortDescription,
            alternates: { canonical: '/products/' + product.slug },
            openGraph: { images: ['/api/og?part=' + product.slug] },
          }
        : {}
    }
    if (name === 'Archive' && identifier) {
      const category = await getEntry('categories', identifier)
      return category
        ? {
            title: category.name,
            description: category.description,
            alternates: { canonical: '/parts/' + category.slug },
          }
        : {}
    }
    return {
      title: titles[name],
      ...(name === 'Search' ? { robots: { index: false } } : {}),
    }
  }
}

const trust = [
  ['Quality-Checked', 'Every part inspected'],
  ['Part-No. Verified', 'Matched to your model'],
  ['Ready Stock', '[X,XXX]+ parts on shelf'],
  ['Fast Dispatch', 'Courier & cargo delivery'],
  ['Easy Payment', 'Bank transfer · Cash'],
  ['Bulk Pricing', 'Workshop & fleet rates'],
  ['Expert Support', 'Real parts specialists'],
  ['Secure Packing', 'Arrives ready to fit'],
].map(([title, sub]) => ({ title, sub }))
const homeTabs = [
  ['all', 'All', []],
  ['hydraulics', 'Hydraulics', ['hydraulic-pump-drive']],
  ['seal-kits', 'Seal Kits', ['seals-seal-kits']],
  ['engine', 'Engine', ['engine-parts', 'gaskets']],
  [
    'transmission',
    'Transmission',
    ['transmission-gear-parts', 'transmission-pumps', 'torque-converter'],
  ],
  ['filters', 'Filters', ['filters']],
  [
    'electrical',
    'Electrical',
    ['electrical', 'solenoids', 'lights-lenses', 'column-switches'],
  ],
  ['pins-bushes', 'Pins & Bushes', ['pins', 'bushes-bearing-liners']],
  ['hoses', 'Hoses', ['hoses']],
  ['cabin', 'Cabin', ['cabin-parts']],
] as const

const catalogCardGrid =
  '<div class="dc-filter-product-grid"><sc-for list="{{filterProducts}}" as="p"><dc-import name="ProductCard" item="{{p}}"></dc-import></sc-for></div>'

const machineTypes = [
  ['all', 'All machines'],
  ['backhoe', 'Backhoe loaders'],
  ['excavator', 'Excavators'],
  ['loader', 'Wheel loaders'],
  ['tele', 'Telehandlers'],
]
const guideTypes = [
  ['all', 'All guides'],
  ['hydraulics', 'Hydraulics'],
  ['engine', 'Engine'],
  ['seals', 'Seal kits'],
  ['maintenance', 'Maintenance'],
  ['ordering', 'Ordering'],
]
const machineLabels: Record<string, string> = {
  backhoe: 'BACKHOE LOADER',
  excavator: 'TRACKED EXCAVATOR',
  loader: 'WHEEL LOADER',
  tele: 'TELEHANDLER',
}
const regions = [
  ['Middle East & GCC', 'United Arab Emirates|Saudi Arabia|Qatar'],
  ['Africa', 'Nigeria|Kenya|South Africa'],
  ['Central Asia', ''],
  ['South Asia', ''],
  ['Europe & UK', ''],
  ['Other regions', ''],
]

function inquiry(product: Product, settings: Settings) {
  return whatsapp(settings.whatsapp, settings.productTemplate, {
    productName: product.name,
    partNumber: product.partNumber,
    url: new URL('/products/' + product.slug, siteUrl).href,
  })
}
function card(product: Product, settings: Settings) {
  return {
    name: product.name,
    pn: product.partNumber,
    cat:
      typeof product.category === 'object' ? product.category?.name : 'Parts',
    fits:
      product.compatibleMachines?.map((machine) => machine.name).join(' · ') ||
      'Confirm fitment',
    stock: product.availability || 'On request',
    href: '/products/' + product.slug,
    chat: inquiry(product, settings),
    image: mediaUrl(product.images?.[0]?.image),
  }
}
function selectOptions(entries: Entry[], selected: string, first: string) {
  return (
    '<option value="">' +
    first +
    '</option>' +
    entries
      .map(
        (entry) =>
          `<option value="${escapeHtml(entry.id)}"${String(entry.id) === selected ? ' selected' : ''}>${escapeHtml(entry.name)}</option>`,
      )
      .join('')
  )
}
function searchForm(
  markup: string,
  machines: Entry[],
  selected: string,
  searchBoard = false,
) {
  const id = searchBoard ? 'sq' : 'q'
  const select = searchBoard ? 'sm' : 'mm'
  return markup
    .replace(/<form(?=\s|>)/, '<form action="/search" class="dc-parts-search"')
    .replace('id="' + id + '"', 'id="' + id + '" name="q"')
    .replace(
      new RegExp('(<select id="' + select + '")(.*?>)[\\s\\S]*?<\\/select>'),
      (_, start: string, end: string) =>
        '<div class="dc-machine-select">' +
        start +
        ' name="machine"' +
        end +
        selectOptions(machines, selected, 'All machines') +
        '</select></div>',
    )
    .replace(
      /<a(?: class="btn")? href="Search\.dc\.html"([^>]*?)>([\s\S]*?)<\/a>/,
      '<button type="submit" class="btn"$1>$2</button>',
    )
}
const tabs = (items: string[][], selected: string, parameter: string) =>
  items.map(([key, label]) => ({
    label,
    on: key === selected,
    off: key !== selected,
    selected: key === selected,
    unselected: key !== selected,
    pick: 'query:' + parameter + ':' + key,
    href:
      parameter === 'home'
        ? key === 'all'
          ? '/#products'
          : '/?home=' + encodeURIComponent(key) + '#products'
        : undefined,
  }))
function replaceSection(
  markup: string,
  begin: string,
  end: string,
  edit: (part: string) => string,
) {
  const start = markup.indexOf(begin)
  const stop = markup.indexOf(end, start + begin.length)
  return start < 0 || stop < 0
    ? markup
    : markup.slice(0, start) +
        edit(markup.slice(start, stop)) +
        markup.slice(stop)
}
function replaceCards(
  area: string,
  products: Product[],
  settings: Settings,
  compact = false,
) {
  let i = 0
  return area.replace(
    /<article class="card"[\s\S]*?<\/article>/g,
    (template) => {
      const item = products[i++]
      if (!item) return ''
      const p = card(item, settings)
      return template
        .replace(
          /<article class="card"/,
          '<article class="card" data-part-category="' +
            escapeHtml(p.cat) +
            '"',
        )
        .replace(
          /(<h3[^>]*>)[\s\S]*?(<\/h3>)/,
          (_, a: string, b: string) => a + escapeHtml(p.name).toUpperCase() + b,
        )
        .replaceAll('[000/00000]', escapeHtml(p.pn))
        .replace('href="Product.dc.html"', 'href="' + escapeHtml(p.href) + '"')
        .replace(
          compact ? 'href="#ask"' : 'href="Contact.dc.html"',
          'href="' + escapeHtml(p.chat) + '"',
        )
        .replace(/Fits [^<]+/, 'Fits ' + escapeHtml(p.fits))
        .replace(
          /(<div data-picture-slot[^>]*>)[^<]*(<\/div>)/,
          (_, opening: string, closing: string) =>
            opening.replace('<div ', '<div class="dc-product-card-photo" ') +
            photo(p.image, p.name) +
            closing,
        )
    },
  )
}

export function boardRoute(name: BoardName) {
  return async function DesignBoardPage({ params, searchParams }: Props) {
    const [route, query, { settings }, footerCategories, footerMachines] =
      await Promise.all([
        params,
        ['Main', 'Archive', 'Search', 'Guides', 'Machines', 'Rfq'].includes(
          name,
        )
          ? searchParams
          : {},
        getSite(),
        getEntries('categories'),
        getEntries('machines'),
      ])
    const identifier = route?.slug
    const categoryLink = (slug: string) =>
      footerCategories.some((entry) => entry.slug === slug)
        ? '/parts/' + slug
        : '/products'
    const machineLink = (slug: string) =>
      footerMachines.some((entry) => entry.slug === slug)
        ? '/machines/' + slug
        : '/machines'
    const context: Context = {
      board: name,
      footerLinks: {
        'Hydraulic Pumps': categoryLink('hydraulic-pump-drive'),
        'Seals &amp; Seal Kits': categoryLink('seals-seal-kits'),
        'Engine Parts': categoryLink('engine-parts'),
        Transmission: categoryLink('transmission-gear-parts'),
        Filters: categoryLink('filters'),
        'Electrical Parts': categoryLink('electrical'),
        'JCB 3DX Parts': machineLink('jcb-3dx'),
        'JCB 4DX Parts': machineLink('jcb-4dx'),
        'JCB 3CX Parts': machineLink('jcb-3cx'),
        'JCB JS200 / JS205': machineLink('jcb-js200'),
        'JCB 432ZX': machineLink('jcb-432zx'),
        'JCB Loadall': machineLink('jcb-loadall'),
        'Privacy Policy': '/privacy',
        'Terms &amp; Conditions': '/terms',
        'Return Policy': '/contact',
        Sitemap: '/sitemap.xml',
      },
    }
    const chat = whatsapp(settings.whatsapp, settings.generalTemplate)
    let transform = (markup: string) => markup
    let productTitleImage: string | undefined
    let productInteraction:
      | { name: string; part: string; whatsapp: string; model: string }
      | undefined

    if (name === 'Main') {
      const selected =
        homeTabs.find(([key]) => key === queryValue(query, 'home')) ||
        homeTabs[0]
      const categoryIds = footerCategories
        .filter((category) =>
          selected[2].some((slug) => slug === category.slug),
        )
        .map((category) => category.id)
      const [products, guides, allProducts] = await Promise.all([
        selected[0] === 'all' || categoryIds.length
          ? getProducts({
              category: categoryIds,
              limit: selected[0] === 'all' ? 12 : 8,
            })
          : { docs: [] },
        getEntries('guides'),
        getProducts({ limit: 200 }),
      ])
      const categoryCounts = new Map<string | number, number>()
      for (const item of allProducts.docs) {
        const cid =
          typeof item.category === 'object' ? item.category?.id : item.category
        if (cid !== undefined)
          categoryCounts.set(cid, (categoryCounts.get(cid) || 0) + 1)
      }
      const machines = footerMachines
      const categories = footerCategories
      context.tabs = tabs(
        homeTabs.map(([key, label]) => [key, label]),
        selected[0],
        'home',
      )
      context.filterProducts = products.docs.map((item) => card(item, settings))
      context.trust = [...trust, ...trust]
      transform = (source) => {
        let out = searchForm(source, machines, '')
        out = out.replace(
          '<div class="rise"',
          '<div class="rise dc-hero-content"',
        )
        out = replaceSection(
          out,
          '<!-- 7. Fast-moving parts -->',
          '<!-- 8. Machines -->',
          (part) =>
            part
              .replace(
                /<button type="button" role="tab"([^>]*)>\{\{t\.label\}\}<\/button>/g,
                '<a href="{{t.href}}" role="tab"$1>{{t.label}}</a>',
              )
              .replace(
                /<div style="margin-top: 28px; display: grid;[^"]*">[\s\S]*?(?=<\/section>)/,
                products.docs.length
                  ? catalogCardGrid
                  : '<p class="dc-home-empty">No parts are listed in this category yet. <a href="/rfq">Ask for a quote</a></p>',
              ),
        )
        out = out.replace(
          /href="Product.dc.html"([^>]*>)\[000\/00000\] — ([^<]+)/g,
          (_, attrs: string, title: string) => {
            const index = [
              /HYDRAULIC/,
              /SEAL/,
              /WATER/,
              /TURBO/,
              /FILTER/,
              /SOLENOID/,
            ].findIndex((pattern) => pattern.test(title))
            const product = products.docs.find(
              (item) =>
                index >= 0 &&
                [
                  /hydraulic.*pump/i,
                  /seal kit/i,
                  /water pump/i,
                  /turbo/i,
                  /filter/i,
                  /solenoid/i,
                ][index].test(item.name),
            )
            return (
              'href="' +
              (product
                ? '/products/' + product.slug
                : '/search?q=' + encodeURIComponent(title)) +
              '"' +
              attrs +
              (product
                ? escapeHtml(product.partNumber + ' — ' + title)
                : escapeHtml(title))
            )
          },
        )
        out = replaceSection(
          out,
          '<!-- 9. Categories by system -->',
          '<!-- 10. How to order -->',
          (section) =>
            section.replace(
              /href="Archive.dc.html"([^>]*>)([\s\S]*?)(<\/a>)/g,
              (full, attrs: string, label: string, end: string) => {
                const aliases = [
                  [/hydraulic/i, 'hydraulic-pump-drive'],
                  [/engine/i, 'engine-parts'],
                  [/transmission/i, 'transmission-gear-parts'],
                  [/electrical/i, 'electrical'],
                  [/seal/i, 'seals-seal-kits'],
                  [/hose/i, 'hoses'],
                  [/filter/i, 'filters'],
                  [/pins/i, 'pins'],
                  [/gasket/i, 'gaskets'],
                  [/washers/i, 'shims-spacers-washers'],
                  [/bearings/i, 'bearings'],
                  [/teeth/i, 'bucket-parts'],
                  [/cabin/i, 'cabin-parts'],
                ] as const
                const match = aliases.find(([pattern]) => pattern.test(label))
                const selected =
                  match && categories.find((item) => item.slug === match[1])
                const count = selected
                  ? categoryCounts.get(selected.id) || 0
                  : 0
                const updatedLabel = label.replace(
                  '[N] parts',
                  count + (count === 1 ? ' part' : ' parts'),
                )
                return selected
                  ? 'href="/parts/' +
                      escapeHtml(selected.slug) +
                      '"' +
                      attrs +
                      updatedLabel +
                      end
                  : full
              },
            ),
        )
        out = replaceSection(
          out,
          '<!-- 8. Machines -->',
          '<!-- 9. Categories by system -->',
          (section) =>
            section.replace(
              /<article class="card"[\s\S]*?<\/article>/g,
              (machineCard) => {
                const model = machines.find((entry) =>
                  machineCard.includes(entry.name),
                )
                const href = model
                  ? '/rfq?machine=' + encodeURIComponent(model.name)
                  : '/rfq'
                return machineCard
                  .replace(
                    /href="Contact.dc.html"([^>]*>Quote<\/a>)/,
                    'href="' + href + '"$1',
                  )
                  .replace(
                    'href="Machines.dc.html"',
                    'href="' +
                      (model
                        ? '/machines/' + escapeHtml(model.slug)
                        : '/machines') +
                      '"',
                  )
              },
            ),
        )
        out = replaceSection(
          out,
          '<!-- 12. Guides -->',
          '<!-- 13. Registrations -->',
          (section) => {
            let index = 0
            return section.replace(
              /<article class="card"[\s\S]*?<\/article>/g,
              (template) => {
                const guide = guides[index++]
                return guide
                  ? template
                      .replace(
                        /<h3([^>]*)>[^<]*<\/h3>/,
                        (_, attrs: string) =>
                          '<h3' +
                          attrs +
                          '>' +
                          escapeHtml(guide.name) +
                          '</h3>',
                      )
                      .replace(
                        /<p([^>]*)>[^<]*<\/p>/,
                        (_, attrs: string) =>
                          '<p' +
                          attrs +
                          '>' +
                          escapeHtml(guide.description) +
                          '</p>',
                      )
                      .replace(
                        'href="Guides.dc.html"',
                        'href="/resources/' + escapeHtml(guide.slug) + '"',
                      )
                      .replace(
                        '>Guide image</div>',
                        '>' +
                          photo(mediaUrl(guide.image), guide.name) +
                          '</div>',
                      )
                      .replace(
                        /letter-spacing: \.08em">[^<]+/,
                        'letter-spacing: .08em">Buying guide',
                      )
                  : ''
              },
            )
          },
        )
        return out
      }
    } else if (name === 'Archive') {
      const category = identifier
        ? await getEntry('categories', identifier)
        : undefined
      if (identifier && !category) notFound()
      const page = number(queryValue(query, 'page'), 1000) || 1
      const q = queryValue(query, 'q')
      const requestedSort = queryValue(query, 'sort')
      const sort = catalogSorts.some(([value]) => value === requestedSort)
        ? requestedSort
        : ''
      const [machines, brands, categories] = await Promise.all([
        getEntries('machines'),
        getEntries('brands'),
        getEntries('categories'),
      ])
      const machine = machines.filter((item) =>
        queryValues(query, 'machine').includes(String(item.id)),
      )
      const brand = brands.filter((item) =>
        queryValues(query, 'brand').includes(String(item.id)),
      )
      const availability = stockOptions.filter(([value]) =>
        queryValues(query, 'availability').includes(value),
      )
      const facets = [
        {
          name: 'machine',
          title: 'Machine model',
          options: machines.map((item) => [String(item.id), item.name]),
          selected: machine.map((item) => [String(item.id), item.name]),
        },
        {
          name: 'brand',
          title: 'Brand',
          options: brands.map((item) => [String(item.id), item.name]),
          selected: brand.map((item) => [String(item.id), item.name]),
        },
        {
          name: 'availability',
          title: 'Availability',
          options: stockOptions,
          selected: availability,
        },
      ]
      const path = category ? '/parts/' + category.slug : '/products'
      const params = new URLSearchParams()
      if (q) params.set('q', q)
      if (sort) params.set('sort', sort)
      for (const facet of facets) {
        for (const [value] of facet.selected) params.append(facet.name, value)
      }
      const catalogUrl = (pathname: string, values = params) =>
        pathname + (values.size ? '?' + values.toString() : '')
      const products = await getProducts({
        category: category?.id,
        q,
        machine: machine.map((item) => Number(item.id)),
        brand: brand.map((item) => Number(item.id)),
        availability: availability.map(([value]) => value),
        sort,
        page,
        limit: 12,
      })
      if (page > Math.max(1, products.totalPages)) redirect(catalogUrl(path))
      context.products = products.docs.map((item) => card(item, settings))
      const categoryLink = (entry?: Entry) => {
        const href = entry ? '/parts/' + entry.slug : '/products'
        const current = entry?.id === category?.id ? ' aria-current="page"' : ''
        return (
          '<a href="' +
          escapeHtml(catalogUrl(href)) +
          '"' +
          current +
          '>' +
          escapeHtml(entry?.name || 'All parts') +
          '</a>'
        )
      }
      const shortcuts = categories.filter((entry) =>
        [
          'hydraulic-pump-drive',
          'hoses',
          'seals-seal-kits',
          'filters',
          'engine-parts',
          'transmission-gear-parts',
        ].includes(entry.slug),
      )
      if (category && !shortcuts.some((entry) => entry.id === category.id))
        shortcuts.push(category)
      const filterLinks = [
        ...(q ? [{ name: 'q', selected: [[q, q]] }] : []),
        ...facets,
      ].flatMap(({ name, selected }) =>
        selected.map(([value, label]) => {
          const link = new URLSearchParams(params)
          link.delete(name, value)
          return (
            '<a class="dc-filter-chip" href="' +
            escapeHtml(catalogUrl(path, link)) +
            '" aria-label="Remove ' +
            escapeHtml(label) +
            ' filter">' +
            escapeHtml(label) +
            ' ×</a>'
          )
        }),
      )
      transform = (source) => {
        const form =
          '<form id="catalog-filters" action="' +
          escapeHtml(path) +
          '">' +
          '<div class="dc-filter-box"><label for="fs">Search in category</label>' +
          '<input id="fs" name="q" type="search" placeholder="Part no. or name" value="' +
          escapeHtml(q) +
          '"></div>' +
          facets
            .map(
              ({ name, title, options, selected }) =>
                '<fieldset class="dc-filter-box"><legend>' +
                title +
                '</legend>' +
                options
                  .map(
                    ([value, label]) =>
                      '<label><input type="checkbox" name="' +
                      name +
                      '" value="' +
                      escapeHtml(value) +
                      '"' +
                      (selected.some(([item]) => item === value)
                        ? ' checked'
                        : '') +
                      '>' +
                      escapeHtml(label) +
                      '</label>',
                  )
                  .join('') +
                '</fieldset>',
            )
            .join('') +
          '<button class="dc-filter-apply" type="submit">Apply filters</button></form>'
        return replaceSection(
          source,
          '<!-- Sub-category chips -->',
          '<main ',
          () =>
            '<nav class="dc-catalog-shortcuts" aria-label="Catalog shortcuts">' +
            categoryLink() +
            shortcuts.map(categoryLink).join('') +
            '</nav>',
        )
          .replace('<main ', '<main class="dc-archive-layout" ')
          .replace(
            '>Hydraulics</span></nav>',
            '>' + escapeHtml(category?.name || 'All parts') + '</span></nav>',
          )
          .replace(
            'Hydraulic Parts for JCB',
            escapeHtml(category?.name || 'JCB Spare Parts Catalog'),
          )
          .replace(
            /Pumps, control valves, rams, hoses and seal kits[^<]+/,
            () =>
              escapeHtml(
                category?.description ||
                  'Explore spare parts by category, part number and machine model.',
              ),
          )
          .replace('[N] products', products.totalDocs + ' products')
          .replace(
            /of <b[^>]*>\[N\]<\/b>/,
            'of <b style="color: #0E1013">' + products.totalDocs + '</b>',
          )
          .replace(
            '1–12',
            products.docs.length
              ? `${(page - 1) * 12 + 1}–${(page - 1) * 12 + products.docs.length}`
              : '0',
          )
          .replace(
            /(<aside[^>]*>)[\s\S]*?(?=    <div style="background: #0E1013)/,
            (_, aside: string) =>
              aside +
              '<nav class="dc-filter-box dc-catalog-categories" aria-label="Categories"><b>Categories</b>' +
              categoryLink() +
              categories.map(categoryLink).join('') +
              '</nav>' +
              form,
          )
          .replace(
            /<button type="button"[^>]*>JCB 3DX ×<\/button>[\s\S]*?<button type="button"[^>]*>Clear all<\/button>/,
            () =>
              filterLinks.join('') +
              (params.size
                ? '<a class="dc-filter-clear" href="' +
                  escapeHtml(path) +
                  '">Clear all</a>'
                : ''),
          )
          .replace(
            /(<select id="sort")[^>]*>[\s\S]*?<\/select>/,
            () =>
              '<select id="sort" name="sort" form="catalog-filters" class="dc-catalog-sort">' +
              catalogSorts
                .map(
                  ([value, label]) =>
                    '<option value="' +
                    value +
                    '"' +
                    (sort === value ? ' selected' : '') +
                    '>' +
                    label +
                    '</option>',
                )
                .join('') +
              '</select>',
          )
          .replace(
            /(<sc-for list="{{products}}"[\s\S]*?<\/sc-for>)/,
            products.docs.length
              ? '$1'
              : '<p>No parts match these filters. <a class="dc-filter-clear" href="' +
                  escapeHtml(path) +
                  '">Clear filters</a></p>',
          )
          .replace(
            /<nav aria-label="Pagination"[\s\S]*?<\/nav>/,
            products.totalPages > 1
              ? '<nav aria-label="Pagination" class="dc-pagination">' +
                  Array.from({ length: products.totalPages }, (_, i) => {
                    const link = new URLSearchParams(params)
                    link.set('page', String(i + 1))
                    return `<a href="${escapeHtml(catalogUrl(path, link))}"${page === i + 1 ? ' aria-current="page"' : ''}>${i + 1}</a>`
                  }).join('') +
                  '</nav>'
              : '',
          )
      }
    } else if (name === 'Product') {
      const product = identifier && (await getProduct(identifier))
      if (!product) notFound()
      const p = card(product, settings)
      const cat =
        typeof product.category === 'object' ? product.category : undefined
      const models =
        product.compatibleMachines?.map((model) => model.name) || []
      const model = models[0] || 'Not sure'
      context.models = [...models, 'Not sure'].map((label) => ({
        label,
        selected: label === model,
        unselected: label !== model,
        pick: 'model:' + label,
      }))
      context.qty = 1
      context.message = `Hi AJ Tech Parts, I need 1 × ${product.name} (Part No. ${product.partNumber}) for ${model}. Please share price and availability.`
      context.inc = 'increment'
      context.dec = 'decrement'
      productInteraction = {
        name: product.name,
        part: product.partNumber,
        whatsapp: settings.whatsapp || '',
        model,
      }
      const related = (
        await getProducts({ category: cat?.id, limit: 5 })
      ).docs.filter((item) => item.id !== product.id)
      const fallback = (await getProducts({ limit: 5 })).docs.filter(
        (item) => item.id !== product.id,
      )
      const recommendations = [
        ...new Map(
          [...related, ...fallback].map((item) => [item.id, item]),
        ).values(),
      ].slice(0, 4)
      const photos =
        product.images?.flatMap((item) => mediaUrl(item.image) || []) || []
      productTitleImage = photos[0]
      const ref = product.crossReferenceNumbers?.[0]?.number || '—'
      transform = (source) => {
        let out = source
          .replace(
            'href="Archive.dc.html">Hydraulics</a>',
            'href="/products">Products</a>',
          )
          .replaceAll('Hydraulic Pump Assembly', escapeHtml(product.name))
          .replaceAll('Hydraulic Pumps', escapeHtml(cat?.name || 'Parts'))
          .replaceAll('Hydraulics', escapeHtml(cat?.name || 'Parts'))
          .replace(
            'HYDRAULICS',
            escapeHtml((cat?.name || 'Parts').toUpperCase()),
          )
          .replaceAll(
            'JCB 3DX, 4DX, 3CX',
            escapeHtml(models.join(', ') || 'Confirm fitment'),
          )
          .replace('● In stock', '● ' + escapeHtml(p.stock))
          .replace(
            /Alt\. No: <b>\[000\/00000\]<\/b>/,
            'Alt. No: <b>' + escapeHtml(ref) + '</b>',
          )
          .replace(
            /\[Short description:[^\]]*\]/,
            escapeHtml(product.shortDescription || ''),
          )
          .replace(
            '<td>New</td>',
            '<td>' + escapeHtml(product.condition || '—') + '</td>',
          )
          .replace('[X.X kg]', escapeHtml(product.weight || '—'))
          .replace('[L × W × H mm]', escapeHtml(product.dimensions || '—'))
          .replace('[Country]', '—')
          .replace('[Warranty terms]', 'Confirm with the parts desk')
          .replace(
            /(<\/table>)/,
            (_, table: string) =>
              table +
              (product.shipping
                ? '<h3>Shipping and packing</h3><p>' +
                  escapeHtml(product.shipping) +
                  '</p>'
                : ''),
          )
          .replace(
            '</tbody>',
            () =>
              [
                ...(product.specifications || []).filter(
                  ({ label, value }) => label && value,
                ),
                ...(product.material
                  ? [{ label: 'Material', value: product.material }]
                  : []),
                ...(product.moq
                  ? [{ label: 'Minimum order', value: String(product.moq) }]
                  : []),
              ]
                .filter(
                  ({ label }, index, rows) =>
                    rows.findIndex(
                      (row) => row.label.toLowerCase() === label.toLowerCase(),
                    ) === index,
                )
                .map(
                  ({ label, value }) =>
                    '<tr><th scope="row">' +
                    escapeHtml(label) +
                    '</th><td>' +
                    escapeHtml(value) +
                    '</td></tr>',
                )
                .join('') + '</tbody>',
          )
          .replace(
            /aria-live="polite"(?=[^>]*>{{qty}})/,
            'aria-live="polite" data-dc-qty',
          )
          .replace(
            /(<p[^>]*>){{message}}/,
            '$1<span data-dc-message>{{message}}</span>',
          )
          .replace(
            'href="#ask"',
            'href="' + escapeHtml(p.chat) + '" data-dc-whatsapp',
          )
          .replace(
            'href="#ask"',
            'href="' +
              escapeHtml(
                settings.phone ? 'tel:' + settings.phone : '/contact',
              ) +
              '"',
          )
          .replace(
            'Call [+00 000 0000000]',
            settings.phone
              ? 'Call ' + escapeHtml(settings.phone)
              : 'Call the parts desk',
          )
        const rest = out.indexOf('<!-- Related -->')
        const before = out
          .slice(0, rest)
          .replaceAll('[000/00000]', escapeHtml(product.partNumber))
          .replace(
            /(<div data-picture-slot="contain"[^>]*>)Main product photo/,
            (_, opening: string) =>
              opening.replace(
                '<div ',
                '<div class="dc-product-detail-photo" ',
              ) + photo(photos[0], product.name),
          )
          .replace(
            /<div data-picture-slot="contain"([^>]*?)>(Photo [123]|Part number close-up)<\/div>/g,
            (_, attrs: string, title: string) => {
              const i = title.startsWith('Photo ')
                ? Number(title.at(-1)) - 1
                : 3
              return photos[i]
                ? '<div class="dc-product-detail-photo" data-picture-slot="contain"' +
                    attrs +
                    ' role="button" tabindex="0" aria-label="' +
                    title +
                    '" data-dc-action="photo:' +
                    escapeHtml(photos[i]) +
                    '">' +
                    photo(photos[i], title) +
                    '</div>'
                : ''
            },
          )
          .replace(
            /href="#ask"([^>]*>)Send Photo on WhatsApp/,
            'href="' +
              escapeHtml(whatsapp(settings.whatsapp, settings.photoTemplate)) +
              '"$1Send Photo on WhatsApp',
          )
          .replace(
            /href="#ask"([^>]*>)Send Parts List/,
            'href="/rfq?part=' +
              encodeURIComponent(product.partNumber) +
              '"$1Send Parts List',
          )
        out =
          before +
          replaceCards(out.slice(rest), recommendations, settings, true)
        return cat
          ? out.replaceAll(
              'href="Archive.dc.html"',
              'href="/parts/' + escapeHtml(cat.slug) + '"',
            )
          : out
      }
    } else if (name === 'Search') {
      const q = queryValue(query, 'q')
      const machine = queryValue(query, 'machine')
      const tab = queryValue(query, 'tab') || 'all'
      const [results, machines] = await Promise.all([
        search(q, 36, machine, queryValue(query, 'sort')),
        getEntries('machines'),
      ])
      const total =
        results.products.length +
        results.categories.length +
        results.guides.length
      const exact =
        q &&
        results.products.find(
          (item) => normalizePart(item.partNumber) === normalizePart(q),
        )
      context.query =
        q || machines.find((item) => String(item.id) === machine)?.name || ''
      context.hasResults = total > 0
      context.noResults = total === 0 && Boolean(q || machine)
      context.tabs = tabs(
        [
          ['all', 'All'],
          ['products', 'Products'],
          ['categories', 'Categories'],
          ['guides', 'Guides'],
        ],
        tab,
        'tab',
      ).map((item, i) => ({
        ...item,
        count: [
          total,
          results.products.length,
          results.categories.length,
          results.guides.length,
        ][i],
      }))
      context.products = results.products
        .filter((item) => !exact || item.id !== exact.id)
        .slice(0, number(queryValue(query, 'limit'), 36) || 8)
        .map((item) => card(item, settings))
      transform = (source) => {
        const sort = queryValue(query, 'sort')
        let out = searchForm(source, machines, machine, true)
          .replace(
            /(<select id="ss"[^>]*>)[\s\S]*?<\/select>/,
            (_, select: string) =>
              select +
              [
                ['', 'Best match'],
                ['recent', 'Newest'],
                ['part', 'Part number'],
              ]
                .map(
                  ([key, label]) =>
                    `<option value="${key}"${sort === key ? ' selected' : ''}>${label}</option>`,
                )
                .join('') +
              '</select>',
          )
          .replace(
            '[N] results',
            total + (total === 1 ? ' result' : ' results'),
          )
        if (!q && !machine)
          out = out.replace('</form>', '</form><h1>Search Parts Catalog</h1>')
        out = replaceSection(
          out,
          '<!-- Exact match -->',
          '<!-- Matching categories -->',
          (part) => {
            if (!exact || !['all', 'products'].includes(tab)) return ''
            const p = card(exact, settings)
            return part
              .replace('Hydraulic Pump Assembly', escapeHtml(p.name))
              .replace('[000/00000]', escapeHtml(p.pn))
              .replace('Fits JCB 3DX · 4DX · 3CX', 'Fits ' + escapeHtml(p.fits))
              .replace('● In stock', '● ' + escapeHtml(p.stock))
              .replace(
                'href="Product.dc.html"',
                'href="' + escapeHtml(p.href) + '"',
              )
              .replace(
                'href="Contact.dc.html"',
                'href="' + escapeHtml(p.chat) + '"',
              )
              .replace(
                /(<div style="[^"]*">)Product photo/,
                '$1' + photo(p.image, p.name),
              )
              .replace(
                /<div style="([^"]*)">(<img[^>]*dc-slot-image)/,
                '<div class="dc-product-card-photo" data-picture-slot="contain" style="position:relative;$1">$2',
              )
          },
        )
        out = replaceSection(
          out,
          '<!-- Matching categories -->',
          '<!-- Products -->',
          (part) =>
            !results.categories.length || !['all', 'categories'].includes(tab)
              ? ''
              : part.replace(
                  /<a href="Archive.dc.html"[^>]*>[\s\S]*?<\/a>(\s*<a href="Archive.dc.html"[^>]*>[\s\S]*?<\/a>){3}/,
                  (match) => {
                    const template = match.match(
                      /<a href="Archive.dc.html"[^>]*>[\s\S]*?<\/a>/,
                    )?.[0]
                    return results.categories
                      .map(
                        (category) =>
                          template
                            ?.replace(
                              'href="Archive.dc.html"',
                              'href="/parts/' + escapeHtml(category.slug) + '"',
                            )
                            .replace(
                              />[^<]*<span/,
                              '>' + escapeHtml(category.name) + ' <span',
                            )
                            .replace('[N]', '') || '',
                      )
                      .join('')
                  },
                ),
        )
        out = replaceSection(
          out,
          '<!-- Products -->',
          '<!-- Guides -->',
          (part) =>
            !results.products.length || !['all', 'products'].includes(tab)
              ? ''
              : part
                  .replace(
                    '<button type="button"',
                    '<button data-dc-action="more" type="button"',
                  )
                  .replace(
                    /<div[^>]*><button[^>]*>Load more results<\/button><\/div>/,
                    results.products.length <=
                      (number(queryValue(query, 'limit'), 36) || 8)
                      ? ''
                      : '$&',
                  ),
        )
        out = replaceSection(out, '<!-- Guides -->', '<!-- Help -->', (part) =>
          !results.guides.length || !['all', 'guides'].includes(tab)
            ? ''
            : part.replace(
                /<a href="Guides.dc.html"[^>]*>[\s\S]*?<\/a>/g,
                (
                  (i = 0) =>
                  (row: string) => {
                    const guide = results.guides[i++]
                    return guide
                      ? row
                          .replace(
                            'href="Guides.dc.html"',
                            'href="/resources/' + escapeHtml(guide.slug) + '"',
                          )
                          .replace(
                            /<span>[^<]+<\/span><\/span><\/a>$/,
                            '<span>' +
                              escapeHtml(guide.name) +
                              '</span></span></a>',
                          )
                      : ''
                  }
                )(),
              ),
        )
        return out
      }
    } else if (name === 'Brands') {
      const brands = await getEntries('brands')
      const counts = await Promise.all(
        brands.map((brand) => getProducts({ brand: brand.id, limit: 1 })),
      )
      transform = (source) => {
        const cards = /<a href="Archive.dc.html"[^>]*>[\s\S]*?<\/a>/g
        const template = source.match(cards)?.[0] || ''
        let first = true
        return source.replace(cards, () => {
          if (!first) return ''
          first = false
          return brands
            .map((brand, i) =>
              template
                .replace(
                  'href="Archive.dc.html"',
                  'href="/brands/' + escapeHtml(brand.slug) + '"',
                )
                .replace(
                  '>JCB Genuine</span>',
                  '>' + escapeHtml(brand.name) + '</span>',
                )
                .replace('Brand logo', () => {
                  const logoUrl =
                    mediaUrl(brand.logo || brand.image) ||
                    (['jcb', 'cat', 'case', 'komatsu'].includes(brand.slug)
                      ? '/images/logo-' + brand.slug + '.webp'
                      : undefined)
                  return logoUrl
                    ? photo(logoUrl, brand.name)
                    : '<strong class="dc-brand-name">' +
                      escapeHtml(brand.name) +
                      '</strong>'
                })
                .replace(
                  '[N] parts',
                  counts[i].totalDocs +
                    (counts[i].totalDocs === 1 ? ' part' : ' parts'),
                ),
            )
            .join('')
        })
      }
    } else if (name === 'Machines') {
      const type =
        machineTypes.find(([key]) => key === queryValue(query, 'type'))?.[0] ||
        'all'
      const machines = footerMachines
      const kind = (title: string) =>
        /\bjs/i.test(title)
          ? 'excavator'
          : /\d{3}z/i.test(title)
            ? 'loader'
            : /loadall/i.test(title)
              ? 'tele'
              : 'backhoe'
      context.types = tabs(machineTypes, type, 'type')
      const filtered = machines.filter(
        (item) => type === 'all' || kind(item.name) === type,
      )
      context.machines = filtered.map((item) => ({
        name: item.name,
        href: '/machines/' + item.slug,
        parts: [],
        image:
          mediaUrl(item.image) ||
          (kind(item.name) === 'excavator'
            ? '/images/excavator.webp'
            : kind(item.name) === 'loader'
              ? '/images/wheel-loader.webp'
              : '/images/backhoe.webp'),
        typeLabel: machineLabels[kind(item.name)],
      }))
      const matchingParts = filtered.length
        ? (
            await getProducts({
              machine: filtered.map((item) => Number(item.id)),
              limit: 16,
            })
          ).docs
        : []
      context.filterProducts = matchingParts.map((item) => card(item, settings))
      context.count = filtered.length
      transform = (source) =>
        source
          .replace(
            /(<sc-for list="{{machines}}"[\s\S]*?)href="Archive.dc.html"/,
            '$1href="{{m.href}}"',
          )
          .replace(
            'Machine photo',
            '<img class="dc-slot-image" loading="lazy" decoding="async" src="{{m.image}}" alt="{{m.name}}">',
          )
          .replace(/<span[^>]*>\[N\] parts<\/span>/, '')
          .replace(
            '</main>',
            '<section class="dc-machine-parts"><h2>Compatible parts</h2>' +
              (matchingParts.length
                ? catalogCardGrid
                : '<p>No compatible parts are listed for this machine type yet. <a href="/rfq">Ask the parts desk for a quote</a>.</p>') +
              '</section></main>',
          )
          .replace(/<form(?=\s|>)/, '<form action="/rfq"')
          .replace('id="sn"', 'id="sn" name="serial" required maxlength="120"')
          .replace(
            'Search by machine serial number',
            'Get help by machine serial number',
          )
          .replace('Find parts →', 'Request a match →')
          .replace(
            /<a(?: class="btn")? href="(?:Contact|Search)\.dc\.html"([^>]*?)>([\s\S]*?)<\/a>(\s*<\/form>)/,
            '<button class="btn" type="submit"$1>$2</button>$3',
          )
    } else if (name === 'Guides') {
      const guideList = await getEntries('guides')
      const topic = queryValue(query, 'topic') || 'all'
      const classify = (item: Entry) =>
        /seal/i.test(item.name)
          ? 'seals'
          : /hydraulic|pump/i.test(item.name)
            ? 'hydraulics'
            : /engine/i.test(item.name)
              ? 'engine'
              : /maintenance|service/i.test(item.name)
                ? 'maintenance'
                : 'ordering'
      context.topics = tabs(guideTypes, topic, 'topic')
      const matchingGuides = guideList.filter(
        (item) => topic === 'all' || classify(item) === topic,
      )
      context.guides = matchingGuides.map((item) => ({
        title: item.name,
        excerpt: item.description,
        image: mediaUrl(item.image) || '/images/part-3.webp',
        topicLabel: classify(item).toUpperCase(),
        href: '/resources/' + item.slug,
      }))
      const featured = topic === 'all' ? guideList[0] : undefined
      transform = (source) =>
        (featured
          ? source
          : source.replace(
              /<!-- Featured -->\s*<article[\s\S]*?<\/article>/,
              '',
            )
        )
          .replace(
            /(<sc-for list="{{guides}}"[\s\S]*?)href="Guides.dc.html"/,
            '$1href="{{g.href}}"',
          )
          .replace('Featured guide image', () =>
            photo(mediaUrl(featured?.image) || '/images/part-3.webp', ''),
          )
          .replace(
            /(<div style="aspect-ratio: 16 \/ 9;[^"]*">)Guide image/,
            '$1<img class="dc-slot-image" loading="lazy" decoding="async" src="{{g.image}}" alt="">',
          )
          .replace(
            'How to Identify the Right JCB Ram Seal Kit',
            escapeHtml(
              featured?.name || 'How to Identify the Right JCB Ram Seal Kit',
            ),
          )
          .replace(
            /href="Guides.dc.html"([^>]*>)Read guide/,
            'href="' +
              (featured
                ? '/resources/' + escapeHtml(featured.slug)
                : '/resources') +
              '"$1Read guide',
          )
          .replace(
            'Measure the rod and bore, read the ram markings and match the kit to your machine — before you strip the cylinder.',
            () => escapeHtml(featured?.description),
          )
          .replace(/<nav aria-label="Pagination"[\s\S]*?<\/nav>/, '')
          .replace('[Date] · [X] min read', '')
          .replaceAll('[X] min read', '')
          .replace(
            '</main>',
            matchingGuides.length
              ? '</main>'
              : '<p>No guides in this topic. <a href="/resources">View all guides</a></p></main>',
          )
    } else if (name === 'Export') {
      const locations = await getEntries('destinations')
      context.regions = regions.map(([name, list]) => ({
        name,
        time: 'On request',
        countries: locations
          .filter((entry) => list.split('|').includes(entry.name))
          .map((entry) => ({
            name: entry.name,
            href: '/export/' + entry.slug,
          })),
        other: !locations.some((entry) => list.split('|').includes(entry.name)),
      }))
      transform = (source) =>
        source
          .replace(
            '{{r.list}}',
            '<sc-for list="{{r.countries}}" as="c"><a class="dc-destination-link" href="{{c.href}}">{{c.name}}</a></sc-for><sc-if value="{{r.other}}"><a href="/contact">Ask about delivery options to your destination.</a></sc-if>',
          )
          .replace(
            'style="margin-top: 28px; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px"',
            'class="dc-export-regions-grid" style="margin-top: 32px"',
          )
          .replace(
            /(<\/div>\s*<\/section>\s*<dc-import name="Footer")/,
            '<nav class="dc-related-service dc-export-incoterms" aria-label="Shipping information"><a href="/export-process">Shipping &amp; Incoterms</a></nav>$1',
          )
    } else if (name === 'Rfq' || name === 'Contact') {
      context.showForm = true
      context.sent = true
      context.send = 'submit'
      context.reset = 'reset'
      if (name === 'Contact')
        context.types = tabs(
          [
            'Price quote',
            'Identify a part',
            'Bulk / workshop order',
            'Other',
          ].map((label) => [label, label]),
          'Price quote',
          'inquiry',
        )
      if (name === 'Rfq') {
        const part = queryValue(query, 'part')
        const qty = number(queryValue(query, 'qty'), 99) || 1
        context.rows = Array.from({ length: 3 }, (_, i) => ({
          n: i + 1,
          pn: i === 0 ? part : '',
          desc: '',
          qty: i === 0 ? qty : 1,
          remove: 'remove',
        }))
        context.count = 3
        context.add = 'add'
      }
      transform = (source) =>
        source
          .replace(
            /(<textarea id="r-notes"[^>]*>)<\/textarea>/,
            (_, field: string) => {
              const serial = queryValue(query, 'serial')
              return (
                field +
                (serial ? escapeHtml('Machine serial number: ' + serial) : '') +
                '</textarea>'
              )
            },
          )
          .replace(
            /(<div[^>]*>){{count}}(?= <span[^>]*>part lines)/,
            '$1<span class="dc-row-count">{{count}}</span>',
          )
          .replace(
            '<sc-if value="{{showForm}}" hint-placeholder-val="{{true}}">',
            '<sc-if value="{{showForm}}" hint-placeholder-val="{{true}}"><div data-dc-form>',
          )
          .replace(/<\/sc-if>(\s*<sc-if value="{{sent}}")/, '</div></sc-if>$1')
          .replace(
            '<sc-if value="{{sent}}" hint-placeholder-val="{{false}}">',
            '<sc-if value="{{sent}}" hint-placeholder-val="{{false}}"><div data-dc-success hidden>',
          )
          .replace(
            /(<button type="button" data-dc-action="{{reset}}"[^>]*>[^<]*<\/button>[\s\S]*?)(<\/sc-if>)/,
            '$1</div>$2',
          )
    }

    const { markup, css } = boardMarkup(name, context, transform)
    const relatedAction =
      name === 'Contact'
        ? '<a href="/rfq">Request a Quote (RFQ)</a>'
        : name === 'Rfq'
          ? '<a href="/contact">Contact Us</a>'
          : ''
    const html = fillBoardContent(name, markup, settings, productTitleImage)
      .replace(
        /<nav aria-label="Main"/,
        '<nav class="dc-header-nav" aria-label="Main"',
      )
      .replaceAll(
        "font-family: 'Plus Jakarta Sans'",
        'font-family: var(--dc-jakarta)',
      )
      .replaceAll(
        "font-family: 'JetBrains Mono'",
        'font-family: var(--dc-mono)',
      )
      .replaceAll('font-family: Inter', 'font-family: var(--dc-inter)')
      .replaceAll(' Inter, sans-serif', ' var(--dc-inter), sans-serif')
      .replace(
        /<a([^>]+href="\/contact"[^>]*)>([\s\S]*?)<\/a>/g,
        (full, attrs: string, label: string) =>
          /WhatsApp/i.test(label) && chat !== '/contact'
            ? '<a' +
              attrs.replace(
                'href="/contact"',
                'href="' + escapeHtml(chat) + '"',
              ) +
              '>' +
              label +
              '</a>'
            : full,
      )
      .replace(
        '</main>',
        relatedAction
          ? '<nav class="dc-related-service" aria-label="Other ways to get help">' +
              relatedAction +
              '</nav></main>'
          : '</main>',
      )
      .replaceAll(
        '[info@ajtechparts.com]',
        escapeHtml(
          settings.email && !settings.email.endsWith('.example')
            ? settings.email
            : 'Use the contact form',
        ),
      )
      .replaceAll(
        '[+00 000 0000000]',
        escapeHtml(
          settings.phone || settings.whatsapp || 'Contact the parts desk',
        ),
      )
    return (
      <>
        <style>{css}</style>
        <BoardControls
          key={name + ':' + (identifier || '') + ':' + JSON.stringify(query)}
          name={name}
          html={html}
          product={productInteraction}
        />
      </>
    )
  }
}
