'use client'

import { useState } from 'react'
import { Bookmark } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { FREE_BOOKMARK_LIMIT } from '@/lib/utils'
import type { UserTier } from '@/types'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface BookmarkButtonProps {
  listingId: string
  isBookmarked: boolean
  userTier?: UserTier
  bookmarkCount?: number
  onBookmarkChange?: (listingId: string, bookmarked: boolean) => void
  className?: string
}

export function BookmarkButton({
  listingId,
  isBookmarked: initialIsBookmarked,
  userTier = 'free',
  bookmarkCount = 0,
  onBookmarkChange,
  className,
}: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked)
  const [loading, setLoading] = useState(false)
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)
  const supabase = createClient()

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // Check auth
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      window.location.href = '/auth/login?redirectTo=' + encodeURIComponent(window.location.pathname)
      return
    }

    // Check free tier limit
    if (!isBookmarked && userTier === 'free' && bookmarkCount >= FREE_BOOKMARK_LIMIT) {
      setShowUpgradePrompt(true)
      setTimeout(() => setShowUpgradePrompt(false), 3000)
      return
    }

    setLoading(true)
    try {
      if (isBookmarked) {
        await supabase
          .from('bookmarks')
          .delete()
          .eq('listing_id', listingId)
          .eq('user_id', user.id)
        setIsBookmarked(false)
        onBookmarkChange?.(listingId, false)
      } else {
        await supabase
          .from('bookmarks')
          .insert({ listing_id: listingId, user_id: user.id })
        setIsBookmarked(true)
        onBookmarkChange?.(listingId, true)
      }
    } catch (err) {
      console.error('Bookmark error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={handleToggle}
        disabled={loading}
        className={cn(
          'p-2 rounded-full transition-all',
          isBookmarked
            ? 'bg-brand-600 text-white shadow-lg'
            : 'bg-white/90 text-gray-500 hover:bg-white hover:text-brand-600 shadow-md',
          loading && 'opacity-50',
          className
        )}
        title={isBookmarked ? 'Remove bookmark' : 'Save listing'}
      >
        <Bookmark className={cn('w-4 h-4', isBookmarked && 'fill-current')} />
      </button>

      {showUpgradePrompt && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 p-3 z-50">
          <p className="text-xs font-semibold text-gray-900 mb-1">Bookmark limit reached</p>
          <p className="text-xs text-gray-500 mb-2">
            Free accounts can save up to {FREE_BOOKMARK_LIMIT} listings. Upgrade for unlimited bookmarks.
          </p>
          <Link href="/upgrade" className="btn-pro w-full text-xs py-1.5">
            Upgrade to Pro
          </Link>
        </div>
      )}
    </div>
  )
}
