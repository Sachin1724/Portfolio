# PLAN v6: Conversion UI (award-site polish, Aceternity / React Bits parts, GSAP motion)

Goal: a visitor understands in 5 seconds that Sachin builds websites, stores and AI models for healthcare, real estate and e-commerce, sees live proof, and books a call. Every change below must serve one of: **clarity, proof, or the call**.

## 0. Rules that do not change

- Real facts only (memory: `portfolio-real-experience`). No invented clients, results, testimonials or counts. "15+ clients served" stays only if the owner confirms it.
- No prices anywhere. Every primary CTA is "Book a call" and lands on `#contact`.
- Keep the cream and blue theme, the display font and the existing tokens (`bg`, `fg`, `ink`, `paper`, `snow`, `lime`, `accent`, `hair`, `rule`).
- Motion: GSAP + ScrollTrigger + Lenis are already installed and wired (`lib/motion.ts`, `registerSwissMotion`, `revealOnScroll`). New motion goes through them. Every effect has a `prefers-reduced-motion` fallback (static or opacity only).
- One `<canvas>`/WebGL scene at most on the page. Animate `transform` and `opacity` only.
- Dependencies: Aceternity UI components are built on `motion` (Framer Motion). **Decision for the owner:** either (a) add `motion` once (~35 kB gz) and copy Aceternity parts as-is, or (b) port the few we use to GSAP. Default: (b) port, since GSAP already covers it. React Bits ships GSAP and CSS variants: use those.
- Mobile first: 16px gutter, no horizontal scroll, tap targets 44px, hover effects have a tap or static equivalent.

## 1. References (what to take, not copy)

| Reference | Take |
|---|---|
| Awwwards SOTD developer portfolios (e.g. Rauno Freiberg, Basement Studio, Lusion) | One strong hero moment, then calm, fast pages. Big type, few colours, motion that explains. |
| Linear | Section rhythm: headline, one-line lede, one visual. Dark "feature" bands between light ones. |
| Stripe (`design-md/stripe/DESIGN.md`) | Tier cards with one dark featured card; tabular figures; one filled CTA per band. |
| Vercel | Live product previews in browser frames; "deploy"-style status chips ("Live", "Shipped"). |

## 2. Section plan (page order)

### 2.1 Nav
- Keep CardNav. Add a persistent "Book a call" pill on the right on every breakpoint (today it hides in the menu on phones).
- Part: React Bits **GlassSurface**-style blur bar only after 80px scroll (CSS `backdrop-filter`, no lib).

### 2.2 Hero (biggest lever)
- Copy is done: "I build websites, stores and AI models that bring you clients."
- Add: **Aceternity Spotlight** (port: one radial-gradient div whose position follows the pointer with `gsap.quickTo`). Static centred glow on touch and reduced motion.
- Headline: React Bits **SplitText** (GSAP) already matches `[data-h='line']`; keep, tune stagger to 0.06.
- Sector line under the intro: React Bits **RotatingText** cycling "healthcare / real estate / e-commerce / AI" (GSAP, 2.4s per word, pauses off-screen).
- Proof strip: replace "Platforms 6" with "Live sites 3" (Skyrostore, Dristy, odia.iamsoubh.com). Keep Hackathons 4 and the availability dot.

### 2.3 Work (proof)
- Done: browser-frame previews that scroll on hover and open the live site.
- Add: **Aceternity Container Scroll Animation** for Skyrostore only (frame tilts from 20deg to flat as it scrolls in, then the page inside scrolls). Port with one ScrollTrigger `scrub` timeline: `rotateX 20 -> 0`, `scale .9 -> 1`, then `object-position top -> bottom`. Reduced motion: flat frame, static capture.
- Each card gets a status chip: `Live` (green dot) plus one real scope line. No metrics until the owner supplies real ones.
- Drop the "WEB / AI / STORES" filler tile once the hero proof strip carries the same message.

### 2.4 Brands
- Done: full-width logo strip.
- Swap the marquee for React Bits **LogoLoop** (CSS transform loop, hover slows to 0.25x instead of stopping, fade edges built in). Same data, same pause button.

### 2.5 Services: sectors and main packages
- Sectors grid: **Aceternity Bento Grid** layout (2 large + 4 small cells) instead of six equal cells. Large cells: Healthcare and medical, AI models.
- Each sector cell: React Bits **SpotlightCard** hover (radial highlight following the pointer, CSS variables updated in `pointermove`, no lib).
- Package cards: keep the Stripe layout. Featured card gets an **Aceternity Moving Border** (port: conic-gradient border rotated by a CSS `@property` angle animation; static border under reduced motion).

### 2.6 Developer journey
- Replace the plain list with **Aceternity Timeline** (sticky year on the left, a line that fills with scroll). Port: one ScrollTrigger `scrub` on a `scaleY` line, years `position: sticky`.
- Entries (real only): 2023 freelance start, client builds (Skyro, Dristy, odia.iamsoubh.com, Solaris), BPUT Hackathon 2025 (3rd), PMEC IEEE Edge AI (4th), Trithon (finalist), IIT Bhubaneswar Hackathon (participant), education. Ask the owner for missing years before shipping.

### 2.7 Contact / Book a call
- Two columns stay. Left: the short form (done). Right: summary card plus "What happens next" in three steps (call, quote, 50% advance and start in 24 hours).
- Submit success: React Bits **ClickSpark** already exists as `pressSpark`; add a calm check-mark draw (SVG `stroke-dashoffset`, 400ms).
- Optional later: Cal.com link next to the form so people pick a real free slot.

### 2.8 Footer
- Keep `FooterWordmark`. Add a final band: "Have a project? Book a call" with one button. Part: Aceternity **Lamp** effect ported to a CSS gradient (no canvas).

## 3. Motion system (GSAP)

| Token | Value | Use |
|---|---|---|
| `swissOut` ease | existing | entrances |
| Entrance | `y 24 -> 0`, `opacity 0 -> 1`, 0.7s, stagger 0.06 | text and cards |
| Scrub | ScrollTrigger `scrub: 0.6` | Skyro frame tilt, timeline line |
| Hover | 200ms `ease-out` | cards, buttons |
| Pointer follow | `gsap.quickTo(..., { duration: 0.4 })` | spotlight, magnetic |

- Kill every ScrollTrigger in `useGSAP` cleanup; pause loops off-screen (`onToggle`).
- No scroll-jacking, no pinned sections longer than one viewport.

## 4. Order of work (one PR each)

1. Hero: spotlight, rotating sector word, proof strip. 
2. Work: Skyro container-scroll frame, status chips, remove filler tile.
3. Services: bento sectors with spotlight cards, moving border on featured package.
4. Journey timeline (after the owner confirms years).
5. Brands LogoLoop, Nav persistent CTA, footer CTA band.
6. Phone pass at 390px and 768px, Lighthouse (LCP under 2.5s, CLS under 0.05), reduced-motion pass.

## 5. Done when

- Every section answers "what, proof, or call" and has one clear action.
- `npx tsc --noEmit` and `npx eslint components` clean.
- Reduced motion shows no movement beyond fades.
- No fabricated numbers; owner signs off on journey dates and the client count.
