# SPEC v7: CREDITS, FILMOGRAPHY, CHANNEL, SERVICES (content pass on CUT / COMMIT)

Owner request: proper brand visualisation of everyone he has worked with; remove all prices; add education + experience; add his content-creator side.
Extends SPEC-v6 (grammar, palette, buttons, motion tokens, reduced-motion map, R5 "max two voices", R7 honesty all still apply). No em dashes, no emoji, no new deps, no new canvas, no follower/view/like/subscriber numbers anywhere. Every fact traces to `lib/constants.ts`.

## 0. Page order after v7 (single source: `lib/chapters.ts`)
| SC | id | label (rail, timeline, slate) | file | ground | nav |
|---|---|---|---|---|---|
| 01 | hero | Hero | components/Hero.tsx | ink | no |
| 02 | brands | Credits | components/Brands.tsx | ink | no |
| 03 | work | Work | components/Work.tsx | ink | Work |
| 04 | about | About | components/About.tsx | paper | About (hideBelowSm) |
| 05 | experience | Experience | components/Experience.tsx (new) | paper | Experience (hideBelowSm) |
| 06 | channel | Channel | components/Channel.tsx (new) | ink | Channel (hideBelowSm) |
| 07 | stats | Index | components/StatIndex.tsx | paper | no (rail + timeline only) |
| 08 | services | Services | components/Services.tsx (renamed from Rates.tsx) | ink | Services |
| 09 | process | Process | components/Process.tsx | paper | no |
| 10 | contact | Contact | components/Contact.tsx | ink | Contact |
- Nav (`components/Nav.tsx` NAV array, 6 items): Work, About, Experience, Channel, Services, Contact. Mobile (<640) shows Work, Services, Contact. Delete the stale unused `NAV_LINKS` from constants (nothing imports it; grep first).
- SectionRail `index` prop per section = SC column above (each section passes its own; About "04" unchanged, StatIndex "05" -> "07", Rates "06" -> Services "08", Process "07" -> "09", Contact "08" -> "10").
- `app/page.tsx` grounds: Hero, Brands, ToolsMarquee, Work | GroundWipe ink->paper: About | Experience (no wipe, paper continues, the slate is the cut) | GroundWipe paper->ink: Channel | GroundWipe ink->paper: StatIndex | GroundWipe paper->ink: Services | GroundWipe ink->paper: Process | LimeCurtain | GroundWipe paper->ink: Contact.
- Why this order: who (About) -> track record (Experience) -> what he teaches in public (Channel) -> kit/results (Index) -> what you can hire (Services) -> how (Process) -> ask (Contact). Channel sits right after About because About's TEACH line hands off to it.

## 1. BRANDS -> "OPENING CREDITS" (components/Brands.tsx, SC 02)
**Data first** (`lib/constants.ts`, types in `types/index.ts`): `CLIENTS` becomes the only brand list; delete `LEDGER` and `ROLES` from Brands.tsx. `ClientItem = { name; logo?: string; status: "now" | "past"; credit?: string; scope?: string; url?: string }`.
| order | name | status | credit (role line, mono caps) | scope (body) | url | logo |
|---|---|---|---|---|---|---|
| 1 | Skyro Private Limited | now | BUILT FOR | E-commerce website and billing system. | none | none |
| 2 | odia.iamsoubh.com | now | BUILT AND MANAGED FOR | I build and manage the website and its e-commerce pages. | https://odia.iamsoubh.com/ | none |
| 3 | Dristy Marketplace | past | BUILT FOR | Quick-commerce B2B system for fast wholesale delivery from factory to retailers. | https://dristymarketplace.com/ | none |
| 4 | Viral Vir | past | VIDEO EDITS FOR | | | client-1.png |
| 5 | Cubiktech | past | WITH | | | client-2.png |
| 6 | Dear Sir Bari Sir | past | WITH | | | client-3.png |
| 7 | BPUT Odisha | past | EVENT CONTENT FOR, 2024 | | | client-4.png |
| 8 | MO Nimapada | past | WITH | | | client-5.png |
| 9 | GDG Ranchi | past | MEDIA PARTNER, DEVFEST 2025 | | | client-6.png |
| 10 | Master Chef Rourkela | past | WITH | | | client-7-mark.png |
Roles only where EXPERIENCE names them (Viral Vir, BPUT, GDG). "WITH" is the honest credit-card word for the rest. Keep LOGO_ZOOM / LOGO_BG maps in the component (presentation, not data).

**Structure** (replaces ledger + horizontal roll; the horizontal roll is deleted so ToolsMarquee stays the only sideways band):
- Header unchanged: SectionRail `02`, mono kicker `IN ASSOCIATION WITH` (12px, muted) above h2 `BRANDS I WORK WITH` (existing SplitText), lede `Brands I have made videos, websites and systems for.`
- **A. Title cards** (`ul.credit-cards`, entries with `scope`): mono label row `NOW SHOWING` with the red REC dot (blinks `steps(1) 1s`) above the two `now` cards; mono `PREVIOUSLY` above the Dristy card. Card = no box, 1px top rule only: credit line (mono 12px caps, muted) / name (Anton, `clamp(2.25rem,5.2vw,5.5rem)`, uppercase, `overflow-wrap:anywhere`) / scope (body 16px/1.45, muted, max 46ch) / `Visit site` + BtnArrow when `url`. Whole card is the link when `url` (keep the v4 lime clip-path wipe on hover and `:focus-visible`, `target=_blank rel="noopener noreferrer"`, aria-labels as today). >=1024: the two `now` cards side by side (cols 4-8 and 8-12 of page grid, gap 48px); Dristy full width below. <1024: stacked.
- **B. Credit crawl** (`div.credit-crawl`, entries without `scope`): h3 `Also worked with` (body 16px 500) + Pause button on one row. Below, a window `h-[432px]` (>=640) / `h-[360px]` (<640), `overflow:hidden`, `mask-image: linear-gradient(180deg,transparent,#000 64px,#000 calc(100% - 64px),transparent)`. Inside, a track with the real `ul` + an `aria-hidden` clone, crawling UP like end credits.
- Crawl row (classic two-column credit): >=640 `grid-cols-[1fr_auto_1fr] gap-6 items-center h-[96px]`: left = credit line right-aligned (mono 12px caps, muted); centre = disc 64px; right = name left-aligned (Anton 28px uppercase). <640: `grid-cols-[56px_1fr] h-[80px]`: disc 56px, then name (Anton 22px) over credit (mono 11px). Disc treatment = v4 section 5 exactly (circle, `object-fit:cover`, `--logo-zoom`, `#0C1014` bg, 1px ring 18% fg, grayscale at rest on fine pointer, colour + 2px lime ring on row hover). One circular system; brands without a logo file never get a disc (no invented marks). Owner adds a logo later by dropping it in `public/assets/images/clients/` and setting `logo`; the entry then shows a disc automatically.

**Choreography** (all inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, respect `html[data-motion="off"]`):
- Title cards, trigger `.credit-cards` `top 75%` once: cards CUT in one after another every 0.4s (`autoAlpha 0->1`, `ease:"steps(1)"`, the v6 "cut" token) with the 40ms slate flash (opacity .12) on each; inside each card the name chars rise `yPercent 105->0` 0.7s power4.out stagger 0.02 (existing SplitText), scope + link `opacity 0->1, y 12->0` 0.6s at +0.25.
- Crawl: reuse the existing roll loop and ticker code, swap the axis: `gsap.fromTo(track,{yPercent:0},{yPercent:-50,duration:D,ease:"none",repeat:-1,paused:true})`, D = 7 rows x 96px / 24px/s = 28s (>=640), 7 x 80 / 20 = 28s (<640). Keep the ticker blend `paused = buttonPaused || hovered || focusWithin || touching || !inView || motionOff`, Lenis velocity nudge max 2.5x, ease to stop in ~0.5s. Rows fade in once (`opacity 0->1`, 0.7s, stagger 0.05) before the loop starts. `touch-action: pan-y`, no drag, no wheel capture.
- Reduced motion / motion off: no cut, no crawl; title cards static; crawl window becomes a static list (height auto, no mask, clone `hidden`), 2 columns at >=1024, 1 column below; Pause button hidden.
**Accessibility**: real `ul` labelled by the h3; every name is text; imgs `alt=""`; clone `aria-hidden` and `inert`. Pause = `button` 44x44 min, `aria-pressed`, label `Pause credits` / `Play credits` (WCAG 2.2.2). Focus order: Visit-site cards (odia, Dristy), Pause. Contrast as v4 section 4.

## 2. REMOVE ALL PRICES -> SERVICES (SC 08)
**Delete / rewrite list (exhaustive from grep):**
| Where | Action |
|---|---|
| `lib/constants.ts` PACKAGES: `price`, `pricePer`, `priceNote` on all 4 | delete fields |
| PACKAGES `badge: "Most Popular"` + `featured: true` (Brand Starter) | badge -> `"Brand"`; delete `featured` (unverifiable popularity claim) |
| PACKAGES video feature `"Thumbnail design (+ addl. charges)"` | -> `"Thumbnail design on request"` |
| PACKAGES `ctaText: "Connect"`, `ctaLink: ""` | ctaText -> `"Ask for a quote"`; delete `ctaLink` |
| PACKAGES `emailSubject` x4 | -> `"Quote request: <name>"` (e.g. `Quote request: Reel Retainer`) |
| `types/index.ts` PackageItem `price`, `pricePer`, `priceNote`, `featured`, `ctaLink` | delete |
| `components/Rates.tsx` FlapPrice, SplitFlapText import, price/pricePer/priceNote render, sticky preview pane | file renamed `components/Services.tsx` (git mv), rewritten per below |
| Rates lede `Pick a package, or email me for a quote on anything else.` | -> `What I make for clients. Every project is quoted to its scope.` |
| h2 `RATES` | -> `SERVICES` |
| `lib/chapters.ts` `rates` entry, `Nav.tsx` `rates`, `app/page.tsx` import | -> `services` / `Services` / `#services` |
| Contact DM keywords (`Full Video Starter`, etc.) | keep: package names, not prices |
| `app/layout.tsx` description, keywords, JSON-LD | verified price-free; no change. Do NOT add `offers`/`priceRange` |
| Process step 03 `50% advance, work starts` / step 04 `remaining 50%` | keep (payment terms, not a price; tells a client how the deal works) |
| `components/SplitFlapText.tsx` | keep file, zero usages. Not repurposed: Experience already has a draw-on graph and R5 forbids a third voice |
**New Services layout**: `ul` of 4 call sheets, grid `lg:grid-cols-2 gap-px` on a 1px paper/20 hairline background (gapless), each `li` ink, `p-8 lg:p-10`: mono `CALL SHEET 0n / <BADGE>` / Anton name 40px / description body 16px muted / features as `ul` with lime `+` markers / `BtnGhost` "Ask for a quote" -> `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}`, `aria-label="Ask for a quote: <name>"`. GlareHover on card hover stays (v6). Motion: sheets cut in (steps(1)) stagger 0.12s on `top 80%` once. <1024 single column. Reduced motion: static.

## 3. EXPERIENCE + EDUCATION -> "FILMOGRAPHY" (components/Experience.tsx, SC 05, paper)
Slate `SC 05 EXPERIENCE TAKE 1 | components/Experience.tsx`. h2 `FILMOGRAPHY` (SplitText), lede `Roles I have held, and where I study.` Below, a git-log pane rendered as text on paper (no ink inset; the paper keeps it a "printed" log): mono prompt `$ git log --graph --all` (12px, muted).
- Data straight from `EXPERIENCE` (newest first) and `EDUCATION`. Sequence numbers, no hashes: work = `03 02 01` (newest first, 01 = earliest), education = `E3 E2 E1`. Row: node + seq (mono 12px) / message = role (Anton 28px >=1024, 22px <1024, uppercase) / author = organization (body 15px 500) / date = duration (mono 12px tabular, right-aligned >=1024, under author <1024) / body = each responsibility as a diff line: lime `+` then body 15px/1.5 muted. Education body = `description`. Degree title strips the trailing `, 2023 (72.4%)` marks (see Q7) via data edit, not regex.
- Graph: lane 1 `main` (ink 2px line, lime nodes 10px), label chip `main / work`. After row 01 the line forks right 24px into lane 2 `education` (ink 2px solid line at 40% opacity, paper nodes with 2px ink ring), chip `branch / education`. Lanes are absolutely positioned 2px divs; rows sit in a grid `[48px_1fr_auto]` (>=1024) / `[40px_1fr]` (390).
```
1440 (content cols 4-12)                              390
SC 05 EXPERIENCE TAKE 1   components/Experience.tsx   SC 05 EXPERIENCE
FILMOGRAPHY                                           FILMOGRAPHY
Roles I have held, and where I study.                 Roles I have held...
$ git log --graph --all                               $ git log --graph --all
[main / work]                                         [main / work]
*  03  MEDIA PARTNER                          2025    *  03 MEDIA PARTNER
|      Google Developer Groups (Ranchi)               |     Google Developer
|      + Capturing every moment for DevFest ...       |     Groups (Ranchi)
*  02  CONTENT CREATOR                        2024    |     2025
|      BPUT Cultural Coordinator                      |     + Capturing ...
*  01  FREELANCE VIDEO EDITOR / CINEMATOGR.  2022 -   *  02 CONTENT CREATOR
|      Self-Employed                         Present  ...
|\                                                    |\
| *  [branch / education]                             | * [branch / education]
| *  E3  B.TECH IN COMPUTER SCIENCE & ENG.  2024-2028 | * E3 B.TECH IN CSE...
| *  E2  HIGHER SECONDARY (12TH)             2021-2023| * E2 ... 
| *  E1  SECONDARY (10TH)                    (Q1)     | * E1 ...
```
- Motion: lane lines draw `scaleY 0->1` (origin top) scrubbed from `.exp-log top 70%` to `bottom 60%`; each row on enter (`top 78%`, once): node fills (scale .4->1, 0.3s snap), text `x -12->0, opacity 0->1` 0.6s power4.out. Reduced motion / motion off: everything drawn and visible. No pin.
- Semantics: two `ol`s (`aria-label="Work history"`, `aria-label="Education"`), each row `li` with `<h3>` role, `<p>` org, `<time>` duration. Graph and seq numbers `aria-hidden`.
- **Index de-duplication** (`components/StatIndex.tsx`): delete the ROLES tab (Experience owns it) and the CLIENTS tab (Credits owns it). Index keeps TOOLS, KIT, COMPETITIONS. Lede -> `Tools I use, my kit and hackathon results.` Remove unused imports (EXPERIENCE, EDUCATION, CLIENTS).

## 4. CONTENT CREATOR -> "CHANNEL" (components/Channel.tsx, SC 06, ink)
Facts only: teaches web development in Odia; Instagram @iamsachindada, YouTube @sachindadaorginals (SOCIAL_LINKS); reels and video editing since 2022 (EXPERIENCE). No counts of any kind, no "growing", no "community of".
- Header: mono `ON AIR` with blinking red REC dot; h2 `I TEACH WEB DEV IN ODIA.`; lede (moved from About.tsx line 24): `A lot of good tutorials assume you think in English, so I make mine in Odia. Web development lessons on Instagram and YouTube, and reels I have been editing since 2022.`
- **Editor frame** (ink inset, 1px paper/25 border): tab strip in mono 12px with the lesson files `lesson-01.html  lesson-02.css  lesson-03.js` (labels only, decorative, `aria-hidden`); body = 3 reel cards in a row (>=1024, `grid-cols-3 gap-6`), horizontal scroll-snap row on <640 (cards 72vw, `snap-x snap-mandatory`, `overflow-x:auto` inside the frame only, so the page itself never overflows; visible scrollbar hidden, a mono `swipe ->` hint under the row <640); status bar mono 11px: `REC  lang: odia  @iamsachindada` (REC red).
- Card data: new `CHANNEL_REELS` in constants, seeded from `CONTENT_CARDS` (drop emoji, delete CONTENT_CARDS after): `{ title: "Dev tutorials in Odia", subtitle: "HTML, CSS, JS, web dev basics", platform: "Instagram", href?: string, thumb?: string }`, same for "Behind the scenes" / "Editing process, gear, workflow" and "Tech experiments" / "Digital stories and tech experiments". Card = 9:16 frame (`aspect-[9/16]`), thumb `next/image` cover when `thumb`, title (Anton 24px) + subtitle (body 14px muted) under it, whole card is an `<a href={href ?? SOCIAL_LINKS instagram}>` external.
- **[REAL CONTENT] slot**: the same card with no `thumb` renders, in development only (`process.env.NODE_ENV !== "production"`), a 1px dashed paper/40 frame with mono `[REAL CONTENT] public/assets/channel/reel-0n.webp`; in production it renders a typographic card (lime 9:16 block, title in ink Anton) so nothing looks broken. Owner drops 720x1280 webp (<120KB) thumbnails into `public/assets/channel/` and sets `thumb` + the real reel/video URL in `CHANNEL_REELS`. No iframes or embeds (perf, privacy, no auto-loaded counts).
- CTAs under the frame: `BtnCmd` `$ open instagram @iamsachindada`, `BtnCmd` `$ open youtube @sachindadaorginals` (hrefs from SOCIAL_LINKS, `target=_blank`).
- Motion: cards cut in (steps(1)) stagger 0.16s at `top 75%` once; hover/focus: 2px lime outline + thumb `scale 1.03` 160ms snap. Reduced motion static. No TextType here (R5).
- About relation: About keeps its `TEACH  Web development lessons in Odia` item, which becomes a link `#channel` with BtnArrow; the long teaching paragraph moves to Channel (above). About stays the person, Channel the work in public.

## 5. Build steps (Sonnet builder; run `npx tsc --noEmit` and `npm run lint` after each)
1. Types + data: edit `types/index.ts` (ClientItem, PackageItem, new ChannelReel), `lib/constants.ts` (CLIENTS 10 rows, PACKAGES edits, CHANNEL_REELS, delete CONTENT_CARDS and NAV_LINKS after grepping for users; leave EXPERIENCE/EDUCATION values untouched except degree titles per Q7 once answered).
2. `lib/chapters.ts` 10 entries per section 0; `Nav.tsx` 6 items; `app/page.tsx` order and GroundWipes; SectionRail indexes in each section.
3. `git mv components/Rates.tsx components/Services.tsx`, rewrite per section 2, section id `services`.
4. Brands.tsx per section 1 (reuse loop/ticker; delete ledger/roll-only code and CSS in globals.css that nothing else uses).
5. New `components/Experience.tsx` (section 3); trim StatIndex tabs.
6. New `components/Channel.tsx` (section 4); create `public/assets/channel/.gitkeep`; About.tsx paragraph move + TEACH link.
7. Screenshots: `node shot.mjs v7b 1440 900 "#brands" "#experience" "#channel" "#services"` and `node shot.mjs v7m 390 844 "#brands" "#experience" "#channel" "#services"` (timeout 170s).
**Acceptance**
- No prices: `grep -rnE "₹|Rs\.? ?[0-9]|INR|price|pricePer|priceNote|/ ?month|/ ?project|addl\. charges|priceRange|offers" app components lib types data --include=*.ts --include=*.tsx --include=*.json` returns only lines inside `components/SplitFlapText.tsx` (if any). Rendered text check: `document.body.innerText.match(/₹|price|\/ month|\/ project/i)` is null.
- No popularity numbers: `grep -rniE "follower|subscriber|views|likes|[0-9]+ ?[kKmM]\+|most popular" components lib` returns 0.
- Keyboard: Tab reaches nav (6), Credits Visit-site cards, Pause credits, Channel cards + 2 BtnCmd, 4 "Ask for a quote"; all show the 2px lime ring; Enter on Pause toggles `aria-pressed`.
- Reduced motion (emulate): credits static list, no crawl transform, experience graph fully drawn, all cards visible, no pause button.
- `document.documentElement.scrollWidth - innerWidth` = 0 at 1440 and 390 (currently -15 at 1440: keep fixed).
- `document.querySelectorAll('canvas').length` never above current (desktop <= 2, mobile <= 1); no console errors; mailto subjects read `Quote request: <name>`.
- Timeline bar shows 10 clips with labels from chapters.ts; rail tree lists 10 files including Experience.tsx, Channel.tsx, Services.tsx.

## 6. Owner questions (data inconsistencies; builder must not guess)
- Q1 Secondary (10th): degree says `2021`, duration `2021 - 2022`, overlapping Higher Secondary `2021 - 2023`. What is the correct span (exam year 2021)?
- Q2 12th ends 2023, B.Tech starts 2024: correct, or did B.Tech start 2023?
- Q3 EXPERIENCE row 3 has role `Content Creator` and organization `BPUT Cultural Coordinator`. Is it role `Cultural Coordinator`, organization `BPUT Odisha`? (Credits line uses "Event content, 2024" until answered.)
- Q4 Freelance responsibilities name `The Viral Vir` and `The Lazy IITAN`; CLIENTS says `Viral Vir` and has no Lazy IITAN. Which spelling, and should The Lazy IITAN get a credit row (text only without a logo file)?
- Q5 `Devfest` vs `DevFest` (official spelling is DevFest; we display DevFest unless told otherwise).
- Q6 YouTube URL `@sachindadaorginals`: confirm spelling ("orginals"), it is used as visible CTA text.
- Q7 Marks `72.4%` and `92.4%` sit in degree titles. Default: hide on the page (no stats), keep in data only if you want them. Confirm.
- Q8 When did the Odia teaching channel start? Until answered, no start year is shown for teaching (2022 applies only to editing).
- Q9 Send logos for Skyro, odia.iamsoubh.com, Dristy if you want discs for them; until then they are wordmark title cards only.
