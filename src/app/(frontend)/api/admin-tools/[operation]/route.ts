import type { Product } from '@/payload-types'
import { parse } from 'csv-parse/sync'
import { cms, cmsEnabled } from '@/lib/payload'
import { normalizePart, slug } from '@/lib/demo'

const columns = [
  'name',
  'partNumber',
  'category',
  'shortDescription',
  'availability',
  'condition',
  'moq',
  'imageFilename',
] as const
const template =
  'name,partNumber,category,shortDescription,availability,condition,moq,imageFilename\nHydraulic Gear Pump,20/925327,hydraulic-pump-drive,Sample description,On request,Aftermarket,1,part-0.webp\n'
const csvCell = (value: unknown) => {
  const raw = String(value ?? '')
  const safe = /^[=+\-@\t\r]/.test(raw) ? "'" + raw : raw
  return '"' + safe.replace(/"/g, '""') + '"'
}
function csv(body: string, filename: string) {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
async function admin(request: Request) {
  if (!cmsEnabled) return
  const instance = await cms()
  const { user } = await instance.auth({ headers: request.headers })
  if (user?.role === 'admin') return instance
}
type Props = { params: Promise<{ operation: string }> }
export async function GET(request: Request, { params }: Props) {
  const instance = await admin(request)
  if (!instance) return new Response('Unauthorized', { status: 401 })
  const { operation } = await params
  if (operation === 'template') return csv(template, 'aj-product-template.csv')
  if (operation === 'products') {
    const { docs } = await instance.find({
      collection: 'products',
      pagination: false,
      depth: 2,
      draft: true,
    })
    const rows = docs.map((product) =>
      columns
        .map((key) => {
          if (key === 'category')
            return csvCell(
              (typeof product.category === 'object' &&
                product.category?.slug) ||
                '',
            )
          if (key === 'imageFilename') {
            const image = product.images?.[0]?.image
            return csvCell((typeof image === 'object' && image?.filename) || '')
          }
          return csvCell(product[key])
        })
        .join(','),
    )
    return csv([columns.join(','), ...rows].join('\r\n'), 'aj-products.csv')
  }
  if (operation === 'rfqs') {
    const fields = [
      'reference',
      'status',
      'fullName',
      'company',
      'email',
      'whatsapp',
      'businessType',
      'country',
      'brand',
      'machine',
      'shipping',
      'urgency',
      'port',
      'notes',
      'parts',
      'createdAt',
    ] as const
    const { docs } = await instance.find({
      collection: 'rfqs',
      pagination: false,
      depth: 0,
    })
    return csv(
      [
        fields.join(','),
        ...docs.map((row) =>
          fields
            .map((field) =>
              csvCell(
                field === 'parts' ? JSON.stringify(row.parts) : row[field],
              ),
            )
            .join(','),
        ),
      ].join('\r\n'),
      'aj-rfqs.csv',
    )
  }
  return new Response('Not found', { status: 404 })
}
export async function POST(request: Request, { params }: Props) {
  if ((await params).operation !== 'import')
    return new Response('Not found', { status: 404 })
  const expected = new URL(request.url).origin
  const origin = request.headers.get('origin')
  if (
    !origin ||
    (origin !== expected && origin !== process.env.NEXT_PUBLIC_SITE_URL)
  )
    return new Response('Invalid origin', { status: 403 })
  const instance = await admin(request)
  if (!instance) return new Response('Unauthorized', { status: 401 })
  if (Number(request.headers.get('content-length') || 0) > 2_500_000)
    return Response.json({ error: 'Use a CSV under 2 MB.' }, { status: 413 })
  const file = (await request.formData()).get('file')
  if (
    typeof file === 'string' ||
    !file ||
    file.size > 2_000_000 ||
    !file.name.toLowerCase().endsWith('.csv')
  )
    return Response.json({ error: 'Choose a CSV under 2 MB.' }, { status: 400 })
  let data: Record<string, string>[]
  try {
    data = parse(await file.text(), {
      columns: true,
      skip_empty_lines: true,
      bom: true,
      trim: true,
      max_record_size: 4096,
      to_line: 1002,
    })
  } catch {
    return Response.json(
      { error: 'Check the CSV quoting and column count.' },
      { status: 400 },
    )
  }
  if (data.length > 1000)
    return Response.json(
      { error: 'Import up to 1,000 rows at a time.' },
      { status: 400 },
    )
  const errors: { row: number; message: string }[] = []
  let imported = 0
  for (const [i, row] of data.entries()) {
    try {
      if (!row.name || !normalizePart(row.partNumber || '') || !row.category)
        throw new Error('Name, part number and category slug are required.')
      const [category, existing, media] = await Promise.all([
        instance.find({
          collection: 'categories',
          where: { slug: { equals: row.category } },
          limit: 1,
          depth: 0,
        }),
        instance.find({
          collection: 'products',
          where: { partNumber: { equals: row.partNumber } },
          limit: 1,
          depth: 0,
          draft: true,
        }),
        row.imageFilename
          ? instance.find({
              collection: 'media',
              where: { filename: { equals: row.imageFilename } },
              limit: 1,
              depth: 0,
            })
          : undefined,
      ])
      if (!category.docs[0]) throw new Error('Category slug was not found.')
      if (row.imageFilename && !media?.docs[0])
        throw new Error('Image filename was not found in Media.')
      const current = existing.docs[0]
      if (!current && !media?.docs[0])
        throw new Error('New products require an image filename from Media.')
      if (
        row.moq &&
        (!Number.isInteger(Number(row.moq)) || Number(row.moq) < 1)
      )
        throw new Error('MOQ must be a positive integer.')
      const availability = ['In stock', 'On request', 'Out of stock'].find(
        (option): option is NonNullable<Product['availability']> =>
          option === row.availability,
      )
      const condition = ['Genuine', 'OEM', 'Aftermarket'].find(
        (option): option is NonNullable<Product['condition']> =>
          option === row.condition,
      )
      if (row.availability && !availability)
        throw new Error('Unknown availability.')
      if (row.condition && !condition) throw new Error('Unknown condition.')
      const values = {
        name: row.name,
        partNumber: row.partNumber,
        category: category.docs[0].id,
        ...(!current ? { slug: slug(row.name) } : {}),
        ...(row.shortDescription
          ? { shortDescription: row.shortDescription }
          : {}),
        ...(availability ? { availability } : {}),
        ...(condition ? { condition } : {}),
        ...(row.moq ? { moq: Number(row.moq) } : {}),
        ...(media?.docs[0] ? { images: [{ image: media.docs[0].id }] } : {}),
        _status: 'draft' as const,
      }
      if (current)
        await instance.update({
          collection: 'products',
          id: current.id,
          data: values,
          draft: true,
        })
      else
        await instance.create({
          collection: 'products',
          data: values,
          draft: true,
        })
      imported++
    } catch (error) {
      errors.push({
        row: i + 2,
        message:
          error instanceof Error ? error.message : 'Unable to validate row.',
      })
    }
  }
  return Response.json(
    { imported, errors },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
