import { Reveal } from './Reveal.jsx'

export function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <Reveal as="div" className={className} variant="scale">
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-teal-600 dark:text-teal-400">
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-teal-500 to-teal-400" aria-hidden />
          {eyebrow}
          <span className="h-px w-10 bg-gradient-to-l from-transparent via-cyan-500 to-cyan-400" aria-hidden />
        </p>
      )}
      <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
        {title}
      </h2>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <div className="relative h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/80">
          <div className="animate-line-grow absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500 shadow-lg shadow-teal-500/30" />
        </div>
        <div className="h-px flex-1 max-w-md bg-gradient-to-r from-slate-300 to-transparent dark:from-slate-600" />
      </div>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{subtitle}</p>
      )}
    </Reveal>
  )
}
