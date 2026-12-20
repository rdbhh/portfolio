import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaPython,
  FaGithub,
  FaJira,
  FaSyncAlt,
} from 'react-icons/fa'
import { SiTailwindcss, SiVite, SiLaravel, SiMysql, SiMongodb } from 'react-icons/si'
import { skillGroups } from '../data/profile'

const icons = {
  HTML: [FaHtml5, '#e34f26'],
  CSS: [FaCss3Alt, '#1572b6'],
  JavaScript: [FaJs, '#f7df1e'],
  React: [FaReact, '#61dafb'],
  'Tailwind CSS': [SiTailwindcss, '#38bdf8'],
  Bootstrap: [FaBootstrap, '#a78bfa'],
  Vite: [SiVite, '#a78bfa'],
  PHP: [FaPhp, '#a5b0e8'],
  Laravel: [SiLaravel, '#ff2d20'],
  Python: [FaPython, '#5fa2dd'],
  MySQL: [SiMysql, '#5fa8d3'],
  MongoDB: [SiMongodb, '#47a248'],
  'Git and GitHub': [FaGithub, '#e2e8f0'],
  Jira: [FaJira, '#2684ff'],
  Scrum: [FaSyncAlt, '#a0c4ff'],
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-eyebrow reveal">Toolbox</p>
      <h2 className="section-title reveal">Skills</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title} className="panel reveal p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">{g.title}</h3>
            <ul className="flex flex-wrap gap-3">
              {g.items.map((name) => {
                const [Icon, color] = icons[name] || []
                return (
                  <li
                    key={name}
                    className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-600"
                  >
                    {Icon && <Icon className="text-xl" style={{ color }} aria-hidden />}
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
