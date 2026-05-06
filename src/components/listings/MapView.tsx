'use client'

import { useEffect, useRef } from 'react'
import type { Listing } from '@/types'
import { MapPin } from 'lucide-react'

interface MapViewProps {
  listings: Listing[]
  className?: string
}

// Simple static map view using OpenStreetMap embed or placeholder
// TODO: Replace with Mapbox GL JS using NEXT_PUBLIC_MAPBOX_TOKEN for interactive maps
export function MapView({ listings, className }: MapViewProps) {
  const hasMapbox = !!process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  // Calculate center from listings
  const validListings = listings.filter((l) => l.lat && l.lng)
  const centerLat = validListings.length > 0
    ? validListings.reduce((sum, l) => sum + (l.lat || 0), 0) / validListings.length
    : 39.5
  const centerLng = validListings.length > 0
    ? validListings.reduce((sum, l) => sum + (l.lng || 0), 0) / validListings.length
    : -98.35

  return (
    <div className={`relative bg-gray-100 rounded-xl overflow-hidden ${className || ''}`}>
      {/* OpenStreetMap embed as fallback */}
      <iframe
        title="Listings Map"
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${centerLng - 0.3}%2C${centerLat - 0.2}%2C${centerLng + 0.3}%2C${centerLat + 0.2}&layer=mapnik`}
        style={{ minHeight: '400px' }}
      />
      {/* Listing pins overlay info */}
      <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg p-3 max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-4 h-4 text-brand-600" />
          <span className="text-sm font-semibold text-gray-900">{validListings.length} locations</span>
        </div>
        <div className="space-y-1 max-h-32 overflow-y-auto">
          {validListings.slice(0, 5).map((listing) => (
            <div key={listing.id} className="text-xs text-gray-600">
              📍 {listing.name} — {listing.city}
            </div>
          ))}
          {validListings.length > 5 && (
            <div className="text-xs text-gray-400">+{validListings.length - 5} more</div>
          )}
        </div>
      </div>
    </div>
  )
}
