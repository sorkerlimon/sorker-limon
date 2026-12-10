# MD Limon — portfolio

A single-page studio site for **MD Limon**. Dark, editorial, and built with the latest stable Next.js (App Router), TypeScript, and Tailwind CSS.

The page is a full-bleed studio site: a film hero, indexed case studies, and a coral accent on a near-black field. `RESEARCH.md` lists the portfolios that shaped it.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Edit the content

Everything visitors read lives in one file:

`src/data/site.ts`

That includes the name, navigation, hero lines, rotating words, services, process, mentorship, tools, notes, about copy, stats, logos, testimonials, contact details, and footer. Components only render that file.

A few related spots:

| What | Where |
| --- | --- |
| Colors, grain, caret, marquee | `src/app/globals.css` |
| Display serif and body sans | `src/app/layout.tsx` (`Instrument Serif` and `Instrument Sans` via `next/font`) |
| Portrait | Put an image in `public/` and set `about.portrait.src` (for example `"/portrait.jpg"`) |
| Hero film | `public/videos/hero.mp4` and `public/videos/hero-poster.jpg` |
| Theme default | Dark. The sun/moon control stores the choice in `localStorage` under `limon-theme`. |

Placeholder copy, rates, quotes, and logos are samples. Replace them before you publish.

## What’s on the page

Hero, services, process, mentorship, AI tools, blog notes (each note opens in place), about, logo strip, testimonials, contact, and footer. The contact form opens the visitor’s email app with the note filled in — there is no backend.

`Book a Call` in the header and the hero both jump to the contact section.
