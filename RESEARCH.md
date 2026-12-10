# Research

Studied before the redesign. The notes are what the live pages actually do, and what this site takes from them.

## Sites

1. [Nothin’](https://www.noth.in/) — Awwwards Site of the Day. Paris studio at fashion, luxury, and AI systems. The [Awwwards entry](https://www.awwwards.com/sites/nothin) calls out an AI video background, hero shaders, and mouse-driven WebGL. The live page is a point of view, then a short list of work, then the studio. Almost nothing is decorated.
2. [Sileent](https://www.sileent.com/) — Awwwards Site of the Day. AI content studio. The homepage is a stack of project names (Alpine, Lamborghini, Coop). The work is the navigation.
3. [ForAI](https://forai.design/) — Awwwards Honorable Mention, April 2025. Design studio for AI companies. Selected works, numbered testimonials with names and roles, a mission in a few lines, services as a belief, and one close: “Let’s get started.”
4. [Thousand Dreams](https://thousandreams.ai/) — AI production studio. The reel is the argument. Process is three verbs (Imagine, Explore, Decide). Industries are a numbered field. Provenance (C2PA) is treated as trust, not a footnote. The page ends on one line: “Let’s make it unreal.”
5. [Lusion](https://lusion.co/) — Award-winning 3D studio. Featured work is the spine of the page. Each piece carries discipline tags (web, 3D, motion). The close is a single question, not a feature grid.
6. [Active Theory](https://www.awwwards.com/active_theory/) — The studio homepage did not return readable copy on fetch. Their Awwwards index is the record: dozens of Sites of the Day (Cyera AI Guardian, Spotify Wrapped Party, MSI AI PC) built as one immersive idea per screen. WebGL is atmosphere, not a widget.
7. [Ghost Pitcher](https://www.awwwards.com/sites/ghost-pitcher-the-ghost-cam) — Honorable Mention, August 2026. An AI film studio’s portfolio built as a camera HUD: scenes instead of sections, a timeline, rolling boards. Interface chrome can carry the concept if it stays thin.
8. [Sierra](https://sierra.ai/) — Agent company. Proof is quoted people with roles, before the product modules. The page sells an outcome, then shows the system.
9. [Harvey](https://www.harvey.ai/) — Legal AI. One platform sentence, then a wall of proof: 3,500 organizations, hours saved, named firms. Stories are short and specific.
10. [Agentrixa](https://agentrixa.com/work/) — Automation studio. Every case opens with the metric (94% of calls answered, 35 hours a week) and only then names the system.
11. [The Automators](https://theautomators.ai/results/) — Outcome numbers first (hours eliminated, businesses), then a case that states what changed in production.
12. [Formulaic](https://formulaic.agency/work/) — The work index leads with one result line per case (“eliminated 70% of unqualified calls”). A direct fetch returned 502; the indexed page copy is what was read.
13. [Cyd Stumpel](https://cydstumpel.nl/) — Creative developer, featured in the same class of portfolios [Lapa Ninja](https://www.lapa.ninja/blog/lapa-inspiration-11-get-inspired-with-these-jaw-dropping-portfolio-websites/) writes about: large project titles, stated availability, motion that does not cover the work, and a page you can actually use.
14. [Lapa Ninja — portfolio notes](https://www.lapa.ninja/blog/lapa-inspiration-11-get-inspired-with-these-jaw-dropping-portfolio-websites/) — Henry Desroches (type and empty space), Mickey Friedman (the page as a conversation), dark fields that let the picture carry the page.
15. [Campbell Consultancy](https://campbellconsultancy.co/work/) — Opposite end from Awwwards: a case told in phases, with the client named and the numbers attributed. Useful as a check against pretty work that never says what changed.

## Patterns adopted

- **The film is the hero.** Nothin’ and Thousand Dreams put full-bleed video up before the argument. Type sits in the dark space. A thin interactive layer (particles, a HUD) reacts to the pointer the way Nothin’s shaders do, without replacing the picture.
- **Work before services.** Sileent, Lusion, and ForAI lead with projects. This site opens the page under the hero with three indexed cases, each with one metric, in the Agentrixa / Formulaic pattern.
- **Rules, not cards.** Nothin’ and the Lapa notes on negative space. Sections run edge to edge. A hairline separates rows. Cards in a centered column read as a template, so they are gone.
- **Display type for proof.** Sierra and Harvey set a quote or a number at a size you cannot miss. Testimonials here are a statement, not three equal boxes.
- **A process you can say in one breath.** Thousand Dreams uses three verbs. This practice stays at four steps, set as a full-width sequence.
- **One booking line.** ForAI and Thousand Dreams end on a sentence and a way to start. The contact band is a full viewport, set in the same dark as the film.
- **Scroll as the edit.** Reveals are short and one-directional. A hairline at the top tracks progress. Nothing loops in a way that fights reading.

## Navigation

Looked at the navs that currently feel current, against the full-width bar this site had (a circled L, even link spacing, a stock pill button).

- [Linear](https://linear.app/) — the bar is not a bar. Links sit in a compact group, type is small and medium-weight, and the only loud thing is one action.
- [Vercel](https://vercel.com/) — wordmark, short labels, blur once you scroll. Nothing stretches edge to edge.
- [Framer](https://www.framer.com/) — a floating capsule, inset from the top, glass and a hairline, with the links centered inside it.
- [Lusion](https://lusion.co/) — the chrome stays out of the work. A few words, not a toolbar.
- [Sierra](https://sierra.ai/) — product nav with a quiet wordmark and one clear action. No icon row.
- Recent Awwwards studios (Nothin’, Sileent, ForAI) hide or thin the nav so the first screen stays the picture. Mobile menus go full screen, with the link at display size and an index beside it.

Adopted: a floating glass capsule over the film, a serif wordmark with a drawn monogram (not a letter in a circle), a live availability dot, small mono indexes that show on hover, a sliding pill on the section in view, hide on scroll down and show on scroll up, a tighter Book a Call with a moving arrow, and a full-screen mobile menu. The theme switch left the capsule — it was a second icon competing with the action — and now lives in the footer.

## Left alone on purpose

No decorative 3D scene. The supplied film is the picture, and a second 3D world would fight it. No purple SaaS gradient, no six identical icon cards, no fake client logos presented as if they were the work. The case metrics are placeholders and are marked that way in `src/data/site.ts`.
