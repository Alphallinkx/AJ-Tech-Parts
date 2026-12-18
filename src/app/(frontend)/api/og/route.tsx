/* eslint-disable @next/next/no-img-element -- ImageResponse requires a native image element. */
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { getProduct, getSite, mediaUrl, siteUrl } from '@/lib/payload'

async function asset(src: string | undefined) {
  if (!src) return null
  const publicFile = /^\/images\/[\w.-]+$|^\/logo\.png$/.test(src)
  const mediaFile =
    /^\/api\/media\/file\/([\w.-]+\.(?:webp|avif|png|jpe?g))$/i.exec(src)
  if (publicFile || (mediaFile && !process.env.S3_BUCKET)) {
    try {
      const filename = mediaFile
        ? path.join(process.cwd(), 'media', mediaFile[1])
        : src === '/logo.png'
          ? path.join(process.cwd(), 'public', 'logo.png')
          : path.join(process.cwd(), 'public', 'images', path.basename(src))
      const file = await readFile(filename)
      const png = await sharp(file)
        .resize(700, 500, { fit: 'inside', withoutEnlargement: true })
        .png()
        .toBuffer()
      return 'data:image/png;base64,' + png.toString('base64')
    } catch {
      return null
    }
  }
  if (mediaFile && process.env.S3_BUCKET) return new URL(src, siteUrl).href
  return null
}
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get('part') || ''
  if (!/^[a-z0-9-]{1,200}$/.test(slug))
    return new Response('Not found', { status: 404 })
  const [{ settings }, product] = await Promise.all([
    getSite(),
    getProduct(slug),
  ])
  if (!product) return new Response('Not found', { status: 404 })
  const [logo, photo] = await Promise.all([
    asset(mediaUrl(settings.logo) || '/logo.png'),
    asset(mediaUrl(product.images?.[0]?.image)),
  ])
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#0a0a0a',
        color: '#fff',
        padding: 56,
        gap: 35,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '52%',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 23,
        }}
      >
        {logo && <img src={logo} alt="" width={115} height={83} />}
        <span style={{ fontSize: 26, color: '#ddd' }}>
          {product.partNumber}
        </span>
        <span style={{ fontWeight: 700, fontSize: 60, lineHeight: 1 }}>
          {product.name}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          width: '48%',
          height: '100%',
          background: '#f4f3f0',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {photo && (
          <img
            src={photo}
            alt=""
            width={495}
            height={360}
            style={{ objectFit: 'contain' }}
          />
        )}
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
