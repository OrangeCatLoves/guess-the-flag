// src/components/AdPlaceholder.jsx
// Ad component - renders nothing until adSlot is provided
import React, { useEffect } from 'react'

// Set to true only during development to see where ads will appear
const SHOW_PLACEHOLDERS = false

export default function AdPlaceholder({
  adSlot,  // Your AdSense ad slot ID (e.g., "1234567890")
  adFormat = 'auto',
  fullWidthResponsive = true,
  id
}) {
  const adClient = 'ca-pub-8003325864730114' // Your AdSense publisher ID

  useEffect(() => {
    // Only push to adsbygoogle if we have a real ad slot
    if (adSlot && typeof window !== 'undefined' && window.adsbygoogle) {
      try {
        window.adsbygoogle.push({})
      } catch (e) {
        console.error('AdSense error:', e)
      }
    }
  }, [adSlot])

  // If no ad slot provided, render nothing (or placeholder in dev mode)
  if (!adSlot) {
    if (SHOW_PLACEHOLDERS) {
      return (
        <div
          className="ad-placeholder"
          id={id}
          style={{
            maxWidth: '728px',
            minHeight: '90px',
            margin: '1.5rem auto'
          }}
        >
          <p className="ad-placeholder-label">
            Ad Zone {id && `(#${id})`} - Add adSlot prop to enable
          </p>
        </div>
      )
    }
    return null // Render nothing if no ad slot
  }

  // Render actual AdSense ad
  return (
    <div id={id} style={{ textAlign: 'center', margin: '1.5rem auto', maxWidth: '728px' }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive.toString()}
      />
    </div>
  )
}
