import { HiArrowDown } from 'react-icons/hi2'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaReact, FaLaravel, FaDatabase } from 'react-icons/fa'
import CvMenu from './CvMenu'
import { profile } from '../data/profile'
import { useTyped } from '../hooks'
import photo from '../portrait.jpg'

const WORDS = ['React interfaces', 'Laravel APIs', 'MySQL databases', 'full apps, end to end']

const socials = [
  { href: profile.links.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.links.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: profile.links.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
  { href: profile.links.instagram, icon: FaInstagram, label: 'Instagram' },
].filter((s) => s.href)

function Badge({ icon: Icon, color, label, className = '', float = 'float-y' }) {
  return (
    <div className={`absolute z-20 ${className}`}>
      <div className={`${float} flex items-center gap-2 rounded-xl border border-line bg-card/85 px-3 py-2 text-sm font-medium shadow-float backdrop-blur-md`}>
        <Icon style={{ color }} className="text-lg" aria-hidden />
        {label}
      </div>
    </div>
  )
}

function Portrait() {
  return (
    <div className="rise relative mx-auto w-full max-w-[400px] px-6 sm:px-0" style={{ '--d': '200ms' }}>
      <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.28),rgb(14_165_233/0.14)_55%,transparent)] blur-2xl" />
      <div className="frame relative rounded-[28px] p-px shadow-float">
        <div className="relative overflow-hidden rounded-[27px] bg-card">
          <img
            src={photo}
            alt="Portrait of Reda Bouich"
            width="1000"
            height="1250"
            className="aspect-[4/5] w-full object-cover"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-page/80 to-transparent" />
          <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg border border-line bg-page/70 px-3 py-1.5 font-mono text-xs text-ink2 backdrop-blur">
            <span className="live-dot" aria-hidden /> {profile.role}
          </p>
        </div>
      </div>

      <Badge icon={FaReact} color="#61dafb" label="React" className="-left-2 top-[12%] sm:-left-10" />
      <Badge icon={FaLaravel} color="#ff2d20" label="Laravel" className="-right-2 top-[38%] sm:-right-12 lg:-right-4 xl:-right-12" float="float-y-slow" />
      <Badge icon={FaDatabase} color="#4ea4d9" label="MySQL" className="-left-2 top-[62%] sm:-left-14" float="float-y-slow" />
      <div className="absolute -right-2 bottom-[8%] z-20 sm:-right-8 lg:-right-4 xl:-right-8">
        <div className="float-y rounded-xl border border-accent/30 bg-card/85 px-3 py-2 font-mono text-xs shadow-float backdrop-blur-md">
          <span className="text-accent">GET</span> <span className="text-ink2">/api/cars</span>{' '}
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-accent">200</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const typed = useTyped(WORDS)
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="aurora">
        <span />
        <span />
        <span />
      </div>
      <div aria-hidden className="grid-bg" />
      <div aria-hidden className="hero-glow" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-page" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-6 pb-20 pt-28 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
        <div>
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3.5 py-1.5 text-sm text-[#86efac]">
            <span className="live-dot live-dot-green" aria-hidden />
            {profile.availability}
          </p>

          <h1 className="rise mt-6 text-[48px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[76px]" style={{ '--d': '80ms' }}>
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">{profile.firstName}</span>
          </h1>

          <p className="rise mt-4 min-h-[2.2em] font-mono text-xl text-ink2 md:text-[28px]" style={{ '--d': '160ms' }} aria-label={`I build ${WORDS.join(', ')}`}>
            <span aria-hidden>
              <span className="text-muted">I build </span>
              <span className="text-ink">{typed}</span>
              <span className="caret" />
            </span>
          </p>

          <p className="rise mt-5 max-w-[34rem] text-lg leading-[1.65] text-ink2" style={{ '--d': '240ms' }}>
            {profile.tagline}
          </p>

          <div className="rise relative z-30 mt-9 flex flex-wrap items-center gap-3" style={{ '--d': '320ms' }}>
            <a href="#projects" className="btn-primary">
              See my projects <HiArrowDown aria-hidden />
            </a>
            <CvMenu />
          </div>

          <ul className="rise mt-9 flex items-center gap-2" style={{ '--d': '400ms' }}>
            {socials.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-lg text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <Icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Portrait />
      </div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink lg:flex"
      >
        scroll
        <span className="scroll-cue" aria-hidden />
      </a>
    </section>
  )
}
