import React from 'react'
import { Calendar, MapPin, ChevronRight } from 'lucide-react'

const points = [
  'Led end-to-end development of the VTT (Vanning Time Table) application from scratch — from requirements analysis through UAT.',
  'Built custom Lightning Web Components and Apex logic to manage parts vanning schedules with real-time production visibility.',
  'Delivered 85%+ code coverage across Apex classes, triggers, and test classes following governor limit best practices.',
  'Developed dynamic email notification logic using Flow, Email Templates, Email Alerts, and Apex — zero code duplication.',
  'Implemented complex Salesforce Approval Processes with custom Apex and Flow integrations to enforce governance rules.',
  'Executed large-scale migration of legacy Workflow Rules & Process Builder to Flow Builder ahead of Salesforce retirement.',
  'Managed end-to-end deployments using Change Sets and Salesforce CLI across sandbox and production environments.',
  'Leveraged Agentforce Vibes for AI-assisted Apex test generation and LWC code review, cutting manual effort significantly.',
]

export default function Experience() {
  return (
    <section id="experience" className="pt-12 pb-4 px-6">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-6">
          <p className="text-sky-400 font-mono text-sm mb-2">// work_history()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">Work <span className="gradient-text">Experience</span></h2>
        </div>

        <div className="relative pl-8 timeline-line">
          <div className="absolute left-0 top-6 w-3 h-3 rounded-full bg-sky-400 shadow-lg shadow-sky-400/50 -translate-x-1.5" />

          <div className="glass rounded-2xl p-8 card-hover ml-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Salesforce Developer</h3>
                <div className="text-sky-400 font-semibold text-lg mt-1">Tech Mahindra</div>
                <div className="text-slate-500 text-sm mt-1">Client: Nissan North America Manufacturing</div>
              </div>
              <div className="flex flex-col gap-2 text-sm shrink-0">
                <div className="flex items-center gap-2 text-slate-400"><Calendar size={14} className="text-sky-400" /> November 2023 – Present</div>
                <div className="flex items-center gap-2 text-slate-400"><MapPin size={14} className="text-sky-400" /> Chennai, India</div>
                <div className="inline-flex items-center gap-1.5 bg-green-900/20 border border-green-500/30 rounded-full px-3 py-1 text-green-400 text-xs w-fit">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Currently Working
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <ChevronRight size={15} className="text-sky-400 mt-0.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                  <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{pt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}