import { skillGroups } from '../data/profile'
import { techIcons } from '../data/techIcons'

// An endless strip of every tool Reda uses, in its brand colour. Pauses on hover.
export default function TechMarquee() {
  const items = skillGroups.flatMap((g) => g.items)
  const row = (hidden) =>
    items.map((name) => {
      const t = techIcons[name]
      const Icon = t?.icon
      return (
        <li key={`${name}-${hidden}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-2.5 px-6 text-[15px] text-ink2">
          {Icon && <Icon className="text-xl" style={{ color: t.color }} aria-hidden />}
          {name}
        </li>
      )
    })

  return (
    <div className="relative border-y border-line bg-card/40 py-5">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track" aria-label="Technologies I use">
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </div>
  )
}
