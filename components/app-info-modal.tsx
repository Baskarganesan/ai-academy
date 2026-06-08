'use client'

import { useState } from 'react'
import { X, ExternalLink } from 'lucide-react'

interface AppInfoModalProps {
  isOpen: boolean
  onClose: () => void
  appName: string
  appDescription: string
  appIcon?: string
  about: string
  story: string
  links?: Array<{
    label: string
    href: string
    variant?: 'primary' | 'secondary'
  }>
}

export function AppInfoModal({
  isOpen,
  onClose,
  appName,
  appDescription,
  appIcon,
  about,
  story,
  links = [],
}: AppInfoModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close Button */}
        <div className="sticky top-0 bg-background border-b border-border flex justify-end p-4 z-10">
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Header with Icon and Title */}
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-start gap-4 mb-6">
            {appIcon && (
              <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <img 
                  src={appIcon} 
                  alt={appName}
                  className="w-12 h-12 object-cover rounded"
                />
              </div>
            )}
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-1">{appName}</h2>
              <p className="text-muted-foreground text-sm">{appDescription}</p>
            </div>
          </div>

          {/* Action Links */}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    link.variant === 'primary'
                      ? 'bg-primary text-primary-foreground hover:opacity-90'
                      : 'bg-muted text-foreground border border-border hover:border-primary'
                  }`}
                >
                  {link.label}
                  <ExternalLink className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* About Section */}
        <div className="px-6 py-6 bg-muted/50 border-t border-b border-border">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            About
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {about}
          </p>
        </div>

        {/* The Story Section */}
        <div className="px-6 py-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            The Story
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {story}
          </p>
        </div>
      </div>
    </div>
  )
}
