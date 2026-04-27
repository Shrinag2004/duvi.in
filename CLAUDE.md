# SDV Corporate Website — Project Memory

## Project Overview

Building a high-end **corporate gifting and event management** platform for **SDV Ventures**.
Design and functionality are inspired by [ridgegap.com](https://ridgegap.com) in terms of
structure and sections — but SDV must have its **own distinct visual identity**.

The site targets B2B clients (HR managers, procurement teams, CMOs) and must feel premium,
trustworthy, and conversion-focused at every touchpoint.

---

## Tech Stack

| Layer       | Technology                                      |
|-------------|--------------------------------------------------|
| Framework   | Next.js 14 (App Router), TypeScript              |
| Styling     | Tailwind CSS                                     |
| UI Comps    | shadcn/ui, Lucide React                          |
| Animations  | Framer Motion                                    |
| Carousel    | Embla Carousel                                   |
| Forms       | React Hook Form + Zod                            |
| Email       | EmailJS (no backend needed for contact forms)    |
| Backend     | TBD — placeholder lives in `/backend`            |
| Deployment  | Vercel                                           |

---

## Folder Structure

```
sdv-corporate/
├── CLAUDE.md                      ← You are here
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   ├── hero/              ← Hero slider images
│   │   │   ├── solutions/         ← Solution card images
│   │   │   ├── products/          ← Product category thumbnails
│   │   │   ├── works/             ← Recent projects gallery
│   │   │   ├── brands/            ← Brand logo images
│   │   │   └── clients/           ← Client logos (marquee)
│   │   └── logo.png
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx         ← Root layout: Navbar + Footer
│   │   │   ├── page.tsx           ← Homepage (assembles all sections)
│   │   │   ├── globals.css
│   │   │   ├── contact-us/page.tsx
│   │   │   ├── about-us/page.tsx
│   │   │   ├── products/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   └── solutions/
│   │   │       ├── new-joiner-kits/page.tsx
│   │   │       ├── curated-gift-boxes/page.tsx
│   │   │       ├── customised-tshirts/page.tsx
│   │   │       ├── swag-packs/page.tsx
│   │   │       ├── luxury-cxo-gifting/page.tsx
│   │   │       ├── sustainable-eco-friendly/page.tsx
│   │   │       ├── events-conference-gifts/page.tsx
│   │   │       └── special-custom-projects/page.tsx
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── TopBar.tsx     ← Phone/email strip
│   │   │   │   ├── Navbar.tsx     ← Sticky nav + dropdown + mobile menu
│   │   │   │   └── Footer.tsx     ← 4-col footer + quote form + newsletter
│   │   │   ├── home/              ← One file per homepage section
│   │   │   │   ├── HeroSlider.tsx
│   │   │   │   ├── StatsCounter.tsx
│   │   │   │   ├── ClientLogos.tsx
│   │   │   │   ├── SolutionsGrid.tsx
│   │   │   │   ├── RecentProjects.tsx
│   │   │   │   ├── BenefitsGrid.tsx
│   │   │   │   ├── PopularGifts.tsx
│   │   │   │   ├── ProductCategories.tsx
│   │   │   │   ├── WhyUs.tsx
│   │   │   │   ├── AboutSection.tsx
│   │   │   │   ├── Testimonials.tsx
│   │   │   │   ├── WhatWeCare.tsx
│   │   │   │   ├── FAQSection.tsx
│   │   │   │   ├── BrandsMarquee.tsx
│   │   │   │   └── CTASection.tsx
│   │   │   ├── shared/            ← Reusable across pages
│   │   │   │   ├── SectionHeader.tsx
│   │   │   │   ├── QuoteForm.tsx
│   │   │   │   ├── GalleryGrid.tsx
│   │   │   │   └── PageHero.tsx   ← Inner page banner
│   │   │   └── ui/                ← shadcn auto-generated components
│   │   ├── data/                  ← Static content as typed TS files
│   │   │   ├── solutions.ts
│   │   │   ├── products.ts
│   │   │   ├── testimonials.ts
│   │   │   ├── brands.ts
│   │   │   ├── clients.ts
│   │   │   └── faqs.ts
│   │   ├── lib/
│   │   │   └── utils.ts           ← cn() helper + misc utilities
│   │   └── types/
│   │       └── index.ts           ← Shared TypeScript interfaces
│   ├── next.config.js
│   ├── tailwind.config.ts
│   └── tsconfig.json
└── backend/                       ← TBD — API and DB logic
```

---

## Development Commands

```bash
# Start frontend dev server
cd frontend && npm run dev

# Add a shadcn component
cd frontend && npx shadcn-ui@latest add [component-name]

# Build for production
cd frontend && npm run build

# Lint
cd frontend && npm run lint
```

---

## Design System

### Color Philosophy

SDV must have its **own visual identity** — do not copy or reference Ridgegap's colors.
Choose a professional, corporate-appropriate palette that conveys **trust, sophistication,
and premium quality**. The actual color values are yours to decide — they must follow this
semantic role structure and be defined once in `tailwind.config.ts`:

| Role           | Description                                                        |
|----------------|--------------------------------------------------------------------|
| `primary`      | A deep, confident tone — used for headings, navbar, and trust UI  |
| `accent`       | A warm or bold tone — used exclusively for CTAs and highlights     |
| `background`   | Clean base tone for all page backgrounds                           |
| `surface`      | Slightly distinguished tone for alternating section backgrounds    |
| `text-primary` | Near-black or very dark tone for all body and heading text         |
| `text-muted`   | Mid-tone for subtext, captions, and secondary labels               |
| `border`       | Subtle tone for card borders and dividers                          |

**Guiding principles when choosing colors:**
- `primary` should feel authoritative — think deep navy, charcoal, dark teal, or rich slate
- `accent` should create urgency and draw the eye — a warm amber, coral, gold, or bold teal works well
- Avoid colors that are too close to competitors or overly generic (plain blue + red is overused)
- Maintain a minimum contrast ratio of 4.5:1 between text and its background (WCAG AA)
- The palette should work well in both light sections (white/light surface) and dark hero/CTA bands

> **Rule:** Define all color roles in `tailwind.config.ts` under `theme.extend.colors`.
> Every component must reference semantic role names (`bg-primary`, `text-accent`, etc.)
> — never raw hex codes or Tailwind default color utilities like `bg-blue-700` inside components.

### Typography

- **Headings:** Choose a premium serif or display font that feels authoritative and
  distinct. Import via Google Fonts in `layout.tsx`. Avoid overused choices like plain Roboto.
- **Body:** A clean, highly legible sans-serif. Inter is a strong default.
- **Scale:** Use Tailwind's default type scale (`text-sm`, `text-xl`, `text-4xl`, etc.)
- **Weights:** Headings bold to semi-bold (600–700). Body regular (400).

### Spacing & Layout

- Max content width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Section vertical padding: `py-16 md:py-24`
- Card border radius: `rounded-2xl`
- Consistent shadow: `shadow-md hover:shadow-xl transition-shadow`

---

## Component Conventions

1. **Every component is a named export** — no default exports except page files.
2. **Props are always typed** using interfaces defined in `src/types/index.ts`.
3. **No inline styles** — Tailwind classes only. Use `cn()` from `lib/utils.ts` for conditional classes.
4. **No raw color values in components** — always use the semantic color tokens from `tailwind.config.ts`.
5. **Framer Motion animations** use `whileInView` with `viewport={{ once: true }}` for scroll reveals.
6. **Images** always use `next/image` with explicit `width`, `height`, and meaningful `alt` text.
7. **"use client"** only on components that use hooks or browser APIs — keep everything else server-side.

---

## Homepage Sections (Build Order)

Build the homepage top-to-bottom in this order. Each maps to a component in `components/home/`.

| # | Section              | Component           | Key Behaviour                                 |
|---|----------------------|---------------------|-----------------------------------------------|
| 1 | Top contact strip    | `TopBar`            | Phone + email, fixed above navbar             |
| 2 | Navigation           | `Navbar`            | Sticky, multi-column Solutions dropdown, mobile drawer |
| 3 | Hero slider          | `HeroSlider`        | Embla carousel, 4 slides, stat counters below |
| 4 | Client logo strip    | `ClientLogos`       | Infinite CSS marquee, no library              |
| 5 | Solutions grid       | `SolutionsGrid`     | 9 cards, image + title + Know More link       |
| 6 | Recent Projects      | `RecentProjects`    | Masonry gallery, 8 images                     |
| 7 | Benefits of gifting  | `BenefitsGrid`      | Icon + text, 9 items, 3-column grid           |
| 8 | Popular gifts        | `PopularGifts`      | Filter tabs (All / by category) + image grid  |
| 9 | CTA band             | `CTASection`        | Full-width colored strip, single CTA button   |
|10 | Product categories   | `ProductCategories` | 17 cards with image + title + View More       |
|11 | Why us               | `WhyUs`             | 12-point icon list beside a hero image        |
|12 | About section        | `AboutSection`      | Two-column: text left, image right            |
|13 | Testimonials         | `Testimonials`      | Auto-scroll carousel, pause on hover          |
|14 | What we care about   | `WhatWeCare`        | 3 pillars with icons                          |
|15 | FAQ                  | `FAQSection`        | shadcn Accordion, 12 questions                |
|16 | Brands marquee       | `BrandsMarquee`     | Infinite scroll brand logos                   |
|17 | Footer               | `Footer`            | 4-column layout, quote form, newsletter       |

---

## Key Interaction Patterns

**Infinite Marquee (Client Logos & Brands):**
Duplicate the array in JSX and use a CSS `@keyframes` scroll animation. No library.
Add `hover:[animation-play-state:paused]` to pause on hover.

**Stats Counter:**
Use Framer Motion `useInView` + `useMotionValue` + `useTransform` to animate numbers
from 0 to target when the section enters the viewport.

**Hero Slider:**
Embla Carousel with auto-play plugin. Each slide links to its solution page.
Dots and arrows for navigation. Smooth 300ms ease transition.

**Mobile Navbar:**
Slide-in drawer from the right. Solutions dropdown expands inline (accordion style).
Semi-transparent overlay closes the drawer when clicked.

**Quote Form:**
React Hook Form + Zod validation. Fields: Name, Company, Email, Phone,
Product Category (dropdown), Message. On submit: send via EmailJS.

**FAQ Accordion:**
shadcn `Accordion` with `type="single"` and `collapsible`.

---

## SEO Requirements

Every page must export a `generateMetadata()` function with:
- `title` — include brand name "SDV Ventures"
- `description` — unique per page, 150–160 characters
- `openGraph` — image and description
- `canonical` — URL

Use Next.js built-in `Metadata` type from `next`.

---

## Pages Checklist

- [x] `/` — Homepage
- [x] `/about-us`
- [x] `/products`
- [x] `/contact-us`
- [x] `/blog`
- [x] `/blog/[slug]`
- [x] `/solutions/new-joiner-kits`
- [x] `/solutions/curated-gift-boxes`
- [x] `/solutions/customised-tshirts`
- [x] `/solutions/swag-packs`
- [x] `/solutions/luxury-cxo-gifting`
- [x] `/solutions/events-conference-gifts`
- [x] `/solutions/sustainable-eco-friendly`
- [x] `/solutions/special-custom-projects`

---

## Do's and Don'ts

**Do:**
- Build one component at a time and test before moving on.
- Keep all content (copy, image paths, lists) in `/data/*.ts` — never hardcode inside components.
- Use `cn()` for all conditional className logic.
- Wrap every homepage section in a `<section>` tag with a descriptive `id`.
- Add `aria-label` to all interactive elements.
- Reference only semantic color tokens in components — never raw hex or default Tailwind color utilities.

**Don't:**
- Never use `<form>` HTML elements — use div wrappers + React Hook Form.
- Don't install animation libraries beyond Framer Motion.
- Don't use `any` TypeScript type — always define proper interfaces.
- Don't put business logic inside components — extract to `lib/` utilities.
- Don't use `useEffect` for data that can be fetched server-side.
- Don't copy or reference Ridgegap's color palette, fonts, or brand assets.

---

## Current Status

- [ ] Project initialized
- [ ] Tailwind + shadcn configured
- [ ] Color tokens + typography defined in `tailwind.config.ts`
- [ ] TopBar + Navbar + Footer built
- [ ] Homepage sections built
- [ ] Inner solution pages built
- [x] Contact form wired to EmailJS
- [x] SEO metadata added to all pages
- [ ] Mobile responsiveness verified
- [ ] Deployed to Vercel

## Build Progress

### Completed Phases
- [x] 1.1 — Next.js project scaffolded
- [x] 1.2 — Folder structure created
- [x] 1.3 — Design tokens configured
- [x] 2.1 — TopBar
- [x] 2.2 — Navbar
- [x] 2.3 — Footer
- [x] 2.4 — Layout wired
- [x] 3.1 — HeroSlider + StatsCounter
- [x] 3.2 — ClientLogos
- [x] 3.3 — SolutionsGrid
- [x] 3.4 — RecentProjects
- [x] 3.5 — BenefitsGrid
- [x] 3.6 — PopularGifts
- [x] 3.7 — CTASection
- [x] 3.8 — ProductCategories
- [x] 3.9 — WhyUs
- [x] 3.10 — AboutSection
- [x] 3.11 — Testimonials
- [x] 3.12 — WhatWeCare
- [x] 3.13 — FAQSection
- [x] 3.14 — BrandsMarquee
- [x] 4.1 — About Us page
- [x] 4.2 — Products page
- [x] 4.3 — Contact Us page
- [x] 4.4 — Blog listing page
- [x] 4.5 — Blog [slug] page
- [x] 4.6 — All 8 Solution pages
- [x] 5.1 — EmailJS wired in QuoteForm + Footer quick form
- [x] 5.2 — next.config.mjs (image formats + security headers)
- [x] 5.3 — sitemap.ts + public/robots.txt
- [x] 5.4 — JSON-LD Organization schema in layout.tsx
- [x] 5.5 — .env.local.example

### Session Log
| Date | Phase | What Was Done | Notes |
|------|-------|---------------|-------|
| 2026-03-26 | 1.1, 1.2 | Project init + folder structure | — |
| 2026-03-26 | 1.3 | Design tokens + typography configured | Palette: navy #1B3A5C / amber #C47B1E; fonts: Playfair Display + Inter |
| 2026-03-26 | 2.1–2.4 | TopBar, Navbar, Footer built + layout wired | Framer Motion on Navbar drawer/dropdown; Footer has RHF+Zod quote form |
| 2026-03-26 | 3.1 | HeroSlider + StatsCounter | Moved slides to heroSlides.ts; removed raw hex bgColors (all slides use bg-primary); added dot navigation with Embla selectedScrollSnap; StatsCounter uses Framer Motion animated numbers |
| 2026-03-26 | 3.2 | ClientLogos | Fixed inline style violation (style width → w-max Tailwind class); marquee uses CSS keyframes, hover pause, fade masks — all complete |
| 2026-03-26 | 3.3 | SolutionsGrid | No changes needed — data from solutions.ts, semantic tokens, whileInView animations, next/image, all conventions met |
| 2026-03-26 | 3.4 | RecentProjects | Extracted hardcoded projects array → data/projects.ts; added RecentProject type to types/index.ts |
| 2026-03-26 | 3.5–3.14 | All remaining homepage sections | BenefitsGrid: extracted to data/benefits.ts, added icon map (iconName string → LucideIcon). WhyUs: extracted reasons → data/whyUs.ts. WhatWeCare: extracted pillars → data/values.ts, fixed raw color violation (bg-green-100 → bg-surface text-primary). BrandsMarquee: fixed 2 inline style violations (style width → w-max). 3.6/3.7/3.8/3.10/3.11/3.13 were already clean. |
| 2026-03-26 | 4.1–4.6 | All inner pages | New types: ProcessStep, SolutionDetail, BlogPost. New data: solutionDetails.ts (8 solutions), blogPosts.ts (6 posts). New shared: SolutionPageContent.tsx (DRY template for all 8 solution pages). PageHero upgraded with breadcrumb nav. Built: about-us, products, contact-us, blog, blog/[slug], all 8 solution pages. All pages have full metadata + openGraph + canonical. |
| 2026-03-26 | 5.1–5.5 | Production readiness | EmailJS wired in QuoteForm (send + error state) and Footer QuickQuoteForm. next.config.mjs: AVIF/WebP image formats + 4 security headers. sitemap.ts: dynamic sitemap covering all 19 URLs. public/robots.txt. JSON-LD Organization+LocalBusiness schema in layout.tsx. .env.local.example with setup instructions. |
```

At the start of each session, paste:
```
Read CLAUDE.md and the Session Log. Continue from where the last session ended.
```

At the end of each session, paste:
```
Update the Build Progress checklist and append a new row to the Session Log table
in CLAUDE.md reflecting what was completed today.
```

---

### Option 3 — Start-of-Session Handoff Prompt

Since you already have the Master Prompt Guide, just tell Claude Code which phase you're on at the start:
```
Read CLAUDE.md. Phase 1.1 and 1.2 are complete. Begin Phase 1.3.
After completing each phase, check it off in the Current Status section of CLAUDE.md.