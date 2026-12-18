'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Logo } from './logo'

export function SiteMotion() {
  const pathname = usePathname()
  const lastPath = useRef(pathname)
  const overlay = useRef<HTMLDivElement>(null)
  const [intro, setIntro] = useState(false)
  useEffect(() => {
    const tick = requestAnimationFrame(() => {
      if (
        pathname === '/' &&
        !sessionStorage.getItem('aj-intro') &&
        performance.now() < 1200 &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        sessionStorage.setItem('aj-intro', '1')
        setIntro(true)
      }
    })
    return () => cancelAnimationFrame(tick)
  }, [pathname])
  useEffect(() => {
    if (!intro || !overlay.current) return
    const element = overlay.current
    const target = document
      .querySelector('.header .brand')
      ?.getBoundingClientRect()
    const mark = element.querySelector('.intro-mark')?.getBoundingClientRect()
    if (target && mark) {
      element.style.setProperty(
        '--intro-x',
        `${target.x + target.width / 2 - mark.x - mark.width / 2}px`,
      )
      element.style.setProperty(
        '--intro-y',
        `${target.y + target.height / 2 - mark.y - mark.height / 2}px`,
      )
      element.style.setProperty(
        '--intro-scale',
        String(target.width / mark.width),
      )
    }
    const timer = setTimeout(() => setIntro(false), 2150)
    return () => clearTimeout(timer)
  }, [intro])
  useEffect(() => {
    if (lastPath.current !== pathname) {
      document
        .querySelector<HTMLElement>('main h1')
        ?.focus({ preventScroll: true })
      lastPath.current = pathname
    }
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return
    let cancelled = false
    let cleanup = () => {}
    let started = false
    function initialize() {
      if (started) return
      started = true
      void Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
        import('gsap/SplitText'),
      ]).then(
        ([{ gsap }, { ScrollTrigger }, { default: Lenis }, { SplitText }]) => {
          if (cancelled) return
          gsap.registerPlugin(ScrollTrigger, SplitText)
          const lenis = matchMedia('(pointer: fine)').matches
            ? new Lenis({ anchors: true })
            : undefined
          const raf = (time: number) => lenis?.raf(time * 1000)
          if (lenis) {
            lenis.on('scroll', ScrollTrigger.update)
            gsap.ticker.add(raf)
          }
          const split = SplitText.create('[data-reveal="Mask reveal"] h2', {
            type: 'lines',
            mask: 'lines',
          })
          const ctx = gsap.context(() => {
            split.lines.forEach((line) => {
              if (line.getBoundingClientRect().top >= innerHeight)
                gsap.from(line, {
                  yPercent: 100,
                  duration: 0.85,
                  ease: 'power3.out',
                  scrollTrigger: {
                    trigger: line.parentElement,
                    start: 'top 94%',
                    once: true,
                  },
                })
            })
            document
              .querySelectorAll<HTMLElement>('[data-count]')
              .forEach((node) => {
                if (node.getBoundingClientRect().top < innerHeight) return
                const original = node.textContent || ''
                const end = Number(original)
                if (!Number.isFinite(end)) return
                const counter = { value: 0 }
                gsap.to(counter, {
                  value: end,
                  duration: 1.1,
                  scrollTrigger: {
                    trigger: node,
                    start: 'top 92%',
                    once: true,
                  },
                  onUpdate: () => {
                    node.textContent = String(
                      Math.round(counter.value),
                    ).padStart(original.length, '0')
                  },
                })
              })
            document
              .querySelectorAll<HTMLElement>('[data-reveal]')
              .forEach((node) => {
                if (node.getBoundingClientRect().top < innerHeight) return
                const mode = node.dataset.reveal
                gsap.from(node, {
                  y: mode === 'Mask reveal' ? 0 : 18,
                  opacity: 0,
                  ...(mode === 'Slant wipe'
                    ? { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }
                    : {}),
                  delay: Number(node.dataset.delay || 0) / 1000,
                  duration: 0.8,
                  ease: 'power3.out',
                  scrollTrigger: {
                    trigger: node,
                    start: 'top 92%',
                    once: true,
                  },
                })
              })
          })
          cleanup = () => {
            ctx.revert()
            split.revert()
            gsap.ticker.remove(raf)
            lenis?.destroy()
          }
        },
      )
    }
    window.addEventListener('scroll', initialize, { passive: true })
    window.addEventListener('wheel', initialize, { passive: true })
    window.addEventListener('touchmove', initialize, { passive: true })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', initialize)
      window.removeEventListener('wheel', initialize)
      window.removeEventListener('touchmove', initialize)
      cleanup()
    }
  }, [pathname])
  return intro ? (
    <div className="intro" ref={overlay} aria-hidden="true">
      <div className="intro-mark">
        <Logo tone="light" />
      </div>
    </div>
  ) : null
}
