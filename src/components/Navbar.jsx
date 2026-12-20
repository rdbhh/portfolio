import { useEffect, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { profile } from '../data/profile'
import CvMenu from './CvMenu'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About me' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [first, last] = profile.name.toLowerCase().split(' ')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? 'border-b border-slate-800 bg-ink/85 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-xl font-bold text-white" onClick={() => setOpen(false)}>
          {first} <span className="text-accent">{last}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-semibold text-slate-300 transition hover:text-accent">
              {l.label}
            </a>
          ))}
          <CvMenu label="CV" className="btn-ghost !px-4 !py-2" align="right" />
        </nav>

        <button
          className="rounded-lg p-2 text-2xl text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-800 px-6 pb-4 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 font-semibold text-slate-200 hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          {profile.cvs.map((cv) => (
            <a key={cv.code} href={cv.file} download className="px-2 py-3 font-semibold text-accent">
              Download CV ({cv.label})
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
