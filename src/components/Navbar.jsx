import { useEffect, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { profile } from '../data/profile'
import { useScrollProgress } from '../hooks'
import CvMenu from './CvMenu'
import Logo from './Logo'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#how', label: 'How I build' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ onHome }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const progress = useScrollProgress()

  useEffect(() => {
    // The bar stays see-through while the hero logo shrinks into it (same distance as useNameIntro).
    const onScroll = () => setScrolled(window.scrollY > document.getElementById('top').offsetHeight * 0.32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link of the section on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['#top', ...links.map((l) => l.href)].forEach((href) => {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-page/90 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex h-16 items-center justify-between px-6 md:px-8 lg:px-[4vw]">
        <a
          href="#top"
          className="flex h-11 items-center gap-2.5 text-[17px] font-semibold"
          onClick={() => {
            setOpen(false)
            onHome()
          }}
        >
          {/* On the hero the logo is the giant one. It shrinks into this box on scroll (useNameIntro in hooks.js). */}
          <span className="bar-box grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/10">
            <Logo className="bar-logo h-5" />
          </span>
          <span className={`bar-name ${open ? 'is-shown' : ''}`}>{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              className={`relative rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:text-ink ${
                active === l.href ? 'text-ink' : 'text-ink2'
              }`}
            >
              {l.label}
              <span
                aria-hidden
                className={`absolute inset-x-3 -bottom-px h-px bg-accent transition-transform duration-300 ease-out ${
                  active === l.href ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
          <CvMenu label="CV" className="btn-ghost btn-sm ml-3" align="right" />
        </nav>

        <button
          className="-mr-2.5 rounded-md p-2.5 text-2xl text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      <span
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-px origin-left bg-accent"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
      />

      {open && (
        <nav className="flex flex-col border-t border-line px-6 pb-4 pt-2 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-ink">
              {l.label}
            </a>
          ))}
          {profile.cvs.map((cv) => (
            <a key={cv.code} href={cv.file} download className="py-3 text-accent">
              Download CV ({cv.label})
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
