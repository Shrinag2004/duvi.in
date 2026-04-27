# SDV Corporate Website — Master Prompt Guide

This file contains the exact prompts to use with Claude Code, phase by phase.
Copy each prompt as-is into Claude Code. Work sequentially — do not skip phases.

---

## How to Use This File

1. Open your terminal in the project root.
2. Run `claude` to start a Claude Code session.
3. Copy the prompt for the current phase and paste it.
4. Wait for Claude Code to finish and verify the output before moving to the next prompt.
5. Check off completed items in `CLAUDE.md` as you go.

---

## Phase 1 — Project Initialization

### 1.1 — Scaffold the Next.js Project

```
Create a new Next.js 14 project using the App Router inside a folder called `frontend`.
Use TypeScript. Configure Tailwind CSS. After setup, install these additional packages:

- framer-motion
- embla-carousel-react
- embla-carousel-autoplay
- react-hook-form
- @hookform/resolvers
- zod
- lucide-react
- @emailjs/browser

Then initialize shadcn/ui with default settings. Do not add any components yet.
```

### 1.2 — Set Up Folder Structure

```
Inside `frontend/src`, create the following empty folders and placeholder files
exactly as defined in CLAUDE.md:

- app/ with layout.tsx, page.tsx, globals.css
- app/contact-us/page.tsx
- app/about-us/page.tsx
- app/products/page.tsx
- app/blog/page.tsx and app/blog/[slug]/page.tsx
- app/solutions/ with one page.tsx per solution (8 total — see CLAUDE.md)
- components/layout/ with TopBar.tsx, Navbar.tsx, Footer.tsx
- components/home/ with all 15 section components (see CLAUDE.md)
- components/shared/ with SectionHeader.tsx, QuoteForm.tsx, GalleryGrid.tsx, PageHero.tsx
- data/ with solutions.ts, products.ts, testimonials.ts, brands.ts, clients.ts, faqs.ts
- lib/utils.ts with the cn() helper
- types/index.ts as an empty typed exports file

Each file should export a placeholder component or typed empty array for now.
```

### 1.3 — Configure Design Tokens

```
In `frontend/tailwind.config.ts`, extend the theme with semantic color tokens
for the SDV Ventures brand. Do not copy Ridgegap's colors.

Choose a professional, distinct corporate palette with these semantic roles:
primary, accent, background, surface, text-primary, text-muted, border.

The palette should feel premium and trustworthy — suitable for a B2B corporate
gifting company targeting HR managers and procurement teams. Avoid generic blue+red.

Also configure:
- A premium serif or display font for headings (import from Google Fonts in layout.tsx)
- Inter as the sans-serif body font
- Extend fontFamily in tailwind.config.ts for both

Add the font imports to app/layout.tsx and apply the base font classes to the html/body.
```

---

## Phase 2 — Layout Shell

### 2.1 — TopBar

```
Build the `TopBar` component in `components/layout/TopBar.tsx`.

It should:
- Sit above the main navbar as a thin strip
- Show two phone numbers and one email address on the right side
- Use small text and icons (Phone and Mail from lucide-react)
- Use bg-primary and text-white (semantic tokens only)
- Be fully responsive — hide phone numbers on mobile, show only icons

Use placeholder contact details for now. All data must come from a const defined
at the top of the file (not hardcoded inside JSX).
```

### 2.2 — Navbar

```
Build the `Navbar` component in `components/layout/Navbar.tsx`.

Requirements:
- Sticky to top on scroll (use scrollY with Framer Motion or a useEffect + state)
- Logo on the left (use a placeholder text logo "SDV Ventures" for now)
- Navigation links: Home, Solutions (dropdown), Products, What We Do, Blog, Contact Us
- Solutions dropdown is a multi-column mega menu with 8 solution links and icons
- A prominent "Book a Call" CTA button on the right using bg-accent
- Mobile: hamburger icon opens a slide-in drawer from the right
- Mobile drawer: Solutions expands as an inline accordion
- Overlay behind drawer closes it when clicked
- Smooth open/close animation using Framer Motion

Use "use client" directive. All nav link data must come from a typed array,
not hardcoded JSX.
```

### 2.3 — Footer

```
Build the `Footer` component in `components/layout/Footer.tsx`.

It should have 4 columns:
1. Brand column: logo, one-line description, social media icons
2. Useful Links: list of 9 solution page links
3. Get In Touch: address, email, phone number
4. Quick Quote Form: Name, Email, Product Category dropdown, Submit button
   (use React Hook Form + Zod, no actual submission logic yet — just console.log)

Below the 4 columns, a full-width bottom bar with copyright text and privacy policy link.

Use semantic color tokens only. All link data comes from `data/solutions.ts`.
```

### 2.4 — Wire Layout

```
In `app/layout.tsx`, import and render TopBar, Navbar, and Footer around {children}.
Apply the base font classes to the html element.
Add a basic metadata export with the site name "SDV Ventures".
```

---

## Phase 3 — Data Files

### 3.1 — Populate All Data Files

```
Populate all files in `frontend/src/data/` with realistic placeholder data
for a corporate gifting company. For each file, define a TypeScript interface
and export a typed array.

- solutions.ts: 8 solutions with id, title, slug, description, imagePath, icon name
- products.ts: 17 product categories with id, title, slug, description, imagePath
- testimonials.ts: 12 testimonials with id, name, company, role, review, rating
- brands.ts: 20 brand names with id, name, logoPath
- clients.ts: 15 client company names with id, name, logoPath
- faqs.ts: 12 FAQs with id, question, answer

All imagePaths should point to /images/[folder]/[filename].jpg as placeholders.
Export types from types/index.ts and import them in each data file.
```

---

## Phase 4 — Homepage Sections

Work through these one at a time. Do not proceed to the next until the current
section renders correctly on both desktop and mobile.

### 4.1 — HeroSlider

```
Build `HeroSlider` in `components/home/HeroSlider.tsx`.

- Embla Carousel with autoplay (3s interval, pause on hover)
- 4 slides, each with a background image, overlay, headline, subheadline, and CTA button
- Navigation: previous/next arrow buttons + dot indicators
- Below the slider: a stat counter row showing 4 stats (200+ Projects, 20,000+ Packages,
  5,000+ Products, 100+ Reviews)
- Stats animate from 0 to their target value using Framer Motion when they enter viewport
- Fully responsive: text sizes and image heights adjust for mobile

Use slide data from an array defined at the top of the file.
Use "use client" directive.
```

### 4.2 — ClientLogos

```
Build `ClientLogos` in `components/home/ClientLogos.tsx`.

- Section heading: "You're in Good Company"
- An infinite horizontal scrolling marquee of client logos
- Implement using pure CSS @keyframes animation — no library
- Duplicate the logos array in JSX to create a seamless loop
- Pause animation on hover using hover:[animation-play-state:paused]
- Each logo is an <Image> component with a grayscale filter, full color on hover
- Fully responsive

Import client data from `data/clients.ts`.
```

### 4.3 — SolutionsGrid

```
Build `SolutionsGrid` in `components/home/SolutionsGrid.tsx`.

- Section heading and subheading
- 9 solution cards in a responsive grid (3 columns desktop, 2 tablet, 1 mobile)
- Each card: image, title, "Know More" link
- Cards have a hover effect: image zooms slightly, card lifts with shadow
- Animate cards in using Framer Motion staggerChildren on scroll

Import data from `data/solutions.ts`.
```

### 4.4 — RecentProjects

```
Build `RecentProjects` in `components/home/RecentProjects.tsx`.

- Section heading and description paragraph
- A masonry-style image gallery with 8 images
- Each image shows a caption overlay on hover
- Animate in on scroll using Framer Motion whileInView

Use placeholder image paths. Caption text comes from a local array in the file.
```

### 4.5 — BenefitsGrid

```
Build `BenefitsGrid` in `components/home/BenefitsGrid.tsx`.

- Section heading: "Benefits of Corporate Gifts"
- 9 benefit items in a 3-column grid
- Each item: an icon (Lucide React), bold title, short description
- Alternate section background using bg-surface
- Animate each item in on scroll with Framer Motion stagger

Define benefit data as a local array in the file.
```

### 4.6 — PopularGifts

```
Build `PopularGifts` in `components/home/PopularGifts.tsx`.

- Section heading: "Most Popular Corporate Gifting Options"
- Filter tab bar at the top: All, New Joiner Kits, Curated Boxes, Swag Packs, Luxury
- Clicking a tab filters the gallery below
- Gallery is a responsive image grid (4 columns desktop, 2 mobile)
- Each image has a category label overlay at the bottom
- Tab switching animates with Framer Motion AnimatePresence

Use "use client". Define gallery items as a local typed array.
```

### 4.7 — CTASection

```
Build `CTASection` in `components/home/CTASection.tsx`.

- Full-width band using bg-primary or bg-accent
- Large heading, short supporting text, and a single CTA button
- Button links to /contact-us
- Subtle background pattern or gradient for visual interest
- Centered layout, fully responsive
```

### 4.8 — ProductCategories

```
Build `ProductCategories` in `components/home/ProductCategories.tsx`.

- Section heading: "Our Product Categories"
- 17 category cards in a responsive grid (4 desktop, 2 mobile)
- Each card: image, category title, "View More" link
- Cards have hover lift and image zoom effect
- Animate in with Framer Motion stagger on scroll

Import data from `data/products.ts`.
```

### 4.9 — WhyUs

```
Build `WhyUs` in `components/home/WhyUs.tsx`.

- Two-column layout: left is a large image, right is a list of 12 feature points
- Each point has a small icon and a short bold statement
- Section heading above the two columns
- On mobile: stack vertically, image on top
- Animate the list items in with stagger using Framer Motion

Define the 12 feature points as a local array. Use bg-surface background.
```

### 4.10 — AboutSection

```
Build `AboutSection` in `components/home/AboutSection.tsx`.

- Two-column layout: text on the left, image on the right
- Left: section label, large heading, 2–3 paragraphs describing SDV Ventures
- Right: a showcase image with a decorative accent border or shape
- A "Connect Now" CTA button below the text
- On mobile: stacked, image below text
- Animate both columns in from opposite sides using Framer Motion
```

### 4.11 — Testimonials

```
Build `Testimonials` in `components/home/Testimonials.tsx`.

- Section heading: "Here's What People Have to Say"
- Auto-scrolling horizontal carousel of review cards
- Each card: review text, reviewer name, company, star rating
- Carousel pauses on hover
- Implement using CSS animation (duplicate array) — no Embla needed here
- Cards have a clean white background with subtle shadow on bg-surface section

Import data from `data/testimonials.ts`. Use "use client".
```

### 4.12 — WhatWeCare

```
Build `WhatWeCare` in `components/home/WhatWeCare.tsx`.

- Section heading: "What Do We Care About?"
- 3 pillar cards side by side (stack on mobile)
- Each pillar: icon, title, description paragraph
- Cards have a bordered or shadowed style
- Animate in on scroll using Framer Motion stagger
```

### 4.13 — FAQSection

```
Build `FAQSection` in `components/home/FAQSection.tsx`.

- Section heading: "Frequently Asked Questions"
- Use shadcn Accordion with type="single" collapsible
- 12 FAQ items
- Clean layout with a max-width of max-w-3xl centered
- Alternating or highlighted open state using accent color

Import FAQ data from `data/faqs.ts`.
First run: npx shadcn-ui@latest add accordion
```

### 4.14 — BrandsMarquee

```
Build `BrandsMarquee` in `components/home/BrandsMarquee.tsx`.

- Section heading: "Brands We Represent"
- Two-row infinite marquee — top row scrolls left, bottom row scrolls right
- Pure CSS @keyframes animation, no library
- Duplicate array for seamless looping
- Each item is a brand logo image with grayscale + hover color
- Pause both rows on hover

Import data from `data/brands.ts`.
```

### 4.15 — Assemble Homepage

```
In `app/page.tsx`, import and render all 15 homepage section components in order
as defined in CLAUDE.md. Each section should be separated by its own <section> tag
with a unique id attribute. Add generateMetadata export for SEO.
```

---

## Phase 5 — Inner Pages

### 5.1 — Shared PageHero

```
Build `PageHero` in `components/shared/PageHero.tsx`.

A reusable inner-page banner component. Props: title, subtitle, breadcrumb array.
- Full-width banner with a background image + dark overlay
- Large centered title and subtitle text
- Breadcrumb navigation below (Home > Solutions > [Page Name])
- Consistent height across all inner pages (h-64 md:h-80)
```

### 5.2 — Solution Pages

```
Build each of the 8 solution pages in `app/solutions/[slug]/page.tsx`.
Each page should follow this structure:

1. PageHero with the solution title and a relevant subtitle
2. Two-column intro: description text left, hero image right
3. Feature/benefit list (4–6 points with icons)
4. Product gallery grid (6 images) using GalleryGrid component
5. CTA section linking to /contact-us

Build one page first as a template, then apply the same structure to all 8.
Use data from `data/solutions.ts` to populate each page dynamically.
Add generateMetadata for each page.
```

### 5.3 — Contact Page

```
Build `app/contact-us/page.tsx`.

Sections:
1. PageHero with title "Get In Touch"
2. Two columns: left is a full contact form, right is contact details + embedded Google Map
3. Contact form fields: Name, Company, Email, Phone, Product Category, Message
   - React Hook Form + Zod validation
   - Wire to EmailJS for actual sending (use environment variables for EmailJS keys)
   - Show success/error state after submission

Add a .env.local.example file documenting the required EmailJS environment variables.
```

### 5.4 — About Page

```
Build `app/about-us/page.tsx`.

Sections:
1. PageHero with title "About SDV Ventures"
2. Company story section (two-column: text + image)
3. Stats row (same 4 stats as the homepage counter)
4. Team or values section (3-column grid of value cards)
5. CTA section
```

### 5.5 — Products Page

```
Build `app/products/page.tsx`.

Sections:
1. PageHero with title "Our Products"
2. Filter bar with category tabs
3. Filterable grid of all 17 product categories
4. Each card: image, title, description, "View More" link
5. CTA section at the bottom

Use data from `data/products.ts`. Use "use client" for filter state.
```

---

## Phase 6 — Polish & Quality

### 6.1 — Mobile Audit

```
Review every component for mobile responsiveness. Fix any issues with:
- Text overflow or truncation
- Images not sizing correctly
- Grid layouts breaking on small screens (max-w-screen-sm)
- Navbar drawer on very small screens

Test at these breakpoints: 375px, 768px, 1024px, 1280px.
```

### 6.2 — Performance

```
Audit the project for performance:
- Ensure every <Image> has explicit width and height
- Add loading="lazy" to all below-the-fold images
- Add priority to the first hero image
- Check for any missing "use client" or unnecessary client components
- Ensure no large data arrays are being sent to the client unnecessarily
```

### 6.3 — SEO Audit

```
Verify every page has a generateMetadata export with title, description,
openGraph, and canonical fields. Titles should follow the pattern:
"[Page Name] | SDV Ventures — Corporate Gifting Solutions"
```

### 6.4 — Accessibility

```
Audit all interactive components for accessibility:
- All buttons and links have descriptive aria-label or visible text
- All images have meaningful alt text
- Keyboard navigation works for Navbar, Accordion, and Carousel
- Focus states are visible (add focus-visible styles if missing)
- Color contrast meets WCAG AA (4.5:1 minimum)
```

---

## Phase 7 — Deployment

### 7.1 — Environment Variables

```
Create a `.env.local.example` file in `frontend/` documenting all required
environment variables:
- NEXT_PUBLIC_EMAILJS_SERVICE_ID
- NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
- NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

Ensure `.env.local` is in `.gitignore`.
```

### 7.2 — Deploy to Vercel

```
Prepare the project for Vercel deployment:
1. Ensure `next.config.js` has any required image domain configurations
2. Run `npm run build` and fix any TypeScript or lint errors
3. Confirm the build output is clean with no warnings

Provide the exact steps to deploy via the Vercel CLI:
- vercel login
- vercel --cwd frontend
```

---

## Quick Reference — One-Shot Prompts

Use these when you need to add or fix something specific mid-build:

**Fix TypeScript error:**
```
Fix the TypeScript error in [filename]. Do not change the component's logic or layout.
```

**Add animation to an existing component:**
```
Add Framer Motion scroll-reveal animation to [ComponentName]. Use whileInView with
viewport={{ once: true }}. Stagger children with 0.1s delay. Do not change any styles.
```

**Make a component mobile responsive:**
```
Make [ComponentName] fully responsive for mobile (375px) and tablet (768px).
Use Tailwind responsive prefixes only. Do not change desktop layout or any colors.
```

**Add SEO metadata to a page:**
```
Add a generateMetadata export to [page path]. Title: "[Page Name] | SDV Ventures".
Write a unique 155-character description relevant to the page content.
```

**Wire EmailJS to the contact form:**
```
Wire the QuoteForm component to EmailJS. Use environment variables from .env.local
for the service ID, template ID, and public key. Show a success message on submission
and an error message if it fails. Do not change the form layout or validation logic.
```