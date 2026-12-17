import { Navbar } from './components/Navbar.jsx'
import { ScrollProgress } from './components/ScrollProgress.jsx'
import { CursorGlow } from './components/CursorGlow.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './components/About.jsx'
import { Projects } from './components/Projects.jsx'
import { Skills } from './components/Skills.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-[#030712] dark:text-slate-100">
      <ScrollProgress />
      <CursorGlow />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-25%,rgb(20_184_166_/_0.14),transparent_55%)] dark:bg-[radial-gradient(ellipse_90%_60%_at_50%_-25%,rgb(20_184_166_/_0.12),transparent_55%)]" />
        <div className="animate-float-slow absolute -right-32 top-24 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-violet-500/[0.12] to-fuchsia-500/[0.08] blur-[100px] dark:from-violet-500/15 dark:to-fuchsia-500/10" />
        <div className="animate-float-slow-delayed absolute -left-40 bottom-20 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-cyan-500/[0.1] to-teal-500/[0.12] blur-[100px] dark:from-cyan-500/12 dark:to-teal-500/12" />
        <div className="animate-pulse-glow absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-indigo-500/[0.06] blur-[80px] dark:bg-indigo-400/10" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgb(148_163_184_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184_/_0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_20%,transparent_75%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255_/_0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255_/_0.04)_1px,transparent_1px)]"
          aria-hidden
        />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
