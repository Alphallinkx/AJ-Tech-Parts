'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { submitInquiry, submitRFQ } from '@/lib/actions'
import type { BoardName } from './templates'

type ProductInteraction = {
  name: string
  part: string
  whatsapp: string
  model: string
}
type Input = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

function changeQuery(
  router: ReturnType<typeof useRouter>,
  changes: Record<string, string>,
) {
  const url = new URL(location.href)
  for (const [field, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(field, value)
    else url.searchParams.delete(field)
  }
  router.push(url.pathname + url.search, { scroll: false })
}
function selectTab(clicked: HTMLElement) {
  const tablist = clicked.closest('[role="tablist"], fieldset')
  if (!tablist) return
  const attribute = clicked.hasAttribute('aria-selected')
    ? 'aria-selected'
    : 'aria-pressed'
  const active = tablist.querySelector<HTMLElement>(
    '[' + attribute + '="true"]',
  )
  if (active && active !== clicked) {
    const activeStyle = active.style.cssText
    active.style.cssText = clicked.style.cssText
    clicked.style.cssText = activeStyle
    active.setAttribute(attribute, 'false')
  }
  clicked.setAttribute(attribute, 'true')
}
function field(root: HTMLElement, id: string) {
  return root.querySelector<Input>('#' + id)?.value.trim() || ''
}
function attachments(root: HTMLElement, id: string, form: FormData) {
  const files = root.querySelector<HTMLInputElement>('#' + id)?.files
  if (files) for (const file of files) form.append('files', file)
}
function repairRows(root: HTMLElement) {
  const rows = [
    ...root.querySelectorAll<HTMLTableRowElement>(
      'tbody tr:has([data-dc-action=remove])',
    ),
  ]
  rows.forEach((row, index) => {
    if (row.cells[0]) row.cells[0].textContent = String(index + 1)
    row.querySelectorAll<HTMLElement>('[aria-label]').forEach((element) => {
      const label = element.getAttribute('aria-label')
      if (label)
        element.setAttribute(
          'aria-label',
          label.replace(/\d+$/, String(index + 1)),
        )
    })
  })
  const count = root.querySelector('.dc-row-count')
  if (count) count.textContent = String(rows.length)
}

export function BoardControls({
  name,
  html,
  product,
}: {
  name: BoardName
  html: string
  product?: ProductInteraction
}) {
  const container = useRef<HTMLDivElement>(null)
  const router = useRouter()
  useEffect(() => {
    const root = container.current
    if (!root) return
    const stamp = Date.now()
    let model = product?.model || ''
    let qty = 1
    let inquiry = 'Price quote'
    const surface = root.querySelector<HTMLElement>('[data-dc-form]')
    const success = root.querySelector<HTMLElement>('[data-dc-success]')
    const status = document.createElement('p')
    status.className = 'dc-status'
    status.setAttribute('role', 'alert')
    status.hidden = true
    surface?.append(status)

    function updateProduct() {
      if (!product || !root) return
      const machine = model === 'Not sure' ? 'my JCB (model to confirm)' : model
      const message = `Hi AJ Tech Parts, I need ${qty} × ${product.name} (Part No. ${product.part}) for ${machine}. Please share price and availability.`
      const echo = root.querySelector('[data-dc-message]')
      if (echo) echo.textContent = message
      const counter = root.querySelector('[data-dc-qty]')
      if (counter) counter.textContent = String(qty)
      const link = root.querySelector<HTMLAnchorElement>('[data-dc-whatsapp]')
      const digits = product.whatsapp.replace(/\D/g, '')
      if (link && /^[1-9]\d{6,14}$/.test(digits))
        link.href =
          'https://wa.me/' + digits + '?text=' + encodeURIComponent(message)
      const quote = root.querySelector<HTMLAnchorElement>(
        'a[href^="/rfq?part="]',
      )
      if (quote)
        quote.href =
          '/rfq?' +
          new URLSearchParams({
            part: product.part,
            qty: String(qty),
            machine: model === 'Not sure' ? '' : model,
          })
    }
    if (name === 'Rfq') {
      const preferred = new URLSearchParams(location.search)
        .get('machine')
        ?.slice(0, 100)
      const select = root.querySelector<HTMLSelectElement>(
        'select[aria-label="Machine row 1"]',
      )
      if (preferred && select) {
        if (![...select.options].some((option) => option.value === preferred)) {
          select.add(new Option(preferred, preferred))
        }
        select.value = preferred
      }
    }
    updateProduct()

    async function send(button: HTMLButtonElement) {
      if (!root || !surface) return
      button.disabled = true
      status.hidden = true
      const form = new FormData()
      form.set('stamp', String(stamp))
      let result
      try {
        if (name === 'Contact') {
          const msg = field(root, 'c-msg')
          const phone = field(root, 'c-phone')
          if (!phone || !msg) throw Error('Enter a phone number and message.')
          const machine = field(root, 'c-model')
          const subject =
            inquiry === 'Bulk / workshop order'
              ? 'Bulk order'
              : inquiry === 'Other'
                ? 'Other'
                : 'Product inquiry'
          const reply = root
            .querySelector<HTMLInputElement>('input[name="reply"]:checked')
            ?.closest('label')
            ?.textContent?.trim()
          const message = [
            msg,
            field(root, 'c-pn') && 'Part number: ' + field(root, 'c-pn'),
            machine !== 'Select machine' && machine,
            reply && 'Preferred reply: ' + reply,
          ]
            .filter(Boolean)
            .join('\n')
          for (const [key, value] of Object.entries({
            fullName: field(root, 'c-name'),
            company: field(root, 'c-city'),
            email: field(root, 'c-email'),
            whatsapp: phone,
            subject,
            message,
          }))
            form.set(key, value)
          attachments(root, 'c-file', form)
          result = await submitInquiry(form)
        } else {
          const rows = [
            ...root.querySelectorAll<HTMLTableRowElement>(
              'tbody tr:has([data-dc-action=remove])',
            ),
          ]
          const entries = rows
            .map((row) => {
              const partNumber =
                row.querySelector<HTMLInputElement>('input')?.value.trim() || ''
              const description =
                row
                  .querySelector<HTMLInputElement>('td:nth-child(3) input')
                  ?.value.trim() || ''
              const machine = row.querySelector('select')?.value || ''
              const quantity = Number(
                row.querySelector<HTMLInputElement>('input[type=number]')
                  ?.value || '1',
              )
              return {
                partNumber,
                quantity,
                notes: description
                  ? [description, machine].filter(Boolean).join(' — ')
                  : partNumber
                    ? machine
                    : '',
              }
            })
            .filter((item) => item.partNumber || item.notes)
          const delivery = field(root, 'r-ship')
          form.set(
            'fields',
            JSON.stringify({
              fullName: field(root, 'r-name'),
              company: field(root, 'r-co'),
              businessType: 'Workshop',
              email: field(root, 'r-em'),
              whatsapp: field(root, 'r-ph'),
              country: field(root, 'r-city'),
              brand: '',
              machine: '',
              parts: entries.length
                ? entries
                : [{ partNumber: '', quantity: 1, notes: '' }],
              shipping: delivery === 'Air / sea export' ? 'Sea LCL' : delivery,
              urgency: 'Planning',
              port: '',
              notes: field(root, 'r-notes'),
            }),
          )
          attachments(root, 'r-file', form)
          result = await submitRFQ(form)
        }
        if (!result.success) throw Error(result.error || 'Please try again.')
        if (result.reference) {
          const receipt = success?.querySelector('p b')
          if (receipt) receipt.textContent = result.reference
        }
        surface.hidden = true
        if (success) {
          success.hidden = false
          const heading = success.querySelector('h2')
          heading?.setAttribute('tabindex', '-1')
          heading?.focus()
        }
      } catch (error) {
        status.textContent =
          error instanceof Error
            ? error.message
            : 'We could not save your request.'
        status.hidden = false
      } finally {
        button.disabled = false
      }
    }

    function click(event: MouseEvent) {
      if (!root || !(event.target instanceof Element)) return
      const filterLink = event.target.closest<HTMLAnchorElement>(
        '.dc-catalog-shortcuts a, .dc-catalog-categories a, a.dc-filter-chip, a.dc-filter-clear, .dc-pagination a',
      )
      if (filterLink && !filterLink.hasAttribute('data-dc-action')) {
        const href = filterLink.getAttribute('href')
        if (href && href.startsWith('/')) {
          event.preventDefault()
          router.push(href, { scroll: false })
          return
        }
      }
      const control = event.target.closest<HTMLElement>('[data-dc-action]')
      if (!control) return
      const action = control.dataset.dcAction || ''
      if (!action) return
      event.preventDefault()
      if (action.startsWith('query:')) {
        const [, parameter, ...rest] = action.split(':')
        const value = rest.join(':')
        if (parameter === 'home') {
          selectTab(control)
          changeQuery(router, { home: value === 'all' ? '' : value })
        } else if (parameter === 'inquiry') {
          inquiry = value
          selectTab(control)
        } else {
          selectTab(control)
          changeQuery(router, { [parameter]: value === 'all' ? '' : value })
        }
      } else if (action.startsWith('model:')) {
        model = action.slice(6)
        selectTab(control)
        updateProduct()
      } else if (action === 'increment' || action === 'decrement') {
        qty = Math.min(99, Math.max(1, qty + (action === 'increment' ? 1 : -1)))
        updateProduct()
      } else if (action.startsWith('photo:')) {
        const main = root.querySelector<HTMLImageElement>(
          '[data-picture-slot] img',
        )
        if (main) main.src = action.slice(6)
      } else if (action === 'add') {
        const table = root.querySelector('.bom tbody')
        const source = table?.querySelector('tr')
        if (table && source && table.children.length < 30) {
          const clone = source.cloneNode(true) as HTMLElement
          clone
            .querySelectorAll('input')
            .forEach(
              (input) => (input.value = input.type === 'number' ? '1' : ''),
            )
          table.append(clone)
          repairRows(root)
          clone.querySelector('input')?.focus()
        }
      } else if (action === 'remove') {
        const row = control.closest('tr')
        if (row?.parentElement && row.parentElement.children.length > 1) {
          row.remove()
          repairRows(root)
        }
      } else if (action === 'submit' && control instanceof HTMLButtonElement)
        void send(control)
      else if (action === 'menu' || action === 'menu-close') {
        const header = root.querySelector('.dc-site-header')
        if (header) {
          const open =
            action === 'menu-close'
              ? false
              : !header.classList.contains('is-menu-open')
          header.classList.toggle('is-menu-open', open)
          document.body.classList.toggle('dc-menu-locked', open)
          root
            .querySelector('.dc-menu-toggle')
            ?.setAttribute('aria-expanded', String(open))
        }
      } else if (action === 'scroll-top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (action === 'reset') location.reload()
      else if (action === 'more')
        changeQuery(router, {
          limit: String(
            (Number(new URLSearchParams(location.search).get('limit')) || 8) +
              8,
          ),
        })
    }
    function submitForm(event: SubmitEvent) {
      const form = event.target
      if (!(form instanceof HTMLFormElement)) return
      if (form.id !== 'catalog-filters' && form.getAttribute('action') !== '/search')
        return
      event.preventDefault()
      const params = new URLSearchParams()
      const data = new FormData(form)
      for (const [key, val] of data.entries()) {
        if (typeof val === 'string' && val.trim()) params.append(key, val.trim())
      }
      const sortEl = root?.querySelector<HTMLSelectElement>('#sort')
      if (form.id === 'catalog-filters' && sortEl?.value && !params.has('sort')) {
        params.set('sort', sortEl.value)
      }
      const base = new URL(form.action || location.href, location.origin).pathname
      router.push(base + (params.toString() ? '?' + params.toString() : ''), {
        scroll: false,
      })
    }
    function change(event: Event) {
      const input = event.target
      if (!(
        input instanceof HTMLInputElement || input instanceof HTMLSelectElement
      ))
        return
      if (input.id === 'sort') {
        const form = input.form || root?.querySelector<HTMLFormElement>('#catalog-filters')
        if (form) form.requestSubmit()
        else changeQuery(router, { sort: input.value, page: '' })
      } else if (
        input instanceof HTMLInputElement &&
        input.type === 'checkbox' &&
        input.form?.id === 'catalog-filters'
      ) {
        input.form.requestSubmit()
      }
      if (input.id === 'ss')
        changeQuery(router, { sort: input.value, page: '', limit: '' })
    }
    function keydown(event: KeyboardEvent) {
      if (
        ['Enter', ' '].includes(event.key) &&
        event.target instanceof HTMLElement &&
        event.target.getAttribute('role') === 'button'
      ) {
        event.preventDefault()
        event.target.click()
      }
    }
    root.addEventListener('click', click)
    root.addEventListener('submit', submitForm)
    root.addEventListener('change', change)
    root.addEventListener('keydown', keydown)

    const mobileBar = root.querySelector<HTMLElement>('.dc-mobile-bar')
    const scrollTopBtn = root.querySelector<HTMLElement>('.dc-scroll-top')
    const heroEl = root.querySelector<HTMLElement>('#top, .dc-title-bar')
    const footerEl = root.querySelector<HTMLElement>('footer')
    const updateMobileBar = () => {
      const pastHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < 80
        : window.scrollY > 240
      const footerVisible = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight
        : false
      mobileBar?.classList.toggle('is-visible', pastHero && !footerVisible)
      scrollTopBtn?.classList.toggle('is-visible', pastHero)
      root
        .querySelector("footer a[aria-label='Chat on WhatsApp']")
        ?.classList.toggle('dc-wa-hidden', pastHero && !footerVisible)
    }
    updateMobileBar()
    window.addEventListener('scroll', updateMobileBar, { passive: true })

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let observer: IntersectionObserver | undefined
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const targets = [
        ...root.querySelectorAll<HTMLElement>(
          ':scope > div > section:not(#top):not(.dc-title-bar), :scope > div > main, :scope > div > section:not(#top) h2, article, .dc-system-card, .dc-subcat-card, footer',
        ),
      ]
      const fold = window.innerHeight * 0.95
      const pending = targets.filter((el) => el.getBoundingClientRect().top > fold)
      pending.forEach((el, idx) => {
        if (el.matches('article, .dc-system-card, .dc-subcat-card')) {
          el.style.setProperty('--dc-delay', `${(idx % 4) * 65}ms`)
        }
        el.classList.add('dc-reveal')
      })
      const revealPassed = () => {
        const limit = window.innerHeight * 1.05
        for (const el of pending) {
          if (el.classList.contains('dc-reveal-in')) continue
          if (el.getBoundingClientRect().top < limit) {
            el.classList.add('dc-reveal-in')
            observer?.unobserve(el)
          }
        }
      }
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('dc-reveal-in')
            observer?.unobserve(entry.target)
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -20px 0px' },
      )
      for (const el of pending) observer.observe(el)
      window.addEventListener('scroll', revealPassed, { passive: true })

      return () => {
        window.removeEventListener('scroll', updateMobileBar)
        window.removeEventListener('scroll', revealPassed)
        observer?.disconnect()
        root.removeEventListener('click', click)
        root.removeEventListener('submit', submitForm)
        root.removeEventListener('change', change)
        root.removeEventListener('keydown', keydown)
        status.remove()
      }
    }

    return () => {
      window.removeEventListener('scroll', updateMobileBar)
      document.body.classList.remove('dc-menu-locked')
      root.removeEventListener('click', click)
      root.removeEventListener('submit', submitForm)
      root.removeEventListener('change', change)
      root.removeEventListener('keydown', keydown)
      status.remove()
    }
  }, [html, name, product, router])
  return (
    <div
      className="dc-surface"
      ref={container}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
