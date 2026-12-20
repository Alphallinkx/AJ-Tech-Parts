import type { Settings } from '@/lib/payload'
import { escapeHtml, photo, type BoardName } from './templates'

const copy = [
  [
    '— [City, Country] · Delivering across [Your Region]',
    '— Domestic and export enquiries',
  ],
  [
    'Average response: [XX] minutes',
    'Include your part number or a clear photo',
  ],
  ['View All [X,XXX]+ Parts', 'View the full parts catalog'],
  [
    'Fields marked * are required. We usually reply within [XX] minutes in working hours.',
    'Fields marked * are required. Include a part number or machine model so we can identify what you need.',
  ],
  [
    '[Answer — e.g. WhatsApp messages in working hours are answered within minutes.]',
    'Send the part number, machine model and quantity with your enquiry. If the number is unreadable, include a photo of the old part and the machine plate.',
  ],
  [
    '[Answer — delivery areas, couriers and typical delivery times.]',
    'Include your delivery city and country. We’ll confirm the available shipping options and estimated timing with your quote.',
  ],
  [
    '[Answer — bank transfer, cash and other methods you accept.]',
    'Your quote will list the available payment methods and any deposit or balance due before dispatch.',
  ],
  [
    '[Edit grades and descriptions to match what AJ Tech Parts actually stocks.]',
    'Ask the parts desk to confirm the available grade, fitment and warranty for the part number on your quote.',
  ],
  [
    'Door-to-door for urgent, small parts. Typically [X–Y] working days.',
    'Air courier is an option for urgent, compact orders. We’ll confirm the route and estimated transit time when quoting.',
  ],
  [
    'Trucked to neighbouring countries [where available].',
    'Road freight can be quoted where the destination and shipment size allow it.',
  ],
  [
    '[Bank transfer / other payment terms].',
    'Review the part list, freight charges and payment terms on your written quote.',
  ],
  [
    'Certificate of origin [on request]',
    'Ask whether a certificate of origin is available for your order',
  ],
  [
    'Our [City] warehouse holds thousands of JCB parts on organised racks, so most orders are picked, checked and packed the same day.',
    'We source replacement parts for backhoe loaders, excavators and other earthmoving machines. Send your part number and machine serial number so we can check fitment before quoting.',
  ],
  [
    '[Today: team size, the machines you specialise in, and your service area.]',
    'We help workshops, fleet operators and distributors identify service and repair parts. We can quote individual replacements and consolidate multi-line orders for domestic or export delivery.',
  ],
  ['Map / shop front photo', 'Contact the parts desk to plan a visit.'],
  ['We accept:', 'Payment:'],
  ['e.g. JCB3DX[SERIAL]', 'Enter the serial number on the machine plate'],
  [
    '[Founder story — how AJ Tech Parts started, who you serve and what makes you different. Two or three short paragraphs.]',
    'AJ Tech Parts was founded to make sourcing reliable JCB spare parts straightforward for workshops, fleet operators, and international buyers — backed by accurate part-number matching and fast dispatch.',
  ],
  [
    "Drop each brand's logo into a tile and replace the name.",
    'Genuine and OEM-grade replacement parts across leading earthmoving equipment brands.',
  ],
] as const

const images: Record<string, string> = {
  'JCB 3DX photo': 'backhoe.webp',
  'JCB 4DX photo': 'backhoe.webp',
  'JCB JS200 photo': 'excavator.webp',
  'JCB 3CX photo': 'backhoe.webp',
  'JCB 432ZX photo': 'wheel-loader.webp',
  'JCB Loadall photo': 'wheel-loader.webp',
  'Hydraulic parts photo': 'part-0.webp',
  'Engine parts photo': 'system-engine.webp',
  'Transmission parts photo': 'part-4.webp',
  'Electrical parts photo': 'system-electrical.webp',
  'Warehouse / shop photo': 'warehouse.webp',
  'Warehouse wide photo': 'warehouse.webp',
  'Team / founder photo': 'warehouse.webp',
  'Racks &amp; storage': 'warehouse.webp',
  'Packing area': 'export-shipment.webp',
  'Packed export shipment photo': 'export-shipment.webp',
  'Map / shop front photo': 'warehouse.webp',
  'Map screenshot': 'warehouse.webp',
  'Featured guide image': 'guide-seals.webp',
  'Guide image': 'guide-filters.webp',
  'Inspection desk': 'warehouse.webp',
  'Shop counter': 'warehouse.webp',
  'Team at work': 'warehouse.webp',
  'Shop front': 'warehouse.webp',
}

const titleImages: Partial<Record<BoardName, string>> = {
  Archive: '/images/warehouse.webp',
  Brands: '/images/hero-desktop.avif',
  Contact: '/images/warehouse.webp',
  Export: '/images/export-shipment.webp',
  Facility: '/images/warehouse.webp',
  Guides: '/images/guide-seals.webp',
  Machines: '/images/backhoe.webp',
  Product: '/images/hero-desktop.avif',
  Rfq: '/images/warehouse.webp',
  Search: '/images/system-engine.webp',
}

export function fillBoardContent(
  name: BoardName,
  markup: string,
  settings: Settings,
  productImage?: string,
) {
  let html = markup
  if (name === 'Main')
    html = html.replace(
      /<!-- 13\. Registrations -->[\s\S]*?(?=<!-- 14\. Closing CTA -->)/,
      '',
    )
  html = html.replace(
    /(<div data-picture-slot[^>]*>)([^<]+)(<\/div>)/g,
    (full, open: string, label: string, close: string) =>
      images[label]
        ? open + photo('/images/' + images[label], '') + close
        : full,
  )
  const titleImage = productImage || titleImages[name]
  if (titleImage) {
    const visual =
      '<div class="dc-title-image" aria-hidden="true">' +
      photo(titleImage, '', true) +
      '</div>'
    if (name === 'Product') {
      const heading = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0]
      if (heading) {
        html = html
          .replace(heading, '')
          .replace(
            /<main\b/,
            () =>
              '<section class="dc-title-bar dc-product-title">' +
              visual +
              '<div class="dc-product-title-inner">' +
              heading +
              '</div></section><main',
          )
      }
    } else {
      html = html.replace(
        /<section(?=\s|>)([^>]*)>/,
        (_, attrs: string) =>
          '<section class="dc-title-bar' +
          (name === 'Search' ? ' dc-title-light' : '') +
          '"' +
          attrs +
          '>' +
          visual,
      )
    }
  }

  for (const [placeholder, content] of copy)
    html = html.replaceAll(placeholder, () => escapeHtml(content))

  const address =
    settings.address && !/to be confirmed/i.test(settings.address)
      ? settings.address
      : 'Contact the parts desk for the pickup address'
  const hours =
    settings.hours && !/to be confirmed/i.test(settings.hours)
      ? settings.hours
      : 'Contact us to confirm opening hours'
  return html
    .replace(/<span[^>]*>(?:Bank Transfer|Cash)<\/span>/g, '')
    .replace(/(?:Mon–Sat · )?\[9:00–19:00\]|\[9:00 – 19:00\]/g, () =>
      escapeHtml(hours),
    )
    .replace(/\[Street, Area, City, Country\]|\[Shop address, City\]/g, () =>
      escapeHtml(address),
    )
    .replaceAll('[Closed]', 'Ask before visiting')
    .replaceAll('[Replies 7 days]', 'Send your parts list')
    .replaceAll('[Payment method]', 'Confirm on your quote')
    .replace(/\[X,XXX\]\+ parts on shelf/g, 'Ask for current availability')
    .replace(
      />\[Year\]<\/([^>]+)>\s*<([^>]+)>ESTABLISHED/g,
      '>JCB</$1><$2>MACHINE FOCUS',
    )
    .replace(
      />\[X,XXX\]\+<\/([^>]+)>\s*<([^>]+)>PARTS IN STOCK/g,
      '>Parts</$1><$2>SEARCH BY REFERENCE',
    )
    .replace(
      />\[X,XXX\] m²<\/([^>]+)>\s*<([^>]+)>WAREHOUSE SPACE/g,
      '>Fitment</$1><$2>CHECK BY MODEL',
    )
    .replace(
      />\[XX\]\+<\/([^>]+)>\s*<([^>]+)>CITIES SERVED/g,
      '>Export</$1><$2>FREIGHT QUOTES',
    )
    .replace(
      />\[XX\]\+<\/([^>]+)>\s*<([^>]+)>YEARS OF EXPERIENCE/g,
      '>RFQ</$1><$2>MULTI-LINE ORDERS',
    )
}
