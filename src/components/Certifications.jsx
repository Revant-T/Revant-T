import React, { useState } from 'react'
import { ShieldCheck, ExternalLink } from 'lucide-react'
import PDFModal from './PDFModal'

const certs = [
  { name: 'Salesforce Certified Administrator',         short: 'Admin',        icon: '🛡️', color: 'sky',     desc: 'Platform config, automation, and user management.',                  pdf: '/Cert4518586_PlatformAdministrator_20240512.pdf' },
  { name: 'Salesforce Certified Platform Developer I',  short: 'PD1',          icon: '💻', color: 'blue',    desc: 'Apex, LWC, and programmatic development best practices.',             pdf: '/Cert4834308_PlatformDeveloper_20240906.pdf' },
  { name: 'Salesforce Certified AI Associate',          short: 'AI Associate',  icon: '🤖', color: 'purple',  desc: 'AI concepts, ethical AI, and Einstein capabilities.',                 pdf: '/Cert5348132_AIAssociate_20241130.pdf' },
  { name: 'Salesforce Certified Data Cloud Consultant', short: 'Data 360',     icon: '📊', color: 'emerald', desc: 'Unifying customer data at enterprise scale with Data Cloud.',          pdf: '/Cert5724226_DataCloudConsultant_20250131.pdf' },
]

const C = {
  sky:     { card: 'from-sky-900/30     border-sky-500/20     hover:border-sky-400/50',     badge: 'bg-sky-900/30     text-sky-400     border-sky-400/30'     },
  blue:    { card: 'from-blue-900/30    border-blue-500/20    hover:border-blue-400/50',    badge: 'bg-blue-900/30    text-blue-400    border-blue-400/30'    },
  purple:  { card: 'from-purple-900/30  border-purple-500/20  hover:border-purple-400/50',  badge: 'bg-purple-900/30  text-purple-400  border-purple-400/30'  },
  emerald: { card: 'from-emerald-900/30 border-emerald-500/20 hover:border-emerald-400/50', badge: 'bg-emerald-900/30 text-emerald-400 border-emerald-400/30' },
}

export default function Certifications() {
  const [modal, setModal] = useState(null)

  return (
    <section id="certifications" className="pt-12 pb-4 px-6">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-6">
          <p className="text-sky-400 font-mono text-sm mb-2">// achievements.certifications()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">My <span className="gradient-text">Certifications</span></h2>
          <p className="text-slate-500 mt-3">Click any card to view the certificate</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {certs.map((cert, i) => {
            const c = C[cert.color]
            return (
              <button key={i} onClick={() => setModal({ file: cert.pdf, title: cert.name })}
                className={`bg-gradient-to-b ${c.card} to-transparent glass rounded-2xl p-6 border transition-all duration-300 card-hover flex flex-col items-center text-center cursor-pointer w-full`}>
                <div className="text-4xl mb-3">{cert.icon}</div>
                <div className={`text-xs font-bold border rounded-full px-3 py-1 mb-3 ${c.badge}`}>{cert.short}</div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{cert.name}</h3>
                <p className="text-slate-500 text-xs leading-relaxed flex-1">{cert.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-green-400">
                  <ShieldCheck size={13} /> View Certificate
                </div>
              </button>
            )
          })}
        </div>

        {/* Trailhead Banner */}
        <div className="glass rounded-2xl p-6 border border-sky-500/10 card-hover">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-5xl">🏔️</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-white font-bold text-xl mb-1">Salesforce Trailhead — Ranger Rank</h3>
              <p className="text-slate-400 text-sm mb-3">
                Continuous learning across Salesforce development, AI, and Agentforce. Completed the{' '}
                <span className="text-sky-400 font-medium">Agentforce Innovator Superbadge</span>.
              </p>
              <a href="https://salesforce.com/trailblazer/revant1314" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/20 transition-all duration-300 text-sm font-semibold px-5 py-2 rounded-full">
                <ExternalLink size={14} /> View Trailblazer Profile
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

      <PDFModal file={modal?.file} title={modal?.title} onClose={() => setModal(null)} />
    </section>
  )
}