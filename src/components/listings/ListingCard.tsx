'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Star, Lock } from 'lucide-react'
import type { Listing, UserTier } from '@/types'
import { CategoryBadge, CertificationBadge } from '@/components/ui/Badge'
import { BookmarkButton } from '@/components/listings/BookmarkButton'
import { formatPrice, canAccessCategory } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface ListingCardProps {
  listing: Listing
  userTier?: UserTier
  isBookmarked?: boolean
  bookmarkCount?: number
  onBookmarkChange?: (listingId: string, bookmarked: boolean) => void
  className?: string
}

export function ListingCard({
  listing,
  userTier = 'free',
  isBookmarked = false,
  bookmarkCount = 0,
  onBookmarkChange,
  className,
}: ListingCardProps) {
  const canAccess = canAccessCategory(userTier, listing.category)

  if (!canAccess) {
    return (
      <div className={cn('card overflow-hidden relative', className)}>
        <div className="relative h-44 bg-gray-100">
          {listing.image_url && (
            <Image
              src={listing.image_url}
              alt={listing.name}
              fill
              className="object-cover opacity-40 blur-sm"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/60">
            <Lock className="w-6 h-6 text-brand-600" />
            <p className="text-sm font-semibold text-gray-800">Pro Feature</p>
          </div>
        </div>
        <div className="p-4">
          <CategoryBadge category={listing.category} />
          <p className="mt-2 font-semibold text-gray-900 text-sm line-clamp-1">{listing.name}</p>
          <p className="text-xs text-gray-500 mt-1">{listing.city}, {listing.state}</p>
          <Link href="/upgrade" className="mt-3 btn-pro w-full text-xs py-1.5">
            Unlock with Pro
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('card overflow-hidden group', className)}>
      {/* Image */}
      <div className="relative h-44 bg-gray-100">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl bg-brand-50">
            🌱
          </div>
        )}
        {/* Bookmark */}
        <div className="absolute top-3 right-3">
          <BookmarkButton
            listingId={listing.id}
            isBookmarked={isBookmarked}
            userTier={userTier}
            bookmarkCount={bookmarkCount}
            onBookmarkChange={onBookmarkChange}
          />
        </div>
        {/* Featured badge */}
        {listing.is_featured && (
          <div className="absolute top-3 left-3">
            <span className="bg-amber-400 text-amber-900 text-xs font-semibold px-2 py-0.5 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <CategoryBadge category={listing.category} />
          {listing.price_range && (
            <span className="text-xs text-gray-500 font-medium">{formatPrice(listing.price_range)}</span>
          )}
        </div>

        <Link href={`/listing/${listing.slug}`} className="block mt-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors line-clamp-1">
            {listing.name}
          </h3>
        </Link>

        {listing.certification_level && (
          <div className="mt-1.5">
            <CertificationBadge level={listing.certification_level} />
          </div>
        )}

        {listing.description && (
          <p className="mt-2 text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {listing.description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="w-3 h-3" />
            <span>{listing.city}, {listing.state}</span>
          </div>
          {listing.avg_rating && listing.avg_rating > 0 ? (
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-medium text-gray-700">{listing.avg_rating.toFixed(1)}</span>
              {listing.review_count && (
                <span className="text-xs text-gray-400">({listing.review_count})</span>
              )}
            </div>
          ) : null}
        </div>

        {listing.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {listing.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
