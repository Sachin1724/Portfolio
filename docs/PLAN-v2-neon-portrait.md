# PLAN v2: Neon lime, portrait, and motion (Sachin Dada)

Supersedes the visuals of PLAN-swiss-portfolio.md and PLAN-personal-brand.md once the current small fix list
(hero bigger, arrows `->`, Rates hover, no tool icon boxes) has landed. Copy and facts from PLAN-personal-brand.md stay.
Inspirations: `2.jpg` (dark, giant name behind a portrait cutout, arc gallery, closing portrait CTA) and
`3.jpg` (light, inline arrow pill in the headline, tall rounded tile row with a taller middle, lime accent).

## 1. Design Read and dials

**Design Read:** a Swiss film-slate for one person: tall condensed type on a 12-col grid, ink and paper
grounds, Sachin himself standing in front of his own name, and one neon lime "playhead" that marks
every live thing on the page.

| Dial | Now | v2 | Why |
|---|---|---|---|
| ENERGY | 3/10 | 7/10 | Owner says "very static": a person, a saturated accent and pointer response add life without new content. |
| RHYTHM | uniform paper ledgers | alternating ink/paper grounds, tiles break the ledger cadence | Every section looked the same height and texture. |
| MOTION | entrance + 2 scrubs | hero 3D reel, kinetic type, drawn lines, clip wipes, lime curtain, 2 pins, marquee | Motion is the main fix the owner asked for. |

What changes vs the current page, one reason each:
- Red `#C42A1C` out, lime in: owner request; lime reads as "record/live" on ink and pairs with the playhead idea.
- Hero H1 becomes his name with the portrait in front: the page sells a person, the inspiration proves the format.
- Grounds alternate (see 2): lime only works on ink; paper keeps the Swiss DNA and long text readable.
- Work gets a fan gallery above the existing ledger: real thumbnails become visible without hover.
- About shows him as the tall middle tile, Contact closes on his portrait + CTA: three different views of one person.
- Rounded 20px only on photo tiles; kept: fonts, 12-col grid, ledgers, accordion, WorkHoverPlane, Lenis.

Refused from inspirations: years/clients/projects counters, 5-star testimonial cards, 3-plan pricing cards with a
"popular" highlight, client logo strip, sparkle/asterisk marks, blob backgrounds, 3D cartoon icons, blue second accent.

## 2. Palette and type tokens
| Token | Hex | Role |
|---|---|---|
| `ink` | `#111111` | dark ground, text on paper and on lime |
| `paper` | `#F1EFEA` | light ground, text on ink |
| `graphite` | `#5E5B55` | secondary text on paper only |
| `graphite-ink` | `#8A8780` | secondary text on ink only |
| `lime` (replaces `signal`) | `#CCFF33` | the one accent |

R-29: 2 core (ink, paper) + 1 neutral pair (graphite, same hue family) + 1 accent. Pass.

Contrast (computed, WCAG 2.x):
| Pair | Ratio | Use |
|---|---|---|
| lime on ink | 16.11 | text, playhead, focus ring on ink: OK |
| ink on lime | 16.11 | CTA labels, marker highlight text: OK |
| paper on ink | 16.43 | body on ink: OK |
| graphite-ink on ink | 5.27 | meta on ink: AA |
| graphite on paper | 5.89 | meta on paper: AA |
| lime on paper | 1.02 | BANNED for text, icons, focus ring, borders |

Rule on paper grounds: lime appears only as a fill under ink text and always with a 1px ink edge, so the
shape is not carried by colour alone. Focus ring: lime on ink sections, ink on paper sections.

Theme: alternating grounds, ink-led. Ink: Hero, Tools marquee, Work, Rates, Contact. Paper: About, Stat Index, Process.
- All-ink rejected: long ledgers (Stat Index, Process) on ink tire the eye and drop the paper Swiss identity.
- All-paper rejected: lime has no contrast on paper, so the accent would vanish.

Mechanism: each `<section>` gets `data-ground="ink|paper"`; globals.css sets `--bg --fg --muted --focus` per value,
components use `bg-[var(--bg)] text-[var(--fg)]`. One rule, no per-component colour forks.

Type: keep Antonio (tall condensed display, confirmed), Inter body, JetBrains Mono meta. New size token
`name: clamp(6rem, 27vw, 26rem)` line-height 0.8 for the hero name. No font change.

## 3. How the owner appears

### Asset (one file, no new photos)
`hero.png` is 1800x2568, transparent, mirrored (lanyard "RENESAS" and "EDGE AI 2026" read reversed), with
yellow-green bokeh blobs left around the head (top-left and top-right of hair) and a pale ragged halo at the
shirt edges. Prep (Phase 0) produces `public/assets/sachin-portrait.webp` plus `public/assets/sachin-portrait.png` master:
1. Flip horizontally (`sharp.flop()`), so the lanyard reads correctly. Owner confirms (Q1).
2. Remove blobs: zero alpha where pixel is green-dominant (`g > r*1.08 && g > b*1.25 && g > 90`); skin is red-dominant,
   shirt is blue/beige, hair is dark, so the key only hits foliage. Then threshold alpha `< 40 -> 0`.
3. Kill the halo: erode alpha 1px (min filter 3x3) then blur alpha 0.6px. Clean on ink and on lime.
4. Trim transparent bounds, resize to 1600w, webp q82 alphaQuality 90.
5. Bottom edge is a hard crop at the waist: every placement fades it with
   `mask-image: linear-gradient(to bottom, #000 82%, transparent)`. That is the only CSS mask needed.
Fallback if step 2-3 leaves artefacts on the 1440 screenshot: owner re-cuts once in remove.bg or Photoshop
"Select Subject" from the original photo (5 minutes), same file name, no code change.

Rendering: `next/image` with `src="/assets/sachin-portrait.webp"`, explicit `width={1600}` `height` (from trimmed size),
`sizes` per placement, `priority` only in Hero, `quality={80}`; add `images.formats: ['image/avif','image/webp']` in
next.config. Crops = wrapper with `overflow-hidden` + `object-cover` + `object-position` / `scale`, same asset.
Alt: Hero `"Sachin Dada, arms crossed, wearing a plaid shirt and an event lanyard"`; About and Contact `alt=""`
(decorative repeat, the heading next to it names him).

### Hero (ink ground). Layers, back to front:
1. ink ground. 2. `SACHIN` in paper Antonio, `text-name`, full bleed, baseline at ~62% hero height.
3. HeroReel 3D (section 4a) behind his torso; fallback = lime block, a square-cornered timeline clip, cols 6-9, 30% height to bottom.
4. portrait, cols 5-10, head rising above the name's cap height, so head and shoulders occlude the middle letters (CHI).
5. playhead: 2px lime vertical line with a mono timecode tag `00:00:22:24` (fixed decorative, aria-hidden) that sweeps
   left to right on load and settles at the right edge of the portrait. It cuts the name: letters right of it render
   in `graphite-ink` (a second clipped copy, `clip-path: inset(0 0 0 X%)`, aria-hidden), the "cut" concept kept.
6. meta: role line, bio, CTAs.
H1 text in DOM: "Sachin Dada. I cut films. I build sites." Visual: name is the giant word; "I CUT FILMS [->] I BUILD SITES"
sits in `d2` with an inline lime pill holding `->` (adopted from `3.jpg`), the pill is the link to `#work`.

```
DESKTOP 1440 (ink)                                               
| SACHIN DADA                        WORK  ABOUT  RATES  [EMAIL ->] |
| I CUT FILMS [==->] I BUILD SITES          |    Freelance video     |
|                       .--------.         |    editor since 2022,   |
|                      ( head    )   |lime| |    web developer. BPUT  |
|  SSSS  AAA  CC||  .--'        '--.|    | |    B.Tech CSE. Teaches  |
|  S    A   A C  |  |  arms crossed  |    | |    web dev in Odia.     |
|  SSSS AAAAA C  |  |   (portrait)   |    | |   [SEND A BRIEF ->]     |
|     S A   A C  |  |                |    | |    DM @iamsachindada    |
|  SSSS A   A CC||  |                |    |playhead 00:00:22:24     |
|_______________________ fade mask _______________________________|
```
Grid: name cols 1-12; lime block cols 6-9; portrait cols 5-10 (`sizes="(min-width:1024px) 42vw, 92vw"`);
meta cols 10-12 top-aligned with the head.

```
MOBILE 390 (ink)
| SACHIN DADA        [MENU] |
| SACHIN  (name, 27vw)      |
|   .----.  |lime|          |
|  ( head )  head overlaps  |
|  | portrait 58svh   |     |
|__fade_____________________|
| I CUT FILMS [->]          |
| I BUILD SITES             |
| bio (4 lines)             |
| [SEND A BRIEF ->] full w  |
| DM on Instagram           |
```
Mobile: name 1 line at 27vw (6 letters fit in 358px), portrait 80vw wide centred, lime block 50vw behind torso,
no parallax, playhead sweep only.

### About (paper ground): tile row, portrait as the tall middle tile
Second view = bust crop (`object-position: 50% 8%`, scale 1.6, head and shoulders, cut at chest), on a lime fill
with 1px ink edge, radius 20px. Different composition: tight, eye-level, not the full standing figure.
Desktop order: CUT, CODE, BUST (tallest), TEACH, SONY A6700; manifesto heading + existing copy below, cols 4-11.
Tiles: heights 72/80/100/80/72%, staggered base like `3.jpg`. CUT and CODE use real images (`Carousel1.jpg`, `solaris.jpg`);
TEACH and SONY A6700 are ink text tiles (no stock image, no icon). Mobile 390: horizontal scroll-snap row,
bust tile first and 72vw wide, others 56vw; visible scrollbar hint via peeking next tile.

### Contact (ink ground): closing portrait
Third view = waist-up full width of the figure (`object-position: 50% 0`), right side cols 7-12, bottom fading
into the footer rule; the lime block repeats behind him at 40% height (bookend to Hero). Left cols 1-6:
`LET'S CUT THE NEXT ONE.` in name-scale Antonio, `[EMAIL ME ->]` lime fill, `DM @iamsachindada ->` text link, copy-email
button (existing). Mobile: portrait 70vw above the heading, cropped at chest, CTAs full width below.

## 4. Make it feel alive: 3D, motion graphics, transitions
Owner can see none of the current motion (WorkHoverPlane only fires on hover; GSAP is small reveals). v2 adds a
visible layer in the first viewport and at every section boundary. GSAP 3.15 includes SplitText and DrawSVG free
(no new dependency). Every GSAP block: `useGSAP` + `gsap.matchMedia()`, `(prefers-reduced-motion: no-preference)`;
pointer blocks add `and (hover: hover) and (pointer: fine)`.

### 4a. Hero 3D: "the wireframe reel" (`components/HeroReel.tsx`, R3F)
One object, editor meets developer: a film reel (outer ring, hub, 5 spoke cut-outs) drawn as lime wireframe lines
(`EdgesGeometry` + `LineBasicMaterial`, code look) with one solid ink face so it reads as an object, not a glow.
Sits behind the portrait, centred on his shoulders, ~0.9x portrait width, replaces the CSS lime block on WebGL devices.
- Behaviour: idle spin Y 0.15 rad/s; pointer tilts it (lerped, max 0.25 rad); scroll velocity from Lenis adds spin
  (a reel "scrubbing"); on hero exit it slides down and scales 0.8 with the M3 scrub. Hovering a CTA speeds spin 2x for 400ms.
- Budget: under 2k vertices, no textures, no postprocessing, no shadows, no lights (basic materials).
  `dpr={[1, 1.5]}`, `antialias`, `gl={{ powerPreference: "low-power" }}`, canvas `pointer-events: none`, `aria-hidden`.
- Frameloop: `"always"` only while the hero is in view (IntersectionObserver), `"never"` when out; JS for the scene
  under 25KB gz beyond three/fiber already in the bundle. Load with `dynamic(ssr:false)` after first paint
  (`requestIdleCallback`) so the portrait stays the LCP.
- Fallbacks: no WebGL (`getContext("webgl2"|"webgl")` null) -> CSS lime clip block from section 3. Reduced motion ->
  render one static frame (`frameloop="demand"`, no invalidate). Touch/390 -> same reel, dpr 1, no pointer tilt, spin from
  scroll only, 0.7x size behind his head.
- Context cap: max 2 live WebGL contexts (HeroReel + WorkHoverPlane). WorkHoverPlane stays mount-on-demand and
  HeroReel is `"never"` once Work is in view, so only one renders at a time.

### 4b. Motion graphics and kinetic type
- Timeline ruler: an SVG ruler (ticks every 8px, longer every 40px, mono timecodes) runs along the top of Work and
  Process; its lime playhead and a lime progress line are scrubbed to section scroll progress. Swiss, functional, real.
- Drawn lines: section hairlines and the hero playhead draw with DrawSVG (`0% -> 100%`) as they enter.
- Kinetic type: SplitText `chars` on the hero name and each section heading, chars rise from a mask with 0.02s stagger;
  the About manifesto splits by `lines` and reveals line by line on scroll.

### 4c. Section transitions (pins max 2: Work fan, Process)
- Clip wipe: each ground change (ink<->paper) scrubs the incoming section from `clip-path: inset(6% 3% 0 3% round 20px)`
  to `inset(0)` as its top travels 100%->60% of the viewport. Not pinned.
- Lime curtain, used once, before Contact: a full-width lime panel rises over the end of Process (`yPercent 100->0`),
  then lifts away (`yPercent 0->-100`) revealing the ink Contact, scrubbed over 60vh. A cut to the final shot.

### 4d. Every motion
| # | Motion | Purpose | Trigger | Lib | Duration / ease | Reduced motion | Mobile 390 |
|---|---|---|---|---|---|---|---|
| M1 | Hero load: name chars, reel scale-in, portrait rise, playhead draw, meta | First 1.4s says person, cut, name | load | GSAP SplitText, DrawSVG | 0.8s expo.out, stagger 0.02; total 1.4s | final state | same, shorter (1s) |
| M2 | Pointer parallax on name/reel/portrait | Hero answers the visitor | pointermove | GSAP quickTo | 0.6s power3, +-8/14/22px | off | off |
| M3 | Hero exit push | Camera-push into Work | scroll | GSAP scrub 0.6 | scroll-linked | off | on |
| M4 | Wireframe reel spin/tilt | Visible 3D, editor+dev idea | idle, pointer, scroll velocity | R3F + Lenis | lerp 0.08 | one static frame | spin from scroll only |
| M5 | Cursor playhead marker (2x20 lime bar, `OPEN` on tiles) | One live point | pointermove | GSAP quickTo | 0.25s power3 | not mounted | not mounted |
| M6 | Magnetic lime CTAs | Invite the click | pointer near | GSAP quickTo | 0.3s in, 0.4s out power3 | off | off |
| M7 | Tools marquee + Pause button | Real range, idle motion | always | CSS keyframes | 40s linear | static wrapped list | 60s, same pause |
| M8 | Work fan (PIN 1) | Real thumbnails on a stage | scroll | GSAP ScrollTrigger pin | 120vh scrub 0.8 | flat tilted row | snap row, no pin |
| M9 | Timeline ruler playhead | Progress as a film timeline | scroll | GSAP scrub, SVG | scroll-linked | static ruler | ruler, no timecodes |
| M10 | Process playhead (PIN 2) | 4 steps as a timeline | scroll | GSAP pin | 100vh scrub | static list | no pin, ruler only |
| M11 | Clip wipe between grounds | Ground change reads as a cut | scroll | GSAP scrub clip-path | scroll-linked | none | inset 0 2% only |
| M12 | Lime curtain before Contact | The final cut | scroll | GSAP scrub | 60vh | none | same |
| M13 | Heading char reveals, manifesto lines | Type arrives like a title card | enter 80% | GSAP SplitText | 0.6s expo.out once | static | same |
| M14 | DrawSVG hairlines | Structure draws itself | enter 85% | GSAP DrawSVG | 0.5s --ease-out once | static | same |
| M15 | Lime marker under FILMS, SITES, ODIA, NEXT ONE | Point at key words | enter 80% | CSS + GSAP class | 0.5s --ease-out | shown | same |
| M16 | Counter: "SINCE 2022" year roll 2000->2022 | Only true number | enter | GSAP | 0.8s power2.out once | 2022 | same |
| M17 | Hover: tile straighten/lift, row x 6px + lime rule, arrow x 4px, press .97 | Feedback | hover/press | CSS | 100-220ms --ease-out | 0.01ms | press only |
| M18 | WorkHoverPlane (existing R3F) | Thumbnail follows ledger hover | row hover/focus | R3F | existing | off | off |

Rules (Emil Kowalski): animate transform, opacity, clip-path and stroke only; UI feedback under 300ms with
`--ease-out: cubic-bezier(0.23,1,0.32,1)`; entrances 0.5-0.9s `expo.out`; scrubs `ease: none`; `will-change` only on
hero layers, cursor marker and the curtain. `ScrollTrigger.refresh()` after fonts and portrait load.

Marquee content (real, from `SKILL_CATEGORIES`, text only, ` / ` separated): Premiere Pro, After Effects, DaVinci Resolve,
Audacity, Figma, HTML & CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express, MongoDB, PostgreSQL, Git & GitHub, Shot on Sony A6700.

## 5. Section-by-section
Order: Hero, ToolsMarquee (new, ink), Work, About, Stat Index, Rates, Process, Contact.
- **Hero (ink):** see 3. Adopt: giant name behind cutout, short bio beside, one CTA (`2.jpg`); inline arrow pill (`3.jpg`).
  Refuse: "available for hire" pill above the name, years/clients counters, logo strip.
- **ToolsMarquee (ink, new):** in the `2.jpg` logo-strip slot, tool names only, mono graphite-ink. Refuse: icon boxes, logos.
- **Work (ink):** fan gallery on top, ledger below (unchanged logic, recoloured, WorkHoverPlane kept for rows).
  Fan items = projects with a non-broken `image|thumbnail` (all 5 today). A project without an image becomes a
  title tile: lime fill, ink Antonio title, mono format line. Fewer than 3 items total: skip the fan, render a tilted
  row. Each tile is a link to the project's primary link (`data-cursor="open"`), else scrolls to its ledger row.
  Centre of the arc: `SEE IT MOVE` heading + `[SEND A BRIEF ->]`. Adopt: arc of tilted rounded images (`2.jpg`).
  Refuse: invented product shots.
```
          [t2]   [t3]   [t4]
      [t1]                    [t5]        tiles 220x280, radius 20, rotate -24..24
              SEE IT MOVE                 mobile 390: no arc, scroll-snap row
            [SEND A BRIEF ->]             of tiles at 70vw, rotate +-3deg
```
- **About (paper):** tile row + manifesto (see 3), from `3.jpg`. Refuse: 3D icons, blobs, asterisks.
- **Stat Index (paper):** keep tabs; active tab = ink on lime with ink edge; no KPI-style numbers.
- **Rates (ink):** ledger with real `PACKAGES` prices, open row lime left rule + lime price. Refuse: plan cards, "popular".
- **Process (paper):** numbered 01-04 kept (`2.jpg` numbered services is the Swiss-compatible bit), M10 pin on desktop.
- **Contact (ink):** see 3. Email + Instagram DM both primary (owner confirmed).
- **Nav:** ink bar always, paper links, active section underline in lime, `EMAIL ->` lime fill on the right.

## 6. Build phases (agy edits files only; caller runs every shell command)
Each phase ends with caller: `npx tsc --noEmit`, `npm run lint`, screenshots 1440 and 390, and a 5s screen recording
(Claude in Chrome gif) for any phase with motion, sent to the owner. The visible layer ships first.
- **P0 Asset prep.** agy writes `scripts/prep-portrait.mjs` (sharp, steps 3.1-3.4, input path as argv). Caller checks
  `node -e "require('sharp')"` (ships with Next 15; else `npm i -D sharp`), runs it on `C:\Users\sachi\Downloads\hero.png`.
  Accept: lanyard reads RENESAS left to right; no green pixels on ink and on lime previews; webp under 250KB.
- **P1 Tokens.** `signal`->`lime #CCFF33` everywhere (grep `signal|C42A1C` = 0), `name` size, `data-ground` vars and
  focus rule, `images.formats`. Accept: focus ring visible on both grounds.
- **P2 Hero + 3D reel (owner sees it).** portrait layers, next/image priority, inline pill, `HeroReel.tsx` (4a), M1-M4.
  Accept: reel visible on load at 1440 and 390; no-WebGL and reduced-motion fallbacks shown by emulation; LCP is the
  portrait; no horizontal scroll at 390; FPS steady at 60 on the caller's laptop (Performance panel 5s).
- **P3 Motion layer (owner sees it).** SplitText heading reveals (M13), DrawSVG hairlines (M14), timeline ruler (M9),
  clip wipes (M11), lime curtain (M12), ToolsMarquee (M7), `components/PointerFx.tsx` for M5 + M6.
  Accept: scroll recording shows a transition at every ground change; marquee pause works by keyboard; marker absent on touch.
- **P4 Work fan.** M8 + title-tile fallback + mobile snap row; HeroReel switches to `"never"` in Work. Accept: broken image
  URL shows a lime title tile; pin releases with no jump on real wheel scroll; max 2 WebGL contexts (`chrome://gpu` or count canvases).
- **P5 About.** tile row, bust crop, M15, M16. Accept: bust is a visibly different crop from Hero.
- **P6 Grounds pass.** Stat Index, Rates, Process via `data-ground`, M10 pin, M17. Accept: exactly 2 pins in ScrollTrigger list.
- **P7 Contact.** closing portrait, CTAs, lime bookend. Accept: email and Instagram reachable in 1 tab from heading.
- **P8 QA** (section 7); delete `ToolIcon.tsx` if no imports remain.

## 7. Test plan
- `npx tsc --noEmit`, `npm run lint`: zero errors. Lighthouse mobile: LCP under 2.5s, CLS under 0.05.
- Real wheel scroll (not scrollTo) top to bottom at 1440 in Chrome via Claude in Chrome: pins enter/exit without jumps,
  Lenis and ScrollTrigger in sync, R3F plane still follows ledger hover.
- Screenshots 1440x900 and true 390x844 (device emulation) per section; contrast table rechecked, lime never as text on paper.
- Reduced motion: no pins, marquee, parallax, wipes, curtain or cursor marker; reel is one static frame; all content visible.
- WebGL off (`--disable-webgl` or DevTools): lime block fallback renders; never more than 2 canvases in the DOM.
- Keyboard: skip link, tab through nav, inline pill, marquee pause, fan tiles, ledger rows, rates, contact; focus ring
  lime on ink, ink on paper; no focus lost inside pinned sections.
- Banned strings grep over `components app lib data`: `follower|reach|20\+|200\+|testimonial|sparkle|\u2014|★`,
  plus emoji range; expect 0 in rendered components (constants.ts `fallbackEmoji` is unused, leave or remove).

## 8. Open questions for the owner
1. The photo is mirrored; after flipping, the lanyard reads correctly. Confirm your hair parts on that side in real life.
2. If the scripted cleanup leaves edges, can you re-cut the original photo once in remove.bg (or send the uncut original)?
3. Hero name: `SACHIN` (giant) with "Sachin Dada" small, or `SACHIN DADA` on two lines?
4. Lime `#CCFF33` OK, or slightly yellower `#D4FF3A`?

## 9. Risks
- Chroma key may eat yellow-green in the plaid or the lanyard; mitigation: key only outside a central body box, or fallback re-cut.
- Name occlusion can make `SACHIN` unreadable at some widths; mitigation: portrait centred on the gap between I and N, screenshot gate.
- Two pins + Lenis can drift on resize: `invalidateOnRefresh` and refresh after fonts/portrait load (also in 4d rules).
- Hero WebGL on low-end phones: dpr 1, frameloop never off-screen; if FPS < 50 in P2, ship the static block on touch.
- Lime fatigue: if lime count on one screen exceeds 3 elements, drop the marker highlight first.
- Builder conflict: the current fix-list builder must finish before P1 (both touch Hero, globals.css, tailwind config).
