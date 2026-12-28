import { useEffect, useState } from 'react'
import { useInView } from '../hooks'
import Lettering from './Lettering'

// One real request from WeatherOS, followed through every layer Reda builds.
// When it scrolls into view the layers light up one by one, then the JSON answer appears.
const steps = [
  { layer: 'React', title: 'City search', detail: 'Rabat, Morocco picked from the suggestions', color: '#61dafb' },
  { layer: 'HTTP', title: 'GET /api/weather?lat=34.01&lon=-6.83', detail: '200 OK in 182 ms', mono: true, color: '#d5b0b0' },
  { layer: 'Laravel', title: 'WeatherController@show', detail: 'Calls Open-Meteo, returns clean JSON', mono: true, color: '#ff6a5f' },
  { layer: 'MySQL', title: 'favorites', detail: 'Rabat is saved, 1 row', mono: true, color: '#4ea4d9' },
]

const json = [
  ['{', ''],
  ['  "current": {', ''],
  ['    "temperature": ', '12.4', ','],
  ['    "condition": ', '"Overcast"', ','],
  ['    "humidity": ', '91', ''],
  ['  }', ''],
  ['}', ''],
]

export default function RequestTrace() {
  const [ref, inView] = useInView(0.35)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!inView) {
      setStep(0)
      return
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setStep(steps.length + json.length)
      return
    }
    const t = setInterval(() => setStep((s) => Math.min(s + 1, steps.length + json.length)), 420)
    return () => clearInterval(t)
  }, [inView])

  const lines = Math.max(0, step - steps.length)

  return (
    <section id="how" className="section on-slate">
      <h2 className="section-title reveal">
        <Lettering text="One request, every layer" />
      </h2>
      <div className="mt-6 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="section-lead reveal">
            I like knowing what happens after a click. Here is a real request from WeatherOS, from the search box to the database and back.
          </p>
          <ul className="reveal mt-8 grid grid-cols-2 gap-3 text-sm">
            {steps.map((s, i) => (
              <li
                key={s.layer}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors duration-300 ${
                  step > i ? 'border-line bg-white/[0.04] text-ink' : 'border-transparent text-muted'
                }`}
              >
                <span className="h-2 w-2 rounded-full transition-colors duration-300" style={{ background: step > i ? s.color : '#6a6a86' }} />
                {s.layer}
              </li>
            ))}
          </ul>
        </div>

        <figure ref={ref} className="panel spot reveal w-full overflow-hidden" aria-label="A WeatherOS request traced from React to MySQL">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="flex items-center gap-2 font-mono text-xs text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-raised" />
              <span className="h-2.5 w-2.5 rounded-full bg-raised" />
              <span className="h-2.5 w-2.5 rounded-full bg-raised" />
              <span className="ml-2">weatheros / request.log</span>
            </span>
            <span className="meta">{Math.min(step, steps.length)} / 4 layers</span>
          </div>

          <ol className="relative px-5 py-4">
            <span aria-hidden className="absolute bottom-8 left-[29px] top-8 w-px bg-line" />
            <span
              aria-hidden
              className="absolute left-[29px] top-8 w-px bg-accent transition-[height] duration-500 ease-out"
              style={{ height: `calc((100% - 64px) * ${Math.min(Math.max(step - 1, 0), steps.length - 1) / (steps.length - 1)})` }}
            />
            {steps.map((s, i) => {
              const on = step > i
              return (
                <li key={s.layer} className={`relative grid grid-cols-[20px_64px_minmax(0,1fr)] items-start gap-x-3 py-2.5 transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-35'}`}>
                  <span
                    aria-hidden
                    className="mt-1.5 h-2.5 w-2.5 justify-self-center rounded-full border-2 transition-[background-color,box-shadow] duration-300"
                    style={{ borderColor: s.color, background: on ? s.color : '#242750', boxShadow: on ? `0 0 12px ${s.color}` : 'none' }}
                  />
                  <span className="pt-0.5 font-mono text-xs" style={{ color: on ? s.color : '#aeacb8' }}>
                    {s.layer}
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate text-ink ${s.mono ? 'font-mono text-[13px]' : 'text-sm font-medium'}`}>{s.title}</span>
                    <span className="block text-[13px] text-ink2">{s.detail}</span>
                  </span>
                </li>
              )
            })}
          </ol>

          <pre className="min-h-[196px] overflow-x-auto border-t border-line bg-black/30 px-5 py-4 font-mono text-[13px] leading-6" aria-label="The JSON the API returns">
            <code>
              {json.slice(0, lines).map(([k, v, end], i) => (
                <span key={i} className="block">
                  <span className={k.includes('"') ? 'text-accent' : 'text-muted'}>{k}</span>
                  {v && <span className={v.startsWith('"') ? 'text-ink' : 'text-ink2'}>{v}</span>}
                  {end && <span className="text-muted">{end}</span>}
                </span>
              ))}
              {lines < json.length && step >= steps.length && <span className="caret !h-4 !w-2" />}
            </code>
          </pre>
        </figure>
      </div>
    </section>
  )
}
