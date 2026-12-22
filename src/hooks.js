import { useEffect, useRef, useState } from 'react'

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Adds the "in" class to every .reveal element when it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Feeds the pointer position to .spot cards (glowing border) and the hero glow.
export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest?.('.spot')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      const hero = document.getElementById('top')
      if (hero) {
        const r = hero.getBoundingClientRect()
        hero.style.setProperty('--hx', `${e.clientX - r.left}px`)
        hero.style.setProperty('--hy', `${e.clientY - r.top}px`)
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

// Types each word, waits, deletes it, then moves to the next one.
export function useTyped(words, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [state, setState] = useState({ i: 0, text: reducedMotion() ? words[0] : '', deleting: false })

  useEffect(() => {
    if (reducedMotion()) return
    const word = words[state.i % words.length]
    let delay = state.deleting ? erase : type
    if (!state.deleting && state.text === word) delay = hold
    if (state.deleting && state.text === '') delay = 250

    const t = setTimeout(() => {
      setState((s) => {
        const w = words[s.i % words.length]
        if (!s.deleting && s.text === w) return { ...s, deleting: true }
        if (s.deleting && s.text === '') return { i: s.i + 1, text: '', deleting: false }
        const text = s.deleting ? w.slice(0, s.text.length - 1) : w.slice(0, s.text.length + 1)
        return { ...s, text }
      })
    }, delay)
    return () => clearTimeout(t)
  }, [state, words, type, erase, hold])

  return state.text
}

// True once the element has scrolled into view.
export function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return [ref, inView]
}

// Counts from 0 to `to` once `start` is true.
export function useCountUp(to, start, duration = 1200) {
  const [value, setValue] = useState(reducedMotion() ? to : 0)
  useEffect(() => {
    if (!start || reducedMotion()) return
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, start, duration])
  return value
}

// 0 to 1: how far the page has been scrolled.
export function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return p
}
