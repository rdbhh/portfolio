import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { FaGithub } from 'react-icons/fa'
import { HiArrowTopRightOnSquare, HiArrowUp } from 'react-icons/hi2'
import { projects, nextProject } from '../data/profile'
import { useCountUp, useInView } from '../hooks'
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
          <span className="flex items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 py-1">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            {l}
          </span>
        </span>
      ))}
    </p>
  )
}

function Stat({ value, label, start }) {
  const n = useCountUp(value, start)
  return (
    <div>
      <p className="text-[40px] font-semibold tabular-nums leading-none tracking-[-0.03em]">
        <Lettering text={String(n)} />
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}

function Stats({ stats }) {
  const [ref, inView] = useInView(0.4)
  return (
    <div ref={ref} className="mt-6 flex gap-12 border-t border-line pt-6">
      {stats.map((s) => (
        <Stat key={s.label} {...s} start={inView} />
      ))}
    </div>
  )
}

function Shot({ src, alt, style, className = '' }) {
  return (
    <div className={`group/shot overflow-hidden rounded-xl border border-line bg-raised ${className}`} style={style}>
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
        <div
          className="mt-3 grid gap-2"
          style={{ gridTemplateColumns: `repeat(${Math.max(4, images.length)}, minmax(0, 1fr))` }}
        >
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
        <Lettering text="Projects I built end to end" />
      </h2>
      <p className="section-lead reveal">Full apps, from the React interface to the API and the database behind it. Click a project below to see its details.</p>

      <article
        ref={spotRef}
        key={featured.title}
        className="panel spot mt-12 grid scroll-mt-24 gap-8 p-5 md:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10"
        aria-live="polite"
      >
        <Gallery key={featured.title} images={featured.images} title={featured.title} />
        <div className="flex flex-col">
          <h3 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            <Lettering text={featured.title} />
          </h3>
          <p className="mt-3 text-ink2">{featured.summary}</p>
          <ul className="mt-5 space-y-3 text-sm text-ink2">
            {featured.highlights.map((h) => (
              <li key={h} className="grid grid-cols-[16px_minmax(0,1fr)] gap-2">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
          {featured.stats && <Stats stats={featured.stats} />}
          <div className="mt-6">
            <LayerTrail layers={featured.layers} />
          </div>
          <Links project={featured} />
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <article
            key={p.title}
            onClick={() => feature(i)}
            className="panel spot flex cursor-pointer flex-col p-5 transition-colors duration-200 hover:border-accent/40 md:p-6"
          >
            {p.images.length > 0 && <Shot src={p.images[0]} alt={`${p.title} screenshot`} className="mb-6" style={shotName(p.title)} />}
            <h3 className="text-xl font-semibold">
              <Lettering text={p.title} />
            </h3>
            <p className="mt-2 text-ink2">{p.summary}</p>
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
