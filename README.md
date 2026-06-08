# SOULY — Valorant Setup Tour

A static landing page showcasing the gaming setup of **SOULY**, an Immortal Valorant player with 5,000+ hours.

## Stack

- **Next.js 16** — static export (`output: 'export'`)
- **TypeScript**
- **Tailwind CSS** — custom Valorant-themed design tokens
- **Framer Motion** — all animations (parallax, stagger, whileInView, scroll-linked)
- **Higgsfield AI** — AI-generated gallery photos

## Sections

| Section | Description |
|---|---|
| Hero | Full-viewport parallax with player name and stats |
| Gear | 5 gear cards — monitor, keyboard, mouse, headset, PC |
| Setup | AI-generated photo gallery (Higgsfield) |
| Specs | Full spec table — peripherals, system, furniture |
| Follow | Social links and CTA |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static output is exported to `/out` — ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc.).
