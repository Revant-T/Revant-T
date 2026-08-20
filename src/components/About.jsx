import React from 'react'
import { MapPin, Calendar, Briefcase, GraduationCap, Trophy } from 'lucide-react'

const stats = [
  { icon: <Briefcase size={20} />, label: 'Company', value: 'Tech Mahindra' },
  { icon: <Calendar size={20} />, label: 'Experience', value: '2.8+ Years' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'Chennai, India' },
  { icon: <GraduationCap size={20} />, label: 'Education', value: 'MCA' },
]

export default function About() {
  return (
    <section id="about" className="pt-12 pb-4 px-6">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-6">
          <p className="text-sky-400 font-mono text-sm mb-2">// get_to_know_me()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">About <span className="gradient-text">Me</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-slate-400 text-lg leading-relaxed mb-5">
              I'm a <span className="text-sky-400 font-semibold">Salesforce Developer</span> at Tech Mahindra with 2.8+ years of
              hands-on experience delivering enterprise CRM solutions for clients like{' '}
              <span className="text-white font-semibold">Nissan North America Manufacturing</span>.
            </p>
            <p className="text-slate-400 leading-relaxed mb-5">
              My expertise spans <span className="text-sky-400">Lightning Web Components</span>,{' '}
              <span className="text-sky-400">Apex development</span>, Flow automation, and
              end-to-end deployments via Salesforce CLI. I'm deeply invested in the future of the
              platform — actively exploring <span className="text-sky-400">Agentforce</span> and AI-driven automation.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              Beyond the code, I hold the <span className="text-amber-400 font-semibold">Ranger Rank</span> on Trailhead and have been
              recognized twice for exceptional delivery excellence at Tech Mahindra.
            </p>

            <div className="space-y-3">
              {[
                { title: 'Innovator of the Month — 2026', desc: 'Led end-to-end VTT application delivery for Nissan North America within tight deadlines.' },
                { title: 'Bravo Award — 2025', desc: 'Delivered Airfreight PreAlert app & large-scale Flow migration with quality and on schedule.' },
              ].map((award, i) => (
                <div key={i} className="glass rounded-xl p-4 flex items-start gap-3 card-hover">
                  <Trophy className="text-amber-400 mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <div className="text-white font-semibold text-sm">{award.title}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{award.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-sky-900/30 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-3">{s.icon}</div>
                <div className="text-white font-semibold">{s.value}</div>
                <div className="text-slate-500 text-xs mt-1">{s.label}</div>
              </div>
            ))}
            <div className="col-span-2 glass rounded-2xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🏔️</span>
                <div>
                  <div className="text-white font-semibold">Trailhead Ranger</div>
                  <a href="https://salesforce.com/trailblazer/revant1314" target="_blank" rel="noopener noreferrer"
                    className="text-slate-500 text-xs hover:text-sky-400 transition-colors">salesforce.com/trailblazer/revant1314</a>
                </div>
              </div>
              <div className="flex gap-3">
                {[{ label: 'Ranger', sub: 'Rank', color: 'sky' }, { label: 'Agentforce', sub: 'Innovator Superbadge', color: 'purple' }].map((b, i) => (
                  <div key={i} className="flex-1 bg-sky-900/20 rounded-lg p-2 text-center">
                    <div className={`font-bold text-sm text-${b.color}-400`}>{b.label}</div>
                    <div className="text-slate-500 text-xs">{b.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}