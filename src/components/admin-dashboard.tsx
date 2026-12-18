import Link from 'next/link'
import { AdminImport } from './admin-import'
import { headers } from 'next/headers'
import { cms, dashboardCounts } from '@/lib/payload'
export async function AdminDashboard() {
  const counts = await dashboardCounts()
  const { user } = await (await cms()).auth({ headers: await headers() })
  return (
    <>
      <nav aria-label="AJ Tech Parts dashboard" className="aj-admin-links">
        <Link href="/admin/collections/products/create">Add product</Link>
        <Link href="/admin/collections/inquiries">
          Inquiries ({counts.inquiries} new)
        </Link>
        <Link href="/admin/collections/rfqs">RFQs ({counts.rfqs} new)</Link>
        <Link href="/admin/globals/site-settings">Site settings</Link>
      </nav>
      {user?.role === 'admin' && (
        <>
          <div className="aj-admin-links">
            <a href="/api/admin-tools/template" download>
              Product CSV template
            </a>
            <a href="/api/admin-tools/products" download>
              Export products
            </a>
            <a href="/api/admin-tools/rfqs" download>
              Export RFQs
            </a>
          </div>
          <AdminImport />
        </>
      )}
    </>
  )
}
