// Everything you may want to edit lives in this file.

export const profile = {
  name: 'Reda Bouich',
  firstName: 'Reda',
  role: 'Fullstack Developer',
  roles: ['Fullstack Developer', 'React Developer', 'Laravel Developer'],
  tagline:
    'Junior fullstack developer. I build complete web apps, from the React interface to the Laravel API and the MySQL database behind it, and I\'m ready to join a team and ship real features.',
  // Formspree form ID, e.g. 'xyzabcde' (from https://formspree.io/f/xyzabcde). Leave empty to use the email-app fallback.
  formspreeId: 'mwlbrooe',
  availability: 'Open to junior developer roles',
  cvs: [
    { label: 'English', code: 'EN', file: '/cv/CV_Reda_Bouich_EN.pdf' },
    { label: 'Français', code: 'FR', file: '/cv/CV_Reda_Bouich_FR.pdf' },
  ],
  links: {
    email: 'redabouich1999@gmail.com',
    whatsapp: 'https://wa.me/212708053614',
    instagram: 'https://www.instagram.com/rdbh._/',
    // Add yours and the buttons appear automatically:
    github: 'https://github.com/rdbhh',
    linkedin: 'https://www.linkedin.com/in/rbouich/',
  },
}

export const about = [
  "I'm a fullstack developer who likes understanding how every layer of an app fits together: what the user clicks, how the API answers, and how the data is stored.",
  'I study with React, Laravel, MySQL and MongoDB, and I learn fastest by building real projects. CarFinder is my biggest one so far: a car catalogue with filters, favorites and an admin panel.',
  "I'm curious, I like clear code, and I enjoy a good joke while solving a hard problem. I'm looking for a junior developer job where I can learn from a team and ship real features.",
]

export const stats = [
  { value: '3', label: 'Layers connected', hint: 'React, Laravel, MySQL' },
  { value: '32', label: 'Cars in CarFinder', hint: '8 brands' },
  { value: '1', label: 'Full admin panel', hint: 'CRUD and uploads' },
]

// "My path so far" in the About section, newest first. Edit freely.
export const journey = [
  { when: 'Now', title: 'Looking for a junior developer job', where: 'React, Laravel and MySQL' },
  { when: 'Sept 2025 to Dec 2026', title: 'Contact center agent', where: 'MCC, talking with customers every day' },
  { when: 'Apr to May 2025', title: 'Fullstack intern', where: 'Ministry of Justice' },
  { when: 'Diploma expected July 2027', title: 'DTS in Digital Development, Fullstack', where: 'OFPPT ISTA Hay Riyad' },
]

export const projects = [
  {
    title: 'CarFinder',
    featured: true,
    summary:
      'A car catalogue where you browse brands, filter and sort cars, open a detail page with specs and a price range, and save favorites. An admin panel lets you add, edit and delete cars with photo upload.',
    highlights: [
      'REST API in Laravel 12 with validation, filters and sorting done on the server',
      'React 19 front end with URL-based filters, skeleton loaders and a favorites page',
      'MySQL database with migrations and seeders, plus a protected admin area',
    ],
    tags: ['React', 'Vite', 'Laravel', 'MySQL', 'REST API'],
    layers: ['React', 'Laravel API', 'MySQL'],
    images: [
      '/projects/carfinder-home.png',
      '/projects/carfinder-detail.png',
      '/projects/carfinder-browse.png',
      '/projects/carfinder-admin.png',
    ],
    github: 'https://github.com/rdbhh/carfinder',
    live: '',
  },
  {
    title: 'WeatherOS',
    summary:
      'A weather app where you search any city and see the weather now, the next 24 hours and the week, with UV, air quality and sunrise. The background changes with the real sky: sun, stars, rain or a storm. Favorite cities are saved in MySQL.',
    highlights: [
      'Laravel 12 API that turns Open-Meteo data into clean JSON, with 14 feature tests',
      'React 19 front end with city suggestions, keyboard navigation and a weather-reactive design',
      'MySQL favorites table, and GitHub Actions running the build and tests on every push',
    ],
    tags: ['React', 'Laravel', 'MySQL', 'REST API', 'GitHub Actions'],
    layers: ['React', 'Laravel API', 'MySQL', 'Open-Meteo'],
    images: [
      '/projects/weatheros-night.png',
      '/projects/weatheros-rain.png',
      '/projects/weatheros-sunny.png',
      '/projects/weatheros-cloudy.png',
    ],
    github: 'https://github.com/rdbhh/weatheros',
    live: '',
  },
  {
    title: 'Dossier',
    summary:
      'A job application tracker where every stage is a folder. Drag a card from Applied to Interview and it is saved, and the app tells you which companies to follow up with after a week.',
    highlights: [
      'Express 5 API with Mongoose validation and 6 API tests',
      'React 19 board with drag and drop that puts the card back if saving fails',
      'MongoDB collection for the jobs',
    ],
    tags: ['React', 'Express', 'MongoDB', 'REST API'],
    layers: ['React', 'Express API', 'MongoDB'],
    images: ['/projects/dossier-board.png', '/projects/dossier-add.png'],
    github: 'https://github.com/rdbhh/job-tracker',
    live: '',
  },
  {
    title: 'This Portfolio',
    summary:
      'The site you are looking at: a dark single-page portfolio with a typing hero, pointer spotlights, an animated request trace, a CV picker and a working contact form.',
    highlights: [
      'Built with React, Vite and Tailwind CSS, fully responsive and keyboard friendly',
      'English and French CV picker, so a recruiter downloads the right one',
      'Contact form that sends real emails through Formspree, with a spam trap',
    ],
    tags: ['React', 'Tailwind CSS', 'Vite'],
    layers: ['React', 'Tailwind CSS', 'Formspree'],
    images: ['/projects/portfolio-hero.png', '/projects/portfolio-skills.png', '/projects/portfolio-contact.png'],
    github: 'https://github.com/rdbhh/portfolio',
    live: '',
  },
]

// Shown under the projects. Leave empty to hide it.
export const nextProject = 'Next up: a quiz app with React and Laravel.'

export const skillGroups = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite'] },
  { title: 'Backend', items: ['PHP', 'Laravel', 'Python'] },
  { title: 'Databases', items: ['MySQL', 'MongoDB'] },
  { title: 'Tools and workflow', items: ['Git and GitHub', 'Jira', 'Scrum'] },
]
