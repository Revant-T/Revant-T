import React from 'react'
import { ShieldCheck } from 'lucide-react'

const certs = [
  { name: 'Salesforce Certified Administrator',          short: 'Admin',       icon: '🛡️', color: 'sky',     desc: 'Platform config, automation, and user management.' },
  { name: 'Salesforce Certified Platform Developer I',   short: 'PD1',         icon: '💻', color: 'blue',    desc: 'Apex, LWC, and programmatic development best practices.' },
  { name: 'Salesforce Certified AI Associate',           short: 'AI Associate', icon: '🤖', color: 'purple',  desc: 'AI concepts, ethical AI, and Einstein capabilities.' },
  { name: 'Salesforce Certified Data Cloud Consultant',  short: 'Data 360',    icon: '📊', color: 'emerald', desc: 'Unifying customer data at enterprise scale with Data Cloud.' },
]

const C = {
  sky:     { card: 'from-sky-900/30     border-sky-500/20     hover:border-sky-400/50',     badge: 'bg-sky-900/30     text-sky-400     border-sky-400/30'     },
  blue:    { card: 'from-blue-900/30    border-blue-500/20    hover:border-blue-400/50',    badge: 'bg-blue-900/30    text-blue-400    border-blue-400/30'    },
  purple:  { card: 'from-purple-900/30  border-purple-500/20  hover:border-purple-400/50',  badge: 'bg-purple-900/30  text-purple-400  border-purple-400/30'  },
  emerald: { card: 'from-emerald-900/30 border-emerald-500/20 hover:border-emerald-400/50', badge: 'bg-emerald-900/30 text-emerald-400 border-emerald-400/30' },
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-16">
          <p className="text-sky-400 font-mono text-sm mb-2">// achievements.certifications()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">My <span className="gradient-text">Certifications</span></h2>
          <p className="text-slate-500 mt-3">Salesforce verified credentials</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {certs.map((cert, i) => {
            const c = C[cert.color]
            return (
              <div key={i} className={`bg-gradient-to-b ${c.card} to-transparent glass rounded-2xl p-6 border transition-all duration-300 card-hover flex flex-col items-center text-center`}>
                <div className="text-4xl mb-3">{cert.icon}</div>
                <div className={`text-xs font-bold border rounded-full px-3 py-1 mb-3 ${c.badge}`}>{cert.short}</div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{cert.name}</h3>
                <p className="text-slate-500 text-xs leading-relaxed flex-1">{cert.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-green-400">
                  <ShieldCheck size={13} /> Certified
                </div>
              </div>
            )
          })}
        </div>

        {/* Trailhead Banner */}
        <div className="glass rounded-2xl p-6 border border-sky-500/10 card-hover">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">🏔️</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-white font-bold text-xl mb-1">Salesforce Trailhead — Ranger Rank</h3>
              <p className="text-slate-400 text-sm mb-2">
                Continuous learning across Salesforce development, AI, and Agentforce. Completed the{' '}
                <span className="text-sky-400 font-medium">Agentforce Innovator Superbadge</span>.
              </p>
              <a href="https://salesforce.com/trailblazer/revant1314" target="_blank" rel="noopener noreferrer"
                className="text-sky-400 text-sm hover:text-sky-300 underline underline-offset-2">
                salesforce.com/trailblazer/revant1314
              </a>
            </div>
            <div className="flex gap-4 shrink-0">
              {[{ val: 'Ranger', sub: 'Rank', cls: 'text-sky-400' }, { val: 'Superbadge', sub: 'Agentforce', cls: 'text-purple-400' }].map((b, i) => (
                <div key={i} className="glass rounded-xl px-5 py-3 text-center">
                  <div className={`font-bold ${b.cls}`}>{b.val}</div>
                  <div className="text-slate-500 text-xs">{b.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}