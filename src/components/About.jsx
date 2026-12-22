import { about, stats, journey } from '../data/profile'
import { useCountUp, useInView } from '../hooks'

function Stat({ value, label, hint, start, delay }) {
  const n = useCountUp(Number(value), start, 1200 + delay)
  return (
    <div className="panel spot p-5">
      <p className="bg-gradient-to-r from-accent to-sky bg-clip-text font-mono text-[40px] font-medium tabular-nums leading-none text-transparent">{n}</p>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="meta mt-1">{hint}</p>
    </div>
  )
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  return (
    <section id="about" className="section">
      <p className="section-kicker reveal">04 / about</p>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="reveal">
          <h2 className="section-title">About me</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-[1.75] text-ink2">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div ref={ref} className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Stat key={s.label} {...s} start={inView} delay={i * 150} />
            ))}
          </div>
        </div>

        <div className="reveal" style={{ '--d': '120ms' }}>
          <h3 className="text-lg font-semibold">My path so far</h3>
          <ol className="relative mt-6 space-y-7 border-l border-line pl-7">
            {journey.map((j, i) => (
              <li key={j.title} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full ${
                    i === 0 ? 'bg-accent shadow-[0_0_0_4px_rgb(56_189_248/0.2)]' : 'border border-muted bg-page'
                  }`}
                />
                <p className="font-mono text-xs text-accent">{j.when}</p>
                <p className="mt-1 font-medium">{j.title}</p>
                <p className="mt-0.5 text-sm text-muted">{j.where}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
