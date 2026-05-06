'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import type { User } from '@/types'
import { Menu, X, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Nav() {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [profile, setProfile] = useState<User | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) {
        supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()
          .then(({ data }) => setProfile(data))
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (!session?.user) setProfile(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const isPro = profile?.tier === 'pro'

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-700">
            <Leaf className="w-6 h-6 text-brand-500" />
            VeganHub
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/explore" className="hover:text-brand-600 transition-colors">Explore</Link>
            <Link href="/pricing" className="hover:text-brand-600 transition-colors">Pricing</Link>
            <Link href="/submit-listing" className="hover:text-brand-600 transition-colors">Add Listing</Link>
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {isPro && (
                  <span className="pro-badge">Pro</span>
                )}
                <Link href="/account" className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
                  Account
                </Link>
                {!isPro && (
                  <Link href="/upgrade" className="btn-pro text-sm px-3 py-1.5">
                    Upgrade to Pro
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link href="/auth/login" className="btn-secondary text-sm px-3 py-1.5">
                  Log In
                </Link>
                <Link href="/auth/signup" className="btn-primary text-sm px-3 py-1.5">
                  Sign Up Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-500 hover:text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link href="/explore" className="block text-sm font-medium text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Explore</Link>
          <Link href="/pricing" className="block text-sm font-medium text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Pricing</Link>
          <Link href="/submit-listing" className="block text-sm font-medium text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Add Listing</Link>
          {user ? (
            <>
              <Link href="/account" className="block text-sm font-medium text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Account</Link>
              {!isPro && <Link href="/upgrade" className="btn-pro w-full text-sm" onClick={() => setMenuOpen(false)}>Upgrade to Pro</Link>}
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link href="/auth/login" className="btn-secondary flex-1 text-sm" onClick={() => setMenuOpen(false)}>Log In</Link>
              <Link href="/auth/signup" className="btn-primary flex-1 text-sm" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
