# IndiaNIC Website — UI Kit

A static-HTML composition of the IndiaNIC marketing site (`blaze-indianic-dev`), with a small vanilla-JS layer for interactivity (nav scroll states, hero typewriter, testimonial rotator, FAQ toggle). Co-located JSX components are kept as React-pattern documentation alongside `index.html`.

Open `index.html` for the demo — nav mega menu opens on hover, hero typewriter cycles real copy, testimonial rotator + FAQ toggle work, and the nav transitions to its pill state on scroll.

> Earlier this kit was React-rendered into an empty `<div id="root">`. The asset-preview pane captured the iframe before React mounted, so the card showed a black void. Rewritten as static markup so it's visible from first paint.

## Files

| File | Purpose |
|---|---|
| `index.html` | Full composed page demo — **static HTML + vanilla JS** |
| `styles.css` | Co-located component CSS (mirrors `globals.css` patterns) |
| `app.jsx`, `Nav.jsx`, `Hero.jsx`, `ClientsMarquee.jsx`, `Services.jsx`, `Testimonial.jsx`, `Footer.jsx`, `icons.jsx` | Reference React/JSX implementations of each component — use when porting into a React app |

## Source mapping

- Sourced from `blaze-indianic-dev/src/components/{Nav,Hero,Stats,Services,CaseStudies,TestimonialsStack,FAQ,Footer}.tsx`
- Theme variables and component classes mirror `blaze-indianic-dev/src/app/globals.css`
- Lucide icons used inline as SVGs (no `lucide-react` runtime dependency)

## Not included from source

- `framer-motion` animations (LazyMotion + domMax) — substituted with CSS transitions
- Swiper sliders (mobile carousels) — substituted with overflow scroll containers
- Ghost CMS blog feed in the nav blog panel — stubbed with skeleton cards
- The animated SVG art components in `NavArt.tsx` (orbit/spark/waves) — substituted with simpler radial gradient placeholders
