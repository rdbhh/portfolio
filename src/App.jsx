import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import Projects from './components/Projects'
import RequestTrace from './components/RequestTrace'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Logo from './components/Logo'
import { useReveal, useSpotlight } from './hooks'
import { profile } from './data/profile'

export default function App() {
  const [heroRun, setHeroRun] = useState(0) // goes up on each logo click to replay the hero
  useReveal()
  useSpotlight()
  return (
    <>
      <Navbar onHome={() => setHeroRun((n) => n + 1)} />
      <main>
        <Hero run={heroRun} />
        <TechMarquee />
        <Projects />
        <RequestTrace />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1760px] flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-muted md:px-8 lg:px-[4vw]">
          <span className="flex items-center gap-4">
            <Logo className="h-12" />© {new Date().getFullYear()} {profile.name}
          </span>
          <span className="flex items-center gap-2 font-mono text-xs">
            <span className="live-dot" aria-hidden /> Built with React, Vite and Tailwind CSS
          </span>
        </div>
      </footer>
    </>
  )
}
