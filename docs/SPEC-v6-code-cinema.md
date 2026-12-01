# SPEC v6: CUT / COMMIT (code x cinema)

Owner: Sachin Dada (Sachidananda Mallick). Supersedes the Swiss-only rules of v3 to v5 where they conflict; keeps their honesty, a11y and perf rules.
Builder (agy) edits files only. Caller runs `shadcn add`, `tsc`, `lint`, screenshots. No em dashes, no emoji, no invented facts anywhere in copy.

## 1. Concept

**CUT / COMMIT: the page is a film that compiles. Every chapter is a shot on a timeline and a commit in this repo, and the scroll is the playhead that renders source into picture.**

Why it fits: he cuts films and builds sites. The two crafts share one vocabulary (timeline, render, cut, build, take, commit) and the page speaks both at once instead of alternating.

Merge rules (the grammar every section obeys):
- **Slate = file header.** Each chapter opens with a slate strip: left half cinema (`SC 03  WORK  TAKE 1`), right half code (`components/Work.tsx`). File names are the real files of this site, so the code side is honest by construction. No fake hashes, no fake line counts, no fake commit messages.
- **Timeline = file tree.** Desktop left rail (SectionRail) becomes an explorer: `app/page.tsx` with branches `├─ Hero.tsx` ... `└─ Contact.tsx`; the active file is lime with a caret. The same list renders as clips on a bottom timeline bar (section 4). One data source, two views.
- **Picture = output.** Big Anton type, photos and the 3D badge are the "render". Mono UI (timecode, prompts, logs) is the "source". Mono never exceeds 14px body or 12px labels, so code reads as instrumentation, not decoration.
- **Lime is the signal** (caret, playhead, REC-ready CTA, active file). **Red is the tally light** (REC dot, live timecode). Nothing else glows.

### Palette (measured, WCAG 2.x)
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ink` | #111111 | dark ground | paper on ink 16.43 |
| `--paper` | #F1EFEA | light ground | ink on paper 16.43 |
| `--lime` | #CCFF33 | signal, CTA fill, caret | lime on ink 16.11; ink on lime 16.11; **never lime text on paper (1.02)** |
| `--rec` (new) | #FF3B2F | tally: REC dot, live TC, error lines in logs | on ink 5.32 (AA text); ink on rec 5.32; on paper 3.09: **UI marks only, no text** |
| `--rec-paper` (new) | #C9301F | red text on paper (log `[err]`, TC on paper) | on paper 4.65 AA |
| `--leak` (new) | #FFB23F | light leak, glare sweeps only; never text | on ink 10.51 (if ever needed) |
| `--graphite` | #5E5B55 | muted on paper | 5.89 |
| `--graphite-ink` | #8A8780 | muted on ink | 5.27 |
No purple, no blue, no gradient washes. The only gradients allowed: vignette (black alpha) and the light leak radial (amber alpha).

### Type
- Anton: display only (chapter titles, SACHIN, prices). Uppercase, tracking -0.01em, leading 0.86.
- Inter: body and button labels.
- JetBrains Mono: timecode, slates, prompts, logs, file tree, kbd hints. `font-variant-numeric: tabular-nums` always.
- No fourth family. (League Gothic / Bebas etc. rejected: Anton already owns condensed display; a second condensed face reads as template.)

### Global cinema layer (`components/CinemaLayer.tsx`, mounted once in page.tsx)
| Element | Exact values | Cost |
|---|---|---|
| Grain | Desktop fine pointer: React Bits `Noise` fixed, `opacity 0.05`, `fps 12`, `size 1`, `dust 0`, `scratches 0`, `scanlines 0`, `flicker 0`, `blendMode overlay`, `zIndex 60`, pointer-events none. Mobile, reduced motion, or paused: static CSS grain (inline SVG feTurbulence `baseFrequency .9`, `numOctaves 2`, as background-image on `body::before`, opacity .06). | one 2D canvas desktop only |
| Vignette | `.ground-ink` sections only: `::after` `radial-gradient(ellipse 120% 90% at 50% 45%, transparent 62%, rgba(0,0,0,.38) 100%)` | free |
| Letterbox | two fixed bars `height: 12svh` ink, `transform: scaleY(1 -> 0)` from their outer edge. Used twice: hero cold open, and Contact end card (closes back to 6svh, "the film ends"). Never permanent. | transform only |
| Light leak | one fixed div, `radial-gradient(closest-side, rgba(255,178,63,.55), transparent)`, 70vw circle, `mix-blend-mode: screen`, opacity 0 -> .35 -> 0 over 600ms, x from -30vw to 110vw. Fired only on ink -> paper GroundWipe. | one layer, 3 fires per visit |
| Anamorphic flare | one 1px lime line, 0 -> 60vw width, opacity .8 -> 0, 500ms, crosses SACHIN once on hero load. Not repeated. | free |

## 2. Component curation (React Bits, 12 of max 16)
All verified with `shadcn view`: only Lanyard uses WebGL; TextType needs gsap (installed); TargetCursor needs react-dom (installed); the rest have no deps. All ship reduced-motion handling except where noted.

| # | Registry name | Where | Why it serves code x cinema | Deps | Perf risk | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|
| 1 | Noise | CinemaLayer | 35mm grain over everything ties sections into one stock | none | low (2D canvas 12fps) | CSS static grain | static grain |
| 2 | TextType | Hero prompt, Contact prompt | terminal caret = code side of the cold open | gsap | low | same | full text, static caret |
| 3 | Lanyard | About (crew pass) | he wears an event badge in the portrait; the badge becomes a draggable 3D crew pass. The only WebGL scene | three (see risk R1) | **high**, IO paused, lazy | `interactive=false`, dpr 1.5 | static CSS card |
| 4 | SplitFlapText | slates, Rates prices | departure board = slate/clapper mechanics, flips to real data | none | low | same, shorter | final text |
| 5 | Counter | Index | odometer roll reads as timecode digits | none | low | same | final number |
| 6 | PixelTransition | Work cards | frame dissolves into its "source" face (type, role, stack) | none | medium (DOM grid) | `trigger="click"`, gridSize 8 | crossfade 0ms swap |
| 7 | TargetCursor | global | viewfinder corner brackets snap to targets = camera framing | react-dom | low | not mounted | not mounted |
| 8 | StarBorder | primary CTA | the travelling light is a render progress bar around the button | none | low | static border | static border |
| 9 | Magnet | primary CTAs | small pull = focus pull toward the action | none | low | off | off |
| 10 | GlareHover | ghost buttons, rate cards, brand names | glare sweep = light leak across glass | none | low | on tap only | off |
| 11 | HoldButton | Copy email | tap copies; hold shows liquid fill "render" then `copied` | none | low | same | no fill anim |
| 12 | ClickSpark | Contact CTA group only | spark dashes = splice marks on a cut | none | low | same | `disabled` |

Hand-rolled (no React Bits needed): decrypt/scramble via GSAP `ScrambleTextPlugin` (free in installed gsap 3.15), jump-cut glitch (CSS, 2 frames), rack focus (CSS filter), clapper, timeline bar.

**REJECT** (with reason):
- LightRays, Lightning, LaserFlow, Hyperspeed, Particles, Dither, Cubes: shader backgrounds with no story; violate "no random shader".
- ASCIIText: WebGL text, illegible and inaccessible; mono slates already carry the code voice.
- GlitchText, FuzzyText: continuous jitter is cliché; one-shot CSS jump cut instead.
- ShinyText, SpecularButton, FluidGlass, HoloCard, ProfileCard, SpotlightCard, ChromaGrid: gloss, glass and glow = template feel.
- DecryptedText, ScrollVelocity: pull in `motion` (not installed) for things GSAP already does.
- CircularGallery, FlyingPosters, DomeGallery, DepthCarousel, CardSwap, ScrollStack, MorphSlider: duplicate the existing 3D Work fan; canvas galleries render text inside WebGL (a11y loss) and would be a second WebGL scene not earned.
- ModelViewer: no real 3D asset exists; inventing one is decoration.
- TiltedCard, FlipCard: Lanyard is the one physical card; more cards dilute it.
- Crosshair, BlobCursor: TargetCursor is the viewfinder; one cursor.
- SlingButton, FlyingButton: conversion CTAs must be predictable.
- Dock, GooeyNav, PillNav, StaggeredMenu, FlowingMenu: nav works; these read as templates.
- GradualBlur: no reduced-motion handling, backdrop-filter cost on mobile; use CSS mask-image fades.
- CountUp, RotatingText, TrueFocus, AnimatedContent, ScrollReveal, Stepper, ScrollExpand: covered by Counter, TextType, SplitText + GSAP.

## 3. Section by section
Running order stays (page.tsx). Each section gets a slate strip: `SC 0n  NAME  TAKE 1` | `components/Name.tsx`, mono 12px, top rule 1px. On enter the scene name scrambles in (ScrambleText 400ms), the file path types (TextType, once).

**Hero: COLD OPEN** (ink). Layout unchanged. Sequence (total 1.8s, skippable by scroll): letterbox bars open (1100ms) while nav TC starts at `00:00:00:00` and a red REC dot appears; prompt line above H1, TextType, real verbs only: `$ sachin cut` / `$ sachin build` / `$ sachin teach --lang odia`, loop with 2.2s pause, pausable. H1: "CUT" does one jump cut (2 frames offset 6px + 1 frame hidden), "BUILD" lands with caret. SACHIN reveals via existing SplitText, anamorphic flare crosses once. Portrait: viewfinder (4 L-brackets 24px, 1.5px, paper 60%, inset 12px) + rack focus `blur(8px) -> 0` 900ms. Corner readouts, mono 11px, only `REC`, `CAM A` and the TC. No ISO, lens or f-stop values (they would claim a real shot spec).
```
| SACHIN DADA     Work About Index Rates Contact   (REC) TC 00:00:03:12 [Email me] |
| ==================== letterbox bar (opens on load) ============================ |
| $ sachin build_                                         ┌                   ┐   |
| I CUT FILMS.                                              portrait + lime        |
| I BUILD SITES.                                           block, CAM A           |
| intro p / hackathons p                                  └                   ┘   |
| [(REC) Send a project brief ->]  [See selected work ->]                          |
| SACHIN (Anton, flare passes once)                                                |
```
Mobile 390: same order as today; letterbox 8svh; no flare; TextType kept.

**Brands: OPENING CREDITS** (ink). Title card centred: mono `IN ASSOCIATION WITH`, then the client list exactly as in lib/constants.ts (logos where files exist; Skyro Private Limited, odia.iamsoubh.com, Dristy Marketplace as Anton wordmarks if not yet in data, added to constants first, never hard-coded in the component). Names fade up like credits (stagger 120ms). GlareHover on each name/logo (leak colour). No logos invented or redrawn.

**Tools marquee: TIMELINE TRACKS** (ink). Rebuild ToolsMarquee as an NLE: track headers in mono (`V1 EDIT`, `V2 FRONTEND`, `A1 BACKEND`, `A2 OTHER`, mapped 1:1 to SKILL_CATEGORIES). Each tool is a clip chip (ToolIcon slot + name). Tracks drift at 28/36/24/32 px/s alternating direction; GSAP reads Lenis velocity and adds up to 3x speed plus `skewX` max 6deg. A fixed lime playhead line sits at 50%; the chip under it draws its icon on (section 6). Reduced motion or paused: static 4-row wrap, all icons drawn.

**Work: EDIT BAY** (ink). Keep the CSS 3D fan (it is the 3D). Add: each card is a PixelTransition, first face = thumbnail, second face = "source" in mono: `type`, `role`, `tools` straight from the existing Work data. Desktop hover/focus triggers; mobile tap toggles (`trigger="click"`), link stays a separate button `Open ->`. Pixel colour = ink, gridSize 12 desktop / 8 mobile. Above the fan a mini timecode per card, TC = card index * 00:00:04:00 (labelled as index, not duration). No WebGL.

**About: CREW PASS** (paper). Replaces the static portrait with Lanyard (WebGL scene, canvas 1 of max 2).
```
| SC 04 ABOUT TAKE 1                       components/About.tsx |
| [2022 card ink]   |  strap from top edge                    |  CUT / CODE / TEACH |
|                   |  [ CREW PASS card ]  drag / flip        |  list (unchanged)   |
|                   |  front: portrait cutout on lime, name   |                     |
|                   |  back: real hackathon results           |                     |
```
Card faces are composed at runtime on a 2D canvas (portrait webp + Anton name + mono `CREW  EDITOR / DEVELOPER`) and passed as `frontImage`/`backImage` data URLs; back lists BPUT hackathon 3rd, Trident hackathon selected, PMEC IEEE Edge AI national 4th. Props: `strapColor #111`, `cardColor #CCFF33`, `breeze` low, `intro true`. Mount only when the section is within 1 viewport (IntersectionObserver rootMargin 100%), pause render loop when out of view (component already observes visibility). Fallback (no WebGL, reduced motion, saveData, or `hardwareConcurrency <= 4` on coarse pointer): the same composed front face as a static `<img>` rotated -4deg with a CSS strap. Mobile: interactive false (avoid scroll trap), height 62svh, dpr cap 1.5. Visible keyboard text: "Drag the pass to swing it" is decorative; the hackathon results also exist as text in the list for screen readers.

**Index: BUILD LOG** (paper). StatIndex becomes a console pane (ink inset, 1px paper/25 border, mono): lines `[ok] editing for clients since 2022`, `[ok] BPUT hackathon  rank 3`, `[ok] Trident hackathon  selected`, `[ok] PMEC IEEE Edge AI national  rank 4`, `[ok] teaching web dev in Odia`. Numbers use Counter (odometer) rolling once on enter. Lines print with 90ms stagger and a lime caret on the last line. Only facts already in constants; no totals, no "projects shipped" counts unless the data already states them.

**Rates: CALL SHEETS** (ink). Each package card = call sheet: mono header `CALL SHEET 01`, Anton title, price via SplitFlapText flipping to the real price on enter (once), deliverables list unchanged. GlareHover on card hover (leak, opacity .25). CTA per section 5.

**Process: SHOT LIST / GIT GRAPH** (paper). Steps unchanged in copy. Left: vertical git graph (lime nodes, 2px ink line) ; right edge: film perforation strip (CSS repeating-linear-gradient, 10px holes). Desktop: pin #1 (no section pins today; this is the only planned pin, one slot stays in reserve). Scrub moves a playhead down the graph; each step's node fills and its label scrambles in. Mobile and reduced motion: no pin, plain list with nodes filled.

**LimeCurtain: CLAPPER** (lime). Becomes a slate: Anton `SC 09 CONTACT`, mono `TAKE 1  ROLL A  TC <live>`, clapper stick (ink with 45deg paper stripes) rotates -18deg -> 0 in 180ms power4.in when 60% visible, 120ms recoil. Reduced motion: stick shown closed.

**Contact: END CARD** (ink). Letterbox re-closes to 6svh as the section fills the screen. Headline Anton `LET'S MAKE THE NEXT CUT.` A terminal pane: `$ contact sachin` then the email as typed output (TextType once). Buttons per section 5, ClickSpark around the group. Footer = end credits in mono (name, city Odisha, year, "built with Next.js and GSAP" which is true).

## 4. Motion system
**Transitions between sections** (only these four, mapped, never random):
| Transition | Where | Mechanics |
|---|---|---|
| Wipe | existing GroundWipe on every ground change | keep; scrub; plus light leak on ink -> paper only |
| Slate | every chapter start | slate strip scramble + 1 frame white flash (opacity .12, 40ms) at strip top. Flash off in reduced motion |
| Match cut | Hero lime block -> About lime pass card | same lime, same right column, same 4:5 ratio, so the cut reads as continuity without animating anything |
| Iris | Process -> Clapper | `clip-path: circle(0% -> 150%)` at viewport centre, scrubbed over 60vh |

**Scroll choreography**: Lenis drives ScrollTrigger (existing SmoothScroll). Max 2 pins total: Process now; the reserve slot may go to the Work fan only if P5 screenshots show it needs one. All other effects are one-shot `onEnter` or short scrubs. `ScrollTrigger.refresh()` after Lanyard mounts and after fonts load.

**Timeline bar** (`components/Timeline.tsx`, desktop >= 1024 fine pointer): fixed bottom, 28px, ink/90. Left: transport button (pause/play motion). Centre: one clip per section, widths proportional to section heights, labels = file names, playhead = scroll progress (lime 2px). Clips are `<a href="#id">` (keyboard and screen-reader native); click seeks via `lenis.scrollTo`. Right: TC (24fps from scroll px). Mobile: 3px lime progress line under nav only.

**Cursor**: TargetCursor mounted only when `(hover: hover) and (pointer: fine)` and not reduced motion; `targetSelector "a, button, [data-cursor]"`, `cursorColor #F1EFEA`, `blendMode difference`, `cornerSize 10`, `thickness 1.5`, `padding 6`, `spinDuration 0` (no spinning; a viewfinder does not spin), `hideDefaultCursor true` except over `input, textarea, [contenteditable]`. Replaces PointerFx cursor marker (delete the duplicate).

**Micro-interaction catalogue**
| Element | Interaction |
|---|---|
| Primary CTA | Magnet pull (strength 6), StarBorder render loop on hover/focus, REC dot blinks (steps(1) 1s), arrow slides 4px, press scale .97 |
| Ghost CTA | GlareHover leak sweep once per hover, arrow slides |
| Terminal CTA | caret blinks on hover/focus, label prefix `$` turns lime, copy confirm via aria-live |
| Nav link | underline grows from left 160ms; active = lime caret before label |
| Work card | pixel dissolve to source face |
| Tool chip | icon draw-on at playhead / hover; colour swap on hover |
| Slate | scramble name, type path |
| Pause control | icon morph pause <-> play (two rects -> triangle via clip-path) |

**Easing and duration**
| Token | Curve | Duration | Use |
|---|---|---|---|
| cut | `steps(1)` | 0 to 83ms (2 frames) | jump cut, REC blink |
| snap | `cubic-bezier(.23,1,.32,1)` (`--ease-out`) | 160ms | hovers, underline, arrow |
| press | same | 90ms | button press |
| reveal | `power4.out` | 700ms | text, credits |
| dolly | `cubic-bezier(.76,0,.24,1)` | 900ms or scrub | wipes, iris, letterbox |
| clap | `power4.in` + `back.out(2)` | 180 + 120ms | clapper |
| leak | `sine.inOut` | 600ms | light leak |
| flap | linear steps | 45ms per flip | SplitFlapText |
| roll | `power3.out` | 1200ms | Counter |

**Reduced-motion map** (`prefers-reduced-motion: reduce`, and the pause control applies the same map at runtime via `html[data-motion="off"]`): grain static; letterbox, flare, leak, slate flash off; scramble/typing show final text; jump cut off; rack focus off; Lanyard -> static img; marquee -> static grid; PixelTransition -> instant swap; Counter/SplitFlap -> final values; Process no pin; iris -> instant; TargetCursor and Magnet off; StarBorder static. Lenis stays off under reduce (existing behaviour, verify).

## 5. Buttons (`components/Btn.tsx`, one file, three exports)
| Variant | Build | Used for |
|---|---|---|
| `BtnRec` (primary) | Magnet > StarBorder (`backgroundColor #CCFF33`, `textColor #111`, `color #111`, `trailColor rgba(17,17,17,.4)`, `thickness 1.5`, `radius 0`, `stars 1`, `glow 0`, `sparkle false`, `duration 3.2`, hover-only) > `<a>`; red REC dot left of label; BtnArrow right | Hero "Send a project brief", Contact "Send a project brief", Nav "Email me" (compact: no StarBorder, no Magnet) |
| `BtnGhost` | GlareHover (`glareColor #FFB23F`, `glareOpacity .35`, `glareAngle -30`, `playOnce`, `borderRadius 0`, `background transparent`, border 1px paper/40 on ink, ink on paper) > `<a>` + BtnArrow | Hero "See selected work", Rates package CTAs, Contact "Email me" |
| `BtnCmd` | mono, `$ ` prefix, 1px border, caret | Contact "DM @iamsachindada" (`https://www.instagram.com/iamsachindada`, from SOCIAL_LINKS), "Copy email" = HoldButton (`onTap` and `onHold` both copy, `holdTime 600`, `fillColor #CCFF33`, `doneLabel "copied"`, `resetAfter 1800`, `radius 0`, `wave false`, `glow false`) |
| Transport | 32px square, ink, paper icon | "Pause motion" / "Play motion" in Timeline bar and in hero corner on mobile |
Rules: every button is a real `<a>` or `<button>` (wrappers never take focus); min target 44x44; focus ring 2px `--focus` offset 3px, never removed; label text identical to today's CTAs; `aria-pressed` on transport; copy result announced in a `role="status"` node; mailto/DM links keep `href` so they work without JS.

## 6. Icons (`components/ToolIcon.tsx`, extend the existing slot)
- Data: add optional `icon?: string` (file name in `/public/icons`) per skill in SKILL_CATEGORIES. No runtime directory scanning.
- With file: fetch `/icons/<file>.svg` (same origin only), inline it after sanitising (drop `<script>`, `on*` attrs, external `href`), set `aria-hidden`, chip carries the text name. Draw-on: every `path, line, polyline, circle, rect, ellipse` gets `pathLength="1"`, `stroke: currentColor`, `stroke-width .75`, `stroke-dasharray 1`, dashoffset 1 -> 0 over 600ms `--ease-out`; original fills fade in from 60% to 100%. Hover swap: monochrome `currentColor` -> original colours 160ms (CSS filter `grayscale(1) -> 0` on fill layer).
- Without file (placeholder, honest, not a fake logo): 28px "film frame" box: 1px border, 3 perforation dots top and bottom, two-letter mono monogram derived from the name (`Video Editing` -> `VE`, `Next.js` -> `NX`, `Git & GitHub` -> `GH`). Draw-on animates the frame border the same way, so swapping in real SVGs later changes no motion code.
- Trigger: playhead crossing (Tools marquee), hover/focus elsewhere; once per chip per visit. Reduced motion: final state.

## 7. Build phases (each ends green before the next)
Acceptance for every phase: `npx tsc --noEmit` 0 errors; `npm run lint` 0 errors; wheel scroll top -> bottom at 1440 with no stuck pin or jump; `node shot.mjs <prefix> 1440 900 #work #about #rates #contact` and `node shot.mjs <prefix> 390 844` look right; overflowX 0 at both widths (current 1440 run reports -15: fix in P1); `document.querySelectorAll('canvas').length`: desktop <= 2 at any scroll position (Noise + Lanyard), mobile <= 1; no console errors; reduced-motion emulation shows final states.

**P1 Cold open + film stock (owner sees the new look at once)**. `npx shadcn@latest add @react-bits/Noise-TS-TW @react-bits/TextType-TS-TW --yes`. New CinemaLayer.tsx (grain, letterbox, vignette class, leak element, flare), tokens `--rec --rec-paper --leak` in globals.css, Hero cold open (prompt, jump cut, viewfinder, rack focus, REC dot). Check: settled hero shot has no bars or flare left on screen; grain visible at 100% zoom; 390 shot uses CSS grain (canvas count 0).

**P2 Buttons**. `npx shadcn@latest add @react-bits/StarBorder-TS-TW @react-bits/Magnet-TS-TW @react-bits/GlareHover-TS-TW @react-bits/HoldButton-TS-TW @react-bits/ClickSpark-TS-TW --yes`. New Btn.tsx; swap CTAs in Hero, Nav, Rates, Contact. Check: Tab through all CTAs, visible focus, copy works, mailto works with JS off.

**P3 Crew pass (the 3D moment)**. `npx shadcn@latest add @react-bits/Lanyard-TS-TW --yes`, then confirm `three` is still ^0.187 in package.json (R1). About.tsx: runtime card faces, lazy mount, fallback img. Check: canvas count 1 in About, 0 at hero; 390 shot shows pass; drag works desktop; page scroll not trapped on mobile.

**P4 Slates, file tree, timeline, cursor**. `npx shadcn@latest add @react-bits/SplitFlapText-TS-TW @react-bits/TargetCursor-TS-TW --yes`. Slate strip in SectionRule (or SectionRail), explorer rail, Timeline.tsx with transport/pause, `data-motion` map, TargetCursor replaces PointerFx marker. Check: pause stops every loop (grain, TextType, marquee, leak, lanyard breeze); timeline clips are keyboard links.

**P5 Work, Index, Rates**. `npx shadcn@latest add @react-bits/PixelTransition-TS-TW @react-bits/Counter-TS-TW --yes`. Edit bay source faces, build log console with Counter, call-sheet prices with SplitFlapText. Check: numbers match constants exactly; Work links still reachable by keyboard.

**P6 Tracks + icons**. ToolsMarquee as NLE tracks, ToolIcon draw-on slot + placeholder. Check: drop one test SVG in public/icons, it inlines, draws on, swaps colour; remove it, placeholder returns.

**P7 Ending**. Process git graph + pin, iris, LimeCurtain clapper, Contact end card + letterbox close, credits footer. Final full pass of the acceptance list plus Lighthouse mobile perf >= 80, CLS < 0.05.

## 8. Risks and cuts
- **R1 three version**: Lanyard's registry dep is `three@^0.180.0`, which on 0.x pins to 0.180.x and may downgrade the installed 0.187 used by @react-three/fiber. After add, restore with `npm i three@^0.187.0` and re-run tsc. If types break, keep 0.187 and fix the file locally.
- **R2 Lanyard weight** (1464 lines, physics + PBR). Cut order if mobile drops frames: interactive off -> lower dpr to 1 -> static card on all coarse pointers -> static everywhere (keep the composed face; the idea survives as an image).
- **R3 Grain canvas** costs on low-end desktop: drop fps 12 -> 8 -> CSS static.
- **R4 PixelTransition DOM grid** on 12 cards: mount per card only when hovered/tapped; if still heavy, replace with CSS `steps()` mosaic mask.
- **R5 Too many voices**: if a screen shows more than two of (scramble, typing, flap, counter) at once, cut the one furthest from the viewport centre. Effects fire once per visit except grain and marquee.
- **R6 Cursor**: hiding the native cursor can confuse; if any report of lost cursor, set `hideDefaultCursor false`.
- **R7 Honesty**: every number, client, rank and tool on screen must trace to lib/constants.ts or this brief. Camera ornaments limited to `REC`, `CAM A`, TC. No invented ISO/lens values, hashes, durations or view counts.
- Never-cut list: focus rings, pause control, reduced-motion map, real links with href, text alternatives for the pass and logs.
