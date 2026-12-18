import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { draftPage, getSite, siteUrl, cmsEnabled } from '@/lib/payload'
import { Blocks } from '@/components/blocks'
import { PreviewRefresh } from '@/components/preview-refresh'

export const metadata = {
  title: 'Draft preview',
  robots: { index: false, follow: false },
}
export default async function Preview({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  if (!cmsEnabled) notFound()
  const [{ slug }, requestHeaders, { settings }] = await Promise.all([
    params,
    headers(),
    getSite(),
  ])
  const page = await draftPage(slug, requestHeaders)
  if (!page) notFound()
  return (
    <>
      <PreviewRefresh serverURL={siteUrl} />
      {slug !== 'home' && (
        <div className="page-intro">
          <div className="wrap">
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </div>
        </div>
      )}
      <Blocks
        blocks={page.layout || []}
        settings={settings}
        home={slug === 'home'}
      />
    </>
  )
}
