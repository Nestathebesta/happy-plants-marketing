export type UserTier = 'free' | 'pro'

export type ListingCategory = 'restaurant' | 'beauty' | 'clothing' | 'grocery' | 'lifestyle'

export type CertificationLevel = 'fully_vegan' | 'vegan_friendly' | 'plant_based'

export type User = {
  id: string
  full_name: string | null
  avatar_url: string | null
  tier: UserTier
  pro_expires_at: string | null
  onboarding_completed: boolean
  onboarding_preferences: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export type Listing = {
  id: string
  name: string
  slug: string
  category: ListingCategory
  description: string | null
  address: string | null
  city: string | null
  state: string | null
  lat: number | null
  lng: number | null
  phone: string | null
  website: string | null
  hours: Record<string, string> | null
  tags: string[]
  is_verified: boolean
  certification_level: CertificationLevel | null
  price_range: number | null
  image_url: string | null
  is_featured: boolean
  is_early_access: boolean
  created_at: string
  updated_at: string
  // computed
  avg_rating?: number
  review_count?: number
}

export type Bookmark = {
  id: string
  user_id: string
  listing_id: string
  created_at: string
  listing?: Listing
}

export type Review = {
  id: string
  user_id: string
  listing_id: string
  rating: number
  body: string | null
  photo_urls: string[]
  created_at: string
  updated_at: string
  user?: Pick<User, 'id' | 'full_name' | 'avatar_url' | 'tier'>
}

export type Deal = {
  id: string
  listing_id: string
  title: string
  description: string | null
  promo_code: string | null
  expires_at: string | null
  pro_only: boolean
  created_at: string
}

export type Subscription = {
  id: string
  user_id: string
  stripe_subscription_id: string | null
  stripe_customer_id: string | null
  status: string
  current_period_end: string | null
  plan: 'monthly' | 'yearly' | null
  created_at: string
  updated_at: string
}

export type ListingFilters = {
  category?: ListingCategory
  city?: string
  certification?: CertificationLevel
  price_range?: number
  tags?: string[]
  open_now?: boolean
  search?: string
  sort?: 'newest' | 'rating' | 'name'
}

