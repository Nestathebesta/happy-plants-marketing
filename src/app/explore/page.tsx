import { createClient } from '@/lib/supabase/server'
import { ExploreClient } from './ExploreClient'
import type { Listing } from '@/types'

interface SearchParams {
  category?: string
  city?: string
  search?: string
  certification?: string
  price_range?: string
}

async function getListings(searchParams: SearchParams): Promise<Listing[]> {
  const supabase = await createClient()
  let query = supabase.from('listings').select('*')

  if (searchParams.category) {
    query = query.eq('category', searchParams.category)
  }
  if (searchParams.city) {
    query = query.ilike('city', searchParams.city)
  }
  if (searchParams.search) {
    query = query.or(
      `name.ilike.%${searchParams.search}%,description.ilike.%${searchParams.search}%,city.ilike.%${searchParams.search}%`
    )
  }

  query = query.order('is_featured', { ascending: false }).order('created_at', { ascending: false })

  const { data } = await query.limit(50)
  return (data as Listing[]) || []
}

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const listings = await getListings(searchParams)

  // Get current user tier
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  let userTier: 'free' | 'pro' = 'free'
  let bookmarkedIds: string[] = []
  let bookmarkCount = 0

  if (user) {
    const { data: profile } = await supabase
      .from('users')
      .select('tier')
      .eq('id', user.id)
      .single()
    userTier = (profile?.tier as 'free' | 'pro') || 'free'

    const { data: bookmarks } = await supabase
      .from('bookmarks')
      .select('listing_id')
      .eq('user_id', user.id)
    bookmarkedIds = bookmarks?.map((b) => b.listing_id) || []
    bookmarkCount = bookmarkedIds.length
  }

  return (
    <ExploreClient
      initialListings={listings}
      userTier={userTier}
      bookmarkedIds={bookmarkedIds}
      bookmarkCount={bookmarkCount}
      initialSearch={searchParams.search || ''}
      initialCategory={searchParams.category as Listing['category'] | undefined}
    />
  )
}
