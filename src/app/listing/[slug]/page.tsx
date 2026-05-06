import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Listing, Review, Deal, User } from '@/types'
import { CategoryBadge, CertificationBadge } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { BookmarkButton } from '@/components/listings/BookmarkButton'
import { ReviewForm } from '@/components/listings/ReviewForm'
import { ProGate } from '@/components/ui/ProGate'
import { formatPrice, formatDate } from '@/lib/utils'
import { MapPin, Phone, Globe, Clock, ExternalLink, Tag, Calendar } from 'lucide-react'

type ReviewWithUser = Review & { user: Pick<User, 'id' | 'full_name' | 'avatar_url' | 'tier'> | null }

async function getListingData(slug: string) {
  const supabase = await createClient()

  const { data: listing } = await supabase
    .from('listings')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!listing) return null

  const [reviewsResult, dealsResult] = await Promise.all([
    supabase
      .from('reviews')
      .select('*, user:users(id, full_name, avatar_url, tier)')
      .eq('listing_id', listing.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('deals')
      .select('*')
      .eq('listing_id', listing.id)
      .order('created_at', { ascending: false }),
  ])

  const reviews = (reviewsResult.data as ReviewWithUser[]) || []
  const deals = (dealsResult.data as Deal[]) || []

  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  return {
    listing: { ...listing, avg_rating: avgRating, review_count: reviews.length } as Listing,
    reviews,
    deals,
  }
}

export default async function ListingPage({ params }: { params: { slug: string } }) {
  const data = await getListingData(params.slug)
  if (!data) notFound()

  const { listing, reviews, deals } = data

  // Get current user
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  let userTier: 'free' | 'pro' = 'free'
  let isBookmarked = false
  let bookmarkCount = 0

  if (user) {
    const { data: profile } = await supabase.from('users').select('tier').eq('id', user.id).single()
    userTier = (profile?.tier as 'free' | 'pro') || 'free'

    const [bookmarkResult, countResult] = await Promise.all([
      supabase.from('bookmarks').select('id').eq('user_id', user.id).eq('listing_id', listing.id).single(),
      supabase.from('bookmarks').select('id', { count: 'exact' }).eq('user_id', user.id),
    ])
    isBookmarked = !!bookmarkResult.data
    bookmarkCount = countResult.count || 0
  }

  const isPro = userTier === 'pro'
  const hours = listing.hours as Record<string, string> | null
  const daysOrder = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
  const dayLabels: Record<string, string> = {
    mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday',
    fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero image */}
      <div className="relative h-72 sm:h-96 bg-gray-200">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl bg-brand-50">🌱</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Breadcrumb */}
        <div className="absolute top-4 left-4">
          <Link href="/explore" className="text-white/80 hover:text-white text-sm bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors">
            ← Back to explore
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <CategoryBadge category={listing.category} />
                {listing.certification_level && <CertificationBadge level={listing.certification_level} />}
                {listing.is_verified && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">✓ Verified</span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{listing.name}</h1>

              <div className="flex items-center gap-4 mt-3 flex-wrap">
                {listing.avg_rating && listing.avg_rating > 0 ? (
                  <div className="flex items-center gap-2">
                    <StarRating rating={listing.avg_rating} size="md" />
                    <span className="font-semibold text-gray-800">{listing.avg_rating.toFixed(1)}</span>
                    <span className="text-gray-400 text-sm">({listing.review_count} reviews)</span>
                  </div>
                ) : (
                  <span className="text-sm text-gray-400">No reviews yet</span>
                )}
                {listing.price_range && (
                  <span className="text-gray-500 text-sm font-medium">{formatPrice(listing.price_range)}</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {user && (
                <BookmarkButton
                  listingId={listing.id}
                  isBookmarked={isBookmarked}
                  userTier={userTier}
                  bookmarkCount={bookmarkCount}
                />
              )}
            </div>
          </div>

          {listing.description && (
            <p className="mt-4 text-gray-600 leading-relaxed">{listing.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tags */}
            {listing.tags.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-brand-600" /> Tags & Features
                </h2>
                <div className="flex flex-wrap gap-2">
                  {listing.tags.map((tag) => (
                    <span key={tag} className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full capitalize">
                      {tag.replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Order/Book CTA (Pro) */}
            <ProGate isPro={isPro} featureName="In-app ordering & booking">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-600" /> Order or Reserve
                </h2>
                <div className="flex gap-3">
                  {listing.website && (
                    <a href={listing.website} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> Order Online
                    </a>
                  )}
                  <button className="btn-secondary flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Make Reservation
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">In-app ordering coming soon. Links open external sites.</p>
              </div>
            </ProGate>

            {/* Deals (Pro) */}
            {deals.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-4">
                  Exclusive Deals
                  {!isPro && <span className="ml-2 text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">Pro</span>}
                </h2>
                <div className="space-y-3">
                  {deals.map((deal) => (
                    <ProGate key={deal.id} isPro={!deal.pro_only || isPro} featureName="Exclusive deals" inline>
                      <div className="border border-brand-200 bg-brand-50 rounded-xl p-4">
                        <div className="font-semibold text-gray-900 mb-1">{deal.title}</div>
                        {deal.description && <p className="text-sm text-gray-600 mb-2">{deal.description}</p>}
                        {deal.promo_code && (
                          <div className="inline-flex items-center gap-2 bg-white border border-brand-300 rounded-lg px-3 py-1.5">
                            <span className="text-xs text-gray-500">Code:</span>
                            <span className="font-mono font-bold text-brand-700 text-sm">{deal.promo_code}</span>
                          </div>
                        )}
                        {deal.expires_at && (
                          <p className="text-xs text-gray-400 mt-2">Expires {formatDate(deal.expires_at)}</p>
                        )}
                      </div>
                    </ProGate>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-6">
                Community Reviews
                <span className="ml-2 text-gray-400 font-normal text-base">({reviews.length})</span>
              </h2>

              {/* Write review */}
              {user ? (
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4 text-sm">Write a Review</h3>
                  <ReviewForm listingId={listing.id} userTier={userTier} />
                </div>
              ) : (
                <div className="mb-6 pb-6 border-b border-gray-100 text-center py-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-3">
                    <Link href="/auth/login" className="text-brand-600 font-medium hover:underline">Log in</Link> to write a review
                  </p>
                </div>
              )}

              {/* Review list */}
              {reviews.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">No reviews yet. Be the first!</p>
              ) : (
                <div className="space-y-5">
                  {reviews.map((review) => (
                    <div key={review.id} className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm flex-shrink-0">
                          {review.user?.full_name?.[0] || '?'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900 text-sm">
                              {review.user?.full_name || 'Anonymous'}
                            </span>
                            {review.user?.tier === 'pro' && (
                              <span className="pro-badge text-xs">Pro</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <StarRating rating={review.rating} />
                            <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                          </div>
                        </div>
                      </div>
                      {review.body && <p className="text-sm text-gray-700 leading-relaxed ml-12">{review.body}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Info card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h2 className="font-bold text-gray-900 mb-2">Location & Info</h2>

              {listing.address && (
                <div className="flex items-start gap-3 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                  <span>{listing.address}, {listing.city}, {listing.state}</span>
                </div>
              )}
              {listing.phone && (
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <a href={`tel:${listing.phone}`} className="text-brand-600 hover:underline">{listing.phone}</a>
                </div>
              )}
              {listing.website && (
                <div className="flex items-center gap-3 text-sm">
                  <Globe className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <a href={listing.website} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline truncate">
                    Visit website
                  </a>
                </div>
              )}
            </div>

            {/* Hours */}
            {hours && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-600" /> Hours
                </h2>
                <dl className="space-y-1.5">
                  {daysOrder.map((day) => hours[day] && (
                    <div key={day} className="flex justify-between text-sm">
                      <dt className="text-gray-500">{dayLabels[day]}</dt>
                      <dd className="text-gray-800 font-medium">{hours[day]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Upgrade prompt for non-pro */}
            {!isPro && (
              <div className="bg-gradient-to-br from-brand-50 to-teal-50 border border-brand-200 rounded-2xl p-5 text-center">
                <p className="text-sm font-semibold text-gray-900 mb-1">Get more with Pro</p>
                <p className="text-xs text-gray-500 mb-3">Unlock deals, write reviews, and access all categories.</p>
                <Link href="/upgrade" className="btn-pro text-sm w-full">Upgrade to Pro</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
