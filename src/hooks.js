import { useEffect, useRef, useState } from 'react'
import { clamp, createNameIntro, mix } from './nameIntro'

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

// Plays the name-to-logo opening in the hero (nameIntro.js), and shrinks the big logo into the top bar on scroll.
// Returns { rewind, play } for useHeroReplay.
export function useNameIntro(heroRef, svgRef, name, ready) {
  const controls = useRef({ rewind() {}, play() {} })

  useEffect(() => {
    const hero = heroRef.current
    const svg = svgRef.current
    const root = document.documentElement
    const still = reducedMotion()

    // 0 at the top of the page, 1 once the logo sits in the top bar.
    const travelled = () => {
      const p = clamp(window.scrollY / (hero.offsetHeight * 0.32))
      return still ? Math.floor(p) : p * p * (3 - 2 * p)
    }
    const layout = () => {
      const W = hero.clientWidth
      const wide = W >= 1024
      const pad = wide ? W * 0.04 : W >= 768 ? 32 : 24 // same as the copy and the top bar
      const top = wide ? 108 : 80
      const room = hero.querySelector('.hero-copy').offsetTop - top - 44
      const big = wide ? Math.max(120, Math.min(room, W * 0.3)) : Math.min(W * 0.4, 260)
      const small = 20 // the logo inside the 32px box of the top bar
      const p = travelled()
      return {
        x: pad,
        y: top,
        width: W - pad * 2,
        stacked: !wide,
        logo: {
          x: mix(pad, pad + 5.4, p),
          y: window.scrollY + mix(top, 32 - small / 2, p),
          h: mix(big, small, p),
        },
      }
    }

    const intro = createNameIntro(svg, name, layout)
    let time = still ? intro.duration : 0
    let raf = 0
    const draw = () => {
      const p = travelled()
      const landed = time >= intro.landed
      intro.draw(time)
      svg.style.zIndex = landed && p > 0.01 ? 4 : '' // above the portrait while it travels
      svg.style.visibility = landed && p === 1 ? 'hidden' : ''
      root.style.setProperty('--docked', p)
      root.classList.toggle('logo-docked', p === 1)
      root.classList.toggle('name-in-bar', (landed && p < 0.04) || p > 0.93)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const rewind = () => {
      if (still) return
      stop()
      time = 0
      draw()
    }
    const play = () => {
      if (still || raf) return
      let last = performance.now()
      const tick = (now) => {
        time = Math.min(time + clamp((now - last) / 50) * 0.05, intro.duration)
        last = now
        draw()
        raf = time < intro.duration ? requestAnimationFrame(tick) : 0
      }
      raf = requestAnimationFrame(tick)
    }

    controls.current = { rewind, play }
    draw()
    if (ready) play()
    window.addEventListener('scroll', draw, { passive: true })
    window.addEventListener('resize', draw)
    return () => {
      stop()
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', draw)
    }
  }, [heroRef, svgRef, name, ready])

  return controls
}

// Replays the hero entrance when the visitor scrolls back up to it, or when `run` changes (logo click).
export function useHeroReplay(ref, run, intro) {
  const replay = useRef(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !('IntersectionObserver' in window)) return
    const entrance = () =>
      hero.getAnimations({ subtree: true }).filter((a) => a.animationName === 'person-slide')
    let hidden = false // back at the first frame, waiting to play
    let onScreen = true

    const rewind = () => {
      hidden = true
      entrance().forEach((a) => {
        a.pause()
        a.currentTime = 0
      })
      intro.current.rewind()
    }
    const play = () => {
      hidden = false
      entrance().forEach((a) => a.play())
      intro.current.play()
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
  }, [ref, intro])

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
