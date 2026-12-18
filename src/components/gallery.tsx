'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ViewTransition } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Share2,
  X,
} from 'lucide-react'

type Photo = { src: string; alt: string }
export function Gallery({ photos, slug }: { photos: Photo[]; slug: string }) {
  const [index, setIndex] = useState(0)
  const lightbox = useRef<HTMLDialogElement>(null)
  const touch = useRef<number | null>(null)
  const photo = photos[index]
  function step(diff: number) {
    setIndex((i) => (i + diff + photos.length) % photos.length)
  }
  function swipe(x: number) {
    if (touch.current !== null && Math.abs(x - touch.current) > 35)
      step(x > touch.current ? -1 : 1)
    touch.current = null
  }
  if (!photo) return <div className="gallery-main image-placeholder" />
  return (
    <div>
      <ViewTransition name={'part-' + slug}>
        <button
          className="gallery-main"
          aria-label="Open fullscreen gallery"
          onClick={() => lightbox.current?.showModal()}
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => swipe(e.changedTouches[0].clientX)}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 760px) 100vw, 55vw"
            preload
            unoptimized={/^https?:\/\//.test(photo.src)}
          />
          <Expand className="tile-corner" size={20} />
        </button>
      </ViewTransition>
      {photos.length > 1 && (
        <div className="thumbnails">
          {photos.map((item, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              aria-label={'Show photo ' + (i + 1)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={88}
                height={72}
                unoptimized={/^https?:\/\//.test(item.src)}
              />
            </button>
          ))}
        </div>
      )}
      <dialog
        className="lightbox"
        ref={lightbox}
        aria-label="Fullscreen product gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <button
          className="icon-btn lightbox-close"
          aria-label="Close gallery"
          onClick={() => lightbox.current?.close()}
        >
          <X />
        </button>
        <div
          className="lightbox-image"
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => swipe(e.changedTouches[0].clientX)}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="90vw"
            unoptimized={/^https?:\/\//.test(photo.src)}
          />
        </div>
        {photos.length > 1 && (
          <div className="lightbox-controls">
            <button
              className="icon-btn"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              <ChevronLeft />
            </button>
            {index + 1} / {photos.length}
            <button
              className="icon-btn"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </div>
  )
}
export function CopyAction({
  value,
  share = false,
}: {
  value: string
  share?: boolean
}) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      if (share && navigator.share) await navigator.share({ url: value })
      else {
        await navigator.clipboard.writeText(value)
        setCopied(true)
      }
    } catch {}
  }
  return (
    <button
      onClick={copy}
      className="icon-btn"
      aria-label={share ? 'Share product' : 'Copy part number'}
      title={copied ? 'Copied' : share ? 'Share product' : 'Copy part number'}
    >
      {copied ? (
        <Check size={16} />
      ) : share ? (
        <Share2 size={16} />
      ) : (
        <Copy size={16} />
      )}
    </button>
  )
}
