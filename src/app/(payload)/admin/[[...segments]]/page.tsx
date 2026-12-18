import config from '@payload-config'
import { cmsEnabled } from '@/lib/cms-environment'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap.js'

type Props = {
  params: Promise<{ segments: string[] }>
  searchParams: Promise<Record<string, string | string[]>>
}
export const generateMetadata = ({ params, searchParams }: Props) =>
  cmsEnabled
    ? generatePageMetadata({ config, params, searchParams })
    : {
        title: 'Connect the catalog CMS | AJ Tech Parts',
        robots: { index: false },
      }
export default function Admin({ params, searchParams }: Props) {
  if (!cmsEnabled) return null
  return RootPage({ config, params, searchParams, importMap })
}
