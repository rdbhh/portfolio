import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // UI UX Pro Max "developer dark": code-dark surfaces, endpoint green, syntax blue and cyan.
      colors: {
        page: '#020617',
        card: '#0b1222',
        raised: '#121b2f',
        ink: '#f8fafc',
        ink2: '#cbd5e1',
        muted: '#94a3b8',
        line: 'rgb(148 163 184 / 0.14)',
        accent: '#22c55e',
        'accent-deep': '#16a34a',
        sky: '#38bdf8',
        syntax: '#c4b5fd',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        soft: '0 1px 0 rgb(255 255 255 / 0.04) inset',
        float: '0 24px 60px rgb(0 0 0 / 0.45)',
        glow: '0 0 0 1px rgb(34 197 94 / 0.35), 0 10px 40px -10px rgb(34 197 94 / 0.55)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: { themes: false },
}
