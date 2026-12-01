# SPEC v4: Brands section (ledger + logo roll)

Owner verdict: "get a better brand visualisation, it is looking static and off". Shared system from SPEC-v3 stays (rail, `.lede`, `.btn*`, `BtnArrow`, 12-col grid, content on page cols 4-12). Rules: no em dashes, no emoji, no new dependencies, no new canvas/WebGL (HeroReel stays the only `<canvas>`), real facts only.

## 1. Diagnosis (from f-brands.png 1440 and m-brands.png 390)
1. **Mixed logo styles in identical paper tiles.** Files 1-6 are ~150px circular avatars baked onto a near-black `#0C1014` square; file 7 is a 1536x1024 white landscape wordmark. Dropped into cream `bg-paper` tiles, each shows a dark square corner around a circle, at 76px, so they read as broken thumbnails, not a set. Two are face photos (1, 3), so "logos" mix people and marks.
2. **Two rows of boxes, same box language twice.** "Working with now" = 2 bordered ink boxes; "Worked with" = 8 cream boxes. Box, border, box. Both are drag strips with prev/next buttons: the only motion on the section is the user's own drag.
3. **Current brands are the weakest element.** The two live clients (the strongest proof) sit in small outlined boxes with no scope, no link, no hierarchy over past logos. Dristy, the only past brand with a real URL, is hidden in a cream tile labelled "DRISTY".
4. **Template look.** Heading, lede, label + arrows, strip, label + arrows, strip. At 390 the strips clip mid-word ("ODIA") and the logo row shows 1.5 tiles.
5. Next section (`ToolsMarquee`) is already a giant left-moving text marquee. Any brand motion must not read as a second copy of it.

## 2. Concept: "Brand ledger + logo roll"
- **A. Ledger (3 rows, text-first).** Skyro, odia.iamsoubh.com, Dristy Marketplace as huge condensed wordmarks with their real one-line scope. Rows with a URL are whole-row links with a lime clip-path wipe. These are the three brands with real scope facts, so they get the space.
- **B. Logo roll (1 row, 7 discs).** The 7 logo files normalised into ONE circular treatment, moving slowly to the **right** (opposite of ToolsMarquee), speed nudged by Lenis scroll velocity, with a visible Pause button.
- **Why 1 row, not the 2-row opposite marquee:** 7 logos across two rows would show the same logo twice on screen at once (thin, obviously padded), and two marquees stacked directly above ToolsMarquee makes three moving bands in a row. One slow reversed row plus an animated ledger gives life without noise.
- **Copy (real only):**

| # | Wordmark | Chip | Scope line (body) | Link |
|---|---|---|---|---|
| 01 | SKYRO PRIVATE LIMITED | Now | E-commerce website and billing system. | none (row not interactive) |
| 02 | ODIA.IAMSOUBH.COM | Now | I build and manage the website and its e-commerce pages. | `https://odia.iamsoubh.com/` "Visit site" |
| 03 | DRISTY MARKETPLACE | Past | Quick-commerce B2B system for fast wholesale delivery from factory to retailers. | `https://dristymarketplace.com/` "Visit site" |

Roll captions: name (body 14px 500 `--fg`), plus a second line (body 13px `--muted`) ONLY where `EXPERIENCE` names them: Viral Vir "Video edits", GDG Ranchi "Media partner, DevFest 2025", BPUT Odisha "Event content, 2024". Others: name only. In `lib/constants.ts` fix casing only: `"GDG Ranchi"`, `"Master Chef Rourkela"`.
Section header unchanged: rail `02 Brands`, h2 `BRANDS I WORK WITH` (existing SplitText reveal), `.lede` unchanged. Roll sub-header: h3 body 16px 500 "Also worked with" + Pause button on one row.

## 3. GSAP choreography
Register once: `gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP)`; `CustomEase.create("swiss","0.23,1,0.32,1")` (same curve as `--ease-out`). All inside `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)")`.
- **Ledger reveal** (trigger `.brand-ledger`, `start:"top 78%"`, `once:true`), one timeline, rows staggered `0.12s`:
  - row rule `.brand-row-rule`: `scaleX 0 -> 1`, origin left, `0.9s swiss`.
  - wordmark inner span (inside `overflow:clip` wrapper): `yPercent 105 -> 0`, `0.9s swiss`, at `+0.05`.
  - chip, scope, link: `opacity 0 -> 1, y 12 -> 0`, `0.6s swiss`, at `+0.25`.
- **Hover wipe** (CSS only, fine pointer, also on `:focus-visible`): lime `::before` `clip-path: inset(0 100% 0 0) -> inset(0 0 0 0)` `560ms var(--ease-out)`; text turns `--ink`; arrow uses the existing `.btn-arrow` swap (old exits +150%, new enters), 320ms; wordmark `translateX(12px)` 560ms. Leave reverses.
- **Roll intro** (trigger `.brand-roll`, `start:"top 85%"`, once): discs `scale .8 -> 1, opacity 0 -> 1`, `0.7s swiss`, stagger `0.05`; on complete the loop starts.
- **Roll loop**: `gsap.fromTo(track,{xPercent:-50},{xPercent:0,duration:D,ease:"none",repeat:-1,paused:true})` (track holds list + aria-hidden clone, so -50% to 0 is seamless, moving right). `D = 56s` at >=640 (set ~1512px, ~27px/s), `D = 40s` below 640 (set ~840px, ~21px/s).
- **Speed + pause in one place** (`gsap.ticker`): `target = paused ? 0 : 1 + Math.min(Math.abs(lenis?.velocity ?? 0) * 0.06, 2.5)`; `ts += (target - ts) * 0.08`; `loop.timeScale(ts)`. Pausing therefore eases to a stop in ~0.5s instead of snapping. `paused = buttonPaused || hovered || focusWithin || touching || !inView`. `lenis` from `useLenis()` (ReactLenis root already mounted). If velocity reads 0 on touch (syncTouch off), it simply stays at 1x.
- `inView` from a ScrollTrigger on `.brand-roll` (`start:"top bottom", end:"bottom top", onToggle`), so the loop does not tick off-screen.
- **Reduced motion:** no tweens, no ticker. Ledger static and visible. Roll becomes a static wrapped grid (existing `.marquee-track` reduced rules: wrap, clone hidden, `transform:none`). Pause button hidden (`motion-reduce:hidden`). Hover wipe still works but is instant (global 0.01ms rule).

## 4. Layout, sizes, mobile, accessibility
**Grid.** Everything inside `.swiss-content` (page cols 4-12 at >=1024; full width below). Section padding `py-16 lg:py-28`.
**Ledger** `ol.brand-ledger` at `mt-12 lg:mt-16`, each `li` holds either `a.brand-row` (rows 02, 03) or `div.brand-row` (row 01). Row is `relative grid grid-cols-1 lg:grid-cols-9 gap-x-6 gap-y-3 py-6 lg:py-8`, with `span.brand-row-rule` absolute top 1px `color-mix(in srgb,var(--fg) 22%,transparent)`; last `li` also gets a bottom rule.
- >=1024: col 1 = index `01` (mono 12px tabular `--muted`) over chip; cols 2-9 row 1 = wordmark; cols 2-6 row 2 = scope (body 16px/1.45 `--muted`, max 46ch); cols 7-9 row 2 = link label "Visit site" + `BtnArrow`, `justify-self-end`, body 15px 500.
- Wordmark: `font-display font-medium uppercase leading-[0.9] tracking-[-0.01em] text-[clamp(2.5rem,7vw,7.5rem)] [overflow-wrap:anywhere]`. "ODIA.IAMSOUBH.COM" (17 chars at ~0.37em) = ~250px at 40px, fits 358px.
- Chip: mono 11px caps, `px-2 py-1 border`, Now = lime text + lime 1px border; Past = `--fg` text + 35% border. Chip is text, not colour-only.
- <1024: stacked: index + chip inline, wordmark, scope, link. Row min tap height met (whole row is the link).
**Roll** `div.brand-roll` at `mt-16 lg:mt-24`. Header row `flex justify-between items-center pb-4`, then viewport `overflow-hidden` with edge fade `mask-image: linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent)` (24px below 640). Below 640 the viewport bleeds `-mx-4` to the screen edges (exactly the 16px gutter, so no overflow).
- Item `li`: `w-[168px]` (>=640) / `w-[104px]` (<640), `flex flex-col items-center gap-3 text-center`, track gap `gap-12` / `gap-4`, `pr-12`/`pr-4` on each list so the seam matches the gap.
- Disc: `112px` / `80px` square, `rounded-full overflow-hidden`, ring `box-shadow:0 0 0 1px color-mix(in srgb,var(--fg) 18%,transparent)`.
- Touch: `pointerdown` (pointerType touch) sets touching; `pointerup/cancel` clears after 1200ms. Wrapper `touch-action: pan-y` so vertical page scroll is never blocked. No drag.
- Reduced motion grid: `gap-x-4 gap-y-8` mobile (3 per row: 3x104 + 2x16 = 344 <= 358), `gap-x-12 gap-y-10` desktop.
**Accessibility.** Motion carries no information: the first `ul` in the track is the real list (`aria-labelledby` the "Also worked with" h3), every name is visible text; clone `ul` `aria-hidden`, its imgs `alt=""`. Real list imgs `alt=""` too (caption names them). Pause button: `btn btn-secondary btn-sm`, `aria-pressed`, label "Pause logos" / "Play logos" (WCAG 2.2.2). Focus order: heading, row 02 link, row 03 link, Pause. Row links: `target="_blank" rel="noopener noreferrer"`, `aria-label="odia.iamsoubh.com, opens in a new tab"` / `"Dristy Marketplace, opens dristymarketplace.com in a new tab"`. Focus ring = global 2px lime, 3px offset; `:focus-visible` also shows the wipe.
**Contrast** on `#111`: paper `#F1EFEA` 17:1; muted `#8A8780` 5.3:1 (used at 13px+ only for 2nd caption line and scope at 16px); ink on lime 16:1 in the wipe; lime chip text 15:1.

## 5. Logo normalisation (one system)
Rule: every logo is a **circle disc, same diameter, `object-fit:cover`, zoomed by a per-file `--logo-zoom` so the baked `#0C1014` corners and stray rings fall outside the circle**. Disc background `#0C1014` (the baked corner colour) so any sub-pixel edge is invisible. Fine pointer: `filter:grayscale(1) contrast(1.05)` at rest, full colour + 2px lime ring on item hover, 320ms. Touch/no-hover: always colour.
| File | Name | What it is (measured) | Decision | `--logo-zoom` |
|---|---|---|---|---|
| client-1 | Viral Vir | face photo, circle 97% of 154x152, dark corners | keep circle crop | 1.06 |
| client-2 | Cubiktech | green mark on white disc, circle 100% wide, dark corners | keep | 1.04 |
| client-3 | Dear Sir Bari Sir | face photo on yellow disc, circle 97%, 4px dark band | keep | 1.07 |
| client-4 | BPUT Odisha | seal with white outer ring, circle 97% | keep white ring (part of seal) | 1.06 |
| client-5 | MO Nimapada | red/black Odia mark on white disc, circle 100% | keep | 1.04 |
| client-6 | GDG Ranchi | dark badge inside an Instagram-style gradient story ring, circle 98% | crop the story ring (not part of the brand) | 1.12 |
| client-7 | Master Chef Rourkela | 1536x1024 white landscape: roundel + script wordmark | pre-crop the "mc" roundel to a square: new file `client-7-mark.png` | 1.02, disc bg `#fff` |
Pre-crop (run once, commit the output, point `CLIENTS[6].logo` at it):
`node -e "require('sharp')('public/assets/images/clients/client-7.png').extract({left:72,top:300,width:344,height:344}).resize(320,320).png().toFile('public/assets/images/clients/client-7-mark.png')"`
(roundel measured at x 82-398, y 310-636). Zooms are calibration knobs: tune by eye so no dark corner shows; nothing else changes per file. Keep zooms in a `LOGO_ZOOM: Record<string, number>` keyed by logo path in Brands.tsx.

## 6. Change list
**components/Brands.tsx**
- Delete `BrandStripRow` (whole component), `WORKING_NOW_BRANDS`, `brokenLogos`/`markLogoBroken`, the cream tiles and the prev/next buttons. Drop `useCallback`, `SectionRule` stays.
- Add `const LEDGER = [{name,chip,scope,href?,aria?}x3]` from table 2, `const ROLES: Record<string,string>` (3 entries from table 2), `LOGO_ZOOM`.
- Render: rail, h2, `.lede`, `ol.brand-ledger` (3 rows), `div.brand-roll` (h3 + Pause, viewport, `div.marquee-track.brand-roll-track` with list + clone).
- State: `buttonPaused` (state, for `aria-pressed`); `hovered/focusWithin/touching/inView` in one ref (no re-renders). Ticker added and removed inside the `useGSAP` matchMedia context.
**lib/constants.ts**: casing of two names; `client-7.png` -> `client-7-mark.png`.
**app/globals.css** (add to `@layer components`; nothing deleted):
```css
.brand-row{position:relative;isolation:isolate;color:var(--fg);text-decoration:none}
.brand-row::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--lime);clip-path:inset(0 100% 0 0);transition:clip-path 560ms var(--ease-out)}
.brand-row-rule{position:absolute;inset:0 0 auto;height:1px;background:color-mix(in srgb,var(--fg) 22%,transparent);transform-origin:left}
.brand-wordmark{display:block;overflow:clip;padding-bottom:.06em}
.brand-wordmark>span{display:block;transition:transform 560ms var(--ease-out)}
.brand-scope{color:var(--muted);transition:color 280ms var(--ease-out)}
a.brand-row:focus-visible::before{clip-path:inset(0 0 0 0)}
a.brand-row:focus-visible,a.brand-row:focus-visible .brand-scope{color:var(--ink)}
.brand-roll-track{animation:none;gap:0}
.brand-roll-viewport{overflow:hidden;touch-action:pan-y;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)}
@media (min-width:640px){.brand-roll-viewport{-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent)}}
.brand-disc{position:relative;flex:none;width:80px;height:80px;border-radius:50%;overflow:hidden;background:#0C1014;box-shadow:0 0 0 1px color-mix(in srgb,var(--fg) 18%,transparent);transition:box-shadow 320ms var(--ease-out)}
@media (min-width:640px){.brand-disc{width:112px;height:112px}}
.brand-disc img{width:100%;height:100%;object-fit:cover;transform:scale(var(--logo-zoom,1.06));transition:filter 320ms var(--ease-out)}
@media (hover:hover) and (pointer:fine){
 a.brand-row:hover::before{clip-path:inset(0 0 0 0)}
 a.brand-row:hover,a.brand-row:hover .brand-scope{color:var(--ink)}
 a.brand-row:hover .brand-wordmark>span{transform:translateX(12px)}
 a.brand-row:hover .btn-arrow svg:first-child{transform:translateX(150%)}
 a.brand-row:hover .btn-arrow svg+svg{transform:translateX(0)}
 .brand-disc img{filter:grayscale(1) contrast(1.05)}
 .brand-item:hover .brand-disc img{filter:none}
 .brand-item:hover .brand-disc{box-shadow:0 0 0 2px var(--lime)}
}
@media (prefers-reduced-motion:reduce){.brand-roll-viewport{-webkit-mask-image:none;mask-image:none}}
```
Chip `Now` inside a hovered row: on lime it turns ink text + ink border (`a.brand-row:hover .brand-chip{color:var(--ink);border-color:var(--ink)}` in the same hover block).

## 7. Acceptance checks
1. `node .../scratchpad/shot.mjs v4 1440 900 #brands` and `... 390 844 #brands`: three ledger rows with full wordmarks (no clipped word at 390), roll row shows 6+ discs at 1440 and 3+ at 390, all discs same size, no dark square corners visible on any logo, MasterChef shows the roundel only.
2. `overflowX` 0 at 390 (shot.mjs reports it). `document.querySelectorAll('canvas').length === 1`.
3. Roll moves right; scrolling fast visibly speeds it (up to 3.5x) then it settles to 1x; hover and Tab focus on the Pause button stop it; Pause toggles `aria-pressed` and label; touch on the roll pauses then resumes ~1.2s after release; page still scrolls vertically over it.
4. Keyboard: Tab order is row 02 link, row 03 link, Pause. Focus on a row shows the lime wipe and ring; Enter opens the site in a new tab. Row 01 is not focusable.
5. Emulate `prefers-reduced-motion: reduce`: no movement anywhere in the section, roll is a wrapped grid (3 per row at 390), clone hidden, Pause button hidden, all 7 names visible.
6. `rg -n "BrandStripRow|WORKING_NOW_BRANDS|brokenLogos" components` returns nothing. `rg -n "\x{2014}" components/Brands.tsx` (em dash) returns nothing. Screen reader list reads 7 names once (clone ignored).
