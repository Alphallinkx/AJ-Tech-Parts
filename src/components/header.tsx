'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'

type LinkItem = { label: string; href: string; children?: LinkItem[] }
type Result = { name: string; slug: string; partNumber?: string }
type Results = Record<
  'products' | 'categories' | 'machines' | 'guides',
  Result[]
>
const groups = [
  ['products', 'Products', '/products'],
  ['categories', 'Categories', '/parts'],
  ['machines', 'Machines', '/machines'],
  ['guides', 'Guides', '/resources'],
] as const

export function Header({
  nav,
  logo,
  company,
}: {
  nav: LinkItem[]
  logo?: string
  company: string
}) {
  const [menu, setMenu] = useState(false)
  const [q, setQ] = useState('')
  const [results, setResults] = useState<Results>()
  const dialog = useRef<HTMLDialogElement>(null)
  const path = usePathname()
  const router = useRouter()
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!dialog.current?.open) dialog.current?.showModal()
      }
    }
    let previous = window.scrollY
    function scroll() {
      const y = window.scrollY
      header.current?.toggleAttribute('data-hide', y > 220 && y > previous)
      header.current?.toggleAttribute('data-scrolled', y > 60)
      previous = y
    }
    window.addEventListener('keydown', keyboard)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', keyboard)
      window.removeEventListener('scroll', scroll)
    }
  }, [])
  useEffect(() => {
    if (!q.trim()) return
    const request = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(
          '/api/catalog-search?q=' + encodeURIComponent(q),
          { signal: request.signal },
        )
        if (response.ok) setResults(await response.json())
      } catch {}
    }, 220)
    return () => {
      clearTimeout(timer)
      request.abort()
    }
  }, [q])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    dialog.current?.close()
    router.push('/search?q=' + encodeURIComponent(q))
  }
  return (
    <>
      <header
        ref={header}
        className={'header ' + (path === '/' ? 'home-header' : '')}
      >
        <div className="wrap header-row">
          <Link
            prefetch={false}
            href="/"
            className="brand"
            aria-label={company}
          >
            <Image
              src={logo || '/images/brand-dark.png'}
              alt={company}
              width={74}
              height={52}
              unoptimized={Boolean(logo?.startsWith('http'))}
            />
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map((item) => (
              <div className="nav-item" key={item.href}>
                <Link
                  aria-current={
                    path === item.href ||
                    path.startsWith(item.href + '/') ||
                    (item.href === '/products' && path.startsWith('/parts/'))
                      ? 'page'
                      : undefined
                  }
                  href={item.href}
                >
                  {item.label}
                  {Boolean(item.children?.length) && <ChevronDown size={13} />}
                </Link>
                {!!item.children?.length && (
                  <div className="nav-drop">
                    {item.children.map((child) => (
                      <Link prefetch={false} key={child.href} href={child.href}>
                        {child.label}
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-btn"
              aria-label="Open catalog search"
              onClick={() => dialog.current?.showModal()}
            >
              <Search size={20} />
            </button>
            <Link
              prefetch={false}
              className="button small primary desktop-quote"
              href="/rfq"
            >
              Get Quote (RFQ)
            </Link>
            <button
              className="icon-btn mobile-toggle"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {[...nav, { label: 'Get a Quote', href: '/rfq' }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenu(false)}
              >
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <dialog
        ref={dialog}
        className="palette"
        aria-label="Search catalog"
        onClose={() => {
          setQ('')
          setResults(undefined)
        }}
      >
        <form className="palette-form" onSubmit={submit}>
          <Search size={23} />
          <input
            aria-label="Part number, machine or keyword"
            placeholder="Part number, machine or keyword"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setResults(undefined)
            }}
          />
          <button
            className="icon-btn"
            type="button"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </form>
        <div className="palette-results" aria-live="polite">
          {results &&
            groups.map(
              ([key, label, prefix]) =>
                !!results[key]?.length && (
                  <section key={key}>
                    <h2>{label}</h2>
                    {results[key].slice(0, 5).map((item) => (
                      <Link
                        key={item.slug}
                        onClick={() => dialog.current?.close()}
                        href={prefix + '/' + item.slug}
                      >
                        {item.name}{' '}
                        {item.partNumber && <mark>{item.partNumber}</mark>}
                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </section>
                ),
            )}
          {q.trim() && (
            <button
              className="button primary"
              type="button"
              onClick={() => {
                dialog.current?.close()
                router.push('/search?q=' + encodeURIComponent(q))
              }}
            >
              See all results <ArrowRight size={17} />
            </button>
          )}
        </div>
      </dialog>
    </>
  )
}
