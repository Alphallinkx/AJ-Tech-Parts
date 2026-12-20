import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Preloader } from '@/components/preloader'
import { siteUrl } from '@/lib/payload'
import '@/design/design.css'

const jakarta = localFont({
  src: '../../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  variable: '--dc-jakarta',
  display: 'swap',
  weight: '200 800',
})
const inter = localFont({
  src: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--dc-inter',
  display: 'swap',
  weight: '100 900',
})
const mono = localFont({
  src: '../../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--dc-mono',
  display: 'swap',
  weight: '100 800',
  preload: false,
})
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'AJ Tech Parts', template: '%s | AJ Tech Parts' },
  description: 'Browse spare parts for JCB backhoe loaders and excavators.',
  icons: { icon: '/icon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'AJ Tech Parts',
    images: ['/logo.png'],
  },
}
export default function BoardLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={[jakarta.variable, inter.variable, mono.variable].join(' ')}
    >
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  )
}
