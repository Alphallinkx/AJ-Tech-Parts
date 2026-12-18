'use client'
import Link from 'next/link'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page-body">
      <div className="wrap section">
        <h1 tabIndex={-1}>The page could not load</h1>
        <div className="form-actions">
          <button className="button primary" onClick={reset}>
            Try again
          </button>
          <Link className="button outline" href="/products">
            Browse catalog
          </Link>
        </div>
      </div>
    </section>
  )
}
