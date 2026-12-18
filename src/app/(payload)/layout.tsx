import type { ReactNode } from 'react'
import Link from 'next/link'
import { cmsEnabled, missingCmsVariables } from '@/lib/cms-environment'
import config from '@payload-config'
import '@payloadcms/next/css'
import { RootLayout, handleServerFunctions } from '@payloadcms/next/layouts'
import type { ServerFunctionClient } from 'payload'
import { importMap } from './admin/importMap.js'
import './custom.css'

const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}
export default function Layout({ children }: { children: ReactNode }) {
  if (!cmsEnabled) {
    return (
      <html lang="en" data-theme="dark">
        <body>
          <main className="aj-cms-setup">
            <h1>Connect the catalog CMS</h1>
            <p>
              The storefront is running with demo data. To open the admin,
              configure PostgreSQL and set the missing values in the project’s{' '}
              <code>.env</code> file.
            </p>
            <ul>
              {missingCmsVariables.map((name) => (
                <li key={name}>
                  <code>{name}</code>
                </li>
              ))}
            </ul>
            <p>
              Use <code>.env.example</code> as a template. Generate a unique
              secret with <code>openssl rand -hex 32</code>, seed the database,
              and restart the development server.
            </p>
            <Link href="/">Return to the storefront</Link>
          </main>
        </body>
      </html>
    )
  }
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  )
}
