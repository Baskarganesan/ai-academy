'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'PolicyWorks AI',
    description: 'AI assistant for policy analysis and research',
    category: 'Product Design + AI',
    href: '/projects/policyworks',
    gradient: 'from-slate-900 to-slate-700',
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'Workflow optimization platform',
    category: 'UX Research + Development',
    href: '/projects/two',
    gradient: 'from-slate-800 to-slate-600',
  },
  {
    id: 3,
    title: 'Project Three',
    description: 'Case study placeholder',
    category: 'Design Strategy',
    href: '/projects/three',
    gradient: 'from-slate-700 to-slate-500',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Hero Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto md:py-32 md:px-8">
        <div className="mb-20">
          <p className="text-sm text-muted-foreground mb-4">Good afternoon</p>
          <h1 className="text-4xl md:text-5xl font-light leading-tight mb-6">
            I&apos;m a product designer focused on <span className="text-primary font-semibold">strategic thinking</span> and <span className="text-primary font-semibold">AI integration</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            I design products that solve complex problems through thoughtful UX and meaningful AI workflows. Below are some case studies showcasing my approach to product strategy and implementation.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <Link 
            href="/about"
            className="p-4 border border-border rounded-lg hover:border-primary hover:bg-muted transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">About Me</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          <Link 
            href="#projects"
            className="p-4 border border-border rounded-lg hover:border-primary hover:bg-muted transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Selected Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          <a 
            href="mailto:baski3d@gmail.com"
            className="p-4 border border-border rounded-lg hover:border-primary hover:bg-muted transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Get in Touch</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>

        {/* Projects Grid */}
        <section id="projects" className="scroll-mt-20">
          <p className="text-sm text-muted-foreground mb-8">Selected work</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={project.href}
                className="group"
              >
                <div className="h-80 rounded-lg overflow-hidden bg-muted mb-4 relative">
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <div className="text-center text-white opacity-40 group-hover:opacity-60 transition-opacity">
                      <p className="text-sm">{project.category}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-border mt-32 py-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-muted-foreground mb-8">Contact</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg leading-relaxed mb-6">
                I&apos;m always interested in discussing new projects and opportunities.
              </p>
              <a
                href="mailto:baski3d@gmail.com"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Send me an email
              </a>
            </div>
            <div className="flex flex-col gap-4 text-sm">
              <a href="mailto:baski3d@gmail.com" className="hover:text-primary transition-colors">
                Email: baski3d@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/baskrganesan/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                LinkedIn: linkedin.com/in/baskrganesan
              </a>
              <a href="https://twitter.com" className="hover:text-primary transition-colors">
                Twitter: @yourhandle
              </a>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-xs text-muted-foreground">
            <p>© 2024. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
