import { useEffect, useRef, useState } from 'react'
import { HiDownload, HiChevronDown } from 'react-icons/hi'
import { profile } from '../data/profile'

// Button that lets the visitor choose the English or the French CV.
export default function CvMenu({ label = 'Download CV', className = 'btn-ghost', align = 'left' }) {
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
        <HiDownload /> {label}
        <HiChevronDown className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul
          role="menu"
          className={`absolute z-50 mt-2 w-48 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {profile.cvs.map((cv) => (
            <li key={cv.code} role="none">
              <a
                role="menuitem"
                href={cv.file}
                download
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-accent"
              >
                {cv.label}
                <span className="text-xs text-slate-500">{cv.code} · PDF</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
