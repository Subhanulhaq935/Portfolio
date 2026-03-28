import { Reveal } from './Reveal.jsx'

export function Hero() {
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
          <p className="mt-6 max-w-2xl text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
            Full Stack Developer
            <span className="mx-2 text-teal-600 dark:text-teal-400">·</span>
            <span className="bg-gradient-to-r from-slate-700 to-teal-700 bg-clip-text text-transparent dark:from-slate-300 dark:to-teal-300">
              MERN & .NET
            </span>
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            I build full-stack web applications—from intuitive UIs to robust APIs and databases. Open to internships
            and real-world projects where I can ship quality software and keep learning.
          </p>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group btn-primary-glow inline-flex items-center justify-center rounded-2xl px-8 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 active:scale-[0.98]"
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
              className="group/secondary inline-flex items-center justify-center rounded-2xl border-2 border-slate-300/80 bg-white/80 px-8 py-4 text-sm font-bold text-slate-800 shadow-lg shadow-slate-900/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-teal-500/10 active:scale-[0.98] dark:border-slate-600 dark:bg-slate-900/60 dark:text-white dark:hover:border-teal-500/50"
            >
              Contact Me
              <span className="ml-2 inline-block transition-transform duration-300 group-hover/secondary:translate-x-0.5">→</span>
            </a>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap gap-8 border-t border-slate-200/80 pt-10 dark:border-slate-700/80">
          {[
            { k: 'Stack', v: 'MERN · .NET · C++' },
            { k: 'Focus', v: 'APIs · UI · Data' },
            { k: 'Status', v: 'Open to work' },
          ].map((item, idx) => (
            <Reveal key={item.k} delay={320 + idx * 100}>
              <div className="stat-chip min-w-[140px] rounded-2xl border border-transparent px-1 py-1 transition duration-300 hover:border-teal-500/20 hover:bg-teal-500/5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">{item.k}</p>
                <p className="mt-1 font-display text-sm font-bold text-slate-800 dark:text-slate-100">{item.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
