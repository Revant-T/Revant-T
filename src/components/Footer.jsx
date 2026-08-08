import React from 'react'

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="text-slate-500 font-mono">&lt;Revant T /&gt; • Salesforce Developer</div>
        <div className="text-slate-700 text-xs">Built with React + Vite + Tailwind CSS • Deployed on GitHub Pages</div>
        <div className="text-slate-500">© {new Date().getFullYear()} Revant T</div>
      </div>
    </footer>
  )
}