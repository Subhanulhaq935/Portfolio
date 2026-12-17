import { useEffect, useMemo, useState } from 'react'
import { featuredProject, projects } from '../data/portfolio.js'
import { Reveal } from './Reveal.jsx'
import { ProjectMedia } from './ProjectMedia.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const FILTERS = ['All', 'Full Stack', 'MERN', '.NET']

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

function ProjectLinks({ liveUrl, githubUrl, onPreview }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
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
      {onPreview && (
        <button
          type="button"
          onClick={onPreview}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 px-4 py-2.5 text-sm font-bold text-teal-800 transition hover:-translate-y-0.5 hover:bg-teal-500/20 dark:border-teal-400/25 dark:text-teal-300"
        >
          <EyeIcon className="h-4 w-4" />
          Quick view
        </button>
      )}
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="border-gradient-subtle relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition hover:scale-105 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <ProjectMedia imageSrc={project.imageSrc} videoSrc={project.videoSrc} title={project.title} />
          {project.category && (
            <span className="absolute left-4 top-4 rounded-full bg-slate-950/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-300 backdrop-blur-md">
              {project.category}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h3 id="project-modal-title" className="font-display text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>

          {project.highlights?.length > 0 && (
            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                Key highlights
              </p>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <TechBadges items={project.tech} />
          <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [previewProject, setPreviewProject] = useState(null)

  const allProjects = useMemo(() => [featuredProject, ...projects], [])

  const showFeatured = activeFilter === 'All' || featuredProject.category === activeFilter
  const filteredOthers = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter)),
    [activeFilter],
  )

  const counts = useMemo(() => {
    const map = { All: allProjects.length }
    for (const f of FILTERS.slice(1)) {
      map[f] = allProjects.filter((p) => p.category === f).length
    }
    return map
  }, [allProjects])

  const fp = featuredProject

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-slate-200/60 bg-gradient-to-b from-slate-100/80 via-white/90 to-slate-50/80 px-4 py-24 dark:border-slate-800/60 dark:from-slate-900/50 dark:via-slate-950/80 dark:to-slate-900/50 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected projects"
            subtitle="Featured work with a live demo, plus selected builds across .NET and the MERN stack."
          />

          <div
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/80"
            role="tablist"
            aria-label="Filter projects by stack"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-600/25'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {counts[filter] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {showFeatured && (
          <Reveal delay={120} className="mt-12">
            <article className="card-lift group relative overflow-hidden rounded-[2rem] border-gradient-subtle shadow-2xl shadow-teal-900/10 dark:shadow-black/50">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-indigo-500/10 opacity-80" aria-hidden />
              <div className="relative grid gap-0 bg-white/90 backdrop-blur-sm dark:bg-slate-900/90 lg:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPreviewProject(fp)}
                  aria-label={`Quick preview ${fp.title}`}
                  className="relative aspect-video min-h-[240px] w-full cursor-pointer overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 text-left lg:aspect-auto lg:min-h-[360px] dark:from-slate-800 dark:to-slate-900"
                >
                  <div className="pointer-events-none absolute right-5 top-5 z-10 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg">
                    Main project
                  </div>
                  <ProjectMedia imageSrc={fp.imageSrc} videoSrc={fp.videoSrc} title={fp.title} />
                </button>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(fp)}
                    className="text-left"
                  >
                    <h3 className="font-display text-2xl font-extrabold text-slate-900 transition group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400 lg:text-3xl">
                      {fp.title}
                    </h3>
                  </button>
                  <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">{fp.description}</p>
                  <TechBadges items={fp.tech} />
                  <ProjectLinks
                    liveUrl={fp.liveUrl}
                    githubUrl={fp.githubUrl}
                    onPreview={() => setPreviewProject(fp)}
                  />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {filteredOthers.length > 0 && (
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {filteredOthers.map((p, i) => (
              <Reveal key={p.id} delay={80 + i * 60}>
                <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-xl shadow-slate-900/5 backdrop-blur-sm hover:border-teal-400/40 hover:shadow-2xl hover:shadow-teal-900/10 dark:border-slate-700/80 dark:bg-slate-900/80 dark:hover:border-teal-500/30">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(p)}
                    aria-label={`Quick preview ${p.title}`}
                    className="shrink-0 cursor-pointer rounded-t-3xl text-left"
                  >
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                      <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-slate-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-300 backdrop-blur-md">
                        {p.category}
                      </span>
                      <ProjectMedia imageSrc={p.imageSrc} videoSrc={p.videoSrc} title={p.title} />
                    </div>
                    <h3 className="px-6 pt-6 font-display text-xl font-extrabold text-slate-900 transition group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                      {p.title}
                    </h3>
                  </button>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
                    <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                    <TechBadges items={p.tech} />
                    <ProjectLinks
                      liveUrl={p.liveUrl}
                      githubUrl={p.githubUrl}
                      onPreview={() => setPreviewProject(p)}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </section>
  )
}

function EyeIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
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
