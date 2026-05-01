# AlliedAxis — Marketing site

A marketing website for **AlliedAxis** (web, ecommerce, AI engineering). The UI is largely driven by a **Webflow-exported stylesheet** (`public/css/AlliedAxis.css`), with **Next.js** providing routing, components, API routes, and incremental UX/styling in `src/app/globals.css`.

---

## Tech stack

| Layer | Technology |
|--------|------------|
| Framework | **Next.js 16** (App Router) |
| UI | **React 19** |
| Language | **TypeScript** |
| Styling | **Tailwind CSS v4** (via `globals.css`) + **legacy Webflow CSS** (`AlliedAxis.css`) |
| Fonts | **Inter** + **Geist Mono** (Next.js `next/font`) |
| Animation | **GSAP** + **ScrollTrigger**, **SplitType** (text splits), **Lenis** (smooth scroll) |
| Icons / motion | **lottie-react** (header menu animation) |
| Email | **Nodemailer** (contact form submissions) |
| AI (optional) | **Google Gemini** (`generateContent` API) for chat |
| Utilities | `clsx`, `tailwind-merge` |
| Linting | ESLint with `eslint-config-next` |

---

## What’s implemented

### Pages & routing

- **`/`** — Home: hero, features, services, testimonials, pricing (“How we deliver solutions”), FAQ, CTA (“Let’s talk”) with inline chat-style preview.
- **`/contact`** — Contact hero, map embed + location copy, and contact form.

> Nav may reference other paths (e.g. Services / About) depending on `Header.tsx`; add matching routes under `src/app/` if those pages are required.

### Layout & global UI

- **Root layout** (`src/app/layout.tsx`): fonts, `LenisProvider`, global `ChatWidget`, link to Webflow CSS.
- **Header**: sticky behavior, mobile full-screen drawer, hamburger (Lottie or CSS fallback), brand-aligned mobile styling in `globals.css`.
- **Footer**: site links and copyright.

### Chat & CTA

- **`LetsTalkChatbox`** (`src/components/sections/LetsTalkChatbox.tsx`): CTA section chat UI; submitting text can open the floating widget and **prefill** the widget input (no auto-send from that flow).
- **`ChatWidget`** (`src/components/chat/ChatWidget.tsx`): fixed bottom-right FAB; panel above the button; Lucide-style message + chevron toggle; can call the chat API when configured.

### APIs

- **`POST /api/contact`** — Validates name, email, message; sends mail via SMTP when `SMTP_*` env vars are set; in development without SMTP may return a stub success (see route implementation).
- **`POST /api/chat`** — Proxies to Gemini using `GEMINI_API_KEY` (and optional `GEMINI_MODEL`); uses a scoped system prompt under `src/lib/chat/`.

### Assets

- Static images and Webflow-relative assets live under **`public/`** (e.g. `public/images/`, `public/css/AlliedAxis.css`).

---

## Project structure (high level)

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, Lenis, ChatWidget
│   ├── page.tsx            # Home
│   ├── globals.css         # Tailwind + brand tokens + overrides
│   ├── contact/page.tsx    # Contact page
│   └── api/
│       ├── contact/route.ts
│       └── chat/route.ts
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # Hero, Features, Services, FAQ, CTA, etc.
│   ├── contact/            # ContactForm, ContactMapEmbed
│   ├── chat/               # ChatWidget
│   └── providers/          # LenisProvider
├── hooks/                  # e.g. useAlliedAxisAnimations (GSAP)
└── lib/                    # data helpers, chat system prompt, etc.

public/
├── css/AlliedAxis.css      # Webflow bundle
└── images/                 # Site imagery
```

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `CONTACT_EMAIL_TO` | Inbox address for contact submissions (fallback in code if unset) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Outbound email for `/api/contact` |
| `GEMINI_API_KEY` | Required for `/api/chat` |
| `GEMINI_MODEL` | Optional Gemini model id (default in route) |

Never commit real secrets; use `.env.local` (already gitignored by typical Next.js setups).

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Customisation notes

- **Brand color** is wired as `--cw-primary` in `src/app/globals.css` (mapped into sections and components).
- **Section copy and layout** are mostly in React components under `src/components/sections/`; Webflow class names are preserved for styling compatibility with `AlliedAxis.css`.
- For **new pages**, add `src/app/<route>/page.tsx` and link them from `Header` / `Footer` as needed.

---

## Docs & tooling

- This repo’s Next.js version may differ from older docs; see `AGENTS.md` / `node_modules/next/dist/docs/` for framework specifics.
