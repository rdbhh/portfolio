import { skillGroups } from '../data/profile'
import { techIcons } from '../data/techIcons'

const notes = {
  Frontend: 'What people see and click',
  Backend: 'APIs, validation and logic',
  Databases: 'Where the data lives',
  'Tools and workflow': 'How I work with a team',
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-kicker reveal">03 / toolbox</p>
      <h2 className="section-title reveal">Skills</h2>
      <p className="section-lead reveal">Grouped by the layer they belong to. Hover a tool to see it in colour.</p>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <div key={g.title} className="panel spot reveal p-6" style={{ '--d': `${gi * 90}ms` }}>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <span className="meta">{String(g.items.length).padStart(2, '0')}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{notes[g.title]}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((name) => {
                const t = techIcons[name]
                const Icon = t?.icon
                return (
                  <li
                    key={name}
                    className="group flex h-10 items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-3 text-sm text-ink2 transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:text-ink"
                    style={{ '--c': t?.color }}
                  >
                    {Icon && (
                      <Icon
                        className="text-lg text-muted transition-colors duration-200 group-hover:text-[var(--c)]"
                        aria-hidden
                      />
                    )}
                    {name}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
