import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { FREE_BOOKMARK_LIMIT } from '@/lib/utils'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { listing_id } = await req.json()

  const [profileResult, countResult] = await Promise.all([
    supabase.from('users').select('tier').eq('id', user.id).single(),
    supabase.from('bookmarks').select('id', { count: 'exact' }).eq('user_id', user.id),
  ])

  const tier = profileResult.data?.tier || 'free'
  const count = countResult.count || 0

  if (tier === 'free' && count >= FREE_BOOKMARK_LIMIT) {
    return NextResponse.json(
      { error: 'Bookmark limit reached. Upgrade to Pro.', limit_reached: true },
      { status: 403 }
    )
  }

  const { error } = await supabase.from('bookmarks').insert({ user_id: user.id, listing_id })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function DELETE(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { listing_id } = await req.json()
  const { error } = await supabase.from('bookmarks').delete().eq('user_id', user.id).eq('listing_id', listing_id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
