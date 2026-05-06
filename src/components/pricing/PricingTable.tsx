'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, X, Sparkles, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserTier } from '@/types'

interface PricingTableProps {
  userTier?: UserTier
  className?: string
}

const FREE_FEATURES = [
  'Browse vegan restaurant directory',
  'View basic listing details',
  'Location-based search',
  'Category filters (restaurants)',
  'User account & profile',
  'Save up to 5 favorites',
  'Submit a listing',
  'Read community reviews',
  'Onboarding quiz',
  'Standard map view',
]

const PRO_FEATURES = [
  'Everything in Free',
  'Unlimited saved bookmarks',
  'Write & submit reviews with photos',
  'Advanced filters (certification, price, dietary)',
  'Exclusive deals & partner discounts',
  'Early access to new listings',
  'AI-powered personalized recommendations',
  'Full access: Beauty, Clothing, Grocery, Lifestyle',
  'In-app ordering & reservation links',
  'Ad-free experience',
  'Monthly curated discovery digest',
  'Pro badge on your profile',
]

const ALL_FEATURES = [
  { label: 'Browse vegan restaurant directory', free: true, pro: true },
  { label: 'Basic listing details', free: true, pro: true },
  { label: 'Location-based search', free: true, pro: true },
  { label: 'Save favorites', free: '5 max', pro: 'Unlimited' },
  { label: 'Submit a listing', free: true, pro: true },
  { label: 'Read reviews', free: true, pro: true },
  { label: 'Write reviews with photos', free: false, pro: true },
  { label: 'Advanced filters', free: false, pro: true },
  { label: 'Partner deals & discounts', free: false, pro: true },
  { label: 'Beauty & Clothing categories', free: false, pro: true },
  { label: 'Grocery & Lifestyle categories', free: false, pro: true },
  { label: 'AI recommendations', free: false, pro: true },
  { label: 'In-app ordering & booking', free: false, pro: true },
  { label: 'Ad-free experience', free: false, pro: true },
  { label: 'Pro profile badge', free: false, pro: true },
  { label: 'Monthly curated digest email', free: false, pro: true },
]

export function PricingTable({ userTier = 'free', className }: PricingTableProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly')
  const isPro = userTier === 'pro'

  return (
    <div className={cn('', className)}>
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <button
          onClick={() => setBilling('monthly')}
          className={cn(
            'text-sm font-medium transition-colors',
            billing === 'monthly' ? 'text-gray-900' : 'text-gray-400'
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
          className={cn(
            'relative w-12 h-6 rounded-full transition-colors',
            billing === 'yearly' ? 'bg-brand-600' : 'bg-gray-200'
          )}
        >
          <span className={cn(
            'absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform',
            billing === 'yearly' ? 'translate-x-7' : 'translate-x-1'
          )} />
        </button>
        <button
          onClick={() => setBilling('yearly')}
          className={cn(
            'text-sm font-medium transition-colors flex items-center gap-2',
            billing === 'yearly' ? 'text-gray-900' : 'text-gray-400'
          )}
        >
          Yearly
          <span className="bg-brand-100 text-brand-700 text-xs font-semibold px-2 py-0.5 rounded-full">
            Save 37%
          </span>
        </button>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Free */}
        <div className="rounded-2xl border-2 border-gray-200 bg-white p-8">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-5 h-5 text-brand-500" />
            <h3 className="text-xl font-bold text-gray-900">Free</h3>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-gray-900">$0</span>
            <span className="text-gray-500 ml-1">forever</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Everything you need to start discovering vegan businesses.</p>

          {isPro ? (
            <div className="w-full py-3 rounded-xl border-2 border-gray-200 text-center text-sm text-gray-500 font-medium">
              Your current plan
            </div>
          ) : (
            <Link href="/auth/signup" className="block w-full btn-secondary text-center py-3 rounded-xl font-semibold">
              Get Started Free
            </Link>
          )}

          <ul className="mt-8 space-y-3">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                <Check className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Pro */}
        <div className="rounded-2xl border-2 border-brand-500 bg-gradient-to-b from-brand-50 to-white p-8 relative overflow-hidden shadow-lg">
          <div className="absolute top-4 right-4">
            <span className="bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-brand-600" />
            <h3 className="text-xl font-bold text-gray-900">Pro</h3>
          </div>
          <div className="mb-2">
            <span className="text-4xl font-extrabold text-gray-900">
              {billing === 'yearly' ? '$4.99' : '$7.99'}
            </span>
            <span className="text-gray-500 ml-1">/month</span>
          </div>
          {billing === 'yearly' && (
            <p className="text-sm text-brand-600 font-medium mb-2">Billed $59.99/year</p>
          )}
          {billing === 'monthly' && (
            <p className="text-sm text-gray-400 mb-2">Billed $7.99/month</p>
          )}
          <p className="text-sm text-gray-500 mb-6">Unlock the full vegan discovery experience.</p>

          {isPro ? (
            <div className="w-full py-3 rounded-xl bg-brand-600 text-center text-sm text-white font-semibold">
              ✓ You&apos;re on Pro
            </div>
          ) : (
            <Link
              href={`/upgrade?plan=${billing}`}
              className="block w-full btn-pro text-center py-3 rounded-xl font-semibold text-base"
            >
              Upgrade to Pro
            </Link>
          )}

          <ul className="mt-8 space-y-3">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                <Check className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0 font-bold" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Feature comparison table */}
      <div className="mt-16 max-w-3xl mx-auto">
        <h3 className="text-xl font-bold text-gray-900 text-center mb-8">Full Feature Comparison</h3>
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left text-sm font-semibold text-gray-700 px-4 py-3">Feature</th>
                <th className="text-center text-sm font-semibold text-gray-700 px-4 py-3">Free</th>
                <th className="text-center text-sm font-semibold text-brand-700 px-4 py-3">Pro</th>
              </tr>
            </thead>
            <tbody>
              {ALL_FEATURES.map((feat, i) => (
                <tr key={feat.label} className={cn(i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50')}>
                  <td className="text-sm text-gray-700 px-4 py-3">{feat.label}</td>
                  <td className="px-4 py-3 text-center">
                    {feat.free === true ? (
                      <Check className="w-4 h-4 text-brand-500 mx-auto" />
                    ) : feat.free === false ? (
                      <X className="w-4 h-4 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-xs text-gray-500">{feat.free}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {feat.pro === true ? (
                      <Check className="w-4 h-4 text-brand-600 mx-auto font-bold" />
                    ) : feat.pro === false ? (
                      <X className="w-4 h-4 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-xs text-brand-700 font-medium">{feat.pro}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
