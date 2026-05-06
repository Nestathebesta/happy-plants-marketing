import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'VeganHub — Discover Vegan Restaurants, Beauty & More',
    template: '%s | VeganHub',
  },
  description:
    'Find and explore vegan restaurants, beauty brands, clothing, and grocery stores near you. The premier vegan discovery platform.',
  keywords: ['vegan', 'plant-based', 'vegan restaurants', 'vegan beauty', 'vegan directory'],
  openGraph: {
    title: 'VeganHub — Discover Vegan Restaurants, Beauty & More',
    description: 'Find and explore vegan restaurants, beauty brands, clothing, and grocery stores near you.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
