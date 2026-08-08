import React from 'react'

const projects = [
  {
    title: 'VTT — Vanning Time Table Application',
    role: 'Lead Developer', client: 'Nissan North America Manufacturing',
    badge: '🏆 Innovator of the Month',
    desc: 'End-to-end Salesforce application providing real-time visibility into production vanning schedules, built from scratch with custom LWC, Apex logic, and automated scheduling.',
    tech: ['LWC', 'Apex', 'Flows', 'SFDX', 'Approval Process', 'Email Automation'],
    bullets: ['Real-time parts vanning schedule management', 'Custom LWC dashboard for production teams', 'Apex scheduling with automated email alerts'],
    color: 'sky',
  },
  {
    title: 'Airfreight PreAlert Application',
    role: 'Developer', client: 'Tech Mahindra',
    badge: '🥇 Bravo Award',
    desc: 'Salesforce application to automate airfreight pre-alert notifications, streamlining logistics communication across business units with zero manual intervention.',
    tech: ['Salesforce', 'Apex', 'Flow', 'Email Alerts', 'Dashboards'],
    bullets: ['Automated pre-alert notification system', 'Cross-business unit workflow automation', 'Custom reporting and dashboards'],
    color: 'emerald',
  },
  {
    title: 'Workflow Rules → Flow Migration',
    role: 'Lead Migrator', client: 'Tech Mahindra',
    badge: '🥇 Bravo Award',
    desc: "Large-scale migration of legacy Workflow Rules and Process Builder automations to Flow Builder, aligned with Salesforce's retirement timeline — zero downtime.",
    tech: ['Flow Builder', 'Process Builder', 'Workflow Rules', 'Salesforce CLI'],
    bullets: ['Migrated 50+ legacy automations', 'Zero downtime in production', 'Improved performance & maintainability'],
    color: 'amber',
  },
]

const C = {
  sky:     { border: 'border-sky-500/20 hover:border-sky-400/50',     tag: 'bg-sky-900/20 text-sky-300 border-sky-500/20',     dot: 'bg-sky-400',     badge: 'bg-sky-900/20 text-sky-400 border-sky-400/30'     },
  emerald: { border: 'border-emerald-500/20 hover:border-emerald-400/50', tag: 'bg-emerald-900/20 text-emerald-300 border-emerald-500/20', dot: 'bg-emerald-400', badge: 'bg-emerald-900/20 text-emerald-400 border-emerald-400/30' },
  amber:   { border: 'border-amber-500/20 hover:border-amber-400/50',   tag: 'bg-amber-900/20 text-amber-300 border-amber-500/20',   dot: 'bg-amber-400',   badge: 'bg-amber-900/20 text-amber-400 border-amber-400/30'   },
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-16">
          <p className="text-sky-400 font-mono text-sm mb-2">// featured_projects()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">My <span className="gradient-text">Projects</span></h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const c = C[p.color]
            return (
              <div key={i} className={`glass rounded-2xl p-6 flex flex-col border transition-all duration-300 card-hover ${c.border}`}>
                <div className={`inline-flex items-center text-xs font-medium border rounded-full px-3 py-1 w-fit mb-4 ${c.badge}`}>{p.badge}</div>
                <h3 className="text-white font-bold text-lg leading-snug mb-1">{p.title}</h3>
                <div className="text-slate-500 text-xs mb-0.5">Role: <span className="text-sky-400">{p.role}</span></div>
                <div className="text-slate-500 text-xs mb-4">Client: {p.client}</div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="space-y-1.5 mb-4">
                  {p.bullets.map((b, j) => (
                    <div key={j} className="flex items-start gap-2 text-xs text-slate-500">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${c.dot}`} />{b}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t, j) => (
                    <span key={j} className={`text-xs px-2 py-1 rounded-md border ${c.tag}`}>{t}</span>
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