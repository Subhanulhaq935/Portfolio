import { useState } from 'react'
import { skillGroups } from '../data/portfolio.js'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const SKILL_NOTES = {
  'C++': 'Core systems programming, data structures, algorithms, and problem solving.',
  Java: 'Object-oriented design, backend fundamentals, and structured software architecture.',
  Python: 'Powers FastAPI services, data pipelines, and cognitive load estimation in Trackifyr.',
  JavaScript: 'Primary language across React frontends, Node/Express APIs, and interactive UIs.',
  'React.js': 'Component-driven UIs in Trackifyr, Pak Travels, GymMS, and this portfolio.',
  'Node.js': 'Event-driven backend runtime for REST APIs and full-stack MERN applications.',
  'Express.js': 'Routing, authentication middleware, and RESTful service layers in MERN apps.',
  'ASP.NET Core': 'MVC architecture, REST APIs, and Entity Framework powering SkillHub.',
  MongoDB: 'Document modeling and persistence for SkillHub, Pak Travels, and GymMS.',
  Git: 'Branching, code reviews, and clean commit history across all projects.',
  GitHub: 'Source hosting, project collaboration, and open-source portfolio repositories.',
  Vercel: 'Zero-config production deployments for React & Vite web apps like Trackifyr.',
}

export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState('React.js')

  return (
    <section id="skills" className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & technologies"
          subtitle="Click any skill below to see how I use it across systems programming and full-stack builds."
        />

        {selectedSkill && (
          <Reveal delay={60} className="mt-8">
            <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-500/25 px-5 py-4 shadow-sm dark:border-teal-400/20">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                  {selectedSkill}
                </span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {SKILL_NOTES[selectedSkill] || 'Used in full-stack development and problem solving.'}
                </p>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Interactive spotlight
              </span>
            </div>
          </Reveal>
        )}

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={100 + i * 80}>
              <div className="group border-gradient-subtle relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-900/10 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:shadow-teal-900/20">
                <div
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-teal-400/20 to-indigo-500/10 blur-2xl transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-lg font-bold text-white shadow-lg shadow-teal-600/30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-3">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">{group.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill === item
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          aria-pressed={isSelected}
                          className={`inline-flex cursor-pointer items-center rounded-xl border px-3.5 py-2 text-sm font-bold shadow-sm transition duration-200 hover:-translate-y-0.5 ${
                            isSelected
                              ? 'border-teal-500 bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-600/25'
                              : 'border-slate-200/80 bg-gradient-to-br from-white to-slate-50 text-slate-800 hover:border-teal-400/60 dark:border-slate-600 dark:from-slate-800 dark:to-slate-900 dark:text-slate-100 dark:hover:border-teal-500/50'
                          }`}
                        >
                          {item}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
