'use client'

import Link from 'next/link'
import { Lock, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProGateProps {
  children: React.ReactNode
  isPro: boolean
  featureName?: string
  className?: string
  inline?: boolean
}

export function ProGate({ children, isPro, featureName, className, inline = false }: ProGateProps) {
  if (isPro) return <>{children}</>

  if (inline) {
    return (
      <div className={cn('relative group', className)}>
        <div className="opacity-40 pointer-events-none select-none">{children}</div>
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href="/upgrade" className="btn-pro text-xs px-3 py-1.5 flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Pro Feature
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('rounded-xl border-2 border-dashed border-brand-200 bg-brand-50/50 p-6 text-center', className)}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-brand-600" />
        </div>
        <div>
          <p className="font-semibold text-gray-900">
            {featureName ? `${featureName} is a Pro feature` : 'Pro Feature'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Upgrade to VeganHub Pro to unlock this and all other premium features.
          </p>
        </div>
        <Link href="/upgrade" className="btn-pro text-sm">
          Upgrade to Pro — from $7.99/mo
        </Link>
        <Link href="/pricing" className="text-xs text-gray-500 hover:text-brand-600 transition-colors">
          Compare plans
        </Link>
      </div>
    </div>
  )
}
