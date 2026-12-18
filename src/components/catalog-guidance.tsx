import Link from 'next/link'
import {
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Camera,
  ClipboardList,
  PackageCheck,
  Plane,
  Search,
  Ship,
  Truck,
} from 'lucide-react'
import { ChatLink, PartImage } from './catalog'
import { whatsapp } from '@/lib/whatsapp'
import type { Settings } from '@/lib/payload'

const grades = [
  [
    'Genuine',
    'Parts supplied under the original equipment manufacturer’s brand.',
  ],
  [
    'OEM',
    'Parts from an original equipment maker. Confirm the maker and reference before ordering.',
  ],
  [
    'Aftermarket',
    'Replacement parts sold under a third-party brand. Check dimensions and fitment for your machine.',
  ],
] as const
const shipping = [
  [
    Truck,
    'Road freight',
    'Ask about road delivery options for your destination.',
  ],
  [Plane, 'Air freight', 'For urgent or compact shipments.'],
  [Ship, 'Sea freight', 'For consolidated orders and larger consignments.'],
] as const

export function CatalogGuidance({
  kind,
  settings,
}: {
  kind: 'brands' | 'machines' | 'export'
  settings: Settings
}) {
  if (kind === 'machines') {
    return (
      <div className="support-banner section-links">
        <Search size={30} />
        <div>
          <h2>Search by machine serial number</h2>
          <p>
            Send a clear photo of your machine plate so the parts desk can
            confirm its build and fitment.
          </p>
        </div>
        <ChatLink href={whatsapp(settings.whatsapp, settings.photoTemplate)}>
          Send machine plate
        </ChatLink>
      </div>
    )
  }
  if (kind === 'brands')
    return (
      <>
        <section className="guidance-section">
          <h2>Genuine, OEM or Aftermarket?</h2>
          <div className="guidance-grid">
            {grades.map(([name, description]) => (
              <article className="support-card" key={name}>
                <BadgeCheck size={24} />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="support-banner">
          <Boxes size={29} />
          <div>
            <h2>Which grade fits your order?</h2>
            <p>
              Share your reference and machine model so the parts desk can check
              available options.
            </p>
          </div>
          <Link className="button primary" href="/rfq">
            Request a quote <ArrowUpRight size={16} />
          </Link>
        </div>
      </>
    )
  return (
    <section className="guidance-section">
      <h2>Pick the speed you need</h2>
      <div className="guidance-grid">
        {shipping.map(([Icon, name, description]) => (
          <article className="support-card" key={name}>
            <Icon size={25} />
            <h3>{name}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="form-actions">
        <Link className="button outline" href="/export-process">
          Shipping &amp; Incoterms <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

export function FacilityGuidance() {
  return (
    <div className="wrap facility-guidance">
      <div className="facility-story">
        <div className="facility-photo">
          <PartImage
            image="/images/warehouse.webp"
            title="Illustrative spare-parts warehouse aisle"
          />
        </div>
        <div>
          <p className="eyebrow">The parts desk</p>
          <h2>From part reference to dispatch</h2>
          <p>
            Share a part number, machine model or photo. The parts desk can use
            those details to check your reference and discuss packing and
            delivery.
          </p>
          <Link href="/contact" className="button outline">
            Talk to the parts desk <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <section className="guidance-section">
        <h2>What happens to every request</h2>
        <div className="guidance-grid">
          {(
            [
              [
                Camera,
                'Identify',
                'Start with your machine plate, part number or clear photos.',
              ],
              [
                ClipboardList,
                'Confirm',
                'Check the fitment and quantity with the parts desk.',
              ],
              [
                PackageCheck,
                'Pack and dispatch',
                'Review packing and delivery options with your quote.',
              ],
            ] as const
          ).map(([Icon, title, detail]) => (
            <article className="support-card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
