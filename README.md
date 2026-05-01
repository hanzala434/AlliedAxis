# AlliedAxis — Software House Marketing Site

A production-ready marketing site template for a software house, built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Utilities | clsx + tailwind-merge |
| Linting | ESLint (Next.js config) |

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles & Tailwind import
│   ├── layout.tsx           # Root layout (Header + Footer)
│   └── page.tsx             # Home page — composes all sections
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Sticky nav with mobile hamburger menu
│   │   └── Footer.tsx       # Footer with links and social icons
│   │
│   ├── sections/
│   │   ├── Hero.tsx         # Full-width hero with gradient background
│   │   ├── Services.tsx     # Service cards grid
│   │   ├── Portfolio.tsx    # Project showcase with tags
│   │   ├── About.tsx        # Company story + stats grid
│   │   ├── Testimonials.tsx # Client quotes
│   │   ├── CtaBanner.tsx    # Mid-page call-to-action banner
│   │   └── Contact.tsx      # Contact form + info
│   │
│   └── ui/
│       ├── Button.tsx       # Polymorphic button (variant + size)
│       ├── Card.tsx         # Bordered, shadowed card container
│       ├── Badge.tsx        # Pill badge for tags
│       └── SectionHeader.tsx # Eyebrow + title + description block
│
├── lib/
│   ├── data.ts              # Static content (nav, services, projects, etc.)
│   └── utils.ts             # cn(), slugify(), truncate()
│
└── types/
    └── index.ts             # Shared TypeScript interfaces and types
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building for Production

```bash
npm run build
npm start
```

---

## Customising Content

All site content lives in **`src/lib/data.ts`** — edit the exported arrays to change navigation, services, projects, testimonials, and stats without touching any component files.

## Adding Pages

Create new route folders under `src/app/`, e.g. `src/app/blog/page.tsx` for a blog listing page.
