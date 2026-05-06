'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { StarRating } from '@/components/ui/StarRating'
import { ProGate } from '@/components/ui/ProGate'
import type { UserTier } from '@/types'
import { Upload, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ReviewFormProps {
  listingId: string
  userTier?: UserTier
  onSubmitted?: () => void
}

export function ReviewForm({ listingId, userTier = 'free', onSubmitted }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const isPro = userTier === 'pro'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) { setError('Please select a rating'); return }
    if (!isPro) return

    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setError('Please log in to submit a review'); setLoading(false); return }

    const { error: err } = await supabase.from('reviews').insert({
      listing_id: listingId,
      user_id: user.id,
      rating,
      body: body.trim() || null,
      photo_urls: [],
    })

    if (err) {
      setError(err.message)
    } else {
      setSuccess(true)
      onSubmitted?.()
    }
    setLoading(false)
  }

  return (
    <ProGate isPro={isPro} featureName="Writing reviews">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
          <StarRating rating={rating} interactive onRate={setRating} size="lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Review (optional)</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="input-field resize-none"
            placeholder="Share your experience..."
            maxLength={1000}
          />
          <p className="text-xs text-gray-400 mt-1">{body.length}/1000 characters</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Photos <span className="text-gray-400 font-normal">(optional, coming soon)</span>
          </label>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center cursor-not-allowed opacity-50">
            <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Photo upload coming soon</p>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {success ? (
          <div className="bg-brand-50 border border-brand-200 rounded-lg p-3 text-sm text-brand-700 font-medium">
            Review submitted successfully!
          </div>
        ) : (
          <button type="submit" disabled={loading || rating === 0} className="btn-primary w-full">
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Submit Review
          </button>
        )}
      </form>
    </ProGate>
  )
}
