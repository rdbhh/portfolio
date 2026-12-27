import { letters, tag } from '../letters'

const GAP = 22
const SPACE = 112

// Text drawn in the logo's lettering (letters.js). `code` writes it as a tag: <Projects/>.
// A character without a drawing makes the whole text fall back to the normal font.
export default function Lettering({ text, code = false, className = '' }) {
  if ([...text].some((c) => c !== ' ' && !letters[c])) return <span className={className}>{text}</span>

  let x = 0
  const parts = []
  const add = (glyph, cls, gap = GAP) => {
    parts.push({ ...glyph, cls, x })
    x += glyph.w + gap
  }
  if (code) add({ w: tag.open.w, f: tag.open.d }, 'lt-open')
  for (const c of text) c === ' ' ? (x += SPACE - GAP) : add(letters[c], 'lt-letter')
  if (code) {
    x += GAP
    add({ w: tag.slash.w, f: tag.slash.d }, 'lt-slash', 6)
    add({ w: tag.close.w, f: tag.close.d }, 'lt-close')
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
            <g className={p.cls} style={{ '--i': i }}>
              {p.d && <path d={p.d} fill="none" stroke="currentColor" strokeWidth="26" />}
              {p.f && <path d={p.f} fill="currentColor" />}
            </g>
          </g>
        ))}
      </svg>
    </span>
  )
}
