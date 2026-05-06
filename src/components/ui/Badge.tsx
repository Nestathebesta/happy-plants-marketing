import { cn } from '@/lib/utils'
import type { ListingCategory, CertificationLevel } from '@/types'
import { CATEGORY_COLORS } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'green' | 'amber' | 'blue' | 'purple'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-gray-700',
    green: 'bg-brand-100 text-brand-800',
    amber: 'bg-amber-100 text-amber-800',
    blue: 'bg-blue-100 text-blue-800',
    purple: 'bg-purple-100 text-purple-800',
  }
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}

export function CategoryBadge({ category }: { category: ListingCategory }) {
  const labels: Record<ListingCategory, string> = {
    restaurant: 'Restaurant',
    beauty: 'Beauty',
    clothing: 'Clothing',
    grocery: 'Grocery',
    lifestyle: 'Lifestyle',
  }
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', CATEGORY_COLORS[category])}>
      {labels[category]}
    </span>
  )
}

export function CertificationBadge({ level }: { level: CertificationLevel }) {
  const configs: Record<CertificationLevel, { label: string; color: string }> = {
    fully_vegan: { label: '100% Vegan', color: 'bg-brand-600 text-white' },
    vegan_friendly: { label: 'Vegan-Friendly', color: 'bg-teal-100 text-teal-800' },
    plant_based: { label: 'Plant-Based', color: 'bg-lime-100 text-lime-800' },
  }
  const cfg = configs[level]
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold', cfg.color)}>
      {cfg.label}
    </span>
  )
}
