import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-sky-900/10' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold gradient-text font-mono">&lt;Revant T /&gt;</a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href}
              className="text-slate-400 hover:text-sky-400 transition-colors text-sm font-medium relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a href="/Revant_T_2026.pdf" download
            className="btn-primary text-white text-sm font-semibold px-5 py-2 rounded-full">
            Download CV
          </a>
        </div>

        <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-sky-900/20 px-6 py-4">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}
              className="block py-3 text-slate-400 hover:text-sky-400 transition-colors border-b border-slate-800/50">
              {link.name}
            </a>
          ))}
          <a href="/Revant_T_2026.pdf" download
            className="block mt-4 btn-primary text-white text-sm font-semibold px-5 py-2 rounded-full text-center">
            Download CV
          </a>
        </div>
      )}
    </nav>
  )
}