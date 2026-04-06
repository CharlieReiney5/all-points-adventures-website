# All Point Adventures

> Expert-guided Kilimanjaro summits, Tanzania safaris, and local backpacking adventures from Charlotte, NC.

[![Astro](https://img.shields.io/badge/Astro-6.1-blueviolet?logo=astro)](https://astro.build)
[![License](https://img.shields.io/badge/License-Private-lightgrey)]()

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Astro 6](https://astro.build) (Static Site Generation) |
| Language | TypeScript / JavaScript |
| Styling | Vanilla CSS (custom design system) |
| Content | Markdown via [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) |
| Package Manager | [pnpm](https://pnpm.io) |

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server (http://localhost:4321)
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
src/
├── assets/           # Images (auto-optimized by Astro)
├── components/       # Reusable UI components
├── content/trips/    # Trip listings as Markdown files
├── layouts/          # Base page layout (header, footer)
├── pages/            # Route-based pages
│   ├── index.astro       → /
│   ├── about.astro       → /about
│   ├── gallery.astro     → /gallery
│   ├── contact.astro     → /contact
│   └── trips/
│       ├── index.astro   → /trips
│       └── [slug].astro  → /trips/:slug
└── styles/           # Global design tokens & CSS
```

## Content Management

Trips are managed as Markdown files in `src/content/trips/`. Adding a new `.md` file automatically generates a trip card and detail page — no code changes required.

See **[READMEFORDUMMIES.md](./READMEFORDUMMIES.md)** for a complete beginner-friendly guide to editing content, managing images, and publishing the site.

## Team

- **Jeremy Early** — Founder & Lead Guide
- **Charlie Reiney** — Assistant Guide & CTO
- **Ernest Philemon Mmbaga** — Tanzania In-Country Coordinator
