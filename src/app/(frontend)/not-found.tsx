import Link from 'next/link'
import { PartSearch } from '@/components/catalog'
import { getEntries } from '@/lib/payload'
export default async function NotFound() {
  const categories = (await getEntries('categories')).slice(0, 5)
  return (
    <section className="page-body">
      <div className="wrap section">
        <h1 tabIndex={-1}>Part or page not found</h1>
        <p>Try a part number or browse the catalog.</p>
        <PartSearch />
        <div className="chips">
          {categories.map((entry) => (
            <Link key={entry.id} href={'/parts/' + entry.slug}>
              {entry.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
