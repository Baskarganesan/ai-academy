"use client";

import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const projects = [
    {
      id: 1,
      title: "PolicyWorks AI",
      description: "AI assistant for policy analysis and research",
      category: "Product Design + AI",
    },
    {
      id: 2,
      title: "Project Two",
      description: "Workflow optimization platform",
      category: "UX Research + Development",
    },
    {
      id: 3,
      title: "Project Three",
      description: "Coming soon",
      category: "Coming soon",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/baskar-avatar.jpg"
                alt="Baskar Ganesan"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-gray-900">Baskar Ganesan</span>
          </div>

          <nav className="flex items-center gap-8">
            <Link href="/" className="px-4 py-2 bg-teal-700 text-white rounded hover:bg-teal-800 transition">
              Home
            </Link>
            <Link href="/play" className="text-gray-700 hover:text-gray-900 transition">
              Play
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 transition">
              About
            </Link>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition">
              <Mail size={18} />
              Say Hello
            </button>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-gray-900 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.81 0-9.728h3.554v1.375c.43-.664 1.199-1.61 2.920-1.61 2.135 0 3.733 1.39 3.733 4.384v5.579zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.953.77-1.715 1.958-1.715 1.188 0 1.915.762 1.915 1.715 0 .953-.727 1.715-1.958 1.715zm1.581 11.597H3.715V9.579h3.203v10.873zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="mb-16">
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
            I design products that solve complex problems through thoughtful UX and meaningful AI workflows. Below are some case studies showcasing my approach to product strategy and implementation.
          </p>
        </section>

        {/* Feature Cards */}
        <section className="grid grid-cols-3 gap-6 mb-16">
          <Link
            href="/about-me"
            className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition group"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">About Me</h3>
              <ArrowRight size={20} className="text-gray-400 group-hover:text-gray-900 transition" />
            </div>
          </Link>

          <Link
            href="/selected-work"
            className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition group"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Selected Work</h3>
              <ArrowRight size={20} className="text-gray-400 group-hover:text-gray-900 transition" />
            </div>
          </Link>

          <Link
            href="/contact"
            className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition group"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Get in Touch</h3>
              <ArrowRight size={20} className="text-gray-400 group-hover:text-gray-900 transition" />
            </div>
          </Link>
        </section>

        {/* Selected Work Section */}
        <section>
          <h2 className="text-gray-600 text-sm font-medium mb-6">Selected work</h2>

          <div className="grid grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/project/${project.id}`}
                className="group cursor-pointer"
              >
                {/* Project Card */}
                <div className="bg-slate-800 rounded-xl h-64 mb-4 flex items-center justify-center group-hover:bg-slate-700 transition">
                  <p className="text-gray-400 text-center">{project.category}</p>
                </div>

                {/* Project Info */}
                <h3 className="font-semibold text-gray-900 text-lg group-hover:text-teal-700 transition">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">{project.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
