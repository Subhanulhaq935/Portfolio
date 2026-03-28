import { skillGroups } from '../data/portfolio.js'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & technologies"
          subtitle="Technologies I use across systems programming and full-stack web development."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={100 + i * 80}>
              <div className="group border-gradient-subtle relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-900/10 dark:border-slate-700/70 dark:bg-slate-900/70 dark:hover:shadow-teal-900/20">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-teal-400/20 to-indigo-500/10 blur-2xl transition-opacity group-hover:opacity-100" aria-hidden />
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-lg font-bold text-white shadow-lg shadow-teal-600/30 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-3">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">{group.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="inline-flex items-center rounded-xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 px-3.5 py-2 text-sm font-bold text-slate-800 shadow-sm transition group-hover:border-teal-300/50 dark:border-slate-600 dark:from-slate-800 dark:to-slate-900 dark:text-slate-100">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
