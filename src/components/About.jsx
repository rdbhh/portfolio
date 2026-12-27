import { about, stats, journey } from '../data/profile'
import { useCountUp, useInView } from '../hooks'
import Lettering from './Lettering'

function Stat({ value, label, hint, start, delay }) {
  const n = useCountUp(Number(value), start, 1200 + delay)
  return (
    <div>
      <p className="text-accent">
        <Lettering text={String(n)} className="[--cap:52px]" />
      </p>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  )
}

const [statement, ...story] = about

export default function About() {
  const [ref, inView] = useInView(0.4)
  return (
    <section id="about" className="section">
      <h2 className="section-title reveal">
        <Lettering code text="About" />
      </h2>
      <p className="statement text-pretty mt-6 max-w-[30ch] text-[clamp(26px,3.3vw,48px)] font-medium leading-[1.2] tracking-[-0.025em] md:mt-8">
        {statement.split(' ').map((word, i, all) => (
          <span key={i} style={{ '--at': i / all.length }}>
            {word}{' '}
          </span>
        ))}
      </p>
      <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="reveal">
          <div className="max-w-2xl space-y-4 text-[17px] leading-[1.75] text-ink2">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div ref={ref} className="mt-10 grid max-w-2xl gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Stat key={s.label} {...s} start={inView} delay={i * 150} />
            ))}
          </div>
        </div>

        <div className="reveal" style={{ '--d': '120ms' }}>
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">My path so far</h3>
          <ol className="path relative mt-8 space-y-9 pl-11">
            <li aria-hidden className="path-line absolute bottom-0 left-0 top-0 !mt-0 w-1.5 bg-accent" />
            {journey.map((j, i) => (
              <li key={j.title} className="relative">
                {/* A bowl on the stem, like the B of the logo. The current step is filled. */}
                <span
                  aria-hidden
                  className={`absolute -left-11 top-0 h-7 w-6 rounded-r-full border-[6px] border-accent ${i === 0 ? 'bg-accent' : ''}`}
                />
                <p className="text-sm text-accent">{j.when}</p>
                <p className="mt-1 text-lg font-medium">{j.title}</p>
                <p className="mt-0.5 text-sm text-muted">{j.where}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
