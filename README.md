# Personal Portfolio

A production-ready personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **React Three Fiber**.

## Features

- Premium dark UI with glassmorphism, gradients, magnetic buttons, and custom cursor
- Sections: Hero, About, Tech Stack, Featured Projects, GitHub Projects, Experience, Certifications, Contact
- Live GitHub integration (`atiqurrehman112`) with ISR + hourly revalidation
- Auto-generated project detail pages for featured work and GitHub repos
- LinkedIn CTA (`https://www.linkedin.com/in/atiq261/`) with locally maintained experience/education data
- SEO: metadata, Open Graph image, sitemap, robots, JSON-LD
- Accessible, responsive, and Vercel-ready

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO |
| `GITHUB_TOKEN` | Optional — raises GitHub API rate limits |
| `REVALIDATION_SECRET` | Protects manual `/api/revalidate` calls |
| `CRON_SECRET` | Used by Vercel Cron (`Authorization: Bearer …`) |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional Formspree/Web3Forms endpoint |

## Content maintenance

| File | What to edit |
|------|----------------|
| `src/data/site-config.ts` | Name, email, LinkedIn, nav, socials |
| `src/data/featured-projects.ts` | Curated case studies |
| `src/data/experience.ts` | Work history (mirror LinkedIn) |
| `src/data/education.ts` | Education |
| `src/data/certifications.ts` | Credentials |
| `src/data/tech-stack.ts` | Skills |

GitHub profile name, bio, and avatar are fetched automatically.

## GitHub refresh

- Repos are cached with `revalidate: 3600` (1 hour)
- Vercel Cron hits `/api/revalidate?tag=github` hourly
- Manual: `GET /api/revalidate?secret=YOUR_SECRET&tag=github`

## Deploy on Vercel

1. Push this repo to GitHub
2. Import the project in Vercel
3. Set env vars above
4. Deploy

## Scripts

```bash
npm run dev      # development
npm run build    # production build
npm run start    # start production server
npm run lint     # eslint
```
