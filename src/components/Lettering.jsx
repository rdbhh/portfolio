import { letters } from '../letters'

const GAP = 22
const SPACE = 112

// Text drawn in the logo's lettering (letters.js).
// A character without a drawing makes the whole text fall back to the normal font.
export default function Lettering({ text, className = '' }) {
  if ([...text].some((c) => c !== ' ' && !letters[c])) return <span className={className}>{text}</span>

  let x = 0
  const parts = []
  for (const c of text) {
    if (c === ' ') x += SPACE - GAP
    else {
      parts.push({ ...letters[c], x })
      x += letters[c].w + GAP
    }
  }
  const width = x - GAP
  const deep = /[gjpqy]/.test(text)

  return (
    <span className={`lettering ${className}`}>
      <span className="sr-only">{text}</span>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${width} ${deep ? 308 : 241}`}
        style={{ '--w': width / 240, '--deep': deep ? 308 / 240 : 241 / 240 }}
      >
        {parts.map((p, i) => (
          <g key={i} transform={`translate(${p.x} 0)`}>
            <g style={{ '--i': i }}>
              {p.d && <path d={p.d} fill="none" stroke="currentColor" strokeWidth="26" />}
              {p.f && <path d={p.f} fill="currentColor" />}
            </g>
          </g>
        ))}
      </svg>
    </span>
  )
}
