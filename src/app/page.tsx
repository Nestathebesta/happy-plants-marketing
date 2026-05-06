import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ListingCard } from '@/components/listings/ListingCard'
import type { Listing } from '@/types'
import { Search, ArrowRight, Star, Shield, Zap } from 'lucide-react'
import { SearchBar } from '@/components/listings/SearchBar'

async function getFeaturedListings(): Promise<Listing[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('listings')
    .select('*')
    .eq('is_featured', true)
    .eq('category', 'restaurant')
    .limit(6)
  return (data as Listing[]) || []
}

const CATEGORIES = [
  { href: '/explore?category=restaurant', label: 'Restaurants', emoji: '🥗', desc: 'Plant-based dining' },
  { href: '/explore?category=beauty', label: 'Beauty', emoji: '✨', desc: 'Cruelty-free care', pro: true },
  { href: '/explore?category=clothing', label: 'Clothing', emoji: '👗', desc: 'Vegan fashion', pro: true },
  { href: '/explore?category=grocery', label: 'Grocery', emoji: '🛒', desc: 'Plant-based staples', pro: true },
  { href: '/explore?category=lifestyle', label: 'Lifestyle', emoji: '🌿', desc: 'Live vegan values', pro: true },
]

const HOW_IT_WORKS = [
  { icon: Search, title: 'Discover', desc: 'Search our vetted directory of vegan and vegan-friendly businesses near you.' },
  { icon: Shield, title: 'Vet & Verify', desc: 'Every listing is tagged with certification level so you know exactly what you\'re getting.' },
  { icon: Star, title: 'Save & Review', desc: 'Bookmark your favorites, write reviews, and earn exclusive Pro member deals.' },
  { icon: Zap, title: 'Order & Book', desc: 'Seamlessly order food or reserve a table directly through the app (Pro).' },
]

export default async function HomePage() {
  const featuredListings = await getFeaturedListings()

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-700 via-brand-600 to-teal-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              🌱 The Premier Vegan Discovery Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Find vegan businesses
              <span className="block text-brand-200">you&apos;ll love.</span>
            </h1>
            <p className="text-lg text-brand-100 mb-8 leading-relaxed">
              Discover restaurants, beauty brands, clothing, and more — all vetted and certified vegan. Your values-aligned discovery platform.
            </p>
            <SearchBar />
            <p className="mt-4 text-sm text-brand-200">
              Explore Austin, Chicago, Los Angeles and more cities
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Explore by Category</h2>
            <p className="text-gray-500">Find exactly what you&apos;re looking for across all vegan categories</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 hover:border-brand-300 hover:bg-brand-50 transition-all group"
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <div className="text-center">
                  <div className="font-semibold text-gray-900 text-sm">{cat.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{cat.desc}</div>
                  {cat.pro && (
                    <div className="mt-1 text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-medium">
                      Pro
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Featured Restaurants</h2>
              <p className="text-gray-500">Top-rated vegan spots across our launch cities</p>
            </div>
            <Link href="/explore" className="btn-secondary text-sm flex items-center gap-1.5">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
            {featuredListings.length === 0 && (
              <div className="col-span-3 text-center py-12 text-gray-400">
                <p>Featured listings loading — check back soon!</p>
                <Link href="/explore" className="mt-4 btn-primary inline-flex">Browse all listings</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">How VeganHub Works</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              From discovery to dining — we make your vegan journey effortless.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-7 h-7 text-brand-600" />
                </div>
                <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">Step {i + 1}</div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-600 to-teal-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">
            Ready to go deeper? Upgrade to Pro.
          </h2>
          <p className="text-brand-100 text-lg mb-8">
            Unlock advanced filters, unlimited bookmarks, exclusive deals, beauty & clothing directories, and AI-powered recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upgrade" className="bg-white text-brand-700 font-bold px-8 py-3.5 rounded-xl hover:bg-brand-50 transition-colors text-lg">
              Upgrade from $7.99/mo
            </Link>
            <Link href="/pricing" className="border-2 border-white/50 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-lg">
              Compare plans
            </Link>
          </div>
          <p className="mt-4 text-sm text-brand-200">Cancel anytime. No questions asked.</p>
        </div>
      </section>
    </div>
  )
}
