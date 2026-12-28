// The hero's opening: the name drops in as a code tag, two carets delete it down to R and B,
// the R flips, and the letters lock into the logo.
// createNameIntro(svg, name, getLayout) returns { draw(seconds), landed, duration }.
import { logo } from './logo'

const CREAM = [244, 240, 235],
  ROSE = [213, 176, 176]

const t = 26,
  H = 240,
  s = 7,
  e = s + t,
  f = 62,
  k = t * Math.SQRT2,
  yu = 56,
  xu = 118,
  wt = 100,
  wb = 126
const P = (a) => 'M' + a.map((q) => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L') + 'Z'
export const mix = (a, b, p) => a + (b - a) * p
export const clamp = (x) => Math.max(0, Math.min(1, x))
const out = (x) => 1 - (1 - clamp(x)) ** 4
const inOut = (x) => ((x = clamp(x)), x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2)

// Logo pieces, right-hand side. The R is the same drawing mirrored.
const R_BODY = 'M7 0H62A63 63 0 0 1 62 126H33V240H7ZM33 26H62A37 37 0 0 1 62 100H33Z'
const B_BODY =
  'M7 0H62A63 63 0 0 1 102.31 111.41A70 70 0 0 1 64 240H7ZM33 26H62A37 37 0 0 1 62 100H33ZM33 126H64A44 44 0 0 1 64 214H33Z'
const y0 = wb + 9,
  lw = t * 1.13,
  x0 = e + 6,
  sl = 0.55
const LEG = [
  [x0, y0],
  [x0 + lw, y0],
  [x0 + lw + (H - y0) * sl, H],
  [x0 + (H - y0) * sl, H],
]
const LEG_W = x0 + lw + (H - y0) * sl
const mirror = (a) => a.map(([x, y]) => [-x, y])
// n points spread evenly along a line of corners
const spread = (a, n) => {
  const d = a.slice(1).map((q, i) => Math.hypot(q[0] - a[i][0], q[1] - a[i][1]))
  const all = d.reduce((x, y) => x + y)
  return Array.from({ length: n }, (_, i) => {
    let r = (all * i) / (n - 1),
      j = 0
    while (j < d.length - 1 && r > d[j]) r -= d[j++]
    const p = Math.min(r / d[j], 1)
    return [mix(a[j][0], a[j + 1][0], p), mix(a[j][1], a[j + 1][1], p)]
  })
}
// One edge of the round bowl: radius r, starting at height y on the stem
const bowl = (r, y) => [
  [e - 1, y],
  ...Array.from({ length: 33 }, (_, i) => {
    const a = (Math.PI * i) / 32
    return [f + r * Math.sin(a), 63 - r * Math.cos(a)]
  }),
  [e - 1, 126 - y],
]
const N = 41
const SHARP = [
  ...spread([[f, 0], [xu, yu], [xu + yu - wb, wb]], N),
  ...spread([[xu + yu - k - wt, wt], [xu - k, yu], [f - k + t, t]], N),
]
const ROUND = [...spread(bowl(63, 0), N), ...spread(bowl(37, 26).reverse(), N)]
// a = 0 is a sharp bracket, a = 1 is the round bowl of the R and the B: the bracket bends into the letter
const bracket = (a, g) => P(SHARP.map(([x, y], i) => [g * mix(x, ROUND[i][0], a), mix(y, ROUND[i][1], a)]))

// Small letters in the logo's language: 26 thick, round curves.
const SMALL = {
  a: [146, 'M133 83H85A72 72 0 0 0 85 227H133M133 70V240'],
  c: [140, 'M135.9 104.1A72 72 0 1 0 135.9 205.9'],
  d: [146, 'M133 83H85A72 72 0 0 0 85 227H133M133 0V240'],
  e: [170, 'M13 155H157A72 72 0 1 0 137 205'],
  h: [146, 'M13 0V240M13 143A60 60 0 0 1 133 143V240'],
  i: [26, 'M13 70V240M13 20V46'],
  o: [170, 'M13 155A72 72 0 1 1 157 155A72 72 0 1 1 13 155Z'],
  u: [146, 'M13 70V167A60 60 0 0 0 133 167M133 70V240'],
}

const GAP = 22,
  SPACE = 74,
  BR = 81

// name: two words, the first starting with R and the second with B. SMALL needs a drawing for every other letter.
export function createNameIntro(svg, name, getLayout) {
  const NS = 'http://www.w3.org/2000/svg'
  const el = (attrs) => {
    const n = document.createElementNS(NS, 'path')
    for (const a in attrs) n.setAttribute(a, attrs[a])
    svg.append(n)
    return n
  }
  svg.replaceChildren()
  const words = name.split(' ').map((w) =>
    [...w].map((c, i) => {
      if (!i) return { w: c === 'R' ? LEG_W - s : 134 - s, cap: c }
      const [w0, d] = SMALL[c] ?? [0, '']
      return { w: w0, n: el({ d, fill: 'none', stroke: `rgb(${CREAM})`, 'stroke-width': t, 'stroke-miterlimit': 8 }) }
    }),
  )
  const cream = `rgb(${CREAM})`,
    rose = `rgb(${ROSE})`
  const tint = (a, b, p) => `rgb(${a.map((c, i) => Math.round(mix(c, b[i], p)))})`
  const rBody = el({ d: R_BODY, fill: cream, 'fill-rule': 'evenodd' })
  const rLeg = el({ d: P(LEG), fill: cream })
  const bBody = el({ d: B_BODY, fill: cream, 'fill-rule': 'evenodd' })
  const lt = el({}),
    gt = el({}),
    slash = el({ d: P(mirror(LEG)), fill: rose })
  // The logo itself fades in over the landed letters, so a new shape in logo.js needs no change here.
  const mark = [el({ d: logo.body, fill: rose, 'fill-rule': 'evenodd' }), el({ d: logo.slash, fill: cream })]
  const letterNodes = [rBody, rLeg, bBody, lt, gt, slash]
  const carets = words.map(() => el({ d: 'M0 -8H10V248H0Z', fill: rose }))
  const put = (n, x, y, kx, ky = kx) =>
    n.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${kx.toFixed(4)} ${ky.toFixed(4)})`)
  const show = (n, on) => n.setAttribute('visibility', on ? 'visible' : 'hidden')

  const longest = Math.max(...words.map((w) => w.length)) - 1
  const T_CARET = 1.35,
    T_DEL = 1.95,
    STEP = 0.1,
    T_TURN = T_DEL + longest * STEP + 0.22,
    TURN = 0.8,
    T_LAND = T_TURN + TURN * 0.72,
    T_SWAP = T_LAND + 0.5
  const full = words.map((w) => w.reduce((n, l) => n + l.w + GAP, -GAP))

  function draw(T) {
    const L = getLayout() // { x, y, width, stacked, logo: { x, y, h } }
    const head = BR + GAP,
      tail = GAP + 22 + (LEG_W - x0) + 6 + BR
    const total = L.stacked ? Math.max(head + full[0], full[1] + tail) : head + full[0] + SPACE + full[1] + tail
    const K = L.width / total,
      S = L.logo.h / H,
      m = inOut((T - T_TURN) / TURN),
      kk = mix(K, S, m)
    const cx = L.logo.x + LEG_W * S // the gap between the two stems
    const pitch = 276 * K,
      line = (i) => L.y + (L.stacked ? i * pitch : 0)
    let order = 0
    const drop = (y) => -(y + H * K + 20) * (1 - out((T - order++ * 0.045) / 1.1))
    const kick = T > T_LAND ? Math.exp(-(T - T_LAND) * 8) * Math.sin((T - T_LAND) * 16) * 13 * S : 0

    // opening bracket: lands on the bowl of the flipped R
    const letters = tint(CREAM, ROSE, m),
      col = rose
    // the cream name turns rose as it becomes the logo, and the rose slash turns cream
    for (const n of [rBody, rLeg, bBody]) n.setAttribute('fill', letters)
    slash.setAttribute('fill', tint(ROSE, CREAM, m))
    lt.setAttribute('d', bracket(m, -1))
    lt.setAttribute('fill', col)
    put(lt, mix(L.x + xu * K, cx, m) - kick, mix(line(0) + 57 * K + drop(line(0)), L.logo.y, m), kk)

    let x = L.x + head * K
    words.forEach((w, wi) => {
      if (wi) x = L.stacked ? L.x : x - GAP * K + SPACE * K
      const y = line(wi)
      let end = 0
      w.forEach((l, i) => {
        const dy = drop(y),
          gone = T_DEL + (w.length - 1 - i) * STEP,
          v = i ? 1 - out((T - gone) / 0.16) : 1
        if (l.cap === 'R') {
          // flip around its own middle while it travels, so the stem ends up on the right
          const mid = (s + LEG_W) / 2,
            c = Math.cos(Math.PI * inOut((T - T_TURN) / (TURN * 0.92)))
          const X = mix(x + ((LEG_W - s) / 2) * K, cx - mid * S, m) - kick,
            Y = mix(y + dy, L.logo.y, m)
          const sx = Math.abs(c) < 0.05 ? 0.05 * (c < 0 ? -1 : 1) : c
          for (const n of [rBody, rLeg])
            n.setAttribute(
              'transform',
              `translate(${X.toFixed(2)} ${Y.toFixed(2)}) scale(${(kk * sx).toFixed(4)} ${kk.toFixed(4)}) translate(${-mid} 0)`,
            )
          show(rLeg, T < T_LAND)
        } else if (l.cap) put(bBody, mix(x - s * K, cx, m) + kick, mix(y + dy, L.logo.y, m), kk)
        else {
          put(l.n, x, y + dy, K)
          show(l.n, T < gone)
        }
        x += (l.w + GAP) * K * v
        end = x
      })
      put(carets[wi], end - GAP * K * 0.35, y, K)
      show(carets[wi], T > T_CARET && T < T_TURN && (T > T_DEL - 0.1 || (T - T_CARET) % 0.4 < 0.24))
    })

    // closing slash and bracket: the slash becomes the leg, the bracket lands on the B
    const y = line(1),
      after = x + 22 * K
    put(slash, mix(after + LEG_W * K, cx, m) - kick * 1.5, mix(y - 67 * K + drop(y), L.logo.y, m), kk)
    gt.setAttribute('d', bracket(m, 1))
    gt.setAttribute('fill', col)
    put(gt, mix(after + (LEG_W - x0 + 6 + BR - xu) * K, cx, m) + kick, mix(y + 57 * K + drop(y), L.logo.y, m), kk)

    const [vx, vy, , vh] = logo.viewBox,
      z = L.logo.h / vh
    for (const n of mark) {
      put(n, L.logo.x - vx * z, L.logo.y - vy * z, z)
      n.setAttribute('opacity', clamp((T - T_SWAP) / 0.2))
    }
    for (const n of letterNodes) if (n !== rLeg || T >= T_LAND) show(n, n !== rLeg && T < T_SWAP + 0.2)
  }
  return { draw, landed: T_LAND, duration: T_SWAP + 0.3 }
}
