import { useEffect, useRef, useState } from 'react'

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Calls enter(el) each time an element scrolls into view, and leave(el) once it is well off screen,
// so entrances can play again. The 100px gap keeps the resets out of sight.
function watch(els, enter, leave, threshold) {
  if (!('IntersectionObserver' in window)) {
    els.forEach(enter)
    return
  }
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && enter(e.target)), { threshold })
  const gone = new IntersectionObserver((entries) => entries.forEach((e) => !e.isIntersecting && leave(e.target)), {
    rootMargin: '100px 0px',
  })
  els.forEach((el) => {
    seen.observe(el)
    gone.observe(el)
  })
  return () => {
    seen.disconnect()
    gone.disconnect()
  }
}

// Keeps the "in" class on .reveal elements while they are on screen.
export function useReveal() {
  useEffect(
    () =>
      watch(
        document.querySelectorAll('.reveal'),
        (el) => el.classList.add('in'),
        (el) => el.classList.remove('in'),
        0.12,
      ),
    [],
  )
}

// Feeds the pointer position to .spot cards (glowing border).
export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest?.('.spot')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

// Replays the hero entrance when the visitor scrolls back up to it, or when `run` changes (logo click).
export function useHeroReplay(ref, run) {
  const replay = useRef(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !('IntersectionObserver' in window)) return
    const entrance = () =>
      hero.getAnimations({ subtree: true }).filter((a) => ['name-drop', 'person-slide'].includes(a.animationName))
    let hidden = false // back at the first frame, waiting to play
    let onScreen = true

    const rewind = () => {
      hidden = true
      entrance().forEach((a) => {
        a.pause()
        a.currentTime = 0
      })
    }
    const play = () => {
      hidden = false
      entrance().forEach((a) => a.play())
    }

    // Rewind once the hero is fully off screen.
    const gone = new IntersectionObserver(([e]) => !e.isIntersecting && rewind())
    // Play when the hero reaches past the middle of the screen again.
    const back = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting
        if (onScreen && hidden) play()
      },
      { rootMargin: '-50% 0px 0px 0px' },
    )
    gone.observe(hero)
    back.observe(hero)

    replay.current = () => {
      rewind()
      if (onScreen) play()
    }
    return () => {
      gone.disconnect()
      back.disconnect()
    }
  }, [ref])

  useEffect(() => {
    if (run > 0) replay.current?.()
  }, [run])
}

// True while the element is on screen.
export function useInView(threshold) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => watch([ref.current], () => setInView(true), () => setInView(false), threshold), [threshold])
  return [ref, inView]
}

// Counts from 0 to `to` each time `start` turns true.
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
