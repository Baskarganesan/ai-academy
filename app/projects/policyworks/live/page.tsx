'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PolicyWorksLive() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto md:px-8">
          <Link href="/projects/policyworks" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to case study
          </Link>
          <Link href="/" className="text-xl font-semibold">
            Baskar Ganesan
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/play" className="text-sm hover:text-primary transition-colors">
              Play
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              About
            </Link>
          </div>
        </div>
      </header>

      {/* Live App Container */}
      <div className="w-full h-[calc(100vh-60px)]">
        <iframe
          src="https://policyworks.vercel.app/claims"
          className="w-full h-full border-0"
          title="PolicyWorks AI Application"
          allowFullScreen
        />
      </div>
    </div>
  )
}
