'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [hidden, setHidden] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    let hideTimer: number | undefined
    let removeTimer: number | undefined

    const finish = () => {
      setHidden(true)
      removeTimer = window.setTimeout(() => setRemoved(true), 480)
    }

    if (document.readyState === 'complete') {
      hideTimer = window.setTimeout(finish, 220)
    } else {
      window.addEventListener('load', finish, { once: true })
      hideTimer = window.setTimeout(finish, 650)
    }

    return () => {
      window.removeEventListener('load', finish)
      if (hideTimer) window.clearTimeout(hideTimer)
      if (removeTimer) window.clearTimeout(removeTimer)
    }
  }, [])

  if (removed) return null

  return (
    <div
      className={`dc-preloader${hidden ? ' is-hidden' : ''}`}
      role="status"
      aria-label="Loading AJ Tech Parts"
      aria-hidden={hidden}
    >
      <div className="dc-preloader-inner">
        <div className="dc-preloader-ring" aria-hidden="true" />
        <img
          src="/images/brand-light.png"
          alt="AJ Tech Parts"
          className="dc-preloader-logo"
        />
        <div className="dc-preloader-bar" aria-hidden="true">
          <span />
        </div>
        <span className="dc-preloader-text">JCB SPARE PARTS SPECIALIST</span>
      </div>
    </div>
  )
}
