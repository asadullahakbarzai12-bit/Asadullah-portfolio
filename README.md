# Asadullah Akbarzai — Portfolio

Personal portfolio website for **Asadullah Akbarzai**, a Full Stack Web Developer based in Khost, Afghanistan.

**Live site:** https://asadullah-portfolio-1xok.netlify.app/

## About

The site presents Asadullah's skills, services, projects, education, CV and contact details. It includes dark/light mode, a printable CV page (`#cv`), a small portfolio assistant widget, and a Supabase-backed contact form.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Supabase (contact messages)
- Three.js (hero background scene, loaded lazily)
- Lucide icons
- Deployed on Netlify

## Run locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Environment variables

The contact form needs these variables (see `.env.example`):

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

On Netlify, add them under **Site configuration → Environment variables**, then redeploy. Without them the portfolio still loads, and the contact form asks visitors to email directly.

## Editing content

Most personal information, skills, services, projects, education and social links live in:

```text
src/data/portfolio.ts
```

Project cards show **Live Demo** / **GitHub** buttons only when `liveUrl` / `githubUrl` contain a real URL. Leave them empty (`''`) until a public link exists.

## Deployment

The production site is deployed on Netlify from this repository. Pushing to the `main` branch should trigger a new Netlify deploy when the site is connected to GitHub.

Build settings:

- Build command: `npm run build`
- Publish directory: `dist`

## Contact

- GitHub: https://github.com/asadullahakbarzai12-bit
- LinkedIn: https://www.linkedin.com/in/asadullah-akbarzai-a43b8237a
- Website: https://asadullah-portfolio-1xok.netlify.app/
