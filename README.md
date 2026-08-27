# Believers Faith Christian Academy — Website

New institutional website for BFCA, a Pre-K–12 Christian school in
Lauderhill, FL. Built with Next.js 15 (App Router), Tailwind CSS v4, and
the `motion` library for scroll-driven animation.

Design system: see [DESIGN.md](./DESIGN.md).

## Stack

- Next.js 15 (App Router, static export)
- Tailwind CSS v4
- `motion` (motion.dev) for scroll reveals and micro-interactions
- Fraunces + Work Sans + JetBrains Mono (`next/font/google`)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy (GitHub Pages)

```bash
npm run deploy
```

Builds a static export (`next build` with `output: "export"`) and pushes
it to the `gh-pages` branch. Live at:
https://heliodcf.github.io/bfca-site/

## Status

Homepage is complete (hero, mission, academics, testimonial, admissions,
footer). Internal pages (About, Academics detail, Admissions, Campuses,
Calendar, Contact, Policies) are not built yet — nav/footer links to them
exist but the routes 404 until built.
