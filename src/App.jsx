import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import Projects from './components/Projects'
import RequestTrace from './components/RequestTrace'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import { useReveal, useSpotlight } from './hooks'
import { profile } from './data/profile'

export default function App() {
  useReveal()
  useSpotlight()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <RequestTrace />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-muted md:px-8">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="flex items-center gap-2 font-mono text-xs">
            <span className="live-dot" aria-hidden /> Built with React, Vite and Tailwind CSS
          </span>
        </div>
      </footer>
    </>
  )
}
