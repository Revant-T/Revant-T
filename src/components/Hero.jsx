import React, { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, ChevronDown, Award, Zap } from 'lucide-react'

const titles = ['Salesforce Developer', 'LWC Specialist', 'Agentforce Explorer', 'Flow Builder Expert']

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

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
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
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

          <p className="text-slate-400 text-lg mb-8 max-w-xl leading-relaxed">
            Results-driven Salesforce Developer with{' '}
            <span className="text-sky-400 font-semibold">2.8+ years</span> of experience building
            scalable CRM solutions using Apex, LWC & Agentforce AI.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start">
            {[
              { icon: <Award size={13} />, label: 'Innovator of the Month 2026', cls: 'bg-amber-900/20 border-amber-500/30 text-amber-400' },
              { icon: <Award size={13} />, label: 'Bravo Award 2025', cls: 'bg-amber-900/20 border-amber-500/30 text-amber-400' },
              { icon: <Zap size={13} />, label: 'Ranger Rank — Trailhead', cls: 'bg-sky-900/20 border-sky-500/30 text-sky-400' },
            ].map((b, i) => (
              <div key={i} className={`flex items-center gap-2 border rounded-full px-3 py-1.5 text-xs font-medium ${b.cls}`}>
                {b.icon} {b.label}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <a href="#projects" className="btn-primary text-white font-semibold px-8 py-3 rounded-full">View My Work</a>
            <a href="#contact" className="border border-sky-500/40 text-sky-400 hover:bg-sky-500/10 transition-all duration-300 font-semibold px-8 py-3 rounded-full">Get In Touch</a>
          </div>

          {/* Socials */}
          <div className="flex gap-4 justify-center lg:justify-start">
            {[
              { href: 'https://github.com/Revant-T', icon: <Github size={18} /> },
              { href: 'https://www.linkedin.com/in/revant-t/', icon: <Linkedin size={18} /> },
              { href: 'mailto:revantrevant16@gmail.com', icon: <Mail size={18} /> },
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
          <div className="relative w-64 h-64 lg:w-80 lg:h-80">
            <div className="absolute inset-0 rounded-full border-2 border-sky-500/30 animate-spin" style={{ animationDuration: '8s' }} />
            <div className="absolute inset-2 rounded-full border border-sky-400/20 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
            <div className="absolute inset-4 rounded-full bg-sky-500/10 blur-xl" />
            <img src="/photo.jpg" alt="Revant T"
              className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] rounded-full object-cover object-top border-2 border-sky-400/40"
            />
          </div>
          {/* Floating cards */}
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

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 hover:text-sky-400 transition-colors animate-bounce">
        <ChevronDown size={28} />
      </a>
    </section>
  )
}