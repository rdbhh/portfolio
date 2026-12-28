import { Fragment } from 'react'
import { letters } from '../letters'

const GAP = 22

function Word({ text }) {
  let x = -GAP
  const glyphs = [...text].map((c) => {
    const glyph = { ...letters[c], x: x + GAP }
    x = glyph.x + glyph.w
    return glyph
  })
  return (
    <svg viewBox={`0 0 ${x} 310`} style={{ '--w': x }}>
      {glyphs.map(({ d, f, x }, i) => (
        <g key={i} transform={`translate(${x} 0)`}>
          {d && <path d={d} fill="none" stroke="currentColor" strokeWidth="26" />}
          {f && <path d={f} fill="currentColor" />}
        </g>
      ))}
    </svg>
  )
}

// Text drawn in the logo's lettering (letters.js). It takes its size and color from the text around it.
// A character without a drawing makes the whole text fall back to the normal font.
export default function Lettering({ text }) {
  const words = text.split(' ')
  if ([...words.join('')].some((c) => !letters[c])) return <span>{text}</span>
  return (
    <span className="lettering">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <Word text={word} />
          </Fragment>
        ))}
      </span>
    </span>
  )
}
