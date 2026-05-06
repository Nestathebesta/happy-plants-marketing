import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import type { Listing, Review, User } from '@/types'
import { ListingCard } from '@/components/listings/ListingCard'
import { StarRating } from '@/components/ui/StarRating'
import { formatDate } from '@/lib/utils'
import { Sparkles, Bookmark, Star, Settings, LogOut } from 'lucide-react'
import { SignOutButton } from './SignOutButton'
import { ManageBillingButton } from './ManageBillingButton'

async function getAccountData(userId: string) {
  const supabase = await createClient()

  const [profileResult, bookmarksResult, reviewsResult, subscriptionResult] = await Promise.all([
    supabase.from('users').select('*').eq('id', userId).single(),
    supabase.from('bookmarks').select('*, listing:listings(*)').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('reviews').select('*, listing:listings(name, slug)').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('subscriptions').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(1).single(),
  ])

  return {
    profile: profileResult.data as User | null,
    bookmarks: (bookmarksResult.data || []) as Array<{ id: string; listing: Listing }>,
    reviews: (reviewsResult.data || []) as Array<Review & { listing: { name: string; slug: string } }>,
    subscription: subscriptionResult.data,
  }
}

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirectTo=/account')

  const { profile, bookmarks, reviews, subscription } = await getAccountData(user.id)
  const isPro = profile?.tier === 'pro'
  const customerId = subscription?.stripe_customer_id

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-2xl">
              {profile?.full_name?.[0] || user.email?.[0]?.toUpperCase() || '?'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">{profile?.full_name || 'VeganHub Member'}</h1>
                {isPro && <span className="pro-badge">Pro</span>}
              </div>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <p className="text-xs text-gray-400 mt-0.5">Member since {formatDate(profile?.created_at || user.created_at)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isPro && customerId ? (
              <ManageBillingButton customerId={customerId} />
            ) : !isPro ? (
              <Link href="/upgrade" className="btn-pro text-sm">
                <Sparkles className="w-4 h-4 mr-1.5" />
                Upgrade to Pro
              </Link>
            ) : null}
            <SignOutButton />
          </div>
        </div>

        {/* Tier status */}
        {isPro ? (
          <div className="bg-gradient-to-r from-brand-600 to-teal-600 text-white rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-lg font-bold">You&apos;re a Pro member 🎉</h2>
            </div>
            <p className="text-brand-100 text-sm">
              {subscription?.current_period_end
                ? `Your Pro membership renews on ${formatDate(subscription.current_period_end)}.`
                : 'Enjoying unlimited access to all Pro features.'}
            </p>
          </div>
        ) : (
          <div className="bg-brand-50 border border-brand-200 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h2 className="font-bold text-gray-900 mb-1">Free Plan</h2>
                <p className="text-sm text-gray-500">
                  You have {bookmarks.length} of 5 free bookmarks used.
                  {bookmarks.length >= 5 && ' Upgrade for unlimited.'}
                </p>
              </div>
              <Link href="/upgrade" className="btn-pro text-sm">Upgrade to Pro — $7.99/mo</Link>
            </div>
            {bookmarks.length > 0 && (
              <div className="mt-3 bg-white rounded-lg h-2 overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (bookmarks.length / 5) * 100)}%` }}
                />
              </div>
            )}
          </div>
        )}

        {/* Saved Listings */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-brand-600" />
            Saved Listings ({bookmarks.length})
          </h2>
          {bookmarks.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <Bookmark className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>No saved listings yet.</p>
              <Link href="/explore" className="mt-4 btn-primary inline-flex text-sm">Browse listings</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookmarks.map(({ listing }) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  userTier={profile?.tier || 'free'}
                  isBookmarked
                  bookmarkCount={bookmarks.length}
                />
              ))}
            </div>
          )}
        </div>

        {/* Review History */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-brand-600" />
            My Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <Star className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>No reviews yet. {!isPro && <Link href="/upgrade" className="text-brand-600 hover:underline">Upgrade to Pro</Link>} to write reviews.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Link href={`/listing/${review.listing.slug}`} className="font-semibold text-gray-900 hover:text-brand-600 transition-colors">
                      {review.listing.name}
                    </Link>
                    <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                  </div>
                  <StarRating rating={review.rating} />
                  {review.body && <p className="mt-2 text-sm text-gray-600">{review.body}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
