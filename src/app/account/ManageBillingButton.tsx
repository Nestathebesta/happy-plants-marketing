'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'

export function ManageBillingButton({ customerId }: { customerId: string }) {
  const [loading, setLoading] = useState(false)

  const handleManageBilling = async () => {
    setLoading(true)
    const res = await fetch('/api/billing/portal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerId }),
    })
    const { url } = await res.json()
    if (url) window.location.href = url
    setLoading(false)
  }

  return (
    <button onClick={handleManageBilling} disabled={loading} className="btn-secondary text-sm">
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Manage Billing'}
    </button>
  )
}
