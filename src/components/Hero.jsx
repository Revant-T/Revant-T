import React, { useEffect, useState } from 'react'
import { Linkedin, Mail, ChevronDown, Award, Zap, Download } from 'lucide-react'
import PDFModal from './PDFModal'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
)

const titles = ['Salesforce Developer', 'LWC Specialist', 'Agentforce Explorer', 'Flow Builder Expert']

const awards = [
  { icon: <Award size={13} />, label: 'Innovator of the Month 2026', cls: 'bg-amber-900/20 border-amber-500/30 text-amber-400', pdf: '/Innovator of the Month.pdf' },
  { icon: <Award size={13} />, label: 'Bravo Award 2025',            cls: 'bg-amber-900/20 border-amber-500/30 text-amber-400', pdf: '/Bravo award.pdf' },
  { icon: <Zap size={13} />,   label: 'Ranger Rank — Trailhead',     cls: 'bg-sky-900/20 border-sky-500/30 text-sky-400',       pdf: null },
]

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed]   = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [modal, setModal]           = useState(null) // { file, title }

  useEffect(() => {
    const current = titles[titleIndex]
    const timeout = isDeleting
      ? setTimeout(() => {
          setDisplayed((p) => p.slice(0, -1))
          if (displayed.length === 1) { setIsDeleting(false); setTitleIndex((p) => (p + 1) % titles.length) }
        }, 55)
      : setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1))
          if (displayed === current) setTimeout(() => setIsDeleting(true), 2000)
        }, 95)
    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, titleIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-grid overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8 flex flex-col lg:flex-row items-center gap-16">
        {/* Left */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-sky-900/20 border border-sky-500/20 rounded-full px-4 py-2 mb-6 text-sky-400 text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-5xl lg:text-7xl font-black text-white mb-4 leading-tight">
            Hi, I'm <span className="gradient-text">Revant T</span>
          </h1>

          <div className="text-2xl lg:text-3xl text-slate-400 mb-6 h-10 font-medium">
            <span className="text-sky-400 typing-cursor">{displayed}</span>
          </div>

          <p className="text-slate-400 text-lg mb-6 max-w-xl leading-relaxed">
            Results-driven Salesforce Developer with{' '}
            <span className="text-sky-400 font-semibold">2.8+ years</span> of experience building
            scalable CRM solutions using Apex, LWC & Agentforce AI.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center lg:justify-start">
            {awards.map((b, i) => (
              b.pdf ? (
                <button key={i} onClick={() => setModal({ file: b.pdf, title: b.label })}
                  className={`flex items-center gap-2 border rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer hover:brightness-125 transition-all ${b.cls}`}>
                  {b.icon} {b.label}
                </button>
              ) : (
                <div key={i} className={`flex items-center gap-2 border rounded-full px-3 py-1.5 text-xs font-medium ${b.cls}`}>
                  {b.icon} {b.label}
                </div>
              )
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
            <a href="#projects" className="btn-primary text-white font-semibold px-8 py-3 rounded-full">View My Work</a>
            <a href="#contact" className="border border-sky-500/40 text-sky-400 hover:bg-sky-500/10 transition-all duration-300 font-semibold px-8 py-3 rounded-full">Get In Touch</a>
            <a href="/Revant_T_2026.pdf" download
              className="flex items-center gap-2 border border-slate-600 text-slate-300 hover:border-sky-400 hover:text-sky-400 hover:bg-sky-500/10 transition-all duration-300 font-semibold px-8 py-3 rounded-full">
              <Download size={16} /> Download CV
            </a>
          </div>

          {/* Socials */}
          <div className="flex gap-4 justify-center lg:justify-start">
            {[
              { href: 'https://github.com/Revant-T',           icon: <GithubIcon /> },
              { href: 'https://www.linkedin.com/in/revant-t/', icon: <Linkedin size={18} /> },
              { href: 'mailto:revantrevant16@gmail.com',       icon: <Mail size={18} /> },
            ].map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-sky-400 hover:bg-sky-400/10 transition-all duration-300">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

       {/* Right — Photo */}
<div className="flex-shrink-0 relative">
  <div className="relative w-56 h-56 lg:w-72 lg:h-72">
    {/* Rotating outer ring */}
    <div className="absolute inset-0 rounded-full border-2 border-sky-500/30 animate-spin" style={{ animationDuration: '8s' }} />
    {/* Rotating inner ring */}
    <div className="absolute inset-2 rounded-full border border-sky-400/20 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
    {/* Glow blur */}
    <div className="absolute inset-4 rounded-full bg-sky-500/10 blur-xl" />
    {/* Photo */}
    <div className="absolute inset-4 rounded-full overflow-hidden border border-sky-500/20">
      <img
        src="/photo.jpg"
        alt="Revant T"
        className="w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/30 via-transparent to-transparent" />
    </div>
  </div>

  {/* Floating badges */}
  <div className="absolute -left-10 top-8 glass rounded-xl px-4 py-2 text-xs animate-float">
    <div className="text-sky-400 font-bold text-lg">2.8+</div>
    <div className="text-slate-400">Years Exp.</div>
  </div>
  <div className="absolute -right-10 bottom-8 glass rounded-xl px-4 py-2 text-xs animate-float" style={{ animationDelay: '2s' }}>
    <div className="text-sky-400 font-bold text-lg">4</div>
    <div className="text-slate-400">Certs</div>
  </div>
  <div className="absolute -right-6 top-4 glass rounded-xl px-3 py-2 text-xs animate-float" style={{ animationDelay: '4s' }}>
    <div className="text-amber-400 font-bold">🏆 2</div>
    <div className="text-slate-400">Awards</div>
  </div>
</div>
      </div>

      <a href="#about" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-600 hover:text-sky-400 transition-colors animate-bounce">
        <ChevronDown size={28} />
      </a>

      <PDFModal file={modal?.file} title={modal?.title} onClose={() => setModal(null)} />
    </section>
  )
}