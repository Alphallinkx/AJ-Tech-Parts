import { headers } from 'next/headers'
import { cmsEnabled, draftPage } from '@/lib/payload'
export async function GET(request: Request) {
  const url = new URL(request.url)
  const slug = url.searchParams.get('slug') || 'home'
  if (
    !cmsEnabled ||
    !/^[a-z0-9-]+$/.test(slug) ||
    !(await draftPage(slug, await headers()))
  )
    return new Response('Preview unavailable.', { status: 404 })
  return Response.redirect(new URL('/preview/' + slug, url), 307)
}
