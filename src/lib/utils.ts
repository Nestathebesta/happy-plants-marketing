import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ListingCategory, UserTier } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(priceRange: number): string {
  return '$'.repeat(priceRange)
}

export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getCategoryLabel(category: ListingCategory): string {
  const labels: Record<ListingCategory, string> = {
    restaurant: 'Restaurant',
    beauty: 'Beauty',
    clothing: 'Clothing',
    grocery: 'Grocery',
    lifestyle: 'Lifestyle',
  }
  return labels[category]
}

export function getCategoryEmoji(category: ListingCategory): string {
  const emojis: Record<ListingCategory, string> = {
    restaurant: '🥗',
    beauty: '✨',
    clothing: '👗',
    grocery: '🛒',
    lifestyle: '🌿',
  }
  return emojis[category]
}

export function isCategoryProGated(category: ListingCategory): boolean {
  return category !== 'restaurant'
}

export function canAccessCategory(tier: UserTier, category: ListingCategory): boolean {
  if (!isCategoryProGated(category)) return true
  return tier === 'pro'
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function isProUser(tier: UserTier): boolean {
  return tier === 'pro'
}

export const FREE_BOOKMARK_LIMIT = 5

export const CATEGORY_COLORS: Record<ListingCategory, string> = {
  restaurant: 'bg-brand-100 text-brand-800',
  beauty: 'bg-purple-100 text-purple-800',
  clothing: 'bg-blue-100 text-blue-800',
  grocery: 'bg-amber-100 text-amber-800',
  lifestyle: 'bg-teal-100 text-teal-800',
}
