# IndiaNIC Design System

A working design system for **IndiaNIC** — extracted from the production marketing site (`blaze-indianic-dev`, Next.js 16 + Tailwind v4 + framer-motion).

IndiaNIC is an India-headquartered AI software development company, founded **1998**, with 500+ engineers across India, Dubai, the US, and Australia. They build AI-powered web and mobile applications, AI agents, and custom ML solutions for enterprise. Tag line: *"Transforming Businesses with AI-Powered Solutions."*

Public site: https://www.indianic.com

## Sources

- **Codebase** — `blaze-indianic-dev/` (locally mounted Next.js repo, Tailwind v4)
  - `src/app/globals.css` — full theme + component CSS (~2,465 lines)
  - `src/app/layout.tsx` — root layout, font wiring (Inter, Inter Tight, Fraunces, Instrument Serif, JetBrains Mono via `next/font/google`)
  - `src/components/Nav.tsx` — top nav + mega menu (pill mode, blog feed, theme toggle)
  - `src/components/Hero.tsx` — hero with mesh grid, particles, typewriter
  - `src/components/Services.tsx`, `Stats.tsx`, `Footer.tsx`, etc.
- **Uploaded SVG marks** — `uploads/IndiaNIC Logo on {Dark,White}.svg`, `uploads/IndiaNIC Symbol on {Dark,White}.svg`
- **Inspire references** — `blaze-indianic-dev/inspire/home2.html`, `header.html` (the original static comps the site was ported from)
- **Public assets** — copied to `assets/` from `blaze-indianic-dev/public/`

> **No Figma file** was provided — design context here is extracted directly from production CSS/JSX, which is the source of truth.

## Brand snapshot

- **Founded** 1998 — *"27 years"* is part of the brand voice
- **Reach** 3,000+ clients · 8,000+ projects · 92+ countries · 500+ experts
- **Verticals** healthcare, fintech, retail, media/OTT, automotive, real-estate, manufacturing, education, IoT, sports
- **Core services** Web Dev · Mobile Dev · AI/ML · UI/UX · DevOps · QA · IoT · Game Dev
- **AI sub-products** Custom AI, NLP, Computer Vision, GenAI, AI Agents, MLOps, Data Science

## Index — what's in this folder

| Path | Purpose |
|---|---|
| `README.md` | This file — context, fundamentals, iconography |
| `SKILL.md` | Agent-Skill-compatible front-matter wrapper |
| `colors_and_type.css` | All CSS custom properties (colors, type, spacing, motion, shadows) + helper classes + dark/light theme layer |
| `theme.js` | Drop-in dark/light helper — `window.indianicTheme.{getTheme,setTheme,toggleTheme,mountToggle}` |
| `fact-sheets/` | Voice & tone, core values, hard facts, services, industries, proof points |
| `assets/` | Logos, symbols, brand-partner logos, social icons, photography |
| `assets/brands/` | Cambridge, Kotak, NDTV, Oracle, Rimac, Tata, UNSW, VFS, Vodafone, Yahoo, etc. |
| `assets/social/` | LinkedIn, Instagram, YouTube, X, Facebook, Dribbble, Medium, Blog |
| `fonts/` | Fraunces variable TTFs (roman + italic) — served via `@font-face` |
| `preview/` | Single-purpose HTML cards rendered in the Design System tab |
| `ui_kits/website/` | React/JSX recreation of the marketing site's key surfaces |

Fraunces is bundled in `fonts/` as the original variable TTFs. The other four typefaces (Inter, Inter Tight, Instrument Serif, JetBrains Mono) come from Google Fonts — see the `<link>` snippet in `colors_and_type.css`.

---

## CONTENT FUNDAMENTALS

**The voice is editorial-confident, not corporate.** Marketing pages read like a quality publication: a quiet kicker (`— CASE STUDIES`, `— IMPACT`), an enormous display headline, and one tight paragraph of lede that mixes plain prose with a single brand-coloured emphasis word.

### Tone & casing
- **Sentence-case** for headlines, never Title Case.
- **ALL CAPS, mono-spaced** for the small label that sits *above* a section ("— SCROLL TO EXPLORE", "EST. 1998 · 500+ EXPERTS · 4 CONTINENTS"). Always en-dash- or bullet-separated, set in JetBrains Mono.
- **Numbers > prose.** Stats are the headline: `8,000+ projects delivered`. No rounding fluff.
- Headlines are punctuated like sentences — they take **periods**: *"Built for outcomes. Proven at scale."*

### Person & address
- **"We"** for IndiaNIC, **"you / your"** for the reader. Never "they" or "the client".
- *"We're an AI software development company..."* — declarative, not aspirational.
- CTAs are imperative & action-first: *Get a Free AI Consultation*, *View our work*, *View More*.

### Vocabulary moves
- AI-first framing: *"AI-powered"*, *"AI-led"*, *"AI-native"*, *"production-grade"*, *"deeply domain-tuned"*.
- Light Indian-English flavour where it adds personality — the *Jugaad* section literally celebrates the word.
- **No corporate jargon.** Never "leverage", "synergy", "stakeholder ecosystem", "best-in-class".
- Engineering specifics earn trust: *"React, Next.js, LangChain"* on a service card, *"K8s, Terraform, AWS"* on DevOps.
- *"Since 1998"* shows up everywhere — 27 years of operating is treated as the headline credential, not a footnote.

### Headline pattern
The signature move is the **two-line headline with a serif italic counterweight**:

> **AI Web and Mobile**
> *Development* **Services.**

The italic word is set in Fraunces (or Instrument Serif), sits among Inter Tight 800, and is what gives the brand its "magazine, not SaaS" feel. Use one italic word per headline — never more.

### Emoji & symbols
- **No emoji.** Marketing surfaces avoid them entirely; lucide-react icons fill that role.
- ASCII arrows (`→`, `↗`) **are used** inline after CTAs and links. They're aliased into the design language.
- Em-dashes are used freely; en-dashes for ranges. The kicker always starts with `— ` (em-dash + space).

### Vibe
Magazine-meets-AI-lab. Confident, numerical, slightly Indian, never fluffy. If a sentence reads like it could come from a generic enterprise vendor, **rewrite it**.

---

## VISUAL FOUNDATIONS

### Colors
- **Dark-first, dual-mode.** The marketing site is `#0A0A0A` on `body` by default; ivory `#FAF7F2` is the *light* surface toggle, not the default.
- **Theme switching uses `[data-theme="light" | "dark"]`** on `<html>` (or any ancestor). When the attribute is absent, `prefers-color-scheme` is honoured as a secondary signal — the explicit toggle always wins.
- **Always consume the semantic tokens** in components: `--bg`, `--bg-deep`, `--surface`, `--surface-card`, `--fg`, `--fg-strong`, `--fg-mute`, `--fg-dim`, `--fg-faint`, `--border`, `--border-hover`, `--mesh`, `--shadow-card-active`, `--noise-blend`, `--scrim-card`, `--scrim-mega`, `--nav-blur-bg`, `--nav-scroll-bg`, `--logo-src`, `--symbol-src`, `--logo-filter`. They resolve to the right `--ink-*` or `--ivory-*` value per theme. Reach for the raw `--ink-*` / `--ivory-*` / `--fg-on-{dark,light}-*` tokens only when you need to pin one mode regardless of theme.
- **The brand stays constant.** Flame `#FF6B1A` and the AI duo (violet `#7C3AED`, cyan `#06B6D4`) do not change between modes — they are the same accent on either surface.
- See `preview/theme-modes.html` and `preview/theme-tokens.html` for the visual reference; `preview/theme-toggle.html` shows the toggle control + live mode previews.
- **One brand accent — `#FF6B1A`** flame orange. Pairs with `#F7941D` for shimmer-gradient text. Used for: CTAs (`btn-flame`), hover underlines, active dot in nav, focus ring, status badges, the orange particle in the hero.
- **An AI duo** — violet `#7C3AED` + cyan `#06B6D4` — appears *only* on the AICapabilities section as a gradient on AI-themed text. Don't sprinkle.
- All UI chrome (cards, borders, dividers) lives on a white-alpha or black-alpha scale: `rgba(255,255,255, 0.04 → 0.15)` on dark, mirrored on light.
- See `colors_and_type.css` for the full spec.

### Typography
- **`Inter Tight`** for display & UI (300–800). All headlines run weight 800 with `-0.035em` tracking.
- **`Inter`** for body and small UI text (400, 500).
- **`Fraunces`** (variable) — for the italic accent word in headlines. Always italic, weight 400, with `opsz 144`.
- **`Instrument Serif`** — used as the alt-serif when Fraunces is too "wonky"; also italic.
- **`JetBrains Mono`** — for kickers, badges, mono tags, the `mono` class. 11px ALL CAPS with 0.08em tracking is the signature.
- Headlines use **`clamp()`** aggressively: e.g. `clamp(3rem, 8vw, 9rem)` for hero. Type *flows* with the viewport.

### Spacing & layout
- Container `max-w-[1600px]` with responsive px: `px-5 sm:px-8 lg:px-12 xl:px-16`.
- Section vertical rhythm `py-16 sm:py-32` — **128px** on desktop, halved on mobile.
- Hero uses a **12-column grid** with sticky-left labels; stats use the same.
- Almost everything is `flex` or `grid` with `gap`. No magic margins.

### Backgrounds & textures
- **Mesh grid** on hero — 56×56 grid of 1px white-alpha lines, masked through a radial-gradient ellipse so it fades to black at the edges.
- **SVG noise overlay** (`.noise::before`) at `opacity: 0.06`, mix-blend `overlay`. Adds film grain to the dark surface.
- **Radial flame glow** — `radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,107,26,0.18), transparent 60%)` — used as a localized accent behind the hero.
- **Conic-gradient placeholders** (`ph-abstract-1`, `ph-abstract-2`, `ph-car`, etc.) stand in for missing imagery — never flat grey.
- Real imagery (case studies, team) is treated **warm**: deep amber-brown shadows, orange highlight side-lighting. No cool/blue product shots.
- No hand-drawn illustrations; no repeating wallpaper patterns. The texture is **grain + glow + mesh**, never decorative.

### Animation
- **House easing** is `cubic-bezier(.2, .8, .2, 1)` — quick out, gentle settle.
- Entrances: `.reveal` translateY(10px) → 0 + opacity 0 → 1, ~300ms. IntersectionObserver-driven.
- `.line-reveal` for headlines: a clipping wrapper with `overflow: hidden` reveals the child `<span>` sliding up from 110%. Used on every hero-style headline.
- A `.shimmer-accent` keyframe runs continuously on hero brand words at 4s linear.
- Marquee for client logos at 45s linear, 55s on reverse rows. Paused on `:hover`.
- `framer-motion` is loaded but used sparingly (LazyMotion+domMax). CSS transitions are the default.
- **No bounce**, no overshoot, no spring. The aesthetic is editorial, not playful.

### Hover & press states
- **Buttons (`btn-flame`)**: `transform: scale(1.03)` + flame-shadow on hover.
- **Cards**: `translateY(-2px)` to `-6px` + border colour shifts to flame at ~40% alpha. Some service cards add a tiny `rotate3d(1,1,0, 2deg)` tilt.
- **Links**: animated `link-underline` — a 1px line scales from `right` to `left` on hover (a ~450ms slide).
- **Nav items**: 2px flame underline grows from center; menu items turn flame-coloured on hover; no bounding box.
- **Press**: no explicit press state defined; rely on the browser's default `:active` opacity dip.
- Focus visible always uses a 2px flame ring at 80% alpha with 2px offset.

### Borders, shadows, elevation
- Borders are **whisper-thin**: `1px solid rgba(255,255,255, 0.08)` on dark; `rgba(10,10,10, 0.08)` on light.
- Shadows on dark are **wide, soft, far away** — `0 30px 80px -20px rgba(0,0,0,0.85)`. They feel like room-lighting, not bevels.
- Flame shadow on CTAs is the *only* coloured shadow — `0 14px 40px -10px rgba(255,107,26,0.6)`.
- No inner shadows except as inset rim on the mega panel (`inset 0 2px 0 0 rgba(255,255,255,0.03)`).
- Elevation grammar: subtle (cards) → wide (panels) → coloured (CTA hover).

### Radii
| Use | Value |
|---|---|
| Tiny tags, chip-borders | 4px (`--r-sm`) |
| Buttons (rectangular alt) | 8px (`--r-md`) |
| Small cards, tz-card | 14px |
| Feature cards | 16px |
| AI cards | 18px |
| Work cards | 20px |
| Mega panel | 24px |
| Pills, badges, primary CTA | 9999px |

### Transparency & blur
- `backdrop-filter: blur(20px) saturate(140%)` for the **pill nav**, **mega panel**, **chat FAB**, **mobile drawer when over content**.
- Backgrounds use semi-opaque `rgba(10,10,10, 0.2 → 0.75)` on top of the blur — never opaque.
- Use blur **only on overlays / floating chrome**, not on body sections.
- `.contact-hero-chat` uses translucent panels with blur for the right-rail chat preview.

### Imagery & photography
- **Warm, slightly grainy.** Photos of the team and offices are amber-toned with deep shadow.
- Case-study thumbnails are saturated, contrast-pushed; OK to lean on conic gradients as fall-backs.
- Client portrait shots (Kevin, Kathleen, Nick) are 4:5 with a tight crop, neutral background, natural light.
- No flat illustration sets, no isometric scenes.

### Cards — the canonical pattern
```
border-radius: 16–20px
border: 1px solid rgba(255,255,255,0.08)
background: linear-gradient(180deg, #141414, #0c0c0c)   // or solid #0d0d0d
padding: 32px (2rem)
hover: translateY(-4px), border → flame 40%
transition: 350ms cubic-bezier(.2, .8, .2, 1)
```
Cards never have a coloured left-border accent. Cards never have rounded corners + colour-only fill. Cards always have a header (display sans), a body (`text-white/55`), optional tech chips below, and a flame-coloured "View More →" link in the footer corner.

---

## ICONOGRAPHY

**The site uses [`lucide-react`](https://lucide.dev) at 1.6 stroke weight** — almost every UI icon on the marketing site comes from Lucide. There is no custom icon font. Specific examples from `Nav.tsx`:

- General: `Menu`, `X`, `ChevronDown`, `ArrowUpRight`
- People & process: `Users`, `Workflow`, `Briefcase`, `ClipboardCheck`, `Search`, `Phone`
- Services: `Code2`, `Smartphone`, `Cpu`, `Palette`, `GitBranch`, `CircleCheck`, `Wifi`, `Gamepad2`
- AI subdomains: `Wrench`, `MessagesSquare`, `Eye`, `Sparkles`, `Layers`, `Bot`, `Activity`, `Network`, `BookOpen`, `TrendingUp`, `LayoutGrid`
- Industries: `Stethoscope`, `Scale`, `Truck`, `DollarSign`, `GraduationCap`, `Share2`, `Tv`, `ShieldCheck`, `Plane`, `ShoppingBag`, `Factory`, `HardHat`, `Flower2`, `Trophy`, `Clock`, `Store`, `Car`, `Home`, `Zap`

**Usage rules**:
- All icons render as a single stroke colour — usually `var(--flame)` for emphasis or `var(--fg-on-dark-mute)` for inert state.
- Default sizes: `size={22} strokeWidth={1.6}` for mega-menu items; `size={18}` for compact rows; `size={16}` for chips.
- Icons are **never** placed in a coloured tile / square / circle background — they sit naked next to text.
- On hover, the icon nudges `translateY(-1px)` and shifts colour to `var(--flame-2)`.

**Custom SVGs** — copied into `assets/`:
- Brand mark — `assets/symbol-on-{dark,light}.svg` (the round "i." medallion that swaps in when the nav pills up).
- Full wordmark — `assets/logo-on-{dark,light}.svg`.
- Social — `assets/social/{linkedin,instagram,youtube,x,facebook,dribble,medium,blog}.svg`. Each is monochrome; the original site applies `invert` in light mode.
- Animated SVG art for nav feature cards lives in `components/NavArt.tsx` (orbit, spark, waves) — we don't recreate those; reference and substitute.

**ASCII glyphs** are used as text icons inline:
- `→` after CTAs ("Get a Free AI Consultation →")
- `↗` after external / "view all" links ("Read more ↗")
- `·` as a separator in mono kicker rows.

**No emoji.** Anywhere. Even in casual contexts the brand uses text + lucide.

**Recommendation for new designs**: pull from Lucide first. If you need a brand mark, use the SVGs in `assets/`. If a vector for an industry isn't in Lucide, fall back to the closest match (e.g. `Briefcase` for "consulting") rather than drawing one.

---

## Substitutions & caveats

- **Fonts**: Fraunces is bundled locally in `fonts/` as the official variable TTFs (roman + italic). The other four typefaces (Inter, Inter Tight, Instrument Serif, JetBrains Mono) come from Google Fonts — no local file needed. **No substitutions** for this system.
- **Animated nav art** (`NavArt.tsx` orbit/spark/waves SVG components) — referenced but not re-implemented in this kit. Recreate from source if you need them.
- **No Figma file** — extracted entirely from production code. Any structural questions go to the codebase, not a design file.
- **No mobile app** — IndiaNIC's product is the marketing site + business outcomes. The single UI kit (`ui_kits/website/`) covers the marketing surface.
