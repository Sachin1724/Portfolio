# SPEC v5: hero replan (flush-left poster, no reel)

Owner: "why are all right aligned? re-plan the hero section, it looks odd with the moving reels, anything better".
Builds on SPEC-v3 (`.lede`, `.btn*`, `BtnArrow`, eye-line method, 12-col grid). Rules: no em dashes, no emoji, no
popularity numbers, no new dependencies, real facts only, lime `#CCFF33` is the single accent. Delete before adding.

## 1. Diagnosis (from v4-top 1440 and v4m-top 390)
1. **Reading weight sits right, picture sits left.** All readable copy (bio, proof, CTAs) is in cols 9-12, bottom-aligned
   at y 455-760, while the portrait and name fill cols 1-7. The eye lands on the face, then jumps 500px right and
   400px down across an empty black field to find what to read. The top-right quarter (x 800-1380, y 60-430) is empty.
2. **Headline detached.** "I CUT FILMS. I BUILD SITES." is 58px, jammed top-left against the nav, broken by an inline
   `Work` button, and reads as a caption to the name rather than a statement.
3. **The reel is noise.** The lime wireframe (1.9em square) is centred on the face, so it draws through the C, H, I
   and around the head, spins forever (idle spin plus scroll spin) and splits attention with the face. Together with
   the portrait it hides most of A, C, H and I: the name reads "S A . . . N".
4. **No focal point, no order.** Name, reel, portrait, headline and meta column compete at similar weight. Nothing
   tells the eye: read this first, then this.
5. **Clutter.** TimelineRuler ticks fill the 43px left gutter against the flush-left edge. Mobile: reel and head hide all 6 letters.

## 2. Decision: flush-left poster, one lime card, zero canvases
- **Composition:** a deliberate full-bleed poster on the 12-col grid. Left zone cols 1-8: text stack at the top,
  giant name at the bottom. Right zone cols 9-12: one 9/16 "vertical frame" with Sachin on a lime card. Justification
  for starting at x=43 instead of x=384: the hero is the only section without a rail, so col 1 is free; x=43 is the
  logo's and every rail label's left edge, so the hero reads from the same line as the nav and the `02 Brands` rail.
- **Focal point:** the lime card with his face (highest contrast on the page). Reading order, all flush-left,
  ragged right: headline > lede > proof line > CTAs > name as the signature beneath. Nothing right-aligned.
- **Reel: option (b), drop WebGL from the hero.** Reason: any object near the head competes with the face, and the
  owner's complaint is specifically the moving reel. Motion moves to GSAP type and the lime card (section 5). The page
  then has **zero `<canvas>`**. The 3D requirement moves to the Work fan as CSS 3D (perspective plus pointer tilt,
  section 6), visible, calm and with no WebGL context. Delete `HeroReel.tsx`; drop `three`, `@react-three/fiber`
  (and `@types/three` if present) from package.json.
- **Name:** `SACHIN` only (nav says SACHIN DADA), cols 1-8, never under the portrait: **0% of any letter covered**.

### 1440x900 wireframe (x = page px; col 1 = 43, col 4 = 384, col 9 = 952, right edge 1382)
```
y 0   |SACHIN DADA        Work About Index Rates Contact      TC 00:00:00:00 [Email me ->]|
y 56  +---------------------------------------------------------------------------------+
y 96  |                                                      | col 9 ........... col 12 |
y120  |I CUT FILMS.                     (cols 1-8)           |        .----.            |
      |I BUILD SITES.        72px display, paper             |       ( face )  eyes 167 |
y276  |Sachidananda Mallick. Freelance video editor since    |        '----'            |
      |2022 and web developer. B.Tech CSE at BPUT Odisha,    |       /      \           |
      |teaching web development in Odia.         (.lede)     |######/ lime  \##########| y 432
y379  |3rd at the BPUT hackathon. Selected at the Trident    |#####  card,   #########|
      |hackathon. 4th at the PMEC IEEE Edge AI national ...  |#####  cols    #########|
y455  |[Send a project brief ->] [See selected work ->]      |#####  9-12    #########|
y568  |SSSS  AAA  CCCC H  H IIII N   N                       |#####  arms    #########|
      |S    A   A C    HHHH  II  NN  N   min(27vw,44svh)     |#####  crossed #########|
y860  |SSSS A   A CCCC H  H IIII N   N  baseline = card bottom|########################|
y900  +---------------------------------------------------------------------------------+
```
### 390x844 wireframe (gutter 16, inner 358)
```
y 0   |SACHIN DADA  Work Rates Contact [Email me]|
y 80  |I CUT FILMS.            40px              |
      |I BUILD SITES.                            |
y178  |SACHIN    39vw, width <= 358              |
y308  |   .----.   1/1 frame, full width         |
      |  ( face )  eyes at 31.7%                 |
      |##/ lime \## card from 67% (shoulders)    |
y666  |##########################################|
y690  |lede (3-4 lines) / proof (3 lines)        |
      |[Send a project brief ->]  full width     |
      |[See selected work ->]     full width     |
```

## 3. Exact values
**Section:** `data-ground="ink"`, `relative overflow-hidden`, `pt-20 pb-12 lg:pt-24 lg:pb-10`, `swiss-grid`. Left: `col-span-full lg:col-span-8 flex flex-col justify-between gap-10 min-w-0`. Right:
`col-span-full lg:col-span-4`. Height is driven by the frame (at 1440: 96 + 764 + 40 = 900). No `min-h`.

**Portrait frame (desktop, lg+):** cols 9-12 (w = 430 at 1440), `relative overflow-hidden aspect-[9/16]`, no radius,
no mask, no fade. Method from SPEC-v3: img `absolute left-1/2 top-[4.5%] w-[120%] h-auto -translate-x-[50.5%]`
(imgH = 1.931w = 830). Crown at 6.1% of h, **eyes at 21.9% of h (167px)**, shoulders at 43.6%, bottom crop at 88% of
the image (arms 62-72% stay in). Lime card: `absolute inset-x-0 bottom-0 top-[44%] bg-lime`, z-0; img z-10.
Calibration knob: `top` only, keep eyes within 20-24% of h. Name baseline = frame bottom (both end at the grid row end).
**Portrait frame (<lg):** full width, `aspect-square`, img `top-[3.4%] w-[110%]`; crown 6.1%, **eyes 31.7%**,
shoulders 67%, crop at 55% of image (bust). Lime card `top-[67%]`. Order: headline, name, frame, lede, proof, CTAs.
`sizes="(min-width:1024px) 34vw, 100vw"`, `priority`, `quality 80`. Alt text unchanged.

**Name:** h1 keeps `<span class="sr-only">Sachin Dada. I cut films. I build sites.</span>` + `aria-hidden` SACHIN.
`font-display font-semibold uppercase leading-[0.75] tracking-[-0.01em] whitespace-nowrap text-left`.
Size: `text-[39vw] lg:text-[min(27vw,44svh)]` (389px at 1440x900, 152px at 390). `-ml-[0.03em]` so the S stem
optically hits x=43 (knob). Must end at or before the col 8 right edge (928 at 1440). Paper on ink. z-0, nothing on top.

**Headline:** `<p aria-hidden>` two block lines `I cut films.` / `I build sites.` (uppercase via class),
`font-display font-semibold uppercase text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.92]` (72px at 1440, 40px at 390).
Remove the inline Work button.
**Lede:** `.lede mt-6 max-w-[40ch] text-[var(--fg)]`: "Sachidananda Mallick. Freelance video editor since 2022 and
web developer. B.Tech CSE at BPUT Odisha, teaching web development in Odia."
**Proof line:** `mt-4 font-body text-[15px] leading-[1.45] text-[var(--muted)] max-w-[52ch]`: "3rd at the BPUT
hackathon. Selected at the Trident hackathon. 4th at the PMEC IEEE Edge AI national hackathon."
**CTAs:** `mt-8 flex flex-col sm:flex-row gap-3`: `btn btn-primary` "Send a project brief" (mailto, unchanged) and
`btn btn-secondary` "See selected work" (`#work`). Auto width at sm+, full width below. Drop the Instagram DM link
from the hero (Contact and About own it). Two CTAs, one primary.
**Nav:** keep. Make it a `swiss-grid` at lg: logo cols 1-3, links start at col 4 (x=384, the section content edge),
timecode + Email me end-aligned in cols 9-12. Timecode `hidden lg:inline-block` (keep, small film identity).
**TimelineRuler:** cut. Delete the file and its import in `app/page.tsx` (gutter clutter, duplicates the timecode).

## 4. Alignment rule (whole site) and fixes outside the hero
**Rule:** text starts on a page column's left edge and rags right; nested grids use the columns they sit in (9 for
cols 4-12); nothing is right-aligned except the nav's end actions and tabular prices, nothing centred except the Work fan.
- **Brands** (`Brands.tsx:122`): "Visit site" sits at `col-start-7 ... justify-self-end`, floating at x 1300 away from
  its scope line. Move to `lg:col-start-2 lg:col-end-7 lg:row-start-3 justify-self-start mt-1`, under the scope.
- **Work ledger** (`Work.tsx:663, 677, 684`): remove `sm:text-right`, `justify-end` (x2); cells left-align in place.
- **Rates** (`Rates.tsx:110`): `lg:grid-cols-12 lg:gap-12` inside a 9-col span puts edges off the page grid (772, 820).
  Use `lg:grid-cols-9 lg:gap-6`; sticky price `lg:col-span-4` (page cols 4-7), packages `lg:col-span-5` (cols 8-12).
  Prices in package rows stay right (tabular exception).
- **Contact** (`Contact.tsx:230-252`): lower block uses `lg:grid-cols-12` inside 9 cols, so "Elsewhere" starts at
  x=985, off grid. Use `lg:grid-cols-9`, keywords `col-span-5`, Elsewhere `col-span-4` (starts x=952, under the
  portrait's left edge). The Contact portrait in cols 9-12 is correct: images may sit right, text never does.

## 5. Motion (GSAP + Lenis; nothing endless)
Ease: register once `CustomEase.create("swissOut","0.23,1,0.32,1")` (in the gsap package, no new dependency); CSS keeps
`var(--ease-out)`. All in `gsap.matchMedia()`; `SplitText` with `mask`, reverted on cleanup.
**Load (no-preference), total 1.3s:**
- 0.00 lime card `scaleY 0 -> 1`, `transformOrigin: bottom`, 0.7s swissOut.
- 0.10 headline lines (SplitText lines, mask) `yPercent 100 -> 0`, 0.7s, stagger 0.08.
- 0.20 portrait img `y 40 -> 0, opacity 0 -> 1`, 0.8s swissOut (rises out of the card).
- 0.30 name chars `yPercent 105 -> 0`, 0.8s, stagger 0.03 (mobile 0.6s).
- 0.60 lede, proof, CTAs `y 12 -> 0, opacity 0 -> 1`, 0.5s, stagger 0.06.
**Scroll** (`trigger: hero, start "top top", end "bottom top", scrub 0.6`): name `yPercent 0 -> -12`; text stack
`y 0 -> -40`; portrait img `yPercent 0 -> -6` inside the frame (card stays: the frame is the anchor). Lenis unchanged.
**Pointer** (`(hover:hover) and (pointer:fine) and (min-width:1024px)` + no-preference): `quickTo` 0.6s
`power3.out` on portrait img x +-10px, y +-6px; name x +-6px; card 0. `pointerleave` returns all to 0.
**Reduced motion:** final state, no split, no scrub, no pointer. Buttons follow the SPEC-v3 system unchanged.
Remove from Hero: `checkWebGLSupport`, `canMountReel`, `webglSupported`, `heroInView` observer, `boostUntilRef`,
`triggerCtaBoost`, `handleContextLost`, the reel layers and fallback, the `--hero-eye/--hero-h` em stage.

## 6. 3D carried by the Work fan (CSS, no canvas)
Fan stage `perspective: 1200px`; new wrapper `.work-fan-tilt` inside it, `transform-style: preserve-3d`, around the
existing scrubbed wrapper. Tiles `translateZ(calc(40px - 12px * |i - centre|))`. Pointer over the stage (fine pointer,
lg, no-preference): `quickTo` rotationX +-6deg, rotationY +-8deg, 0.6s power3.out; leave returns to 0. Reduced motion
and touch: flat (no tilt, no translateZ). It moves only while the pointer moves.

## 7. Build steps for the agy builder (edit files only; caller runs lint, tsc, build, npm install, shots)
**H1** `Hero.tsx`: rewrite markup and GSAP per sections 2, 3, 5. Delete `components/HeroReel.tsx`; remove `three`,
`@react-three/fiber`, `@types/three` from package.json.
**H2** `app/page.tsx`: remove `TimelineRuler`; delete `components/TimelineRuler.tsx`. `Nav.tsx`: grid per section 3.
**H3** Alignment fixes in Brands, Work, Rates, Contact per section 4.
**H4** Work fan CSS 3D per section 6 (`Work.tsx` + `globals.css`).
**Acceptance** (`node shot.mjs v5 1440 900 "#brands" "#work" "#rates" "#contact"`, then `390 844`):
- [ ] `overflowX 0` at both widths; `document.querySelectorAll('canvas').length === 0`; `rg -n "three|HeroReel|TimelineRuler" components app package.json` empty.
- [ ] 1440: headline cap-left, lede, proof, CTAs and the S stem all at x=43 +-3; no hero text right of x=928.
- [ ] 1440: frame left = 952 +-1, right = 1382 +-1; eyes at 21.9% +-2% of frame h (about 167px), face centre at frame centre +-6px; crown not clipped.
- [ ] 390: name right edge <= 374; eyes at 31.7% +-2% of frame h; crown not clipped.
- [ ] Name: 0% of any letter covered (bounding boxes of name and frame do not intersect); max coverage limit 40% holds trivially.
- [ ] Gap between the CTA row bottom and the name cap top >= 24px at 1440x900 and 1280x800.
- [ ] Load settles within 1.3s and nothing moves at rest; reduced motion shows the final state with no transforms.
- [ ] Brands link sits under its scope line; Contact "Elsewhere" starts at x=952; Rates columns start at 384 and 838.
