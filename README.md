# Ashpaq Khan Pathan — Portfolio

A responsive, illustrated portfolio for **Ashpaq Khan Pathan**, presenting work and learning across full-stack development, cloud technology, infrastructure and AI.

## Stack
- Next.js App Router + React + TypeScript
- Custom CSS illustration and responsive layout
- Lucide icons
- No database or environment variables required

## Run locally

Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Personalise content

Edit `content/portfolio.ts` to update profile details, education, skills, projects, certifications and social links.

Project entries are intentionally conservative: status labels distinguish work in development, prototypes, hands-on labs and project work. Replace generic GitHub profile links with exact repository URLs only after confirming each repository is public and contains the corresponding project.

## Visual direction

The hero uses original CSS/SVG-like illustration built from HTML elements and CSS shapes rather than copied artwork from another portfolio. It includes reduced-motion handling for decorative animation and responsive layouts for mobile.

## Deployment

Import this repository into Vercel and use the default Next.js build settings. No environment variables are needed.

Before publishing, verify all project links, add a downloadable CV if desired, and confirm that the public contact details are correct.
