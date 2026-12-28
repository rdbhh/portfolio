import { logo } from '../logo'

export default function Logo({ className }) {
  return (
    <svg viewBox={logo.viewBox.join(' ')} className={className} aria-hidden="true">
      <path d={logo.body} fillRule="evenodd" className="fill-accent" />
      <path d={logo.slash} className="fill-ink" />
    </svg>
  )
}
