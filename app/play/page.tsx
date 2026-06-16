'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { AppInfoModal } from '@/components/app-info-modal'

const experiments = [
  {
    id: 1,
    title: 'The Decoder',
    description: 'AI-powered tool that transforms job descriptions into personalized interview preparation materials and talking points.',
    tags: ['AI', 'Tool', 'Next.js'],
    href: null,
    external: false,
    modal: true,
  },
  {
    id: 2,
    title: 'PRD Whisperer',
    description: 'AI-powered workspace for analyzing PRDs, extracting strategic insights, and optimizing product strategies.',
    tags: ['AI', 'Product Strategy', 'Analysis'],
    href: null,
    external: false,
    modal: true,
  },
  {
    id: 3,
    title: 'PolicyWorks',
    description: 'AI-powered platform transforming job descriptions into interview preparation and policy intelligence.',
    tags: ['AI', 'Policy', 'Insights'],
    href: null,
    external: false,
    modal: true,
  },
]

export default function Play() {
  const [isJobDescModalOpen, setIsJobDescModalOpen] = useState(false)
  const [isExperimentTwoModalOpen, setIsExperimentTwoModalOpen] = useState(false)
  const [isPolicyWorksModalOpen, setIsPolicyWorksModalOpen] = useState(false)

  const handleExperimentClick = (experiment: typeof experiments[0]) => {
    if (experiment.modal) {
      if (experiment.id === 1) {
        setIsJobDescModalOpen(true)
      } else if (experiment.id === 2) {
        setIsExperimentTwoModalOpen(true)
      } else if (experiment.id === 3) {
        setIsPolicyWorksModalOpen(true)
      }
    } else if (experiment.href) {
      window.location.href = experiment.href
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Main Content */}
      <main className="px-6 py-16 max-w-6xl mx-auto md:py-24 md:px-8">
        <div className="mb-16">
          <p className="text-sm text-muted-foreground mb-6">Play</p>
          <h1 className="text-4xl md:text-5xl font-light leading-tight mb-6">
            Side projects &amp; experiments
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A collection of things I&apos;m building, exploring, and experimenting with outside of client work. These are unpolished, in-progress, or just for fun.
          </p>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiments.map((experiment) => (
            <button
              key={experiment.id}
              onClick={() => handleExperimentClick(experiment)}
              className="group text-left p-6 border border-border rounded-lg hover:border-primary hover:bg-muted/30 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {experiment.title}
                </h3>
                {experiment.external && (
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {experiment.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {experiment.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Coming Soon Note */}
        <div className="mt-16 p-6 border border-dashed border-border rounded-lg text-center">
          <p className="text-muted-foreground">
            More experiments coming soon. Currently exploring AI agents, generative interfaces, and design tooling.
          </p>
        </div>

        {/* The Decoder Modal */}
        <AppInfoModal
          isOpen={isJobDescModalOpen}
          onClose={() => setIsJobDescModalOpen(false)}
          appName="The Decoder"
          appDescription="AI-powered interview preparation generator"
          appIcon="/placeholder-logo.png"
          about="Transform any job description into a comprehensive interview preparation guide. This AI-powered tool analyzes job postings to identify hidden signals, likely interview questions, and key talking points. Get structured insights that help you prepare smarter, not harder. The app extracts critical information from job descriptions and generates personalized study plans, company research recommendations, and behavioral question predictions."
          story="Job seekers spend hours manually analyzing job descriptions, trying to reverse-engineer what interviewers will ask. We realized that the information recruiters hide between the lines—in job titles, responsibilities, and qualifications—follows predictable patterns. AI can decode these signals to help you prepare more effectively. Job Description to Interview Prep was built to eliminate the guesswork and let candidates focus on genuine preparation instead of information hunting."
          links={[
            {
              label: 'Try the App',
              href: 'https://prep-signal-decoder.lovable.app',
              variant: 'primary',
            },
            {
              label: 'Learn More',
              href: 'https://prep-signal-decoder.lovable.app',
              variant: 'secondary',
            },
          ]}
        />

        {/* Experiment Two Modal */}
        <AppInfoModal
          isOpen={isExperimentTwoModalOpen}
          onClose={() => setIsExperimentTwoModalOpen(false)}
          appName="PRD Whisperer"
          appDescription="AI-powered PRD analysis, strategic review, and product insight extraction"
          appIcon="/placeholder-logo.png"
          about="PRD Whisperer is an intelligent analysis engine designed for product leaders, founders, and executives to extract strategic value from Product Requirements Documents. Submit any PRD and get AI-powered analysis including: key themes and opportunities, potential technical and market risks, competitive positioning insights, go-to-market recommendations, implementation considerations, and strategic gaps. Compare multiple PRDs to identify patterns across your product portfolio. Turn dense documentation into actionable strategic intelligence in seconds."
          story="Product teams spend hours manually analyzing PRDs to extract critical insights, identify risks, and align on strategy. This manual review process creates bottlenecks and leaves insights on the table. PRD Whisperer was built to unlock the strategic intelligence hidden in your product documents. By combining deep reading comprehension with product strategy expertise, it enables executives to make faster, more informed decisions about product direction, resource allocation, and competitive positioning. It transforms PRD review from a tedious chore into a strategic competitive advantage."
          links={[
            {
              label: 'Start Analyzing',
              href: 'https://prd-whisperer-shell.lovable.app/analyze',
              variant: 'primary',
            },
            {
              label: 'Learn More',
              href: 'https://prd-whisperer-shell.lovable.app/analyze',
              variant: 'secondary',
            },
          ]}
        />

        {/* PolicyWorks Modal */}
        <AppInfoModal
          isOpen={isPolicyWorksModalOpen}
          onClose={() => setIsPolicyWorksModalOpen(false)}
          appName="PolicyWorks"
          appDescription="AI-powered policy intelligence and organizational impact analysis platform"
          appIcon="/placeholder-logo.png"
          about="PolicyWorks is an intelligent platform designed to help organizations understand complex policies, their implementation requirements, and potential organizational impact. Using advanced AI analysis, it transforms policy documents into actionable insights, identifies implementation challenges, maps stakeholder impact, and provides recommended change management strategies. Perfect for HR professionals, policy makers, compliance teams, and organizational leaders who need to quickly understand policy implications and plan effective rollouts."
          story="Organizations struggle to quickly extract critical insights from dense policy documents and understand their true organizational impact. Policy implementation often fails because teams don't fully anticipate downstream effects or resistance. PolicyWorks was built to bridge this gap—enabling leaders to rapidly understand policy implications, identify affected stakeholders, and plan more effective implementation strategies. It transforms policy review from a compliance checkbox into a strategic organizational tool that drives better decision-making."
          links={[
            {
              label: 'Try PolicyWorks',
              href: 'https://policyworks.lovable.app',
              variant: 'primary',
            },
            {
              label: 'Learn More',
              href: 'https://policyworks.lovable.app',
              variant: 'secondary',
            },
          ]}
        />
      </main>
    </div>
  )
}
