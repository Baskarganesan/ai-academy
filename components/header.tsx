'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import Image from 'next/image'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Play', href: '/play' },
  { label: 'About', href: '/about' },
]

export function Header() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true
    if (href !== '/' && pathname.startsWith(href)) return true
    return false
  }

  return (
    <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        {/* Left: Avatar and Name */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src="/profile.png"
              alt="Baskar Ganesan"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-lg font-semibold hover:text-primary transition-colors">
            Baskar Ganesan
          </span>
        </Link>

        {/* Center: Navigation */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-all px-4 py-2 rounded-full ${
                  active
                    ? 'text-white'
                    : 'hover:text-primary text-foreground'
                }`}
                style={{
                  backgroundColor: active ? '#025B50' : 'transparent',
                }}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* Right: CTA Buttons */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <a
            href="mailto:baski3d@gmail.com"
            className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors text-sm font-medium"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">Say Hello</span>
          </a>
          <a
            href="https://www.linkedin.com/in/baskrganesan/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 rounded hover:opacity-80 transition-opacity flex-shrink-0"
          >
            <Image
              src="/linkedin-icon.png"
              alt="LinkedIn"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </a>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden px-4 py-4">
        {/* Mobile Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="/profile.png"
                alt="Baskar Ganesan"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm font-semibold">Baskar</span>
          </Link>
          <a
            href="mailto:baski3d@gmail.com"
            className="flex items-center justify-center w-8 h-8 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="flex items-center justify-between gap-2 bg-muted rounded-full px-3 py-2">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-1 text-center px-3 py-2 text-xs font-medium rounded-full transition-all ${
                  active
                    ? 'text-white'
                    : 'text-foreground hover:text-primary'
                }`}
                style={{
                  backgroundColor: active ? '#025B50' : 'transparent',
                }}
              >
                {item.label}
              </Link>
            )
          })}
          <a
            href="https://www.linkedin.com/in/baskrganesan/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded hover:opacity-80 transition-opacity"
          >
            <Image
              src="/linkedin-icon.png"
              alt="LinkedIn"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </a>
        </div>
      </div>
    </header>
  )
}
