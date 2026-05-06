import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getServiceClient } from '@/lib/supabase/service'
import Stripe from 'stripe'

async function getUserIdFromSubscription(supabase: ReturnType<typeof getServiceClient>, stripeSubscriptionId: string, stripeCustomerId: string): Promise<string | null> {
  // Try to find user by subscription record
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('user_id')
    .eq('stripe_subscription_id', stripeSubscriptionId)
    .single()

  if (sub?.user_id) return sub.user_id

  // Fallback: look up by customer metadata
  const customer = await stripe.customers.retrieve(stripeCustomerId)
  if ('metadata' in customer && customer.metadata?.supabase_user_id) {
    return customer.metadata.supabase_user_id
  }

  return null
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET // TODO: Set STRIPE_WEBHOOK_SECRET in env

  if (!webhookSecret) {
    console.error('STRIPE_WEBHOOK_SECRET not configured')
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = getServiceClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const userId = session.metadata?.user_id
        if (!userId || session.mode !== 'subscription') break

        const subscription = await stripe.subscriptions.retrieve(session.subscription as string)

        // Upsert subscription record
        await supabase.from('subscriptions').upsert({
          user_id: userId,
          stripe_subscription_id: subscription.id,
          stripe_customer_id: session.customer as string,
          status: subscription.status,
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        }, { onConflict: 'user_id' })

        // Upgrade user to pro
        await supabase.from('users').update({
          tier: 'pro',
          pro_expires_at: new Date(subscription.current_period_end * 1000).toISOString(),
        }).eq('id', userId)

        console.log(`User ${userId} upgraded to Pro`)
        break
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        if (!invoice.subscription) break

        const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string)
        const userId = await getUserIdFromSubscription(supabase, subscription.id, invoice.customer as string)
        if (!userId) break

        // Renew/update subscription
        await supabase.from('subscriptions').upsert({
          user_id: userId,
          stripe_subscription_id: subscription.id,
          stripe_customer_id: invoice.customer as string,
          status: 'active',
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        }, { onConflict: 'user_id' })

        await supabase.from('users').update({
          tier: 'pro',
          pro_expires_at: new Date(subscription.current_period_end * 1000).toISOString(),
        }).eq('id', userId)

        console.log(`Subscription renewed for user ${userId}`)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        const userId = await getUserIdFromSubscription(supabase, subscription.id, subscription.customer as string)
        if (!userId) break

        // Downgrade to free
        await supabase.from('subscriptions').update({
          status: 'canceled',
        }).eq('stripe_subscription_id', subscription.id)

        await supabase.from('users').update({
          tier: 'free',
          pro_expires_at: null,
        }).eq('id', userId)

        console.log(`User ${userId} downgraded to Free`)
        break
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        const userId = await getUserIdFromSubscription(supabase, subscription.id, subscription.customer as string)
        if (!userId) break

        const isActive = subscription.status === 'active' || subscription.status === 'trialing'

        await supabase.from('subscriptions').update({
          status: subscription.status,
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        }).eq('stripe_subscription_id', subscription.id)

        await supabase.from('users').update({
          tier: isActive ? 'pro' : 'free',
          pro_expires_at: isActive ? new Date(subscription.current_period_end * 1000).toISOString() : null,
        }).eq('id', userId)

        break
      }

      default:
        console.log(`Unhandled webhook event: ${event.type}`)
    }
  } catch (err) {
    console.error('Error processing webhook:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
