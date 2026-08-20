import React from 'react'

const categories = [
  {
    icon: '⚡', title: 'Salesforce Development', color: 'sky',
    skills: ['Lightning Web Components (LWC)', 'Apex Classes & Triggers', 'Asynchronous Apex', 'Data 360', 'SOQL / SOSL'],
  },
  {
    icon: '🤖', title: 'Agentforce & AI', color: 'purple',
    skills: ['Agentforce Agent Builder', 'Agentforce Studio', 'Prompt Templates', 'Vibe Coding', 'Agentforce Vibes', 'Einstein AI'],
  },
  {
    icon: '⚙️', title: 'Administration', color: 'emerald',
    skills: ['Custom Objects & Fields', 'Validation Rules', 'Record Types', 'Profiles & Permission Sets', 'Sharing Rules / OWD', 'Reports & Dashboards', 'Flow Builder', 'Experience Cloud', 'Approval Process'],
  },
  {
    icon: '🛠️', title: 'Tools & DevOps', color: 'amber',
    skills: ['VS Code + SFDX Extension', 'Salesforce CLI (SFDX)', 'Change Sets', 'Metadata API', 'Workbench', 'Git & GitHub'],
  },
]

const tagCls = {
  sky:     'border-sky-500/30     bg-sky-500/10     text-sky-300     hover:bg-sky-500/20',
  purple:  'border-purple-500/30  bg-purple-500/10  text-purple-300  hover:bg-purple-500/20',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20',
  amber:   'border-amber-500/30   bg-amber-500/10   text-amber-300   hover:bg-amber-500/20',
}
const headCls = {
  sky: 'text-sky-400', purple: 'text-purple-400', emerald: 'text-emerald-400', amber: 'text-amber-400',
}

export default function Skills() {
  return (
    <section id="skills" className="pt-12 pb-4 px-6 bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="max-w-6xl mx-auto animate-on-scroll">
        <div className="text-center mb-6">
          <p className="text-sky-400 font-mono text-sm mb-2">// technical_expertise()</p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">My <span className="gradient-text">Skills</span></h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="glass rounded-2xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className={`font-bold text-lg ${headCls[cat.color]}`}>{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <span key={j} className={`text-xs font-medium px-3 py-1.5 rounded-full border cursor-default transition-all duration-300 ${tagCls[cat.color]}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}