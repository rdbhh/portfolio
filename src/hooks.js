import { useEffect, useState } from 'react'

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

// Types and erases a list of words, one after the other.
export function useTyped(words, { type = 80, erase = 40, hold = 1500 } = {}) {
  const [text, setText] = useState(words[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    let n = 0
    let deleting = false
    let timer
    const tick = () => {
      const word = words[i]
      n += deleting ? -1 : 1
      setText(word.slice(0, n))
      let delay = deleting ? erase : type
      if (!deleting && n === word.length) {
        deleting = true
        delay = hold
      } else if (deleting && n === 0) {
        deleting = false
        i = (i + 1) % words.length
        delay = 350
      }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, hold)
    return () => clearTimeout(timer)
  }, [words, type, erase, hold])

  return text
}
