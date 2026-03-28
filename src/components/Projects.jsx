import { featuredProject, projects } from '../data/portfolio.js'
import { Reveal } from './Reveal.jsx'
import { ProjectMedia } from './ProjectMedia.jsx'
import { SectionHeading } from './SectionHeading.jsx'

function TechBadges({ items }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>
          <span className="inline-block rounded-lg border border-teal-500/20 bg-gradient-to-br from-teal-500/10 to-cyan-500/5 px-3 py-1 text-xs font-bold text-teal-900 shadow-sm dark:border-teal-400/25 dark:from-teal-500/15 dark:to-cyan-500/10 dark:text-teal-100">
            {t}
          </span>
        </li>
      ))}
    </ul>
  )
}

function projectPrimaryUrl(liveUrl, githubUrl) {
  return liveUrl?.trim() || githubUrl?.trim() || null
}

function ProjectLinks({ liveUrl, githubUrl }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Live demo
          <ExternalIcon className="h-4 w-4" />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-md transition hover:-translate-y-0.5 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {liveUrl ? 'GitHub' : 'View on GitHub'}
          <GithubIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}

function CardHeaderLink({ title, liveUrl, githubUrl, children, className = '' }) {
  const href = projectPrimaryUrl(liveUrl, githubUrl)
  if (!href) return <>{children}</>
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title}${liveUrl ? ' live demo' : ' on GitHub'}`}
      className={`block text-inherit no-underline outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${className}`}
    >
      {children}
    </a>
  )
}

export function Projects() {
  const fp = featuredProject

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-slate-200/60 bg-gradient-to-b from-slate-100/80 via-white/90 to-slate-50/80 px-4 py-24 dark:border-slate-800/60 dark:from-slate-900/50 dark:via-slate-950/80 dark:to-slate-900/50 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected projects"
          subtitle="Featured work with a live demo, plus selected builds across .NET and the MERN stack."
        />

        <Reveal delay={120} className="mt-14">
          <article className="card-lift group relative overflow-hidden rounded-[2rem] border-gradient-subtle shadow-2xl shadow-teal-900/10 dark:shadow-black/50">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-indigo-500/10 opacity-80" aria-hidden />
            <div className="relative grid gap-0 bg-white/90 backdrop-blur-sm dark:bg-slate-900/90 lg:grid-cols-2">
              <CardHeaderLink title={fp.title} liveUrl={fp.liveUrl} githubUrl={fp.githubUrl}>
                <div className="relative aspect-video min-h-[240px] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 lg:aspect-auto lg:min-h-[360px] dark:from-slate-800 dark:to-slate-900">
                  <div className="pointer-events-none absolute right-5 top-5 z-10 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg">
                    Main project
                  </div>
                  <ProjectMedia imageSrc={fp.imageSrc} videoSrc={fp.videoSrc} title={fp.title} />
                </div>
              </CardHeaderLink>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <CardHeaderLink title={fp.title} liveUrl={fp.liveUrl} githubUrl={fp.githubUrl}>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900 transition group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400 lg:text-3xl">
                    {fp.title}
                  </h3>
                </CardHeaderLink>
                <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">{fp.description}</p>
                <TechBadges items={fp.tech} />
                <ProjectLinks liveUrl={fp.liveUrl} githubUrl={fp.githubUrl} />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={80 + i * 60}>
              <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-xl shadow-slate-900/5 backdrop-blur-sm hover:border-teal-400/40 hover:shadow-2xl hover:shadow-teal-900/10 dark:border-slate-700/80 dark:bg-slate-900/80 dark:hover:border-teal-500/30">
                <CardHeaderLink
                  title={p.title}
                  liveUrl={p.liveUrl}
                  githubUrl={p.githubUrl}
                  className="shrink-0 rounded-t-3xl"
                >
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                    <ProjectMedia imageSrc={p.imageSrc} videoSrc={p.videoSrc} title={p.title} />
                  </div>
                  <h3 className="px-6 pt-6 font-display text-xl font-extrabold text-slate-900 transition group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                    {p.title}
                  </h3>
                </CardHeaderLink>
                <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
                  <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                  <TechBadges items={p.tech} />
                  <ProjectLinks liveUrl={p.liveUrl} githubUrl={p.githubUrl} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExternalIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
      />
    </svg>
  )
}

function GithubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
        clipRule="evenodd"
      />
    </svg>
  )
}
