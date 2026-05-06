'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin } from 'lucide-react'

interface SearchBarProps {
  defaultValue?: string
  className?: string
}

export function SearchBar({ defaultValue = '', className }: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('search', query)
    router.push(`/explore?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className={`flex items-stretch gap-0 max-w-xl ${className || ''}`}>
      <div className="flex-1 flex items-center bg-white rounded-l-xl border-2 border-r-0 border-white px-4 gap-3">
        <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Try "vegan burger Austin" or "cruelty-free skincare"'
          className="flex-1 py-4 text-gray-900 placeholder-gray-400 bg-transparent outline-none text-sm"
        />
      </div>
      <button
        type="submit"
        className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 rounded-r-xl transition-colors text-sm flex-shrink-0"
      >
        Search
      </button>
    </form>
  )
}
