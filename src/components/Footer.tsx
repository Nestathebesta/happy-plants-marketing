import Link from 'next/link'
import { Leaf } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Leaf className="w-5 h-5 text-brand-400" />
              VeganHub
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              The premier vegan discovery platform. Find, explore, and support vegan businesses.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Discover</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/explore" className="hover:text-white transition-colors">Explore Directory</Link></li>
              <li><Link href="/explore?category=restaurant" className="hover:text-white transition-colors">Restaurants</Link></li>
              <li><Link href="/explore?category=beauty" className="hover:text-white transition-colors">Beauty</Link></li>
              <li><Link href="/explore?category=clothing" className="hover:text-white transition-colors">Clothing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/upgrade" className="hover:text-white transition-colors">Go Pro</Link></li>
              <li><Link href="/submit-listing" className="hover:text-white transition-colors">Add a Listing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/auth/signup" className="hover:text-white transition-colors">Sign Up Free</Link></li>
              <li><Link href="/auth/login" className="hover:text-white transition-colors">Log In</Link></li>
              <li><Link href="/account" className="hover:text-white transition-colors">My Account</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} VeganHub. All rights reserved.</p>
          <p>Built for vegan-curious humans 🌱</p>
        </div>
      </div>
    </footer>
  )
}
