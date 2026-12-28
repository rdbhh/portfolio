import { about, stats, journey } from '../data/profile'
import { useCountUp, useInView } from '../hooks'
import Lettering from './Lettering'

function Stat({ value, label, hint, start, delay }) {
  const n = useCountUp(Number(value), start, 1200 + delay)
  return (
    <div>
      <p className="text-[40px] font-semibold tabular-nums leading-none tracking-[-0.03em]">
        <Lettering text={String(n)} />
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
        <Lettering text="About me" />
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
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">
            <Lettering text="My path so far" />
          </h3>
          <ol className="path relative mt-7 space-y-9 border-l border-line pl-7">
            <li aria-hidden className="path-line absolute -left-px bottom-0 top-1.5 !mt-0 w-px bg-accent" />
            {journey.map((j, i) => (
              <li key={j.title} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full ${
                    i === 0 ? 'bg-accent shadow-[0_0_0_4px_rgb(213_176_176/0.2)]' : 'border border-muted bg-page'
                  }`}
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
