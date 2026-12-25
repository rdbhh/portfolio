import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // colorhunt.co/palette/f4f0ebd5b0b03b3b5e1a1d46: indigo page, slate surfaces, cream text, rose accent.
      // Values live in index.css, so a section or card can switch them (.on-slate, .on-cream, .on-rose).
      colors: {
        page: 'rgb(var(--page) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        raised: 'rgb(var(--raised) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        ink2: 'rgb(var(--ink2) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--ink) / 0.15)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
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
        glow: '0 0 0 1px rgb(213 176 176 / 0.35), 0 10px 40px -10px rgb(213 176 176 / 0.55)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: { themes: false },
}
