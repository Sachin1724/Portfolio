# SPEC v3: polish pass (sub-text, buttons, portrait framing, Work fan, mobile)

Owner verdict: "looks AI-made and low quality". Root causes, from 1440 and 390 screenshots:
1. **Sub-text noise.** Every block carries a 12px mono, all-caps, 0.06em-tracked label in graphite on ink (`SINCE 2022`, `CURRENT & PAST`, `12 ENTRIES`, `CLIENTS / HACKATHONS` dl, `DISCIPLINES`, `DISCIPLINE MATRIX`, `TIMECODE RULER / 2021 - 2028`, `-> ` arrows). Labels sit above everything, repeat facts shown elsewhere (clients appear 4 times on the page), and read as filler. Mono is also used for button text, links, nav, captions and the footer, so nothing stands out.
2. **Static buttons.** Flat lime/outline rectangles in mono caps. Hover only nudges an ASCII `->` by 4px or drops the opacity.
3. **Portrait framing.** Each placement guesses `object-position`/`scale`. About clips the hair at the top. Contact clips the crown, and its block is inset 14% from the left, so the L-shape doesn't line up. Hero face is not tied to the name. About tiles use an inner 12-col grid inside 9 page columns, so their edges don't land on page columns.

Rules for the whole spec: no em dashes in copy, no new dependencies, real facts only. Delete before adding.

---
## 1. Sub-text system

**Section header = 3 parts, nothing else.**
- **Rail:** `<span mono 12px tabular, --muted>02</span>` + `<span body 15px/1 500, --fg>Brands</span>` (sentence case, no slash). Remove the `meta` prop from `SectionRail.tsx` and every call site. Hero gets no rail.
- **Display heading:** unchanged.
- **Lede (optional, max one):** new class `.lede`, 1 sentence, body font, sentence case.
```css
.lede{margin-top:20px;max-width:52ch;font:400 clamp(1.125rem,1.05rem + .3vw,1.25rem)/1.45 var(--font-body),sans-serif;color:color-mix(in srgb,var(--fg) 78%,var(--bg));text-wrap:pretty}
```
**Mono caps are allowed ONLY for:** section numbers, the nav timecode, dates/durations, prices' unit tags, and short chips/tags (max 2 words, e.g. kit `type`, project format, DM keywords). Max 12px. On ink use `--fg` at full, or `--muted` only at 14px or larger. Everything else (labels, captions, links, buttons, list text) uses the body font, 14 to 16px, sentence case. Every ASCII `->`/`<-` becomes `<BtnArrow/>` (see 2).

**String ledger** (D = delete, R = rewrite, K = keep):
| Component | String | Action / new copy |
|---|---|---|
| Hero | rail `01 / HOME` | D |
| Hero | `@IAMSACHINDADA / WEB DEV LESSONS IN ODIA` line | D (bio already says Odia teaching; DM link stays) |
| Hero | dl `CLIENTS ...` and `HACKATHONS ...` | D (Brands and Index own these) |
| Hero | bio | K, set as `.lede` with color `--fg` |
| Hero | `SEND A PROJECT BRIEF` / `DM @IAMSACHINDADA ->` | R: `Send a project brief` (btn-primary), `DM @iamsachindada on Instagram` (btn-link) |
| Brands | rail meta `CURRENT & PAST` | D |
| Brands | lede | K: "Brands I have made videos, websites and systems for." as `.lede` |
| Brands | row labels `WORKING NOW` / `WORKED WITH` | R: h3 body 16px 500 `Working with now` / `Worked with` |
| Brands | tile caption `DRISTY ->` | R: `dristymarketplace.com` body 13px |
| Brands | client captions mono 11px | R: body 13px 500, proper case as in data |
| Work | rail meta `SYNCING / OFFLINE COPY / NN ENTRIES` | D (status stays only in an `sr-only` live region) |
| Work | ledger header row `NO TITLE FORMAT ROLE LINK` | D |
| Work | lede (new) | `{media} edits and {dev} web builds, newest first.` computed from data; singular "build" when dev = 1 |
| Work | link labels `YT/IG/GH/LIVE ->` | R: `Watch`, `Watch`, `Source`, `Visit` as btn-link sm |
| About | rail meta `SINCE 2022` | D |
| About | ink tile `FREELANCE SINCE 2022` + `B.TECH CSE, BPUT ODISHA` | R: display numeral `2022` (d1 size, lime) + body 16px "Editing for clients since 2022. B.Tech CSE at BPUT, Odisha." |
| About | `DISCIPLINES` | D |
| About | tile details | R body 15px: `Reels, promos and event films` / `Websites, stores and billing systems` / `Web development lessons in Odia` |
| About | `ABOUT_MARKS` dl under paragraphs | D (duplicates the tile) |
| About | Instagram / YouTube links | R: btn-link `@iamsachindada on Instagram`, `YouTube channel` |
| Index | rail meta `CAPABILITIES` | D |
| Index | lede (new) | "Tools I use, roles I have held, my kit and hackathon results." |
| Index | tab meta `34 tools` etc. | R: number only, mono tabular (`34`) |
| Index | panel bars `DISCIPLINE MATRIX` / `PRODUCTION KIT LEDGER` / `HACKATHONS & COMPETITIONS` / `CLIENT DELIVERABLES` and their `NN ITEMS/RECORDS/TOOLS` counts | D whole bar (the tab names the panel) |
| Index | `TIMECODE RULER / 2021 - 2028` | D, keep `Download CV (PDF)` as btn-secondary sm at top of Roles panel |
| Index | `EXPERIENCE (n)` / `EDUCATION (n)` | R: h3 body 16px 500 `Experience` / `Education` |
| Index | category h4, organization, institute, competition result | R: body 15px (h4 500 --fg; others --muted) |
| Index | kit `type`, durations | K (allowed mono) |
| Rates | rail meta `NN PACKAGES` | D |
| Rates | lede (new) | "Pick a package, or email me for a quote on anything else." |
| Rates | features `+ x` mono | R: body 15px, `+` removed, `li::before` 8x1px lime bar at x-height |
| Rates | pricePer, priceNote, sticky name | R: body 14px --muted; sticky name display 28px |
| Contact | rail meta `ODISHA, IN` | D (moves to footer) |
| Contact | `INSTAGRAM DM KEYWORDS` label + long `DM "REELS" / ...` paragraph | D label and paragraph; R h3 body 16px 500 "Or DM a keyword on Instagram"; list rows keep mono keyword chip + body 15px desc |
| Contact | `CHANNELS` | R: h3 body 16px 500 `Elsewhere`; links become btn-link |
| Contact | email address mono | R: body 20px 500 `select-all` |
| Contact | footer two mono lines | R: one body 13px --muted line "© 2026 Sachidananda Mallick (Sachin Dada). Odisha, India." |
| Nav | links mono 11px caps | R: body 14px 500 sentence case `Work About Index Rates Contact`; active = 2px lime underline kept |
| Nav | `TC 00:00:00:00` | K |

## 2. Button system

Shape: 2px radius, 1px border, no pills anywhere (Hero tagline pill becomes a square-cornered `btn-primary btn-icon`, 72x48px, arrow 20px). Label: body 15px 500, sentence case, no tracking. Fill-wipe `::before` scaleX, arrow swap (old arrow exits +150%, new enters from -150%), press 0.98 in 100ms, hover only under `(hover:hover) and (pointer:fine)`. Reduced motion: the global 0.01ms rule makes the fill instant; also no press scale. Focus: 2px `--focus` ring, 3px offset (already global). Magnetic: primary only, not `.btn-sm`. In `PointerFx.tsx`, set `MAGNETIC_SELECTOR = ".btn-primary:not(.btn-sm)"`.

Add to `globals.css` `@layer components`. Delete `.cta-lime`, `.cta-arrow`, `.cta-outline-ink`, `.copy-btn`, `.brand-arrow-btn` and their hover rules.
```css
.btn{--btn-fill:var(--ink);--btn-on:var(--lime);position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:0 20px;border:1px solid transparent;border-radius:2px;font:500 15px/1 var(--font-body),sans-serif;letter-spacing:0;text-transform:none;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color 280ms var(--ease-out),transform 100ms var(--ease-out)}
.btn::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--btn-fill);transform:scaleX(0);transform-origin:right;transition:transform 320ms var(--ease-out)}
.btn:active{transform:scale(.98)}
.btn:disabled{opacity:.35;cursor:not-allowed}
.btn-primary{background:var(--lime);color:var(--ink);border-color:var(--ink)}
[data-ground="ink"] .btn-primary{border-color:var(--lime)}
.btn-secondary{--btn-fill:var(--fg);--btn-on:var(--bg);background:transparent;color:var(--fg);border-color:color-mix(in srgb,var(--fg) 45%,transparent)}
.btn-sm{min-height:44px;padding:0 14px;gap:8px;font-size:14px}
.btn-icon{min-width:48px;padding:0;justify-content:center}
.btn-arrow{position:relative;flex:none;width:14px;height:14px;overflow:hidden}
.btn-arrow svg{position:absolute;inset:0;transition:transform 320ms var(--ease-out)}
.btn-arrow svg+svg{transform:translateX(-150%)}
.btn-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--fg);font:500 16px/1.2 var(--font-body),sans-serif;text-decoration:none}
.btn-link>span:first-child{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat,linear-gradient(color-mix(in srgb,currentColor 35%,transparent),color-mix(in srgb,currentColor 35%,transparent)) 0 100%/100% 1px no-repeat;padding-bottom:3px;transition:background-size 320ms var(--ease-out)}
.btn-link .btn-arrow svg{transition:transform 200ms var(--ease-out)}
@media (hover:hover) and (pointer:fine){
 .btn:not(:disabled):hover{color:var(--btn-on)}
 .btn:not(:disabled):hover::before{transform:scaleX(1);transform-origin:left}
 .btn:not(:disabled):hover .btn-arrow svg:first-child{transform:translateX(150%)}
 .btn:not(:disabled):hover .btn-arrow svg+svg{transform:translateX(0)}
 .btn-link:hover>span:first-child{background-size:100% 1px,100% 1px}
 .btn-link:hover .btn-arrow svg:first-child{transform:translateX(6px)}
}
@media (prefers-reduced-motion:reduce){.btn:active{transform:none}}
```
`components/BtnArrow.tsx`: `<span className="btn-arrow" aria-hidden>` holding two identical 14x14 SVGs (`M2 7h10M8 3l4 4-4 4`, stroke currentColor 1.5, fill none). Prop `dir="left"` applies `scale(-1,1)` on the span. In `.btn-link`, render the label as the first `<span>`.

**Replacement list**
- Nav EMAIL: `btn btn-primary btn-sm`, label `Email me`.
- Hero: tagline pill: `btn btn-primary btn-icon` (aria-label "Selected work"). Brief: `btn btn-primary`, full width in col. DM: `btn-link`.
- Brands arrows: `btn btn-secondary btn-sm btn-icon`, `<BtnArrow dir="left"/>` / `<BtnArrow/>`. Hidden below 640px.
- Work: fan CTA `btn btn-primary` "Send a project brief" + `btn btn-secondary` "Full project list" (`#work-list`). Ledger row links: `btn-link`, label rule as in the string ledger. Panel links: `btn-link`.
- About: brief `btn btn-primary`. Instagram and YouTube: `btn-link`.
- Index: CV `btn btn-secondary btn-sm`.
- Rates: package CTA `btn btn-primary` "Email about {name}". Full width below 640px.
- Contact: `btn btn-primary` "Email me the brief", `btn btn-secondary` "DM @iamsachindada", copy `btn btn-secondary btn-sm` (labels unchanged), channels `btn-link`.

## 3. Portrait framing (one eye-line system)

Measured from the alpha channel of `sachin-portrait.webp` (1200x1931): crown y 1.5%, **eye line y 16%**, chin y 29%, shoulder line y 36%, face centre **x 50.5%**, arms crossed y 62 to 72%, waist crop y 100%. Head width at the eyes is 34% of image width.

**Single method for every frame:** frame is `relative overflow-hidden`, with a fixed aspect ratio. The img is `absolute; left:50%; top:T; width:W; height:auto; transform:translateX(-50.5%)`. Remove `object-*`, `scale-*`, and the old masks. Formula (w = frame width, h = frame height): `imgH = 1.609*W*w`; crown at `T + 0.015*imgH`; eyes at `T + 0.16*imgH`. Headroom (crown to frame top) is 6 to 8% of h. The builder may tune only `T` (calibration knob) and must keep the eyes within the stated band.

| Placement | Grid span | Frame aspect | W | T | Eyes land at | Notes |
|---|---|---|---|---|---|---|
| About tile (>=768) | 3 of 9 content cols (page cols 4-6, 7-9, 10-12) via `md:grid-cols-9`, `col-span-3`, gap 24px | 3/4, all three tiles | 170% | 5% | 37% of h | lime bg, no fade, hard tile edge |
| About tile (<768) | full width, first in stack | 4/5 | 150% | 5% | 36% of h | |
| Contact (>=1024) | page cols 9-12 (inner `lg:grid-cols-9`: text `col-span-5`, frame `col-span-4`) | 4/5 | 120% | 4% | 28% of h | lime block `absolute inset-x-0 bottom-0 top-[calc(4%+0.36*imgH)]`, so it is full frame width and flush to the right grid edge, and its top meets the shoulder line. Use `top:58%` (precomputed). No fade: frame bottom is the block bottom. Head is fully inside with 6% headroom |
| Contact (<1024) | full width, after the buttons | 1/1 | 120% | 3% | 34% of h | block `top:78%` |

**Hero (name-locked, em units).** Wrap the name and portrait in one `relative` box whose `font-size` is the name size F (desktop `clamp(10rem,20vw,19.5rem)`, mobile `25vw`). The name cap height is 0.75F, and its cap top sits at the box top (set `line-height:0.75` on the name, and verify the cap top hugs the box). Portrait: `position:absolute; height:H; aspect-ratio:1200/1931`.
- Desktop: `H = 1.81em`. Face centre sits on the C/H junction: `left = 1.35em - 0.505*1.125em = 0.78em`. Eyes at 72% of cap height: `top = 0.54em - 0.16*1.81em = 0.25em`. The crown then lands about 33% down the letters, so the head overlaps the lower two-thirds of C and H.
- Mobile (<1024): `H = 3.0em`, centred on the name (`left:50%`, `translateX(-50.5%)`), eyes on the name baseline: `top = 0.75em - 0.48em = 0.27em`. Box height = `3.27em` (about 319px at 390), and the portrait bottom equals the stage bottom.
- Mask: keep the bottom fade only at `linear-gradient(#000 88%,transparent)` (waist crop). Tagline moves above the stage on mobile.
- Reel: centre it on the face. Box is square, `width = 1.9em` desktop and `2.6em` mobile, `left = face-x`, `top = eye-line`, `translate(-50%,-50%)`. Remove the `lg:left-[60%]` offsets. The lime fallback block uses the same box.
- Meta column (cols 9-12): `lg:self-start`, top aligned to the tagline cap top. With the dl removed it holds the bio and 2 CTAs only.
- Expose `--hero-eye` (default .72 desktop, 1 mobile) as the one calibration knob. Check at 1024, 1440 and 1920.

## 4. Work: fan gallery

Data: unchanged `projects` state (SSR fallback, then `/api/projects`). Fan shows the first `n = min(projects.length, 9)` (5 today). The ledger stays below as the canonical accessible list (`id="work-list"`, header row deleted). The fan is a visual preview: wrapper `aria-hidden="true"`, tiles `tabIndex={-1}`. **Retire `WorkHoverPlane`**: delete the file, its dynamic import and its state. WebGL contexts on the page: 1 (HeroReel). **No pin** in Work (page pin budget: Process only).

Layout (>=1024): the section content spans page cols 1-12 under the rail. The fan stage is `relative h-[560px]`. Tiles are `absolute left-1/2 bottom-[180px] w-[220px] aspect-[4/5] -ml-[110px] rounded-[16px] overflow-hidden`, with `transform-origin: 50% calc(100% + 720px)` (R = 720px), and `rotate(a_i)` where `step = min(15, 60/(n-1))`, `a_i = (i-(n-1)/2)*step`. Overlap is about 32px between neighbours at step 15. z-index: centre highest, falling off outward. 640-1023: R 520px, tile 168px wide, step 13, n max 7, stage h 440.
Centered CTA inside the arc (`absolute bottom-0 inset-x-0 text-center`): h2 `SELECTED WORK` (d1), `.lede` (computed sentence, centred), then btn-primary + btn-secondary inline, gap 12px.
Tile content: image `object-cover` (images are landscape and reel stills, centre crop). Bottom strip is an ink gradient with the title in display 20px uppercase and the format chip in mono 11px. **No image or broken image:** ink tile, `inset 10px` 1px lime hairline at radius 10px, format chip top-left, title display 32px uppercase paper bottom-left, max 3 lines.
Hover (fine pointer): `translateY(-18px)` applied after the rotate, so the tile lifts outward along its radius. Scale 1.04, z-index 50, other tiles `opacity:.5`, 240ms ease-out. Click opens `getPrimaryLink` in a new tab; with no link, jump to the ledger row and expand it.
GSAP: one reveal (`start:"top 70%"`, once). Tiles go from `rotate:0, y:120, opacity:0` to their angles, `duration:.9, ease:"expo.out", stagger:{each:.06, from:"center"}`. One scrub on the fan wrapper `rotation:-3 -> 3` over the section (scrub .6). Reduced motion: final angles, no reveal or scrub, hover lift replaced by a 2px lime outline.
Mobile (<640): no fan. Scroll-snap row (`snap-x snap-mandatory`, tiles `w-[72vw] max-w-[300px] aspect-[4/5] rounded-[16px] snap-center`, gap 12px, `scroll-padding-inline:16px`, row bleeds to the right viewport edge). Then the heading, lede, and CTAs stacked full width. The row is aria-hidden like the fan; the ledger follows.

## 5. Mobile pass at 390x844 (checklist)
- [ ] Global: `scrollWidth === 390`, gutters 16px (`swiss-container` already does this), section padding `py-16` below 640px (was 96px), every tap target 44px or more, buttons 48px.
- [ ] Nav: a single 52px row. Logo plus 3 links (Work, Rates, Contact) at body 14px, gap 16px; About and Index hidden below 640px. No wrap.
- [ ] Hero: tagline (34px) first, then the stage (name 97.5px, portrait 3.0em about 292px, reel 2.6em), then the bio `.lede`, then the brief button full width and the DM link. Head overlaps the lower half of the letters (check in a screenshot).
- [ ] Brands: arrow buttons hidden, strips bleed right (`-mr-4 pr-4`), logo tiles 160x120, current-brand tiles `min-w-[220px]` with text 24px, at least one tile peeking.
- [ ] Work: snap row as in 4; ledger rows 52px, title 20px, link btn-link on its own line under the title.
- [ ] About: stack portrait (4/5), disciplines, ink 2022 tile. Tiles 1 and 3 get `p-5`, auto height. Heading d2 max 3 lines.
- [ ] Index: tablist becomes one horizontal scroll row (tabs `min-h-[44px] px-4`, active = ink fill, paper text). Tools grid 2 columns.
- [ ] Rates: name and price on separate lines, CTA full width.
- [ ] Contact: heading, buttons full width stacked, email 18px `break-all`, copy button, portrait 1/1 frame, keywords, links in a 2-col grid.

## 6. Build steps for the agy builder (edit files only; the caller runs lint/tsc/build and screenshots)
**A1** `globals.css`: add `.lede` and the `.btn*` block, and delete the old cta/copy/brand-arrow classes. Add `components/BtnArrow.tsx`. Update the `PointerFx` selector.
**A2** `SectionRail.tsx`: drop `meta`, apply the new rail markup, remove `meta=` at all call sites. Remove the Hero rail.
**A3** Apply the string ledger (1) and the replacement list (2) in Nav, Hero, Brands, About, StatIndex, Rates, Contact, Work (ledger only).
Accept A: `rg -n "\-&gt;|&lt;-|cta-lime|cta-arrow|copy-btn|brand-arrow-btn|meta=\"" components` returns nothing. `rg -c "font-mono" components` drops by at least 60% (record before and after). Hover on any btn wipes the fill and swaps the arrow. Keyboard focus ring is visible on ink and paper.
**B1** About tiles to `md:grid-cols-9` with the 3/4 frames, values from the table in 3. **B2** Contact frame and lime block per the table. **B3** Hero em-box, portrait, reel centring, `--hero-eye`.
Accept B: at 1440, About tile edges align with page columns 4, 7 and 10 (draw the 12-col overlay). No hair clipped in any frame. The Contact block's right edge equals the grid right edge (±1px). Hero eyes sit within ±8px of 72% cap height. At 390, the head overlaps the name letters.
**C1** Work: remove WorkHoverPlane (file, import, state). Add the fan stage, tiles, fallback tile and CTA. Ledger gets `id="work-list"`. **C2** GSAP reveal, scrub and reduced motion. **C3** Mobile snap row.
Accept C: exactly 1 `<canvas>` on the page. Fan symmetric with n = 5. A tile with no image (set `image: ""` temporarily) shows the lime-hairline fallback. Hover lifts outward. Reduced motion shows the final state. The ledger is reachable by Tab with all links working.
**D1** Walk the checklist in 5 at 390x844 and 1440x900. Fix the overflow and tap-target findings.
Accept D: `overflowX 0` from shot.mjs at 390. Every checklist box is ticked. No text below 13px except mono chips (11-12px).
