import { createClient } from '@/lib/supabase/server'
import { PricingTable } from '@/components/pricing/PricingTable'
import type { UserTier } from '@/types'

export default async function PricingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  let userTier: UserTier = 'free'

  if (user) {
    const { data: profile } = await supabase.from('users').select('tier').eq('id', user.id).single()
    userTier = (profile?.tier as UserTier) || 'free'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Start for free and upgrade when you&apos;re ready to unlock the full VeganHub experience.
          </p>
        </div>
        <PricingTable userTier={userTier} />
      </div>
    </div>
  )
}
