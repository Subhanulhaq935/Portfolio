import { useEffect, useState } from 'react'
import { contact } from '../data/portfolio.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { Reveal } from './Reveal.jsx'

const ROLES = ['MERN & .NET', 'APIs & Databases', 'Interactive Web UIs']

const CONSOLE_TABS = [
  {
    id: 'profile',
    label: 'profile.json',
    lines: [
      { k: 'name', v: '"Subhan Ul Haq"', tone: 'teal' },
      { k: 'role', v: '"Full Stack Developer"', tone: 'indigo' },
      { k: 'semester', v: '"8th (Software Eng.)"', tone: 'slate' },
      { k: 'status', v: '"Open to opportunities"', tone: 'emerald' },
    ],
  },
  {
    id: 'stack',
    label: 'stack.ts',
    lines: [
      { k: 'frontend', v: '["React.js", "Tailwind"]', tone: 'teal' },
      { k: 'backend', v: '["Node", "Express", "ASP.NET"]', tone: 'indigo' },
      { k: 'systems', v: '["C++", "Java", "Python"]', tone: 'slate' },
      { k: 'data', v: '["MongoDB", "PostgreSQL"]', tone: 'emerald' },
    ],
  },
  {
    id: 'now',
    label: 'focus.md',
    lines: [
      { k: 'building', v: '"Clean full-stack apps"', tone: 'teal' },
      { k: 'featured', v: '"Trackifyr (FastAPI + React)"', tone: 'indigo' },
      { k: 'goal', v: '"Ship reliable software"', tone: 'slate' },
      { k: 'location', v: '"Remote / Hybrid ready"', tone: 'emerald' },
    ],
  },
]

const TONE_MAP = {
  teal: 'text-teal-700 dark:text-teal-300',
  indigo: 'text-indigo-700 dark:text-violet-300',
  emerald: 'text-emerald-700 dark:text-emerald-300',
  slate: 'text-slate-700 dark:text-slate-300',
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('profile')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab) || CONSOLE_TABS[0]

  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden px-4 pb-24 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:px-8 lg:pb-32 lg:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float-slow absolute -left-20 top-20 h-72 w-72 rounded-full bg-teal-400/25 blur-3xl dark:bg-teal-500/20" />
        <div className="animate-float-gentle absolute -right-16 top-40 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl dark:bg-violet-500/15" />
        <div className="animate-twinkle absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-gradient-to-r from-teal-500/10 via-white/80 to-cyan-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-teal-800 shadow-sm backdrop-blur-sm dark:border-teal-400/20 dark:from-teal-500/15 dark:via-slate-900/60 dark:to-cyan-500/15 dark:text-teal-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500 dark:bg-teal-400" />
                </span>
                Available for opportunities
              </p>
            </Reveal>

            <Reveal delay={80} variant="scale">
              <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                <span className="text-gradient-hero text-gradient-hero-flow">Subhan Ul Haq</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 flex flex-wrap items-center gap-x-2 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
                <span>Full Stack Developer</span>
                <span className="text-teal-600 dark:text-teal-400">·</span>
                <span
                  key={ROLES[roleIndex]}
                  className="inline-block bg-gradient-to-r from-teal-700 to-indigo-700 bg-clip-text text-transparent transition-opacity duration-300 dark:from-teal-300 dark:to-violet-300"
                >
                  {ROLES[roleIndex]}
                </span>
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                I build full-stack web applications—from intuitive UIs to robust APIs and databases. Open to
                internships and real-world projects where I can ship quality software and keep learning.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="group btn-primary-glow inline-flex items-center justify-center rounded-2xl px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.98]"
                >
                  View Projects
                  <svg
                    className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  className="group/secondary inline-flex items-center justify-center rounded-2xl border-2 border-slate-300/80 bg-white/80 px-7 py-4 text-sm font-bold text-slate-800 shadow-lg shadow-slate-900/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-teal-500/10 active:scale-[0.98] dark:border-slate-600 dark:bg-slate-900/60 dark:text-white dark:hover:border-teal-500/50"
                >
                  Contact Me
                  <span className="ml-2 inline-block transition-transform duration-300 group-hover/secondary:translate-x-0.5">
                    →
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/70 px-4 py-4 text-xs font-bold text-slate-700 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-teal-400/60 hover:text-teal-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-teal-500/50 dark:hover:text-teal-300"
                  title={`Copy ${contact.email}`}
                >
                  {copied ? (
                    <>
                      <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      <span className="text-emerald-600 dark:text-emerald-400">Email copied!</span>
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
                        />
                      </svg>
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} variant="scale" className="lg:col-span-5">
            <div className="border-gradient-subtle glass-card relative overflow-hidden rounded-3xl border border-slate-200/80 p-5 shadow-2xl shadow-teal-900/10 dark:border-slate-700/70 dark:shadow-black/50">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex gap-1 rounded-xl bg-slate-100/90 p-1 dark:bg-slate-800/80" role="tablist" aria-label="Developer profile tabs">
                  {CONSOLE_TABS.map((tab) => {
                    const selected = tab.id === activeTab
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                          selected
                            ? 'bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300'
                            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs sm:text-[13px]">
                <p className="text-slate-400 dark:text-slate-500">{'{'}</p>
                {currentTab.lines.map((line, idx) => (
                  <div
                    key={line.k}
                    className="flex items-start gap-2 rounded-lg px-2.5 py-1 transition hover:bg-teal-500/5"
                  >
                    <span className="select-none text-slate-400 dark:text-slate-600">{idx + 1}</span>
                    <span className="text-slate-500 dark:text-slate-400">"{line.k}":</span>
                    <span className={`font-semibold ${TONE_MAP[line.tone]}`}>{line.v}</span>
                  </div>
                ))}
                <p className="text-slate-400 dark:text-slate-500">{'}'}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs dark:border-slate-700/80">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-600 transition hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
                >
                  github.com/Subhanulhaq935 ↗
                </a>
                <a
                  href="#projects"
                  className="rounded-lg bg-teal-500/10 px-2.5 py-1 font-bold text-teal-700 transition hover:bg-teal-500/20 dark:text-teal-300"
                >
                  4+ Projects
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-wrap gap-8 border-t border-slate-200/80 pt-10 dark:border-slate-700/80">
          {[
            { k: 'Stack', v: 'MERN · .NET · C++' },
            { k: 'Focus', v: 'APIs · UI · Data' },
            { k: 'Status', v: 'Open to work' },
          ].map((item, idx) => (
            <Reveal key={item.k} delay={320 + idx * 100}>
              <div className="stat-chip min-w-[140px] rounded-2xl border border-transparent px-3 py-2 transition duration-300 hover:border-teal-500/25 hover:bg-teal-500/5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                  {item.k}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-800 dark:text-slate-100">{item.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
