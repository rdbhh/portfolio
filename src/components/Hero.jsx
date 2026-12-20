import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { HiArrowDown } from 'react-icons/hi'
import CvMenu from './CvMenu'
import { profile } from '../data/profile'
import { useTyped } from '../hooks'
import photo from '../portfolio.png'

const socials = [
  { key: 'github', icon: FaGithub, label: 'GitHub' },
  { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn' },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram' },
  { key: 'whatsapp', icon: FaWhatsapp, label: 'WhatsApp' },
]

export default function Hero() {
  const typed = useTyped(profile.roles)

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 pb-16 pt-28 md:grid-cols-2">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {profile.availability}
          </span>

          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-accent">{profile.firstName}</span>
          </h1>

          <p className="mt-4 h-9 text-2xl font-semibold text-slate-300 sm:text-3xl" aria-label={profile.role}>
            {typed}
            <span className="ml-0.5 animate-blink text-accent">|</span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View my projects <HiArrowDown />
            </a>
            <CvMenu />
          </div>

          <div className="mt-8 flex gap-4">
            {socials
              .filter((s) => profile.links[s.key])
              .map(({ key, icon: Icon, label }) => (
                <a
                  key={key}
                  href={profile.links[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-2xl text-slate-400 transition hover:-translate-y-0.5 hover:text-accent"
                >
                  <Icon />
                </a>
              ))}
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-sm justify-center">
          <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2.5rem] border border-slate-800 bg-gradient-to-b from-slate-800/60 to-slate-900/20" />
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <img
            src={photo}
            alt="Portrait of Reda Bouich"
            className="animate-float relative z-10 h-[460px] w-auto object-contain drop-shadow-2xl sm:h-[520px]"
          />
        </div>
      </div>
    </section>
  )
}
