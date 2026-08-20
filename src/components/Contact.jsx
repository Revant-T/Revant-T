import React, { useState } from 'react'
import { Mail, Linkedin, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
)

const contactInfo = [
  { icon: <Mail size={20} />, label: 'Email',    value: 'revantrevant16@gmail.com',      href: 'mailto:revantrevant16@gmail.com' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/revant-t',  href: 'https://www.linkedin.com/in/revant-t/' },
  { icon: <GithubIcon />, label: 'GitHub',  value: 'github.com/Revant-T',           href: 'https://github.com/Revant-T' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'Chennai, Tamil Nadu, India',   href: null },
]

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/maewvnvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ Name: form.name, Email: form.email, Message: form.message }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="pt-12 pb-4 px-6 bg-gradient-to-b from-transparent to-slate-900/30">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-6">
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
            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-400 bg-green-900/20 border border-green-500/20 rounded-xl px-4 py-3 text-sm">
                <CheckCircle size={16} /> Message sent! I'll get back to you soon. 🎉
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-3 text-sm">
                <AlertCircle size={16} /> Something went wrong. Please try again.
              </div>
            )}
            <button
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className="btn-primary text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {status === 'sending' ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
              ) : status === 'success' ? (
                <><CheckCircle size={15} /> Sent Successfully!</>
              ) : (
                <><Send size={15} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}