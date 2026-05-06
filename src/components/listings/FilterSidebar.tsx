'use client'

import { Lock, SlidersHorizontal } from 'lucide-react'
import type { ListingFilters, UserTier, ListingCategory } from '@/types'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface FilterSidebarProps {
  filters: ListingFilters
  onFilterChange: (filters: Partial<ListingFilters>) => void
  userTier?: UserTier
  className?: string
}

const CATEGORIES: { value: ListingCategory; label: string }[] = [
  { value: 'restaurant', label: 'Restaurants' },
  { value: 'beauty', label: 'Beauty' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'grocery', label: 'Grocery' },
  { value: 'lifestyle', label: 'Lifestyle' },
]

const DIETARY_TAGS = [
  'gluten-free-options',
  'soy-free',
  'raw',
  'organic',
  'nut-free',
  'oil-free',
]

const CITIES = ['Austin', 'Chicago', 'Los Angeles']

function ProFilterSection({ children, isPro }: { children: React.ReactNode; isPro: boolean }) {
  if (isPro) return <>{children}</>
  return (
    <div className="relative">
      <div className="opacity-40 pointer-events-none select-none">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Link
          href="/upgrade"
          className="flex items-center gap-1.5 bg-brand-600 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow hover:bg-brand-700 transition-colors"
        >
          <Lock className="w-3 h-3" />
          Pro Filter
        </Link>
      </div>
    </div>
  )
}

export function FilterSidebar({ filters, onFilterChange, userTier = 'free', className }: FilterSidebarProps) {
  const isPro = userTier === 'pro'

  return (
    <aside className={cn('bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-6', className)}>
      <div className="flex items-center gap-2 font-semibold text-gray-900">
        <SlidersHorizontal className="w-4 h-4 text-brand-600" />
        Filters
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Category</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => onFilterChange({ category: undefined })}
              className="text-brand-600 focus:ring-brand-500"
            />
            <span className="text-sm text-gray-700">All Categories</span>
          </label>
          {CATEGORIES.map((cat) => (
            <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.value}
                onChange={() => onFilterChange({ category: cat.value })}
                className="text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-gray-700">{cat.label}</span>
              {cat.value !== 'restaurant' && !isPro && (
                <span className="text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-medium">Pro</span>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* City */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">City</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="city"
              checked={!filters.city}
              onChange={() => onFilterChange({ city: undefined })}
              className="text-brand-600 focus:ring-brand-500"
            />
            <span className="text-sm text-gray-700">All Cities</span>
          </label>
          {CITIES.map((city) => (
            <label key={city} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="city"
                checked={filters.city === city}
                onChange={() => onFilterChange({ city })}
                className="text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-gray-700">{city}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Certification — Pro */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Certification
          {!isPro && <span className="ml-2 text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-medium">Pro</span>}
        </h3>
        <ProFilterSection isPro={isPro}>
          <div className="space-y-2">
            {[
              { value: 'fully_vegan', label: '100% Vegan' },
              { value: 'vegan_friendly', label: 'Vegan-Friendly' },
              { value: 'plant_based', label: 'Plant-Based' },
            ].map((cert) => (
              <label key={cert.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.certification === cert.value}
                  onChange={(e) =>
                    onFilterChange({ certification: e.target.checked ? (cert.value as ListingFilters['certification']) : undefined })
                  }
                  className="text-brand-600 focus:ring-brand-500 rounded"
                />
                <span className="text-sm text-gray-700">{cert.label}</span>
              </label>
            ))}
          </div>
        </ProFilterSection>
      </div>

      {/* Price Range — Pro */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Price Range
          {!isPro && <span className="ml-2 text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-medium">Pro</span>}
        </h3>
        <ProFilterSection isPro={isPro}>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((p) => (
              <button
                key={p}
                onClick={() => onFilterChange({ price_range: filters.price_range === p ? undefined : p })}
                className={cn(
                  'flex-1 py-1.5 text-sm border rounded-lg transition-colors',
                  filters.price_range === p
                    ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold'
                    : 'border-gray-200 text-gray-600 hover:border-brand-300'
                )}
              >
                {'$'.repeat(p)}
              </button>
            ))}
          </div>
        </ProFilterSection>
      </div>

      {/* Dietary Tags — Pro */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Dietary Tags
          {!isPro && <span className="ml-2 text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-medium">Pro</span>}
        </h3>
        <ProFilterSection isPro={isPro}>
          <div className="space-y-2">
            {DIETARY_TAGS.map((tag) => (
              <label key={tag} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={(filters.tags || []).includes(tag)}
                  onChange={(e) => {
                    const current = filters.tags || []
                    onFilterChange({
                      tags: e.target.checked ? [...current, tag] : current.filter((t) => t !== tag),
                    })
                  }}
                  className="text-brand-600 focus:ring-brand-500 rounded"
                />
                <span className="text-sm text-gray-700 capitalize">{tag.replace(/-/g, ' ')}</span>
              </label>
            ))}
          </div>
        </ProFilterSection>
      </div>

      {/* Clear filters */}
      <button
        onClick={() => onFilterChange({ category: undefined, city: undefined, certification: undefined, price_range: undefined, tags: [] })}
        className="w-full text-sm text-gray-500 hover:text-brand-600 transition-colors py-1"
      >
        Clear all filters
      </button>
    </aside>
  )
}
