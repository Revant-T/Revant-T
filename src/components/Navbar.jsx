import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'About',          href: '#about' },
  { name: 'Skills',         href: '#skills' },
  { name: 'Experience',     href: '#experience' },
  { name: 'Projects',       href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact',        href: '#contact' },
]

const sectionIds = navLinks.map((l) => l.href.replace('#', ''))

export default function Navbar() {
  const [isOpen,  setIsOpen]  = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,  setActive]  = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-sky-900/10' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold gradient-text font-mono">&lt;Revant T /&gt;</a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = active === link.href.replace('#', '')
            return (
              <a key={link.name} href={link.href}
                className={`transition-colors text-sm font-medium relative group ${isActive ? 'text-sky-400' : 'text-slate-400 hover:text-sky-400'}`}>
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-sky-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </a>
            )
          })}
        </div>

        <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-sky-900/20 px-6 py-4">
          {navLinks.map((link) => {
            const isActive = active === link.href.replace('#', '')
            return (
              <a key={link.name} href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-2 text-sm font-medium transition-colors ${isActive ? 'text-sky-400' : 'text-slate-400 hover:text-sky-400'}`}>
                {link.name}
              </a>
            )
          })}
        </div>
      )}
    </nav>
  )
}