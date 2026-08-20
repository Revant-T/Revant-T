import React, { useState, useEffect } from 'react'
import { Download } from 'lucide-react'

export default function FloatingCV() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="/Revant_T_2026.pdf"
      download
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 btn-primary text-white font-semibold px-5 py-3 rounded-full shadow-lg shadow-sky-900/40 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <Download size={16} />
      <span className="hidden sm:inline">Download CV</span>
    </a>
  )
}