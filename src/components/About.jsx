import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

export function About() {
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
                  <p className="mt-1 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Semester</p>
                </div>
                <p className="mt-8 font-display text-2xl font-bold leading-snug text-slate-800 dark:text-slate-100">
                  Software engineering student crafting full-stack experiences.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['C++', 'MERN', '.NET'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal as="div" delay={180} className="lg:col-span-7">
            <div className="glass-card border-gradient-subtle relative h-full rounded-3xl border border-slate-200/60 p-8 shadow-xl shadow-slate-900/5 lg:p-10 dark:border-slate-700/50 dark:shadow-black/30">
              <div className="absolute right-6 top-6 h-20 w-20 rounded-full bg-gradient-to-br from-teal-400/20 to-transparent blur-2xl" aria-hidden />
              <p className="relative text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                I’m an{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">8th-semester student</strong> passionate
                about software engineering and building reliable, high-quality products. I specialize in{' '}
                <strong className="font-semibold text-teal-700 dark:text-teal-400">C++</strong>, the{' '}
                <strong className="font-semibold text-teal-700 dark:text-teal-400">MERN</strong> stack, and{' '}
                <strong className="font-semibold text-teal-700 dark:text-teal-400">.NET</strong>, working on everything
                from APIs and data layers to polished front-end interfaces. I enjoy collaborating on real-world projects,
                contributing effectively, and delivering measurable impact while continuously learning and growing.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
