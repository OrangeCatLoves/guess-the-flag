// src/components/AdPlaceholder.jsx
// Manual Google AdSense unit.
//
// Rules that keep ads useful but never obstructive:
//  - Always in normal page flow. Never fixed, sticky or overlaying content.
//  - Generous space above and below, so an ad is never right next to a button or clickable card.
//  - Lazy-loaded when it is about to scroll into view (faster pages, better viewability).
//  - Renders nothing until an ad-unit ID is configured, so it is safe to deploy before the units exist.
//  - Never used on the login page or the three gameplay screens.
//
// Configure ad-unit IDs (AdSense > Ads > By ad unit) as build-time env variables:
//   VITE_ADSENSE_SLOT_CONTENT   default unit for text pages (About, How to Play, Leaderboard, ...)
//   VITE_ADSENSE_SLOT_HOME      optional separate unit for the Home page (falls back to CONTENT)
//   VITE_ADSENSE_SLOT_RESULTS   optional separate unit for result screens (falls back to CONTENT)
// Vite inlines these at build time, so redeploy after changing them.
import React, { useEffect, useRef } from 'react'

const AD_CLIENT = 'ca-pub-8003325864730114' // AdSense publisher ID

const SLOTS = {
  content: import.meta.env.VITE_ADSENSE_SLOT_CONTENT,
  home: import.meta.env.VITE_ADSENSE_SLOT_HOME,
  results: import.meta.env.VITE_ADSENSE_SLOT_RESULTS
}

export default function AdPlaceholder({ id, variant = 'content' }) {
  const slot = SLOTS[variant] || SLOTS.content
  const insRef = useRef(null)
  const requestedRef = useRef(false)

  useEffect(() => {
    // Only configured ads in production builds ever request anything from AdSense.
    if (!import.meta.env.PROD || !slot) return
    const el = insRef.current
    if (!el) return

    const requestAd = () => {
      if (requestedRef.current || el.dataset.adsbygoogleStatus) return
      requestedRef.current = true
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch (e) {
        console.error('AdSense error:', e)
      }
    }

    if (!('IntersectionObserver' in window)) {
      requestAd()
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          requestAd()
        }
      },
      { rootMargin: '300px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [slot])

  // Local development: show where the ad will go, never request a real ad.
  if (import.meta.env.DEV) {
    return (
      <aside className="ad-slot ad-slot--dev" id={id} aria-label="Advertisement placeholder">
        <span>Ad slot "{id}" ({variant})</span>
      </aside>
    )
  }

  // Production with no ad unit configured yet: render nothing.
  if (!slot) return null

  return (
    <aside className="ad-slot" id={id} aria-label="Advertisement">
      <span className="ad-slot-label">Advertisement</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  )
}
