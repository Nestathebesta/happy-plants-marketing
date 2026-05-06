'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2, CheckCircle, Leaf } from 'lucide-react'
import type { ListingCategory } from '@/types'

const CATEGORIES: { value: ListingCategory; label: string }[] = [
  { value: 'restaurant', label: 'Restaurant / Food' },
  { value: 'beauty', label: 'Beauty / Personal Care' },
  { value: 'clothing', label: 'Clothing / Fashion' },
  { value: 'grocery', label: 'Grocery / Market' },
  { value: 'lifestyle', label: 'Lifestyle / Other' },
]

const CERTIFICATION_LEVELS = [
  { value: 'fully_vegan', label: '100% Vegan (everything is vegan)' },
  { value: 'vegan_friendly', label: 'Vegan-Friendly (has substantial vegan options)' },
  { value: 'plant_based', label: 'Plant-Based (whole food plant-based focus)' },
]

export default function SubmitListingPage() {
  const [form, setForm] = useState({
    name: '',
    category: 'restaurant' as ListingCategory,
    description: '',
    address: '',
    city: '',
    state: '',
    phone: '',
    website: '',
    certification_level: 'vegan_friendly',
    submitter_notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth/login?redirectTo=/submit-listing')
      return
    }

    const slug = `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString(36)}`

    const { error: err } = await supabase.from('listings').insert({
      name: form.name.trim(),
      slug,
      category: form.category,
      description: form.description.trim() || null,
      address: form.address.trim() || null,
      city: form.city.trim() || null,
      state: form.state.trim() || null,
      phone: form.phone.trim() || null,
      website: form.website.trim() || null,
      certification_level: form.certification_level,
      is_verified: false,
      is_featured: false,
      tags: [],
      submitted_by: user.id,
    })

    if (err) {
      setError(err.message)
    } else {
      setSubmitted(true)
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <CheckCircle className="w-16 h-16 text-brand-500 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-gray-900 mb-3">Listing Submitted!</h1>
          <p className="text-gray-500 mb-6">
            Thanks for contributing to the vegan community! Our team will review your submission and add it to the directory soon.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/explore" className="btn-primary">Browse listings</Link>
            <button onClick={() => { setSubmitted(false); setForm({ name: '', category: 'restaurant', description: '', address: '', city: '', state: '', phone: '', website: '', certification_level: 'vegan_friendly', submitter_notes: '' }) }} className="btn-secondary">
              Submit another
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-brand-700 font-bold text-xl mb-4">
            <Leaf className="w-5 h-5 text-brand-500" />
            VeganHub
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">Submit a Listing</h1>
          <p className="text-gray-500 mt-2">Know a great vegan business? Help the community discover it.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Name *</label>
              <input required value={form.name} onChange={(e) => set('name', e.target.value)} className="input-field" placeholder="e.g., The Green Table" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Category *</label>
              <select value={form.category} onChange={(e) => set('category', e.target.value)} className="input-field">
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Vegan Certification Level *</label>
              <select value={form.certification_level} onChange={(e) => set('certification_level', e.target.value)} className="input-field">
                {CERTIFICATION_LEVELS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className="input-field resize-none" placeholder="Tell us about this business..." />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
                <input value={form.address} onChange={(e) => set('address', e.target.value)} className="input-field" placeholder="123 Main St" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                <input required value={form.city} onChange={(e) => set('city', e.target.value)} className="input-field" placeholder="Chicago" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">State *</label>
                <input required value={form.state} onChange={(e) => set('state', e.target.value)} className="input-field" placeholder="IL" maxLength={2} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                <input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className="input-field" placeholder="(312) 555-0123" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Website</label>
              <input type="url" value={form.website} onChange={(e) => set('website', e.target.value)} className="input-field" placeholder="https://..." />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes</label>
              <textarea rows={2} value={form.submitter_notes} onChange={(e) => set('submitter_notes', e.target.value)} className="input-field resize-none" placeholder="Anything else our team should know..." />
            </div>

            {error && <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Submit for Review
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
