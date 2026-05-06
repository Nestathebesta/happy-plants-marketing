import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { plan } = await req.json()

  const priceId = plan === 'yearly'
    ? process.env.STRIPE_PRICE_YEARLY
    : process.env.STRIPE_PRICE_MONTHLY

  if (!priceId) {
    return NextResponse.json(
      { error: 'Stripe price ID not configured. Set STRIPE_PRICE_MONTHLY and STRIPE_PRICE_YEARLY.' },
      { status: 500 }
    )
  }

  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  const { data: existingSubscription } = await supabase
    .from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).single()

  let customerId = existingSubscription?.stripe_customer_id

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      name: profile?.full_name || undefined,
      metadata: { supabase_user_id: user.id },
    })
    customerId = customer.id
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: 'subscription',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin}/account?upgraded=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin}/upgrade?cancelled=true`,
    metadata: { user_id: user.id },
    subscription_data: { metadata: { user_id: user.id } },
  })

  return NextResponse.json({ url: session.url })
}
