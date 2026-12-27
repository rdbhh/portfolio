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
        <Lettering code text="How I build" />
      </h2>
      <p className="section-sub reveal">One request, every layer</p>
      <div className="mt-6 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="section-lead reveal">
            I like knowing what happens after a click. Here is a real request from WeatherOS, from the search box to the database and back.
          </p>
          <ul className="reveal bowl-grid mt-8 grid max-w-md grid-cols-2 gap-1.5 text-base font-medium">
            {steps.map((s, i) => (
              <li
                key={s.layer}
                className={`flex items-center gap-3 px-6 py-5 transition-colors duration-300 ${
                  step > i ? 'bg-accent text-[#1a1d46]' : 'bg-white/[0.06] text-ink2'
                }`}
              >
                <span aria-hidden className="slash" />
                {s.layer}
              </li>
            ))}
          </ul>
        </div>

        <figure ref={ref} className="panel bowl-r spot reveal w-full overflow-hidden" aria-label="A WeatherOS request traced from React to MySQL">
          <div className="flex items-center justify-between border-b border-line px-6 py-5 md:px-8">
            <span className="flex items-center gap-2 font-mono text-xs text-muted">
              <span aria-hidden className="slash" /> weatheros / request.log
            </span>
            <span className="meta">{Math.min(step, steps.length)} / 4 layers</span>
          </div>

          <ol className="relative px-6 py-5 md:px-8">
            <span aria-hidden className="absolute bottom-9 left-[31px] top-9 w-1.5 bg-line md:left-[39px]" />
            <span
              aria-hidden
              className="absolute left-[31px] top-9 w-1.5 bg-accent transition-[height] md:left-[39px] duration-500 ease-out"
              style={{ height: `calc((100% - 72px) * ${Math.min(Math.max(step - 1, 0), steps.length - 1) / (steps.length - 1)})` }}
            />
            {steps.map((s, i) => {
              const on = step > i
              return (
                <li key={s.layer} className={`relative grid grid-cols-[20px_64px_minmax(0,1fr)] items-start gap-x-3 py-2.5 transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-35'}`}>
                  <span
                    aria-hidden
                    className="relative mt-1 h-4 w-4 justify-self-center rounded-full border-4 transition-colors duration-300"
                    style={{ borderColor: on ? s.color : '#6a6a86', background: '#242750' }}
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

          <pre className="min-h-[196px] overflow-x-auto border-t border-line bg-black/30 px-6 py-6 md:px-8 font-mono text-[13px] leading-6" aria-label="The JSON the API returns">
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
