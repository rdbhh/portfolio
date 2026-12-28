<h1 align="center">Reda Bouich, fullstack developer portfolio</h1>

<p align="center">
  A dark, animated single-page portfolio that shows my projects, how I build them and how to reach me.
</p>

<p align="center">
  <a href="https://reda-bouich.vercel.app/"><strong>See it live</strong></a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React_18-0b1222?style=for-the-badge&logo=react&logoColor=61dafb" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite_6-0b1222?style=for-the-badge&logo=vite&logoColor=a78bfa" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-0b1222?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" />
  <img alt="Formspree" src="https://img.shields.io/badge/Formspree-0b1222?style=for-the-badge&logo=formspree&logoColor=22c55e" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/screenshots/hero.png" />
    <img src="docs/screenshots/hero.webp" alt="The portfolio hero: the name Reda Bouich drops in as a code tag, then turns into a giant RB logo next to a portrait" width="100%" />
  </picture>
</p>

## What's on the page

- **Hero** where my name drops in written as code, then turns into my RB logo behind a portrait cutout. The logo shrinks into the top bar on scroll
- **Projects**: CarFinder and WeatherOS (React, Laravel, MySQL) and Dossier (React, Express, MongoDB), with screenshots, links to the code and CarFinder numbers that count up
- **How I build**: a real WeatherOS request traced step by step from React, over HTTP and Laravel, down to MySQL, with the JSON answer typing out
- **Skills** grouped by layer, plus a scrolling strip of every tool in its brand colour
- **About** with a timeline of my path so far
- **Contact form** that sends messages through Formspree, and a CV download in English or French

## Screenshots

| Projects | How I build |
| --- | --- |
| ![Projects section with CarFinder featured](docs/screenshots/projects.png) | ![An animated request trace from React to MySQL](docs/screenshots/request-trace.png) |

| Skills | About |
| --- | --- |
| ![Skills grouped by layer](docs/screenshots/skills.png) | ![About me with a timeline](docs/screenshots/about.png) |

| Contact | On a phone |
| --- | --- |
| ![Contact form and links](docs/screenshots/contact.png) | ![Three phone screens of the portfolio](docs/screenshots/phone.png) |

## Details I cared about

- Every card lights up its border where the mouse is
- The menu underlines the section you are reading, and a thin bar shows how far you have scrolled
- Sections fade in as they scroll into view
- Visitors who turn off animations in their system settings get a still version
- Works from a 390 px phone up to a wide desktop screen, with no sideways scrolling
- Keyboard friendly, with visible focus on every link and button

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/rdbhh/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

```bash
npm run build     # production build in dist/
npm run preview   # serve that build locally
npm run lint      # check the code with ESLint
```

## Change the content

All the text lives in **`src/data/profile.js`**: name, links, the about paragraphs, stats, the "My path so far" timeline, projects and skills. Project screenshots go in `public/projects/` and the CVs in `public/cv/`.

The contact form uses the Formspree ID in `profile.formspreeId`. If it is left empty, the form opens the visitor's email app instead.

## Project structure

```
src/
  components/   Navbar, Hero, TechMarquee, Projects, RequestTrace, Skills, About, Contact, CvMenu
  data/         profile.js (all the content) and techIcons.js (icons and brand colours)
  hooks.js      scroll reveal, pointer spotlight, typing effect, count up, scroll progress
  logo.js       the RB logo, drawn once for the top bar and the hero
  nameIntro.js  the opening: name to logo
  index.css     colours, fonts and every animation
public/
  projects/     project screenshots
  cv/           CV_Reda_Bouich_EN.pdf, CV_Reda_Bouich_FR.pdf
```

## My other projects

- [CarFinder](https://github.com/rdbhh/carfinder): car catalogue with filters, favorites and an admin panel (React, Laravel, MySQL)
- [WeatherOS](https://github.com/rdbhh/weatheros): weather app whose design follows the real sky (React, Laravel, MySQL, Open-Meteo)
- [Dossier](https://github.com/rdbhh/job-tracker): job application tracker with drag and drop (React, Express, MongoDB)

## Contact

I'm looking for a junior developer job. Email me at reda.bouich.01@gmail.com or find me on [LinkedIn](https://www.linkedin.com/in/rbouich/).
