import type {
  Access,
  Block,
  CollectionConfig,
  CollectionSlug,
  Field,
  GlobalConfig,
} from 'payload'
import { revalidateTag } from 'next/cache'
import { normalizePart, slug } from '@/lib/demo'

export const adminOnly: Access = ({ req }) => req.user?.role === 'admin'
const staff: Access = ({ req }) => Boolean(req.user)
const published: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }
const changed = () => {
  try {
    revalidateTag('catalog', { expire: 0 })
  } catch {}
}
const hooks = { afterChange: [changed], afterDelete: [changed] }
const text = (name: string, required = false): Field => ({
  name,
  type: 'text',
  required,
})
const area = (name: string): Field => ({ name, type: 'textarea' })
const options = (
  name: string,
  values: string[],
  defaultValue?: string,
): Field => ({ name, type: 'select', options: values, defaultValue })
const upload = (name: string): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
})
const relation = (
  name: string,
  relationTo: CollectionSlug,
  hasMany = false,
): Field =>
  hasMany
    ? { name, type: 'relationship', relationTo, hasMany: true }
    : { name, type: 'relationship', relationTo }
const array = (name: string, fields: Field[]): Field => ({
  name,
  type: 'array',
  fields,
})
const seo: Field = {
  name: 'seo',
  type: 'group',
  fields: [text('title'), area('description'), upload('image')],
}
const rich = (name: string): Field => ({ name, type: 'richText' })
const numeric = (name: string, defaultValue?: number): Field => ({
  name,
  type: 'number',
  min: 0,
  defaultValue,
})
const flag = (name: string): Field => ({ name, type: 'checkbox' })

export const blockNames = [
  'hero',
  'searchHero',
  'quickLinks',
  'marquee',
  'trustBadges',
  'whatsAppPhotoCTA',
  'productGrid',
  'machineGrid',
  'categoryGrid',
  'exportNetwork',
  'capabilities',
  'stats',
  'guidesTeaser',
  'certificates',
  'ctaBand',
  'faq',
  'imageText',
  'richText',
  'gallery',
  'steps',
  'divider',
]
export const blocks: Block[] = blockNames.map((name) => ({
  slug: name,
  labels: {
    singular: name
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase()),
    plural: 'Blocks',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            text('eyebrow'),
            text('title'),
            area('body'),
            upload('image'),
            text('linkLabel'),
            text('href'),
            numeric('limit'),
            array('items', [
              text('label', true),
              text('value'),
              area('body'),
              text('href'),
              upload('image'),
            ]),
            ...(name === 'productGrid'
              ? [
                  options(
                    'source',
                    ['Featured', 'Category', 'Machine', 'Manual'],
                    'Featured',
                  ),
                  relation('category', 'categories'),
                  relation('machine', 'machines'),
                  relation('products', 'products', true),
                ]
              : []),
            ...(name === 'richText' ? [rich('content')] : []),
          ],
        },
        {
          label: 'Design',
          fields: [
            flag('disabled'),
            options('background', ['Black', 'Charcoal', 'Paper', 'White']),
            options('padding', ['S', 'M', 'L', 'XL'], 'L'),
            options('width', ['Standard', 'Narrow', 'Wide']),
            options(
              'entrance',
              ['None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger'],
              'Fade up',
            ),
            numeric('delay'),
            flag('hideOnMobile'),
            flag('hideOnDesktop'),
            text('anchor'),
          ],
        },
      ],
    },
  ],
}))

function content(
  collection: string,
  fields: Field[],
  title = 'name',
  drafts = false,
): CollectionConfig {
  return {
    slug: collection,
    admin: { useAsTitle: title },
    access: {
      read: drafts ? published : () => true,
      create: staff,
      update: staff,
      delete: staff,
    },
    versions: drafts
      ? { drafts: { autosave: true, schedulePublish: true } }
      : undefined,
    hooks,
    fields: [
      text(title, true),
      {
        name: 'slug',
        type: 'text',
        unique: true,
        index: true,
        hooks: {
          beforeValidate: [
            ({ value, siblingData }) =>
              slug(String(value || siblingData?.[title] || '')),
          ],
        },
        required: true,
      },
      ...fields,
      seo,
    ],
  }
}
const statuses = ['In stock', 'On request', 'Out of stock']
const products = content(
  'products',
  [
    {
      name: 'partNumber',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'partNumberSearch',
      type: 'text',
      index: true,
      admin: { hidden: true },
      hooks: {
        beforeValidate: [
          ({ siblingData, value }) =>
            siblingData?.partNumber
              ? normalizePart(String(siblingData.partNumber))
              : value,
        ],
      },
    },
    array('crossReferenceNumbers', [text('number', true)]),
    text('hsnCode'),
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    relation('brands', 'brands', true),
    relation('compatibleMachines', 'machines', true),
    {
      name: 'images',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    area('shortDescription'),
    rich('description'),
    array('specifications', [text('label', true), text('value', true)]),
    text('dimensions'),
    text('weight'),
    text('material'),
    options('condition', ['Genuine', 'OEM', 'Aftermarket'], 'Aftermarket'),
    options('availability', statuses, 'On request'),
    { name: 'moq', type: 'number', min: 1, defaultValue: 1 },
    flag('featured'),
    flag('fastMoving'),
    relation('relatedProducts', 'products', true),
    area('shipping'),
  ],
  'name',
  true,
)
products.admin = {
  useAsTitle: 'name',
  defaultColumns: ['name', 'partNumber', 'category', 'availability'],
  listSearchableFields: ['name', 'partNumber', 'partNumberSearch'],
}
const pages = content(
  'pages',
  [
    area('description'),
    { name: 'layout', type: 'blocks', blocks, admin: { initCollapsed: true } },
  ],
  'title',
  true,
)
pages.admin = {
  useAsTitle: 'title',
  livePreview: {
    url: ({ data }) =>
      `/api/preview?slug=${encodeURIComponent(data.slug || 'home')}`,
  },
  preview: (data) =>
    `/api/preview?slug=${encodeURIComponent(String(data.slug || 'home'))}`,
}

const identity = [
  text('fullName', true),
  text('company'),
  { name: 'email', type: 'email' } as Field,
  text('whatsapp'),
]
function inbox(name: string, fields: Field[]): CollectionConfig {
  return {
    slug: name,
    admin: {
      useAsTitle: name === 'rfqs' ? 'reference' : 'fullName',
      defaultColumns: ['fullName', 'email', 'status', 'createdAt'],
    },
    access: {
      create: adminOnly,
      read: staff,
      update: adminOnly,
      delete: adminOnly,
    },
    fields: [
      ...identity,
      ...fields,
      options('status', ['New', 'Contacted', 'Closed'], 'New'),
      area('internalNotes'),
    ],
  }
}
export const collections: CollectionConfig[] = [
  {
    slug: 'users',
    auth: true,
    access: {
      create: adminOnly,
      read: adminOnly,
      update: adminOnly,
      delete: adminOnly,
    },
    fields: [
      { ...options('role', ['admin', 'editor'], 'editor'), saveToJWT: true },
    ] as Field[],
  },
  {
    slug: 'media',
    access: { read: () => true, create: staff, update: staff, delete: staff },
    hooks,
    fields: [text('alt', true)],
    upload: {
      staticDir: 'media',
      mimeTypes: [
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/avif',
        'application/pdf',
      ],
      focalPoint: true,
      imageSizes: [
        { name: 'thumbnail', width: 400, height: 300 },
        { name: 'large', width: 1400 },
      ],
    },
  },
  {
    slug: 'rfq-files',
    access: {
      read: adminOnly,
      create: adminOnly,
      update: adminOnly,
      delete: adminOnly,
    },
    fields: [],
    upload: {
      staticDir: 'rfq-files',
      mimeTypes: [
        'image/jpeg',
        'image/png',
        'application/pdf',
        'text/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      ],
    },
  },
  {
    slug: 'form-attempts',
    admin: { hidden: true },
    access: {
      read: adminOnly,
      create: adminOnly,
      update: adminOnly,
      delete: adminOnly,
    },
    fields: [{ name: 'key', type: 'text', unique: true, required: true }],
  },
  products,
  content('categories', [
    upload('image'),
    text('icon'),
    area('description'),
    numeric('order'),
    relation('parent', 'categories'),
  ]),
  content('brands', [upload('logo'), area('description')]),
  content('machines', [
    relation('brand', 'brands'),
    upload('image'),
    area('description'),
    array('variants', [
      text('years'),
      text('engine'),
      text('pump'),
      area('notes'),
    ]),
    array('faq', [text('question', true), area('answer')]),
  ]),
  content('destinations', [
    upload('flag'),
    text('sea'),
    text('air'),
    text('ports'),
    area('description'),
    rich('content'),
  ]),
  content(
    'guides',
    [
      upload('image'),
      area('description'),
      rich('content'),
      text('category'),
      text('author'),
      { name: 'publishedAt', type: 'date' },
    ],
    'name',
    true,
  ),
  content('certificates', [
    text('issuer'),
    text('number'),
    upload('image'),
    { name: 'validUntil', type: 'date' },
  ]),
  pages,
  inbox('inquiries', [
    options('subject', ['Product inquiry', 'Bulk order', 'Export', 'Other']),
    area('message'),
    relation('attachments', 'rfq-files', true),
  ]),
  inbox('rfqs', [
    { name: 'reference', type: 'text', unique: true, required: true },
    text('businessType'),
    text('country'),
    text('brand'),
    text('machine'),
    array('parts', [text('partNumber'), numeric('quantity'), area('notes')]),
    text('shipping'),
    text('urgency'),
    text('port'),
    area('notes'),
    relation('attachments', 'rfq-files', true),
  ]),
]

function global(slug: string, label: string, fields: Field[]): GlobalConfig {
  return {
    slug,
    label,
    fields,
    access: { read: () => true, update: adminOnly },
    hooks: { afterChange: [changed] },
  }
}
const links = [text('label', true), text('href', true)]
export const globals = [
  global('site-settings', 'Site Settings', [
    text('company'),
    upload('logo'),
    text('trustLine'),
    text('phone'),
    text('whatsapp'),
    text('email'),
    text('address'),
    text('mapsUrl'),
    text('mapsEmbed'),
    text('hours'),
    text('certification'),
    array('socials', links),
    area('disclaimer'),
    seo,
    {
      type: 'collapsible',
      label: 'WhatsApp Templates',
      fields: [
        area('productTemplate'),
        area('generalTemplate'),
        area('photoTemplate'),
        area('machineTemplate'),
      ],
    },
  ]),
  global('header', 'Header', [
    array('links', [...links, array('children', links)]),
  ]),
  global('footer', 'Footer', [
    array('columns', [text('title', true), array('links', links)]),
  ]),
  global(
    'theme',
    'Theme',
    ['primary', 'accent', 'background', 'text'].map((name): Field => ({
      name,
      type: 'text',
      validate: (value: string | null | undefined) =>
        !value ||
        /^#[0-9a-f]{6}$/i.test(value) ||
        'Enter a six-digit hex color.',
    })),
  ),
  global('announcement', 'Announcement Bar', [
    flag('enabled'),
    text('text'),
    text('href'),
  ]),
]
