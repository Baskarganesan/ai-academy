'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Info } from 'lucide-react'
import { AppInfoModal } from '@/components/app-info-modal'

export default function CaseStudy() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto md:px-8">
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to work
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

      {/* Hero Section */}
      <section className="px-6 py-16 max-w-6xl mx-auto md:py-32 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="md:col-span-2">
            <p className="text-sm text-muted-foreground mb-6">Case Study</p>
            <h1 className="text-4xl md:text-5xl font-light leading-tight mb-6">
              PolicyWorks AI
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              An AI-powered research assistant designed to help policy professionals analyze complex documents and extract meaningful insights in seconds.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-sm font-medium"
            >
              <Info className="w-4 h-4" />
              About This Project
            </button>
          </div>
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Role</p>
              <p className="text-sm">Product Designer, AI UX</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Timeline</p>
              <p className="text-sm">6 months</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Team</p>
              <p className="text-sm">2 Engineers, 1 Designer, 1 PM</p>
            </div>
          </div>
        </div>

        {/* Live App CTA */}
        <section className="mb-20 p-8 border border-border rounded-lg bg-muted/30">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">View the Live Application</h3>
              <p className="text-muted-foreground text-sm">
                Interact with the PolicyWorks AI interface in action. Upload a policy document and experience the AI-powered analysis workflow firsthand.
              </p>
            </div>
            <Link
              href="/projects/policyworks/live"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Try the App →
            </Link>
          </div>
        </section>

        {/* Problem Section */}
        <section className="max-w-3xl mb-20">
          <h2 className="text-2xl font-semibold mb-6">The Problem</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Policy professionals spend hours manually reading through dense documents, extracting key information, and cross-referencing sources. This manual process is:
          </p>
          <ul className="space-y-3 text-muted-foreground mb-8">
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Time-consuming:</strong> Hours spent on document review that could be spent on analysis</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Error-prone:</strong> Manual extraction leads to missed details and inconsistencies</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Unscalable:</strong> Processing large document volumes becomes impractical</span>
            </li>
          </ul>
        </section>

        {/* Solution Section */}
        <section className="max-w-3xl mb-20">
          <h2 className="text-2xl font-semibold mb-6">The Solution</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            We built PolicyWorks AI—an intelligent research assistant that:
          </p>
          <ul className="space-y-3 text-muted-foreground mb-8">
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Analyzes documents instantly:</strong> Upload any policy document and get structured summaries within seconds</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Extracts key insights:</strong> AI identifies impact areas, stakeholders, and implementation details automatically</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">•</span>
              <span><strong>Enables comparison:</strong> Compare multiple policies side-by-side to find patterns and contradictions</span>
            </li>
          </ul>
        </section>

        {/* Workflow Section */}
        <section className="max-w-3xl mb-20">
          <h2 className="text-2xl font-semibold mb-6">Key Design Decisions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold mb-3">1. Progressive Disclosure</h3>
              <p className="text-muted-foreground leading-relaxed">
                Rather than overwhelming users with all AI outputs at once, we designed a layered interface. Users first see executive summaries, then can drill into detailed analysis, citations, and source references as needed.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">2. Human Verification First</h3>
              <p className="text-muted-foreground leading-relaxed">
                AI output is always presented as a starting point, not the final answer. We included verification workflows where users can confirm extractions, flag inaccuracies, and provide feedback that improves the model over time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">3. Citation & Traceability</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every insight generated by AI includes direct references to source text. This builds trust and allows users to verify accuracy without re-reading entire documents.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="max-w-3xl mb-20">
          <h2 className="text-2xl font-semibold mb-6">Results & Impact</h2>
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="p-6 border border-border rounded-lg bg-muted/30">
              <p className="text-3xl font-semibold text-primary mb-2">4x</p>
              <p className="text-sm text-muted-foreground">Faster document analysis</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-muted/30">
              <p className="text-3xl font-semibold text-primary mb-2">92%</p>
              <p className="text-sm text-muted-foreground">Extraction accuracy (vs. manual review)</p>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Users reported spending significantly less time on initial document review, allowing them to focus on strategic analysis and decision-making. The AI handles the pattern-finding, while humans provide judgment.
          </p>
        </section>

        {/* Takeaways Section */}
        <section className="max-w-3xl p-6 border border-border rounded-lg bg-muted/30">
          <h2 className="text-xl font-semibold mb-6">Key Takeaways</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-4">
              <span className="text-primary">→</span>
              <span>AI isn&apos;t about replacing humans—it&apos;s about augmenting their capabilities</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">→</span>
              <span>Trust is built through transparency and verifiability, not accuracy alone</span>
            </li>
            <li className="flex gap-4">
              <span className="text-primary">→</span>
              <span>Progressive disclosure keeps interfaces clean while enabling advanced workflows</span>
            </li>
          </ul>
        </section>
      </section>

      {/* Next Steps */}
      <section className="border-t border-border mt-32 py-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-muted-foreground mb-12">Next project</p>
          <Link href="/" className="group">
            <h3 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">
              More work
            </h3>
            <p className="text-muted-foreground">Back to portfolio</p>
          </Link>
        </div>
      </section>

      {/* App Info Modal */}
      <AppInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        appName="PolicyWorks AI"
        appDescription="AI-powered policy analysis platform"
        appIcon="/placeholder-logo.png"
        about="PolicyWorks AI is a focus hub for policy professionals. It combines document analysis, research acceleration, and collaborative workflows—always intelligent, never in the way. Upload any policy document and get instant structured summaries, key insights, impact analysis, and stakeholder identification. The platform leverages advanced AI to transform how policy teams work."
        story="Policy professionals spend countless hours manually reading dense documents, extracting information, and cross-referencing sources. Every time you opened a policy brief, there was this awkward moment of not knowing where to start. Apple clearly wasn't going to fix this, so we started thinking about what could live in policy workflows instead. We realized AI could handle the pattern-finding while humans provide judgment. PolicyWorks AI was born from the need to make policy research faster, smarter, and more collaborative."
        links={[
          {
            label: 'Try the App',
            href: '/projects/policyworks/live',
            variant: 'primary',
          },
          {
            label: 'Documentation',
            href: 'https://prep-signal-decoder.lovable.app',
            variant: 'secondary',
          },
        ]}
      />
    </div>
  )
}
