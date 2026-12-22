import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { HiExternalLink } from 'react-icons/hi'
import { projects } from '../data/profile'

function Gallery({ images, title }) {
  const [active, setActive] = useState(0)
  if (!images.length) return null
  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        <img src={images[active]} alt={`${title} screenshot ${active + 1}`} className="w-full object-cover" loading="lazy" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1}`}
              className={`h-14 flex-1 overflow-hidden rounded-lg border transition ${
                i === active ? 'border-accent' : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Links({ project }) {
  if (!project.github && !project.live) return null
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary !px-5 !py-2.5">
          Live demo <HiExternalLink />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost !px-5 !py-2.5">
          <FaGithub /> Code
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [featured, ...others] = projects
  return (
    <section id="projects" className="section">
      <p className="section-eyebrow reveal">Work</p>
      <h2 className="section-title reveal">Projects</h2>

      <article className="panel reveal mt-10 grid gap-8 p-6 md:grid-cols-2 md:p-8">
        <Gallery images={featured.images} title={featured.title} />
        <div className="flex flex-col justify-center">
          <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Featured project</span>
          <h3 className="text-3xl font-bold text-white">{featured.title}</h3>
          <p className="mt-3 leading-relaxed text-slate-400">{featured.summary}</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {featured.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {featured.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <Links project={featured} />
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((p) => (
          <article key={p.title} className="panel reveal p-6 hover:-translate-y-1 hover:border-slate-600">
            {p.images.length > 0 && (
              <img
                src={p.images[0]}
                alt={`${p.title} screenshot`}
                className="mb-5 aspect-[16/10] w-full rounded-xl object-cover object-top"
                loading="lazy"
              />
            )}
            <h3 className="text-xl font-bold text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <Links project={p} />
          </article>
        ))}
        <article className="reveal flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 p-6 text-center">
          <p className="font-semibold text-white">More on the way</p>
          <p className="mt-1 text-sm text-slate-400">Next up: a MongoDB project.</p>
        </article>
      </div>
    </section>
  )
}
