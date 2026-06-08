'use client'

import { Download } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Main Content */}
      <main className="px-6 py-16 max-w-4xl mx-auto md:py-24 md:px-8">
        <div className="mb-12">
          <p className="text-sm text-muted-foreground mb-6">About</p>
          <h1 className="text-4xl md:text-5xl font-light leading-tight mb-4">
            Baskar Ganesan
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            AI Product Design Leader | Enterprise SaaS | Fintech & Insurance | Enterprise Platforms
          </p>
        </div>

        {/* Main Story */}
        <div className="prose prose-invert max-w-none mb-20">
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Summary</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Product Design Leader with 15+ years of experience designing enterprise SaaS, AI-powered products, IoT ecosystems, and connected platforms. Currently focused on AI decision-support systems including The Decoder and PRD Whisperer. Experienced in transforming complex workflows into intuitive, scalable experiences through product strategy, systems thinking, and cross-functional leadership.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Specialized expertise in designing AI-integrated workflows, enterprise platform architecture, and designing experiences that amplify human capability. Proven track record of building products that solve complex business problems while maintaining intuitive user experiences.
            </p>
          </section>

          {/* Expertise */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Special Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-3 text-primary">AI Product Design</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li>Explainable AI Interfaces</li>
                  <li>Trust UI & Human-in-the-Loop Workflows</li>
                  <li>Intelligent Decision-Support Systems</li>
                  <li>AI Workflow Optimization</li>
                  <li>Prompt & Output Design</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-primary">Product Leadership</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li>Product Strategy & Discovery</li>
                  <li>Roadmapping & Stakeholder Alignment</li>
                  <li>Enterprise Product Architecture</li>
                  <li>Scalable & Reusable Components</li>
                  <li>Component Libraries & Design Systems</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-primary">Design Leadership & Influence</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li>Team Leadership</li>
                  <li>Executive Communication</li>
                  <li>Cross-Functional Collaboration</li>
                  <li>Design Thinking & Innovation</li>
                  <li>Mentoring & Development</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Experience</h2>
            
            <div className="mb-8">
              <h3 className="font-semibold mb-2">Design & Product Consultant (Influencepath)</h3>
              <p className="text-sm text-muted-foreground mb-3">Aug 2024 - Present</p>
              <ul className="text-muted-foreground space-y-2 text-sm">
                <li>• Partnering with startups and founders to design AI-powered products, intelligent workflows, and enterprise experiences.</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold mb-2">Herman (Samsung)</h3>
              <p className="text-sm text-muted-foreground mb-3">Jul 2015 - Jul 2024</p>
              <ul className="text-muted-foreground space-y-2 text-sm">
                <li>• Simplified complex enterprise workflows across Industrial IoT, Smart Building, Automotive, and Education platforms used by global enterprises.</li>
                <li>• Directed UI strategy, product design, design systems, and research initiatives across multiple enterprise product portfolios.</li>
                <li>• Built and scaled multi-product design systems reducing developer handoff effort by 30% while improving consistency across enterprise applications.</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold mb-2">Selected Earlier Career Experience</h3>
              <ul className="text-muted-foreground space-y-3 text-sm">
                <li><span className="font-semibold">Honeywell</span> - Industrial IoT & Smart Buildings workflow simplification & design systems</li>
                <li><span className="font-semibold">User Experience Designer</span> (Dec 2014 - Jun 2015) - Enterprise platform design</li>
                <li><span className="font-semibold">Ernst & Young (EY)</span> (Dec 2012 - Dec 2014) - Enterprise compliance and operations design</li>
                <li><span className="font-semibold">Earlier positions</span> - Digital media, consumer applications, and emerging technology design</li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">Education & Professional Development</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-3">Certifications & Courses</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li>AI Product Management - HaarpiAI</li>
                  <li>Human-Centered AI - Stanford</li>
                  <li>Indian Institute of Technology Bombay - Specialized Courses</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Degrees</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li>Master of Business Administration (MBA)</li>
                  <li>Bachelor of Design & Visual Communication</li>
                  <li>University of Madras</li>
                  <li>Statistical Quality Control - Indian Statistical Institute</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Currently */}
          <section className="p-6 border border-border rounded-lg bg-muted/30">
            <h3 className="font-semibold mb-4">Currently Exploring</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Building AI-powered decision-support tools that help product leaders, executives, and teams make better strategic decisions. Focused on designing explainable AI interfaces that build trust and amplify human judgment rather than replacing it.
            </p>
            <p className="text-muted-foreground text-sm">
              Open to discussing product strategy, AI integration in enterprise workflows, design systems at scale, and building world-class product teams.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="border-t border-border pt-12 mt-16">
          <p className="text-muted-foreground mb-6">Want to work together?</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:baski3d@gmail.com"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              Get in touch
            </a>
            <a
              href="https://drive.google.com/file/d/1EaFeTKUn9q4bHy94Cqyu_oMNAQIyAYtX/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg hover:bg-muted/50 transition-colors font-medium"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
