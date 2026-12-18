import path from 'node:path'
import {
  getPayload,
  type Payload,
  type CollectionSlug,
  type RequiredDataFromCollectionSlug,
} from 'payload'
import config from '@/payload.config'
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
  pageContent,
} from '@/lib/demo'

const required = [
  'DATABASE_URL',
  'PAYLOAD_SECRET',
  'SEED_ADMIN_EMAIL',
  'SEED_ADMIN_PASSWORD',
] as const
for (const key of required)
  if (!process.env[key]) throw new Error(`Set ${key} in .env first.`)
if ((process.env.SEED_ADMIN_PASSWORD?.length || 0) < 14)
  throw new Error('Use an admin password with at least 14 characters.')

const payload = await getPayload({ config })
const lexical = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text,
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    ],
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
  },
})
type Key = number
async function newRecord<T extends CollectionSlug>(
  collection: T,
  key: string,
  value: string,
  data: Record<string, unknown>,
) {
  const { docs } = await payload.find({
    collection,
    where: { [key]: { equals: value } },
    limit: 1,
    depth: 0,
  })
  return (
    docs[0] ||
    payload.create({
      collection,
      data: data as RequiredDataFromCollectionSlug<T>,
    })
  )
}
async function media(file: string, alt: string) {
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { equals: path.basename(file) } },
    limit: 1,
  })
  return (
    docs[0] ||
    (await payload.create({
      collection: 'media',
      data: { alt },
      filePath: path.resolve('public', file.replace(/^\//, '')),
    }))
  ).id
}
async function seed(instance: Payload) {
  const users = await instance.count({ collection: 'users' })
  if (!users.totalDocs)
    await instance.create({
      collection: 'users',
      data: {
        email: String(process.env.SEED_ADMIN_EMAIL),
        password: String(process.env.SEED_ADMIN_PASSWORD),
        role: 'admin',
      },
    })
  const old = await instance.findGlobal({ slug: 'site-settings' })
  if (!old.company) {
    await instance.updateGlobal({ slug: 'site-settings', data: demoSettings })
    await instance.updateGlobal({ slug: 'header', data: { links: demoNav } })
  }
  const imageIDs = new Map<string, Key>()
  const descriptions = [
    'Illustration of a hydraulic gear pump',
    'Illustration of a hydraulic hose',
    'Illustration of an engine filter',
    'Illustration of a seal kit',
    'Illustration of bucket teeth',
    'Illustration of bearings and bushes',
  ]
  for (let i = 0; i < 6; i++) {
    const url = `/images/part-${i}.webp`
    imageIDs.set(url, await media(url, descriptions[i]))
  }
  imageIDs.set(
    '/images/hero.webp',
    await media(
      '/images/hero.webp',
      'Illustration of a yellow backhoe loader at a quarry',
    ),
  )
  for (const file of new Set(demoMachines.map((machine) => machine.image))) {
    const subject = path.basename(file, '.webp').replaceAll('-', ' ')
    imageIDs.set(file, await media(file, 'Illustration of a yellow ' + subject))
  }
  const categories = new Map<Key, Key>(),
    brands = new Map<Key, Key>(),
    machines = new Map<Key, Key>()
  for (const { id, image, ...entry } of demoCategories)
    categories.set(
      id,
      (
        await newRecord('categories', 'slug', entry.slug, {
          ...entry,
          image: imageIDs.get(image),
        })
      ).id,
    )
  for (const { id, ...entry } of demoBrands)
    brands.set(id, (await newRecord('brands', 'slug', entry.slug, entry)).id)
  for (const { id, image, brand, ...entry } of demoMachines)
    machines.set(
      id,
      (
        await newRecord('machines', 'slug', entry.slug, {
          ...entry,
          image: imageIDs.get(image),
          brand: brands.get(brand.id),
        })
      ).id,
    )
  for (const { slug, ...entry } of demoDestinations) {
    const { id: ignored, ...data } = entry
    void ignored
    await newRecord('destinations', 'slug', slug, {
      ...data,
      slug,
      content: lexical(data.description),
    })
  }
  for (const { id, image, ...entry } of demoGuides) {
    void id
    await newRecord('guides', 'slug', entry.slug, {
      ...entry,
      image: imageIDs.get(image),
      content: lexical(entry.description),
      _status: 'published',
    })
  }
  for (const {
    id,
    category,
    brands: partBrands,
    compatibleMachines,
    images,
    ...product
  } of demoProducts) {
    void id
    await newRecord('products', 'partNumber', product.partNumber, {
      ...product,
      category: categories.get(category.id),
      brands: partBrands.map((b) => brands.get(b.id)),
      compatibleMachines: compatibleMachines.map((m) => machines.get(m.id)),
      images: images.map((i) => ({ image: imageIDs.get(i.image) })),
      description: lexical(product.shortDescription),
      _status: 'published',
    })
  }
  await newRecord('pages', 'slug', 'home', {
    title: 'JCB & earthmoving spare parts',
    slug: 'home',
    _status: 'published',
    layout: homeBlocks.map((block) => ({
      ...block,
      image: block.image ? imageIDs.get(block.image) : undefined,
    })),
  })
  for (const [slug, entry] of Object.entries(pageContent)) {
    const editorial = [
      'about',
      'export-process',
      'privacy',
      'terms',
      'disclaimer',
    ].includes(slug)
    await newRecord('pages', 'slug', slug, {
      slug,
      title: entry.title,
      description: editorial ? undefined : entry.body,
      _status: 'published',
      layout: editorial
        ? [
            { blockType: 'richText', content: lexical(entry.body) },
            ...(slug === 'export-process'
              ? [{ blockType: 'steps', title: 'From parts list to dispatch' }]
              : []),
          ]
        : [],
    })
  }
}
try {
  await seed(payload)
  console.log('AJ Tech Parts demo content seeded.')
} finally {
  await payload.destroy()
}
