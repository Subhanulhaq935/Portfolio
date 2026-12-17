import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.slice(1))
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className="fixed top-0 z-50 w-full px-3 pt-3 sm:px-4 sm:pt-4 lg:px-6">
      <nav
        className={`animate-nav-enter mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 shadow-lg transition-all duration-500 sm:px-5 sm:py-3 ${
          scrolled
            ? 'border-slate-200/80 bg-white/85 shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/40'
            : 'border-white/40 bg-white/55 shadow-slate-900/[0.03] backdrop-blur-xl dark:border-white/5 dark:bg-slate-950/50'
        }`}
        aria-label="Main"
      >
        <a
          href="#home"
          className="group relative font-display text-base font-bold tracking-tight sm:text-lg"
          onClick={closeMenu}
        >
          <span className="bg-gradient-to-r from-slate-950 via-teal-900 to-slate-950 bg-clip-text text-transparent dark:from-white dark:via-teal-300 dark:to-white">
            Subhan Ul Haq
          </span>
          <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-300 group-hover:w-full" />
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map(({ href, label }) => {
            const isActive = activeHref === href
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'text-teal-700 dark:text-teal-300'
                      : 'text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-300'
                  }`}
                >
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r from-teal-500/0 via-teal-500/12 to-cyan-500/0 transition-opacity duration-300 dark:via-teal-400/15 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                  <span
                    className={`nav-link-line absolute bottom-1 left-3.5 right-3.5 z-10 h-0.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 opacity-90 ${
                      isActive ? '!scale-x-100' : ''
                    }`}
                    aria-hidden
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 text-slate-700 shadow-md transition hover:border-teal-400/50 hover:shadow-lg hover:shadow-teal-500/10 dark:border-slate-600/80 dark:from-slate-800 dark:to-slate-900 dark:text-amber-200 dark:hover:border-teal-500/40"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-md md:hidden dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95 md:hidden ${
          open ? 'block' : 'hidden'
        }`}
      >
        <ul className="flex flex-col p-2">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="block rounded-xl px-4 py-3.5 text-base font-semibold text-slate-700 transition hover:bg-gradient-to-r hover:from-teal-500/10 hover:to-cyan-500/5 dark:text-slate-200"
                onClick={closeMenu}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

function SunIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
      />
    </svg>
  )
}

function MoonIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
      />
    </svg>
  )
}

function MenuIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  )
}

function CloseIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  )
}
