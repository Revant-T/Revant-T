import React, { useState } from 'react'
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react'

const contactInfo = [
  { icon: <Mail size={20} />, label: 'Email',    value: 'revantrevant16@gmail.com',      href: 'mailto:revantrevant16@gmail.com' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/revant-t',  href: 'https://www.linkedin.com/in/revant-t/' },
  { icon: <Github size={20} />, label: 'GitHub',  value: 'github.com/Revant-T',           href: 'https://github.com/Revant-T' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'Chennai, Tamil Nadu, India',   href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailto = `mailto:revantrevant16@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.name + '\nEmail: ' + form.email)}`
    window.open(mailto, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-transparent to-slate-900/30">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-16">
          <p className="text-sky-400 font-mono text-sm mb-2">// let's_connect()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Get In <span className="gradient-text">Touch</span></h2>
          <p className="text-slate-500 mt-3 max-w-lg mx-auto">Open to new opportunities, collaborations, or just a good Salesforce conversation. My inbox is always open!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="space-y-4">
            {contactInfo.map((item, i) => (
              <div key={i} className="glass rounded-2xl p-5 card-hover flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-sky-900/30 border border-sky-500/20 flex items-center justify-center text-sky-400 flex-shrink-0">{item.icon}</div>
                <div>
                  <div className="text-slate-500 text-xs mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-sky-400 transition-colors font-medium text-sm">{item.value}</a>
                  ) : (
                    <div className="text-white font-medium text-sm">{item.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 flex flex-col gap-4">
            {[
              { label: 'Your Name',      key: 'name',    type: 'text',  ph: 'John Doe' },
              { label: 'Email Address',  key: 'email',   type: 'email', ph: 'john@example.com' },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-slate-400 text-xs font-medium mb-1.5 block">{f.label}</label>
                <input type={f.type} required value={form[f.key]} placeholder={f.ph}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full bg-slate-800/50 border border-slate-700 focus:border-sky-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-slate-600" />
              </div>
            ))}
            <div>
              <label className="text-slate-400 text-xs font-medium mb-1.5 block">Message</label>
              <textarea required rows={5} value={form.message} placeholder="Tell me about your opportunity or project..."
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700 focus:border-sky-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-slate-600 resize-none" />
            </div>
            <button type="submit" className="btn-primary text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2">
              {sent ? '✅ Opening your email client...' : <><Send size={15} /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}