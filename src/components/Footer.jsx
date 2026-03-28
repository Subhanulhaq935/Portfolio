import { contact } from '../data/portfolio.js'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-slate-200/80 bg-gradient-to-b from-slate-50 to-white px-4 py-14 dark:border-slate-800 dark:from-slate-950 dark:to-slate-900 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">Subhan Ul Haq</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            © {year} Subhan Ul Haq. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 transition duration-300 hover:scale-105 hover:bg-slate-200/80 hover:text-slate-900 active:scale-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 transition duration-300 hover:scale-105 hover:bg-slate-200/80 hover:text-slate-900 active:scale-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 active:scale-100"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
