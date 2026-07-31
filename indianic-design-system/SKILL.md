---
name: indianic-design
description: Use this skill to generate well-branded interfaces and assets for IndiaNIC — an AI software development company (est. 1998) — whether for production prototypes, mocks, slides, or anything else that should look like IndiaNIC made it. Contains the brand guidelines, colors, typography, font specs, asset library, and a working UI kit recreating the marketing site's key components.
user-invocable: true
---

Read `README.md` in this skill folder first — it has the full brand context, content fundamentals, visual foundations, and iconography rules.

Then explore the rest of the files:

- `colors_and_type.css` — drop-in CSS custom properties for colors, type, spacing, motion, shadows. Includes the Google Fonts `<link>` snippet for Inter, Inter Tight, Fraunces, Instrument Serif, JetBrains Mono. Has a full semantic theme layer that flips dark/light via `[data-theme]`.
- `theme.js` — drop-in dark/light helper. Loads in `<head>` to prevent FOUC; exposes `window.indianicTheme` with `getTheme/setTheme/toggleTheme/onChange/mountToggle/followSystem`. Auto-resolves from `?theme=` URL param → `localStorage` → `prefers-color-scheme` → dark default.
- **`fact-sheets/`** — canonical reference docs for IndiaNIC copy. **Grep these BEFORE writing any headline, CTA, or body copy.** Six files:
  - `voice-and-tone.md` — governing copywriting rules (casing, punctuation, the signature italic headline pattern, CTAs, banned vocab, vibe quick-check, before/after examples)
  - `core-values.md` — the five working principles the brand operates on, with examples from the live site
  - `about-and-numbers.md` — hard facts (founded 1998, 3,000+ clients, 8,000+ projects, 500+ experts, 92+ countries, 27 years, 95% retention) + verbatim headline phrasings + legal name + contact addresses
  - `services-and-offerings.md` — exact service names, one-line descriptions, tech chips, AI sub-products, Focus pillars
  - `industries.md` — the 17 verticals + industry-tag format
  - `proof-points.md` — case-study one-liners, testimonial quotes, FAQ canonical answers, client-marquee order
- `assets/` — logos, symbol marks, brand-partner logos (Tata, Oracle, Vodafone, NDTV, Kotak, Rimac, etc.), social icons, photography.
- `ui_kits/website/` — React/JSX recreation of the marketing site (Nav with mega menu, Hero with typewriter, Stats, Services cards, Case Studies, Testimonials, FAQ, Footer). The most accurate reference for how IndiaNIC composes components.
- `preview/` — small single-purpose cards documenting each token/component in isolation. Useful for spot reference. Includes `theme-modes`, `theme-tokens`, `theme-toggle` for the dual-mode system.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy the relevant assets out of `assets/` and the relevant patterns out of `ui_kits/website/`, then build static HTML files for the user.

If working on production code, link `colors_and_type.css` (or copy the variables across), copy the brand SVGs from `assets/`, and follow the component patterns from `ui_kits/website/styles.css` as a reference.

If the user invokes this skill with no other guidance, ask them what they want to build — a slide deck, a prototype, a one-pager, a campaign asset — and a couple of clarifying questions (audience, format, primary action). Then act as an expert designer working in IndiaNIC's brand and output HTML.

Key things to **always** do for IndiaNIC work:

- **Read `fact-sheets/voice-and-tone.md` before writing copy.** The signature headline move (two lines, one Fraunces italic counterweight word) is non-negotiable.
- **Memorise the numbers** in `fact-sheets/about-and-numbers.md`. They are the headline.
- Dark-first (`#0A0A0A`); ivory is the alt surface, never the default. Use `data-theme="light"` on `<html>` to flip — every semantic token in `colors_and_type.css` adapts automatically.
- Flame orange (`#FF6B1A`) is the *only* brand accent — never sprinkle the AI violet/cyan duo onto chrome.
- Headlines use Inter Tight 800 with one Fraunces italic word as a counterweight ("Built for outcomes. *Proven at scale.*"). One italic word per headline, never more.
- The "— KICKER" pattern (mono ALL CAPS, em-dash prefix) above every section title.
- Lucide icons only, stroke 1.6, no background tile.
- No emoji. ASCII `→` and `↗` are aliased after CTAs and external links.
- Cards: `border-radius: 16px`, `border: 1px solid var(--border)`, `background: var(--surface-card)`, hover `translateY(-4px)` + flame border.

Never invent new sub-brands, taglines, or stat numbers. The brand numbers are: **1998 founded, 27 years, 3,000+ clients, 8,000+ projects, 500+ experts, 92+ countries, 95% retention, $1B+ client savings**. The full canonical list is in `fact-sheets/about-and-numbers.md`.
