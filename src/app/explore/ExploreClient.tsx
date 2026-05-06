'use client'

import { useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ListingCard } from '@/components/listings/ListingCard'
import { FilterSidebar } from '@/components/listings/FilterSidebar'
import { MapView } from '@/components/listings/MapView'
import type { Listing, ListingFilters, UserTier } from '@/types'
import { Map, Grid3X3, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SearchBar } from '@/components/listings/SearchBar'

interface ExploreClientProps {
  initialListings: Listing[]
  userTier: UserTier
  bookmarkedIds: string[]
  bookmarkCount: number
  initialSearch: string
  initialCategory?: Listing['category']
}

export function ExploreClient({
  initialListings,
  userTier,
  bookmarkedIds: initialBookmarkedIds,
  bookmarkCount: initialBookmarkCount,
  initialSearch,
  initialCategory,
}: ExploreClientProps) {
  const [showMap, setShowMap] = useState(false)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [filters, setFilters] = useState<ListingFilters>({
    category: initialCategory,
    search: initialSearch || undefined,
  })
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set(initialBookmarkedIds))
  const [bookmarkCount, setBookmarkCount] = useState(initialBookmarkCount)
  const router = useRouter()

  const handleFilterChange = (newFilters: Partial<ListingFilters>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)

    // Update URL params
    const params = new URLSearchParams()
    if (updated.category) params.set('category', updated.category)
    if (updated.search) params.set('search', updated.search)
    router.push(`/explore?${params.toString()}`)
  }

  const handleBookmarkChange = useCallback((listingId: string, bookmarked: boolean) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev)
      if (bookmarked) { next.add(listingId); setBookmarkCount((c) => c + 1) }
      else { next.delete(listingId); setBookmarkCount((c) => c - 1) }
      return next
    })
  }, [])

  // Client-side filter for certification and price_range (pro filters)
  const filteredListings = initialListings.filter((l) => {
    if (filters.certification && l.certification_level !== filters.certification) return false
    if (filters.price_range && l.price_range !== filters.price_range) return false
    if (filters.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some((t) => l.tags.includes(t))
      if (!hasTag) return false
    }
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Explore Vegan Businesses</h1>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-64">
              <SearchBar defaultValue={initialSearch} />
            </div>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden btn-secondary flex items-center gap-2 text-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setShowMap(false)}
                className={cn('p-2 rounded-md transition-colors', !showMap ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700')}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowMap(true)}
                className={cn('p-2 rounded-md transition-colors', showMap ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700')}
              >
                <Map className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className={cn(
            'w-72 flex-shrink-0',
            'hidden lg:block',
            showMobileFilters && 'fixed inset-0 z-50 bg-white overflow-y-auto lg:relative lg:inset-auto'
          )}>
            {showMobileFilters && (
              <div className="flex items-center justify-between p-4 border-b lg:hidden">
                <span className="font-semibold">Filters</span>
                <button onClick={() => setShowMobileFilters(false)}><X className="w-5 h-5" /></button>
              </div>
            )}
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              userTier={userTier}
              className="sticky top-24"
            />
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">
                {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''} found
              </p>
              {filters.category && (
                <button
                  onClick={() => handleFilterChange({ category: undefined })}
                  className="text-xs text-gray-500 hover:text-brand-600 flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Clear category
                </button>
              )}
            </div>

            {showMap ? (
              <MapView listings={filteredListings} className="h-[600px] w-full" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    userTier={userTier}
                    isBookmarked={bookmarkedIds.has(listing.id)}
                    bookmarkCount={bookmarkCount}
                    onBookmarkChange={handleBookmarkChange}
                  />
                ))}
                {filteredListings.length === 0 && (
                  <div className="col-span-3 text-center py-16 text-gray-400">
                    <p className="text-lg font-medium mb-2">No listings found</p>
                    <p className="text-sm">Try adjusting your filters or search terms</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
