import { useState } from 'react'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const ABOUT_TABS = [
  {
    id: 'overview',
    label: 'Overview',
    heading: 'Software engineering student crafting full-stack experiences',
    body: (
      <>
        I’m an <strong className="font-semibold text-slate-900 dark:text-white">8th-semester student</strong> passionate
        about software engineering and building reliable, high-quality products. I specialize in{' '}
        <strong className="font-semibold text-teal-700 dark:text-teal-400">C++</strong>, the{' '}
        <strong className="font-semibold text-teal-700 dark:text-teal-400">MERN</strong> stack, and{' '}
        <strong className="font-semibold text-teal-700 dark:text-teal-400">.NET</strong>, working on everything from
        APIs and data layers to polished front-end interfaces.
      </>
    ),
    points: ['Clean, maintainable architecture', 'Responsive UIs & RESTful APIs', 'Fast learner in team environments'],
  },
  {
    id: 'approach',
    label: 'How I Build',
    heading: 'From idea to deployed, reliable software',
    body: (
      <>
        I focus on shipping end-to-end features that feel fast and intuitive. Whether it’s designing{' '}
        <strong className="font-semibold text-teal-700 dark:text-teal-400">PostgreSQL & MongoDB</strong> schemas,
        building <strong className="font-semibold text-teal-700 dark:text-teal-400">FastAPI / Express / ASP.NET</strong>{' '}
        endpoints, or refining micro-interactions in React, I care about clarity and performance.
      </>
    ),
    points: ['API-first & type-conscious design', 'Accessible, theme-aware interfaces', 'Git workflow & iterative delivery'],
  },
  {
    id: 'goals',
    label: 'Looking For',
    heading: 'Open to internships & real-world engineering teams',
    body: (
      <>
        I enjoy collaborating on real-world projects, contributing effectively, and delivering measurable impact while
        continuously learning and growing. Ready to join a team where I can{' '}
        <strong className="font-semibold text-teal-700 dark:text-teal-400">write production code</strong>, learn from
        mentors, and ship meaningful features.
      </>
    ),
    points: ['Full Stack / Backend / Frontend roles', 'Collaborative product teams', 'Available for immediate onboarding'],
  },
]

export function About() {
  const [activeTab, setActiveTab] = useState('overview')
  const current = ABOUT_TABS.find((t) => t.id === activeTab) || ABOUT_TABS[0]

  return (
    <section id="about" className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About me"
          title="Building products that last"
          subtitle="A snapshot of how I work, what I care about, and the stack I use to ship."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal delay={120} className="lg:col-span-5" variant="left">
            <div className="border-gradient-subtle relative h-full min-h-[280px] overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500/15 via-white to-indigo-500/10 p-1 dark:from-teal-500/10 dark:via-slate-900 dark:to-violet-500/10">
              <div className="glass-card flex h-full flex-col justify-between rounded-[1.35rem] p-8 lg:p-10">
                <div>
                  <p className="font-display text-5xl font-extrabold text-teal-600 dark:text-teal-400">8th</p>
                  <p className="mt-1 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Semester
                  </p>
                </div>
                <p className="mt-8 font-display text-2xl font-bold leading-snug text-slate-800 dark:text-slate-100">
                  Software engineering student crafting full-stack experiences.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['C++', 'MERN', '.NET', 'Python'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-teal-500/20 bg-slate-900/5 px-3.5 py-1 text-xs font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-700 dark:bg-white/10 dark:text-slate-200 dark:hover:text-teal-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal as="div" delay={180} className="lg:col-span-7">
            <div className="glass-card border-gradient-subtle relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/60 p-8 shadow-xl shadow-slate-900/5 lg:p-10 dark:border-slate-700/50 dark:shadow-black/30">
              <div
                className="absolute right-6 top-6 h-20 w-20 rounded-full bg-gradient-to-br from-teal-400/20 to-transparent blur-2xl"
                aria-hidden
              />

              <div>
                <div
                  className="mb-6 inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 dark:border-slate-700/80 dark:bg-slate-800/70"
                  role="tablist"
                  aria-label="About details"
                >
                  {ABOUT_TABS.map((tab) => {
                    const selected = tab.id === activeTab
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                          selected
                            ? 'bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                  {current.heading}
                </h3>
                <p className="relative mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {current.body}
                </p>
              </div>

              <ul className="mt-8 grid gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3 dark:border-slate-700/80">
                {current.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 rounded-xl bg-teal-500/5 px-3 py-2.5 text-xs font-semibold text-slate-700 dark:bg-teal-500/10 dark:text-slate-200"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
