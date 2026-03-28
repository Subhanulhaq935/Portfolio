import { useState } from 'react'

export function ProjectMedia({ imageSrc, videoSrc, title, className = '' }) {
  const [imgError, setImgError] = useState(false)

  if (videoSrc) {
    return (
      <video
        className={`h-full w-full object-cover ${className}`}
        controls
        playsInline
        preload="metadata"
        aria-label={`${title} demo video`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    )
  }

  if (imageSrc && !imgError) {
    return (
      <img
        src={imageSrc}
        alt=""
        className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${className}`}
        onError={() => setImgError(true)}
      />
    )
  }

  return (
    <div
      className={`relative flex h-full min-h-[180px] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-teal-100/90 via-slate-100 to-indigo-100/80 p-8 text-center dark:from-teal-950/40 dark:via-slate-900 dark:to-indigo-950/40 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(20_184_166_/_0.15),transparent_50%)]" aria-hidden />
      <span className="relative font-display text-base font-extrabold text-slate-700 dark:text-slate-200">{title}</span>
      <span className="relative max-w-[260px] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        {imageSrc ? (
          <>
            Add a screenshot to{' '}
            <code className="rounded-md bg-white/70 px-1.5 py-0.5 text-[11px] font-semibold dark:bg-slate-800/80">public{imageSrc}</code> or set{' '}
            <code className="rounded-md bg-white/70 px-1.5 py-0.5 text-[11px] font-semibold dark:bg-slate-800/80">videoSrc</code> in{' '}
            <code className="rounded-md bg-white/70 px-1.5 py-0.5 text-[11px] font-semibold dark:bg-slate-800/80">portfolio.js</code>
          </>
        ) : (
          <>
            No screenshot yet — use the GitHub link below, or set <code className="rounded-md bg-white/70 px-1.5 py-0.5 dark:bg-slate-800/80">imageSrc</code> in{' '}
            <code className="rounded-md bg-white/70 px-1.5 py-0.5 dark:bg-slate-800/80">portfolio.js</code> when you have one.
          </>
        )}
      </span>
    </div>
  )
}
