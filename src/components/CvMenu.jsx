import { useEffect, useRef, useState } from 'react'
import { HiArrowDownTray, HiChevronDown } from 'react-icons/hi2'
import { profile } from '../data/profile'

// Button that lets the visitor choose the English or the French CV.
export default function CvMenu({ label = 'Download CV', className = 'btn-ghost', align = 'left', menuClassName = '' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [])

  return (
    <div ref={ref} className="relative inline-block">
      <button type="button" className={className} onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open}>
        <HiArrowDownTray aria-hidden /> {label}
        <HiChevronDown aria-hidden className={`text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          role="menu"
          className={`absolute z-50 mt-2 w-52 rounded-xl border border-line bg-card p-1 shadow-float ${align === 'right' ? 'right-0' : 'left-0'} ${menuClassName}`}
        >
          {profile.cvs.map((cv) => (
            <li key={cv.code} role="none">
              <a
                role="menuitem"
                href={cv.file}
                download
                onClick={() => setOpen(false)}
                className="flex h-10 items-center justify-between rounded-lg px-3 text-sm text-ink transition-colors duration-150 hover:bg-raised"
              >
                {cv.label}
                <span className="meta">{cv.code} PDF</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
