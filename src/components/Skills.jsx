import { skillGroups } from '../data/profile'
import { techIcons } from '../data/techIcons'
import Lettering from './Lettering'

const notes = {
  Frontend: 'What people see and click',
  Backend: 'APIs, validation and logic',
  Databases: 'Where the data lives',
  'Tools and workflow': 'How I work with a team',
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title reveal">
        <Lettering text="Skills" />
      </h2>
      <p className="section-lead reveal">Grouped by the layer they belong to.</p>

      <div className="mt-12 md:mt-16">
        {skillGroups.map((g) => (
          <div key={g.title} className="skill-row reveal grid gap-5 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10">
            <div>
              <h3 className="overflow-hidden pb-1 text-3xl font-semibold tracking-[-0.03em] md:text-5xl">
                <Lettering text={g.title} />
              </h3>
              <p className="mt-1 text-muted">{notes[g.title]}</p>
            </div>
            <ul className="flex flex-wrap content-center gap-x-8 gap-y-4">
              {g.items.map((name, i) => {
                const { icon: Icon, color } = techIcons[name] ?? {}
                return (
                  <li key={name} className="flex items-center gap-2.5 text-lg" style={{ '--c': color, '--i': i }}>
                    {Icon && <Icon className="text-2xl" aria-hidden />}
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
