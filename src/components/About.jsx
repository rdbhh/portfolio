import { about, stats } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section">
      <p className="section-eyebrow reveal">Who I am</p>
      <h2 className="section-title reveal">About me</h2>

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <div className="reveal space-y-5 text-lg leading-relaxed text-slate-300 md:col-span-3">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="reveal grid gap-4 md:col-span-2">
          {stats.map((s) => (
            <div key={s.label} className="panel flex items-center gap-5 p-5">
              <span className="text-4xl font-extrabold text-accent">{s.value}</span>
              <div>
                <p className="font-semibold text-white">{s.label}</p>
                <p className="text-sm text-slate-400">{s.hint}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
