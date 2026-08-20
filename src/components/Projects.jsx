import React from 'react'
import { ExternalLink, Layers, Zap, Mail } from 'lucide-react'

const projects = [
  {
    title: 'VTT — Vanning Time Table Application',
    client: 'Nissan North America Manufacturing',
    icon: '🚗',
    color: 'sky',
    award: '🏆 Innovator of the Month 2026',
    tags: ['LWC', 'Apex', 'Salesforce CLI', 'Flow', 'UAT'],
    desc: 'End-to-end development of a parts vanning schedule management application for Nissan\'s manufacturing operations. Built modular Lightning Web Components for dynamic scheduling, custom Apex controllers, and record-triggered automations — delivered within tight deadlines.',
    highlights: ['Full end-to-end ownership from requirements to deployment', 'Custom LWC components for schedule visualization', 'Apex triggers with 85%+ code coverage', 'Deployed via Salesforce CLI with zero rollback'],
  },
  {
    title: 'Airfreight PreAlert Application',
    client: 'Tech Mahindra Internal',
    icon: '✈️',
    color: 'blue',
    award: '🏆 Bravo Award 2025',
    tags: ['LWC', 'Apex', 'Email Automation', 'Flow'],
    desc: 'Developed a high-impact Airfreight PreAlert system that automates shipment notification workflows. Implemented dynamic email notification logic using Apex and Flow, reducing manual effort and improving logistics coordination across teams.',
    highlights: ['Automated email alerts via Apex & dynamic templates', 'Complex approval process design', 'Integrated Flow for real-time record-triggered logic', 'On-time delivery with full QA sign-off'],
  },
  {
    title: 'Legacy Automation Migration',
    client: 'Enterprise CRM Modernisation',
    icon: '⚡',
    color: 'purple',
    award: null,
    tags: ['Flow Builder', 'Process Builder', 'Workflow Rules', 'Apex'],
    desc: 'Led a large-scale migration of legacy Workflow Rules and Process Builder automations to modern Flow Builder — improving maintainability, performance, and Salesforce best-practice compliance across the org.',
    highlights: ['Migrated 50+ automation rules to Flow Builder', 'Reduced automation debt significantly', 'Improved org performance and compliance', 'Documented all flows for future maintainability'],
  },
]

const C = {
  sky:    { border: 'border-sky-500/20 hover:border-sky-400/40',    tag: 'bg-sky-900/30 text-sky-400',    icon: 'bg-sky-900/30 text-sky-400'    },
  blue:   { border: 'border-blue-500/20 hover:border-blue-400/40',  tag: 'bg-blue-900/30 text-blue-400',  icon: 'bg-blue-900/30 text-blue-400'  },
  purple: { border: 'border-purple-500/20 hover:border-purple-400/40', tag: 'bg-purple-900/30 text-purple-400', icon: 'bg-purple-900/30 text-purple-400' },
}

export default function Projects() {
  return (
    <section id="projects" className="pt-12 pb-4 px-6">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-8">
          <p className="text-sky-400 font-mono text-sm mb-2">// my_projects.load()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Featured <span className="gradient-text">Projects</span></h2>
          <p className="text-slate-500 mt-3">Real-world Salesforce solutions delivered at enterprise scale</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const c = C[p.color]
            return (
              <div key={i} className={`glass rounded-2xl p-6 border ${c.border} transition-all duration-300 card-hover flex flex-col`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${c.icon} border border-current/20`}>
                    {p.icon}
                  </div>
                  {p.award && (
                    <span className="text-xs text-amber-400 bg-amber-900/20 border border-amber-500/20 rounded-full px-2 py-1">{p.award}</span>
                  )}
                </div>

                <h3 className="text-white font-bold text-lg leading-snug mb-1">{p.title}</h3>
                <p className="text-slate-500 text-xs mb-3">Client: {p.client}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>

                <ul className="space-y-1.5 mb-4">
                  {p.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="text-sky-400 mt-0.5">▸</span> {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag, j) => (
                    <span key={j} className={`text-xs rounded-full px-3 py-1 ${c.tag}`}>{tag}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}