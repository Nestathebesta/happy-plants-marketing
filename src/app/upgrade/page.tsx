'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Leaf, Loader2, Sparkles, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

function UpgradeContent() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [plan, setPlan] = useState<'monthly' | 'yearly'>('yearly')
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    const planParam = searchParams.get('plan')
    if (planParam === 'monthly' || planParam === 'yearly') {
      setPlan(planParam)
    }
  }, [searchParams])

  const handleUpgrade = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })

      if (res.status === 401) {
        router.push('/auth/login?redirectTo=/upgrade')
        return
      }

      const data = await res.json()

      if (data.error) {
        setError(data.error)
      } else if (data.url) {
        window.location.href = data.url
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const FEATURES = [
    'Unlimited saved bookmarks',
    'Write reviews with photos',
    'Advanced filters (certification, price range, dietary)',
    'Exclusive partner deals & discounts',
    'Beauty, Clothing, Grocery & Lifestyle categories',
    'AI-powered personalized recommendations',
    'In-app ordering & reservation links',
    'Ad-free experience',
    'Monthly curated discovery digest',
    'Pro profile badge',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-brand-700 font-bold text-xl mb-6">
            <Leaf className="w-6 h-6 text-brand-500" />
            VeganHub
          </Link>
          <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Upgrade to Pro
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Unlock the full experience
          </h1>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          {/* Plan toggle */}
          <div className="flex items-stretch gap-3 mb-8">
            <button
              onClick={() => setPlan('monthly')}
              className={cn(
                'flex-1 border-2 rounded-xl p-4 text-left transition-all',
                plan === 'monthly' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300'
              )}
            >
              <div className="font-bold text-gray-900 text-lg">$7.99</div>
              <div className="text-sm text-gray-500">per month</div>
            </button>
            <button
              onClick={() => setPlan('yearly')}
              className={cn(
                'flex-1 border-2 rounded-xl p-4 text-left transition-all relative overflow-hidden',
                plan === 'yearly' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300'
              )}
            >
              <div className="absolute top-2 right-2 bg-brand-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                SAVE 37%
              </div>
              <div className="font-bold text-gray-900 text-lg">$59.99</div>
              <div className="text-sm text-gray-500">per year</div>
            </button>
          </div>

          {/* Features */}
          <div className="space-y-2.5 mb-8">
            {FEATURES.map((feat) => (
              <div key={feat} className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-brand-600" />
                </div>
                {feat}
              </div>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg mb-4">{error}</div>
          )}

          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="btn-pro w-full py-4 text-base font-bold"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
            ) : null}
            Continue to Checkout — {plan === 'yearly' ? '$59.99/year' : '$7.99/month'}
          </button>

          <p className="text-center text-xs text-gray-400 mt-4">
            Cancel anytime. Secure payments powered by Stripe. No questions asked.
          </p>

          <div className="flex items-center justify-center gap-4 mt-4">
            <Link href="/pricing" className="text-xs text-gray-400 hover:text-gray-600">Compare plans</Link>
            <Link href="/explore" className="text-xs text-gray-400 hover:text-gray-600">Browse for free</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function UpgradePage() {
  return (
    <Suspense>
      <UpgradeContent />
    </Suspense>
  )
}
