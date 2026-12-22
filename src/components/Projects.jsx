import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { HiArrowTopRightOnSquare, HiStar } from 'react-icons/hi2'
import { projects, nextProject } from '../data/profile'

// Which layers a project touches, with a pulse running from one layer to the next.
function LayerTrail({ layers }) {
  if (!layers?.length) return null
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted" aria-label={`Built with ${layers.join(', ')}`}>
      {layers.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="trail-line" style={{ '--d': `${i * 0.35}s` }} />}
          <span className="flex items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 py-1">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            {l}
          </span>
        </span>
      ))}
    </p>
  )
}

function Shot({ src, alt, className = '' }) {
  return (
    <div className={`group/shot overflow-hidden rounded-xl border border-line bg-raised ${className}`}>
      <img
        src={src}
        alt={alt}
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
        loading="lazy"
      />
    </div>
  )
}

function Gallery({ images, title }) {
  const [active, setActive] = useState(0)
  if (!images.length) return null
  return (
    <div>
      <div className="relative">
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[28px] bg-[radial-gradient(closest-side,rgb(56_189_248/0.18),transparent)] blur-2xl" />
        <Shot key={images[active]} src={images[active]} alt={`${title} screenshot ${active + 1}`} className="shadow-float" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === active}
              className={`overflow-hidden rounded-lg border transition-[border-color,opacity] duration-200 ${
                i === active ? 'border-accent opacity-100' : 'border-line opacity-55 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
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
        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary btn-sm">
          Live demo <HiArrowTopRightOnSquare aria-hidden />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
          <FaGithub aria-hidden /> Code
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [featured, ...others] = projects
  return (
    <section id="projects" className="section">
      <p className="section-kicker reveal">01 / work</p>
      <h2 className="section-title reveal">Projects I built end to end</h2>
      <p className="section-lead reveal">Full apps, from the React interface to the API and the database behind it.</p>

      <article className="panel spot reveal mt-12 grid gap-8 p-5 md:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <Gallery images={featured.images} title={featured.title} />
        <div className="flex flex-col">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-[#7dd3fc]">
            <HiStar aria-hidden /> Featured project
          </span>
          <h3 className="mt-4 text-3xl font-semibold tracking-[-0.02em]">{featured.title}</h3>
          <p className="mt-3 text-ink2">{featured.summary}</p>
          <ul className="mt-5 space-y-3 text-sm text-ink2">
            {featured.highlights.map((h) => (
              <li key={h} className="grid grid-cols-[16px_minmax(0,1fr)] gap-2">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#38bdf8]" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <LayerTrail layers={featured.layers} />
          </div>
          <Links project={featured} />
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <article key={p.title} className="panel spot reveal flex flex-col p-5 md:p-6" style={{ '--d': `${i * 120}ms` }}>
            {p.images.length > 0 && <Shot src={p.images[0]} alt={`${p.title} screenshot`} className="mb-6" />}
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-ink2">{p.summary}</p>
            <div className="mt-5">
              <LayerTrail layers={p.layers} />
            </div>
            <div className="mt-auto">
              <Links project={p} />
            </div>
          </article>
        ))}
      </div>

      {nextProject && (
        <p className="reveal mt-6 flex items-center gap-2 font-mono text-sm text-muted">
          <span className="caret !h-3.5 !w-2" aria-hidden /> {nextProject}
        </p>
      )}
    </section>
  )
}
