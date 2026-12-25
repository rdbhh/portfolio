import { FaDatabase, FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaPhp, FaPython, FaGithub, FaJira } from 'react-icons/fa'
import { SiTailwindcss, SiVite, SiLaravel, SiMongodb } from 'react-icons/si'
import { HiArrowPath } from 'react-icons/hi2'

// Icon and brand colour for each skill name used in profile.js.
export const techIcons = {
  HTML: { icon: FaHtml5, color: '#e34f26' },
  CSS: { icon: FaCss3Alt, color: '#2965f1' },
  JavaScript: { icon: FaJs, color: '#f7df1e' },
  React: { icon: FaReact, color: '#61dafb' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38bdf8' },
  Bootstrap: { icon: FaBootstrap, color: '#8b5cf6' },
  Vite: { icon: SiVite, color: '#a78bfa' },
  PHP: { icon: FaPhp, color: '#8892bf' },
  Laravel: { icon: SiLaravel, color: '#ff2d20' },
  Python: { icon: FaPython, color: '#ffd43b' },
  MySQL: { icon: FaDatabase, color: '#4ea4d9' },
  MongoDB: { icon: SiMongodb, color: '#47a248' },
  'Git and GitHub': { icon: FaGithub, color: '#f8fafc' },
  Jira: { icon: FaJira, color: '#2684ff' },
  Scrum: { icon: HiArrowPath, color: '#d5b0b0' },
}
