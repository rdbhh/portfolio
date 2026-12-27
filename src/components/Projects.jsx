import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { FaGithub } from 'react-icons/fa'
import { HiArrowTopRightOnSquare, HiArrowUp } from 'react-icons/hi2'
import { projects, nextProject } from '../data/profile'
import Lettering from './Lettering'

// Shared between a card and the big spot, so the browser can morph one into the other.
const shotName = (title) => ({ viewTransitionName: `shot-${title.replace(/\W/g, '')}` })

// Which layers a project touches, with a pulse running from one layer to the next.
function LayerTrail({ layers }) {
  if (!layers?.length) return null
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted" aria-label={`Built with ${layers.join(', ')}`}>
      {layers.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="trail-line" style={{ '--d': `${i * 0.35}s` }} />}
          <span className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1">
            <span aria-hidden className="slash" />
            {l}
          </span>
        </span>
      ))}
    </p>
  )
}

function Shot({ src, alt, style, className = '' }) {
  return (
    <div className={`group/shot overflow-hidden rounded-2xl border border-line bg-raised ${className}`} style={style}>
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
      <div className="lay-flat">
        <Shot key={images[active]} src={images[active]} alt={`${title} screenshot ${active + 1}`} className="shadow-float" style={shotName(title)} />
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
  // Order matters: the first project fills the big spot, the rest sit in the small cards.
  const [order, setOrder] = useState(projects)
  const spotRef = useRef(null)
  const [featured, ...others] = order

  const feature = (index) => {
    const swap = () => {
      flushSync(() =>
        setOrder((prev) => {
          const next = [...prev]
          ;[next[0], next[index + 1]] = [next[index + 1], next[0]]
          return next
        }),
      )
      // Bring the big spot into view if the click came from far below it.
      const top = spotRef.current.getBoundingClientRect().top
      if (top < 0 || top > window.innerHeight * 0.4) spotRef.current.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || !document.startViewTransition) swap()
    else document.startViewTransition(swap)
  }

  return (
    <section id="projects" className="section">
      <h2 className="section-title reveal">
        <Lettering code text="Projects" />
      </h2>
      <p className="section-sub reveal">Built end to end</p>
      <p className="section-lead reveal">Full apps, from the React interface to the API and the database behind it. Click a project below to see its details.</p>

      <article
        ref={spotRef}
        key={featured.title}
        className="mt-12 grid scroll-mt-24 gap-2 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
        aria-live="polite"
      >
        <div className="panel bowl-l spot p-5 md:p-10">
          <Gallery key={featured.title} images={featured.images} title={featured.title} />
        </div>
        <div className="panel bowl-r on-rose spot flex flex-col justify-center p-6 md:p-10">
          <h3>
            <Lettering code text={featured.title} className="[--cap:min(9vw,44px)]" />
          </h3>
          <p className="mt-6 text-ink2">{featured.summary}</p>
          <ul className="mt-5 space-y-3 text-sm text-ink2">
            {featured.highlights.map((h) => (
              <li key={h} className="grid grid-cols-[16px_minmax(0,1fr)] gap-2">
                <span aria-hidden className="slash mt-[6px]" />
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

      <div className="bowl-row mt-2 grid gap-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <article
            key={p.title}
            onClick={() => feature(i)}
            className="panel spot flex cursor-pointer flex-col p-6 transition-colors duration-200 hover:border-accent/40 md:p-8"
          >
            {p.images.length > 0 && <Shot src={p.images[0]} alt={`${p.title} screenshot`} className="mb-6" style={shotName(p.title)} />}
            <h3>
              <Lettering code text={p.title} className="[--cap:24px]" />
            </h3>
            <p className="mt-4 text-ink2">{p.summary}</p>
            <div className="mt-5">
              <LayerTrail layers={p.layers} />
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  feature(i)
                }}
                className="btn-ghost btn-sm"
                aria-label={`View details of ${p.title}`}
              >
                View details <HiArrowUp aria-hidden />
              </button>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-primary btn-sm"
                >
                  Live demo <HiArrowTopRightOnSquare aria-hidden />
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-ghost btn-sm"
                >
                  <FaGithub aria-hidden /> Code
                </a>
              )}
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
