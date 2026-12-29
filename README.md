# Abhishek Kumar Yadav - Portfolio

> Personal portfolio for my work in software development, competitive programming, and open source.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)

## About

This responsive portfolio brings together my projects, skills, experience, open-source work, education, and coding profiles. It also includes live platform statistics and a contact form.

## Features

- Responsive, single-page layout with section navigation
- Project cards with detailed project modals
- Skills, experience, achievements, and education sections
- Live coding-profile statistics for LeetCode, Codeforces, CodeChef, and GeeksforGeeks
- Open-source project highlights and GitHub repositories
- Resume link and contact form with EmailJS
- Server-side stats API with cached platform data

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React, Vite, Tailwind CSS |
| Server | Express, TypeScript, `tsx` |
| Icons | Lucide React |
| Contact form | EmailJS |

## Run locally

### Requirements

- Node.js
- npm (or Bun)

### Install and start

```bash
git clone https://github.com/Abhiraj2406/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local address printed in the terminal. The development command starts the Express server and Vite together.

With Bun, install dependencies with `bun install`, then run `bun run dev`.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm start` | Starts the server |
| `npm run preview` | Previews the Vite production build |
| `npm run lint` | Runs the TypeScript check |

## Email configuration

The contact form uses EmailJS. It has default configuration values in `src/services/emailService.js`. To use your own EmailJS account, add these optional variables to a local `.env` file:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Project structure

```text
.
├── public/                 # Static assets
├── src/
│   ├── components/         # Portfolio sections and modals
│   ├── data/               # Profile, projects, skills, and experience
│   ├── hooks/              # Shared React hooks
│   ├── services/           # Email and coding-profile API clients
│   ├── styles/             # Global styles and Tailwind theme
│   ├── App.jsx
│   └── main.jsx
├── server.ts               # Express server and stats API
├── package.json
└── vite.config.ts
```

## Customize

- Edit personal details and coding-profile links in `src/data/profiles.js`.
- Update project entries in `src/data/projects.js`.
- Update skills in `src/data/skills.js`.
- Update experience and achievements in `src/data/experience.js`.
- Replace the profile image and update the resume URL in `src/data/profiles.js`.

## Connect

- [GitHub](https://github.com/Abhiraj2406)
- [LinkedIn](https://www.linkedin.com/in/abhishekyadav-iet/)
- [Email](mailto:abhisheky2006mrj@gmail.com)

---

Made by **Abhishek Kumar Yadav**.
