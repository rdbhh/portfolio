import { useEffect, useRef, useState } from 'react'
import { HiArrowDown } from 'react-icons/hi2'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import CvMenu from './CvMenu'
import { profile } from '../data/profile'
import { useHeroReplay, useNameIntro } from '../hooks'
import cutout from '../portrait-cutout.webp'

const socials = [
  { href: profile.links.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.links.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: profile.links.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
  { href: profile.links.instagram, icon: FaInstagram, label: 'Instagram' },
].filter((s) => s.href)

// Layers, back to front: wall, giant name (which turns into the logo), portrait cutout, shade, copy.
// The portrait's place under the name lives in index.css (.hero), the name's in useNameIntro (hooks.js).
export default function Hero({ run }) {
  const [ready, setReady] = useState(false)
  const portrait = useRef(null)
  const hero = useRef(null)
  const name = useRef(null)
  useHeroReplay(hero, run, useNameIntro(hero, name, profile.name, ready))

  // A cached portrait can finish loading before React attaches onLoad.
  useEffect(() => {
    if (portrait.current?.complete) setReady(true)
  }, [])

  return (
    <section ref={hero} id="top" className={`hero ${ready ? 'is-ready' : ''}`}>
      <svg ref={name} className="hero-name" aria-hidden="true" />
      <img
        ref={portrait}
        src={cutout}
        alt={`Portrait of ${profile.name}`}
        width="1000"
        height="1250"
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
        className="hero-person"
      />
      <div aria-hidden className="hero-shade" />

      <div className="hero-copy px-6 md:px-8 lg:px-[4vw]">
        <div className="rise flex flex-wrap gap-x-7 gap-y-1.5 text-base text-ink">
          <p className="flex items-center gap-2.5">
            <span className="live-dot" aria-hidden />
            {profile.availability}
          </p>
          <p className="flex items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
            {profile.clientWork}
          </p>
        </div>

        <h1 className="rise mt-3 text-[26px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[44px]" style={{ '--d': '80ms' }}>
          <span className="sr-only">{profile.name}, </span>
          {profile.headline}
        </h1>

        <p className="rise mt-3 max-w-[31rem] text-base leading-[1.6] text-[#f4f0eb] md:text-lg" style={{ '--d': '160ms' }}>
          {profile.tagline}
        </p>

        <div className="rise relative z-30 mt-6 flex flex-wrap items-center gap-2.5 md:mt-7 sm:gap-3" style={{ '--d': '240ms' }}>
          <a href="#projects" className="btn-primary !shadow-none max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-sm">
            See my projects <HiArrowDown aria-hidden />
          </a>
          <CvMenu
            className="btn-ghost !border-white/25 max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-sm"
            menuClassName="max-sm:bottom-full max-sm:left-auto max-sm:right-0 max-sm:mb-2"
          />
        </div>

        <ul className="rise -ml-3 mt-4 flex items-center gap-1" style={{ '--d': '320ms' }}>
          {socials.map(({ href, icon: Icon, label }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-lg text-xl text-ink2 transition-colors duration-200 hover:text-white"
              >
                <Icon aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
