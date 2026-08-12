# CLAUDE.md — landing/

This file is scoped to the `landing/` directory only. It does not apply to `frontend/` or the backend — those are a separate product (the StrandIO app) with a separate design system, and nothing here should bleed into them or vice versa.

## What this is

StrandIO's public marketing landing page. A single scrolling page, not part of the authenticated product. Its job is to work as a credibility page for warm intros and cold outreach follow-up — not to demo the live app.

## Tech

- Plain HTML/CSS/vanilla JS, or minimal Vite with no framework. No React here unless a later decision changes that — this page is small enough that a framework is unnecessary overhead.
- No component libraries, no Tailwind, no CSS-in-JS. One CSS file, CSS custom properties for all design tokens.
- No dependency on anything in `frontend/` — do not import its components, tokens, or utilities.

## Design system (separate from the app)

The app (`frontend/`) uses a light Stripe-dashboard theme (`#FAFAFA` canvas, `#0C447C` accent). This page does not use that theme. The landing page runs its own dark palette:

```css
--color-bg: #0A0A0A                /* canvas */
--color-bg-raised: #1A1A1A         /* neutral dark gray surface — no brown/orange tint */
--color-text: #F5F0E8
--color-accent-primary: #D85A30    /* Mars Coral — primary CTA only */
--color-accent-secondary: #D69A1E  /* Jupiter Gold — secondary accent only */
```

Warm Ink (`#2E1D12`) was retired as a surface fill — at section scale it read muddy brown rather than
premium dark. Mars Coral and Jupiter Gold now carry all the warmth on an otherwise neutral near-black base.
There is no About/founders section: it was removed deliberately, and founder identities are not on the page yet.

Full token list, type scale, spacing scale, and section-by-section content spec live in the build prompt for this task, not in this file — treat that prompt as the source of truth for anything not covered here. This file is just standing context for future sessions in this directory.

## Non-goals for this page

- No pricing, no customer logos, no testimonials, no metrics band, no accuracy numbers, no compliance badges (SOC 2 etc.) — none of these exist yet and none should be fabricated or implied.
- No mention of X12 or EDI anywhere.
- No BigQuery / embedded BI as a headline feature — it exists as a minor, secondary mention only if the content spec calls for it.
- Do not claim capability beyond what's stated in the active build prompt for a given task. If a future edit request implies a claim not already locked in a prompt, flag it rather than writing it in.

## Conventions

- Single accent color family in use at a time: Mars Coral for primary actions, Jupiter Gold for secondary accents. Never introduce a third.
- Section vertical padding is consistently large (120px desktop / 72px mobile) — do not tighten this to fit more content; trim content instead.
- One `<h1>` per page. Semantic landmarks (`nav`/`main`/`footer`) always present.
- Any Formspree endpoint, image path, or other placeholder value should be left as a clearly marked placeholder string (e.g. `YOUR_FORMSPREE_ENDPOINT_HERE`), never silently blank or guessed.

## Workflow

This directory is built and edited via sequential Claude Code prompts, each scoped to one task. Don't restructure the file layout or introduce a framework/dependency change without flagging it first — this is meant to stay simple enough to redeploy in minutes.
