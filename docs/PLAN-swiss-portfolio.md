# PLAN: Swiss Portfolio Redesign (Sachin Dada)

Owner: Sachidananda Mallick (Sachin Dada), B.Tech CSE at BPUT Odisha, freelance video editor since 2022, web developer, teaches web dev in Odia.
Goal: get hired. Every section must move a visitor toward "send a brief".
Workflow: agy researched, Opus planned (this file), Sonnet builds one phase at a time, agy tests, Opus gives the final slop verdict.
Rule for Sonnet: no em dashes in any user-facing text. No invented numbers, names, quotes, logos or claims. When data is missing, render `[REAL DATA: what is needed]` and list it in the PR.

---

## 1. Design Read and concept

**Design Read:** ENERGY 3 / RHYTHM 2 / MOTION 3. Kept as given. Reason: poster typography carries the energy, so motion can stay at 3 and spend its budget on one signature moment instead of everywhere.

**Concept card: "Cut and Code"** (confirmed: the edit timeline is the owner's real daily tool and the most honest metaphor)
- Idea: the page is an edit timeline. Sections are clips, the nav carries a running timecode, numbers are set like NLE readouts.
- Metaphor: the razor tool. He cuts footage and he cuts code; the site shows both with the same blade.
- Signature moment: a 1px red playhead sweeps across the hero headline on load, and on first scroll the headline splits at the playhead into two clips that slide apart, revealing the positioning line between them.
- Motion verb: cut (hard, fast, decisive; no floating, no bouncing).
- Screenshot frame: paper-white full bleed, two lines of ink type at ~22vw in tall condensed caps, one red vertical hairline, mono timecode top right, a small graphite paragraph in columns 9 to 12.

---

## 2. Palette and type

### Palette (3 neutrals + 1 accent). Reason: Swiss poster restraint; red is the only signal so it always means "here, act".
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--paper` | `#F1EFEA` | page background | ink on paper 16.43:1 |
| `--ink` | `#111111` | text, rules, ink sections | paper on ink 16.43:1 |
| `--graphite` | `#5E5B55` | secondary text on paper | 5.89:1 on paper (AA) |
| `--graphite-ink` | `#8A8780` | same role on ink sections | 5.27:1 on ink (AA) |
| `--signal` | `#C42A1C` | playhead, active state, CTA fill, focus ring | 4.95:1 on paper (AA small text); white on signal 5.68:1; signal on ink 3.32:1 so large text/non-text only |

No gradients, no shadows, no glass, no glow, no theme toggle (single light theme; one ink section for Contact). Remove `data-theme` script from layout. Reason: one theme halves QA and the poster look depends on paper.

### Type
| Role | Face | Load | Why |
|---|---|---|---|
| Display | **Antonio** (variable 100 to 700) | `next/font/google`, `variable: "--font-display"`, `display: "swap"` | Tall condensed with a neutral grotesk skeleton, closest free face to Helvetica Condensed; variable weight lets hover shift weight without layout jump. Big Shoulders reads Chicago signage, Bebas has one weight. |
| Body | **General Sans** (variable) | Download `GeneralSans-Variable.woff2` from fontshare.com into `app/fonts/`, load with `next/font/local`, `variable: "--font-body"` | Owner asked for General Sans; Fontshare license is free for commercial use. Self-hosting avoids a third-party CSS request. |
| Numerals / meta | **JetBrains Mono** 400 only | `next/font/google`, `variable: "--font-mono"` | Tabular timecodes and prices; one weight keeps payload small. |

Delete the `@import url(fonts.googleapis...)` line in globals.css and the Syne / Space Mono / Bebas loaders.

Fluid scale (Tailwind `fontSize` extension, rem at 16px root):
| Token | Size | Leading | Tracking | Face |
|---|---|---|---|---|
| `mega` | `clamp(4.5rem, 21vw, 22rem)` | 0.84 | -0.01em | Display 600, uppercase |
| `d1` | `clamp(3rem, 10vw, 9rem)` | 0.88 | 0 | Display 500, uppercase |
| `d2` | `clamp(2rem, 5vw, 4.5rem)` | 0.92 | 0.005em | Display 500, uppercase |
| `lead` | `clamp(1.125rem, 1.6vw, 1.5rem)` | 1.33 | -0.01em | Body 500 |
| `body` | `1rem` | 1.5 | 0 | Body 400, max 62ch |
| `meta` | `0.75rem` | 1.33 | 0.06em | Mono 400, uppercase, `tabular-nums` |

---

## 3. Grid, spacing, sections

- Grid: 12 columns desktop (>=1024), 8 columns tablet (640 to 1023), 4 columns mobile (<640). Gutter 24px desktop, 16px mobile. Outer margin `clamp(16px, 3vw, 48px)`. Max width 1600px.
- Structural rail: columns 1 to 3 hold section index + meta (`01 / WORK`, timecode, count). Content lives in 4 to 12. On mobile the rail collapses to one meta line above content.
- Spacing scale (8px base): 8, 16, 24, 32, 48, 64, 96, 128, 192. Section padding-block: 96 mobile, 192 desktop.
- Rules: 1px ink hairlines (`border-ink/100`) separate rows. They are structure, not decoration.
- Breakpoints: Tailwind defaults `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Test at 390, 768, 1280, 1600.

### Sections in order (each a different layout family)

**00 Nav rail (fixed top).** Job: identity + 4 anchors + live timecode. Family: single hairline bar.
```
SACHIN DADA        WORK  INDEX  RATES  CONTACT          TC 00:00:14:08
-----------------------------------------------------------------------
```
Mobile: name left, timecode hidden, 4 anchors in one row (condensed face fits at 390). No hamburger. Every anchor has a real target id.

**01 Hero / positioning.** Job: in 3 seconds say what he does and for whom. Family: poster type.
```
| 01 / INDEX     |                                                      |
| ODISHA, IN     | I CUT FILMS.                                         |
|                |-------------- (red playhead splits here) ------------|
|                | I BUILD SITES.                                       |
|                |                         Sachidananda Mallick. Video  |
|                |                         editor since 2022 and web    |
|                |                         developer. B.Tech CSE, BPUT. |
|                |                         [Send a project brief]  Work |
```
Mobile: headline at 21vw fills width in two lines, paragraph full width below, CTA full-width 48px tall. No photo in hero (LCP stays text). Availability line only if owner confirms (see Q1).

**02 Work / selected work.** Job: proof. Family: index ledger (rows), not cards.
```
| 02 / WORK      | NO  TITLE                        FORMAT      ROLE      LINK |
| 05 ENTRIES     |-------------------------------------------------------------|
|                | 01  BRAND PROMOTIONAL REEL       SHORT-FORM  EDIT      YT ->|
|                | 02  EVENT HIGHLIGHT VIDEO        LONG-FORM   EDIT      IG ->|
|                | 03  PRODUCT LAUNCH VIDEO         SHORT-FORM  EDIT      IG ->|
|                | 04  TUTORIAL SERIES              LONG-FORM   EDIT      IG ->|
|                | 05  SOLARIS                      WEB APP     BUILD     GH ->|
```
Data: `MEDIA_PROJECTS` + `DEV_PROJECTS` from `data/projects.json` via `/api/projects` (admin-editable). Row expands on click (button, `aria-expanded`) to show description, tags / tech_stack, image. Desktop fine pointer: R3F hover plane shows the thumbnail at the cursor (section 5). Mobile: thumbnail inline in the expanded row. Role column: "EDIT" for media, "BUILD" for dev (derived from `category`, not invented).

**03 Index / stat buttons.** Job: skills, experience, kit and reach in one console. Family: split console (button column + reveal panel).
```
| 03 / INDEX     | [ 23 TOOLS ]  |  panel: discipline matrix                 |
|                | [ 03 ROLES ]  |  EDITING   FRONTEND   BACKEND   OTHER    |
|                | [ 06 KIT   ]  |  Video..   HTML..     Node.js   Figma     |
|                | [ 2.4K IG  ]  |  ...                                      |
```
Buttons are a WAI-ARIA tablist (arrow keys move, Enter/Space selects). Numerals at `d1`, label at `meta`. Every number is computed from constants, never typed:
| Button | Number source | Panel reveals (real data only) |
|---|---|---|
| TOOLS | sum of `SKILL_CATEGORIES[].skills.length` (23) | 4-column matrix of category names and skills. Hover/focus a skill highlights its column header. No proficiency bars or percentages (none exist). |
| ROLES | `EXPERIENCE.length` (3) | Timecode ruler 2021 to 2028: experience rows + `EDUCATION` rows as clips on the ruler, with org, duration, responsibilities. Link: "Download CV (PDF)" to `/assets/Resume_New.pdf`. |
| KIT | `EQUIPMENT.length` (6) | Ledger of gear: type, model, usage, image on expand. Specs list only in expanded row. |
| IG | `IG_STATS` followers value | Followers, posts, monthly views as listed in constants, labelled "Instagram, as of [REAL DATA: date]". Odia teaching line from current FAQ: "Language shouldn't be a barrier to learning tech." Links to Instagram and YouTube. |
Mobile: buttons become a 2x2 grid of large tap targets above the panel; panel scrolls into view on select.

**04 Rates.** Job: remove the price question. Family: sticky split (big price left, list right).
```
| 04 / RATES     |  ₹12,000           | REEL RETAINER       ₹8,000 / month |
|                |  / project         | BRAND STARTER      ₹12,000 / proj. |  <- active
|                |  (sticky, changes  | FULL VIDEO STARTER ₹15,000 / proj. |
|                |   on hover/focus)  | LANDING PAGE       ₹15,000 / proj. |
```
Data: `PACKAGES` only (features, delivery, priceNote). Active row shows features. Each row CTA: "Email about Brand Starter" (mailto with `emailSubject`). Drop the "Most Popular" star badge text emoji; keep `featured` as the default-open row. Mobile: no sticky; each row is an accordion with price on the row.

**05 Process.** Job: show hiring is easy. Family: horizontal clip track.
```
| 05 / PROCESS   | [01 DM KEYWORD]--[02 BRIEF FORM]--[03 50% ADVANCE]--[04 DELIVERY] |
```
Data: `PROCESS_STEPS` verbatim. Desktop: 4 clips of unequal width (width proportional to description length, not a 4-equal-card row) on one track line. Mobile: vertical track with the line on the left.

**06 Contact (ink section).** Job: the conversion. Family: full-bleed inverted poster.
```
|                         SEND THE BRIEF                                  |
|                  sachinmallickff.19@gmail.com   [Copy]                  |
|   DM "REELS" / "VIDEO" / "BRAND" / "WEBSITE" on Instagram @iamsachindada|
| GitHub  LinkedIn  Instagram  YouTube                 (c) 2026 Sachin Dada|
```
"SEND THE BRIEF" is a mailto link at `mega` size. Copy button gives inline "Copied" state (and "Copy failed, select the address" error state). Keywords come from the current FAQ/Contact copy. Socials from `SOCIAL_LINKS`, text labels with an arrow glyph, no icon set.

Removed sections and why: Preloader (blocks content 2.5s), SkillsTicker and ClientScroller (marquee filler; client names wait for Q2), About (folded into Hero), Gadgets (now KIT tab), Packages (now Rates), ContentSection (now IG tab), Testimonials (names look placeholder, see Q2), FAQ (its rates contradict `PACKAGES`; useful lines moved to Contact and IG tab).

---

## 4. Motion spec

Library split. Reason: one engine for scroll (GSAP), CSS for small UI state, so nothing fights.
- GSAP + ScrollTrigger: hero entrance, hero cut, section heading reveals, timecode.
- CSS transitions: hover, press, focus, tab panel swap, accordions.
- framer-motion: removed.

### Lenis + GSAP wiring (`components/SmoothScroll.tsx`)
```tsx
"use client";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<LenisRef>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) ref.current?.lenis?.destroy();          // native scroll
    const lenis = ref.current?.lenis;
    const tick = (t: number) => lenis?.raf(t * 1000);
    lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis?.off("scroll", ScrollTrigger.update); };
  }, []);
  return <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.1 }}>{children}</ReactLenis>;
}
```
Anchor links: intercept nav clicks and call `lenis.scrollTo(target, { offset: -navHeight })`; keep real `href="#id"` so it works without JS. Move focus to the section heading after scroll (`tabIndex={-1}`).

### Hero entrance and signature cut (`components/Hero.tsx`, `useGSAP` with `scope`)
```ts
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".hero-line", { yPercent: 100, duration: 0.9, stagger: 0.08 })   // lines rise out of overflow-hidden masks
    .fromTo(".playhead", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, 0.3) // horizontal red hairline
    .from(".hero-meta", { opacity: 0, y: 12, duration: 0.5 }, 0.6);
  gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=60%", scrub: 0.6 } })
    .to(".hero-line-a", { yPercent: -18 }, 0)
    .to(".hero-line-b", { yPercent: 18 }, 0)
    .to(".hero-gap", { height: "auto-measured px", opacity: 1 }, 0);    // reveals positioning paragraph between the clips
});
```
No pin. Reason: pinning the first screen delays the CTA; scrub without pin keeps scroll honest.

### Scroll choreography
- Section headings (`d1`): line-mask rise, `yPercent 100 -> 0`, 0.7s `power3.out`, `start: "top 85%"`, `once: true`.
- Ledger rows (Work, Kit): hairline draws `scaleX 0 -> 1` from left, 0.5s, stagger 0.04, `once: true`. Text appears with it, no fade-up on every paragraph.
- Timecode: on Lenis `scroll`, `frames = Math.round(scrollY / 8)`, formatted `HH:MM:SS:FF` at 25 fps, written to a text node via ref (no React state per frame). `aria-hidden="true"`.
- Nothing else animates on scroll. No parallax images, no marquee.

### Micro-interactions (CSS, all gated)
All hover styles inside `@media (hover: hover) and (pointer: fine)`. Properties: transform, opacity, color, font-weight (variable axis) only.
| Role | Hover | Press | Focus-visible |
|---|---|---|---|
| Primary CTA (signal fill) | arrow glyph `translateX(4px)` | `scale(0.97)` 100ms | 2px signal outline, 3px offset |
| Nav anchor | 1px underline `scaleX 0 -> 1` from left | none | same outline |
| Ledger row | background ink 4% via opacity layer, title weight 500 -> 700 | `scale(0.995)` | outline on row button |
| Stat button | numeral weight 400 -> 700 | `scale(0.97)` | outline; selected state = signal underline + `aria-selected` |
| Copy button | text color ink -> signal | `scale(0.97)` | outline |

### Easing and duration table
| Use | Curve | Duration |
|---|---|---|
| UI state (hover, tabs, accordion, press) | `cubic-bezier(0.23, 1, 0.32, 1)` as `--ease-out` | 100 to 240ms |
| Accordion height | `grid-template-rows: 0fr -> 1fr`, `--ease-out` | 240ms |
| Hero entrance | GSAP `expo.out` | 900ms, stagger 80ms |
| Playhead draw | GSAP `power2.inOut` | 600ms |
| Scroll reveals | GSAP `power3.out` | 500 to 700ms, once |
| Hero cut | scrub 0.6 (tied to scroll) | n/a |

### Reduced motion path
- Lenis destroyed, native scroll.
- `gsap.matchMedia` skips every timeline; elements render in final state (no `from` states applied).
- CSS: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.01ms !important; animation: none !important; } }`.
- Hero shows both lines, static red rule, paragraph visible.
- R3F not mounted; Work rows show thumbnails inline on expand.

---

## 5. R3F spec

- One scene: `components/WorkHoverPlane.tsx`, fixed full-viewport `<Canvas>` with `pointer-events: none`, mounted only while the Work section is in view.
- Content: one orthographic plane carrying the hovered project's `image` as texture, positioned at the cursor (offset 24px right/down).
- Shader: vertex shader bends the plane along pointer velocity (`uVelocity` vec2, damped 0.12 per frame), max displacement 6% of plane width, like film flexing in a gate. Fragment shader: texture only, plus `uOpacity` for in/out. No RGB split, no noise, no glow.
- Load: `dynamic(() => import("./WorkHoverPlane"), { ssr: false })`, rendered only when `matchMedia("(hover: hover) and (pointer: fine)")` and no reduced motion and WebGL available.
- Perf budget: `dpr={[1, 1.5]}`, `frameloop="demand"`, `invalidate()` on pointermove and while velocity > 0.001, `gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}`. One draw call. Textures preloaded with `THREE.TextureLoader` on first Work hover, max 1200px wide. Three + fiber chunk must not be in the initial route bundle (check build output). Target: hero LCP unaffected, idle GPU 0%.
- Fallback: if any condition fails, `WorkHoverPlane` returns null and the expanded row image is the only preview.
- No drei. Reason: a single plane + ShaderMaterial needs nothing from it.

---

## 6. File map, dependencies, build phases

### Reuse (do not change content)
`lib/constants.ts` (all content), `data/projects.json`, `types/index.ts`, `app/api/*` (projects, upload, og, img-proxy), `app/admin/*`, `app/sitemap.ts`, `app/robots.ts`, `public/google0b7c7c602fde1d81.html`, `public/assets/**` (images, Resume_New.pdf), `metadata` in layout (only swap the em dash in title to `|`: "Sachin Dada | Video Editor and Web Developer, Odisha").

### New / rewritten
| File | Purpose |
|---|---|
| `app/fonts/GeneralSans-Variable.woff2` | body font, self-hosted |
| `app/layout.tsx` | fonts, metadata, SmoothScroll, no theme script, no CursorGlow |
| `app/page.tsx` | server component; renders sections; no `mounted` gate (that returned null on SSR and hid content from crawlers) |
| `app/globals.css` | rewritten: tokens, base, focus ring, reduced-motion, accordion utility. Target under 150 lines |
| `tailwind.config.ts` | colors = 5 tokens, fontFamily display/body/mono, fontSize scale, remove old keyframes |
| `components/SmoothScroll.tsx` | Lenis + GSAP ticker |
| `components/Nav.tsx` | rail + timecode |
| `components/Hero.tsx` | rewrite |
| `components/Work.tsx` | rewrite: ledger, states |
| `components/WorkHoverPlane.tsx` | R3F |
| `components/StatIndex.tsx` | tablist + 4 panels |
| `components/Rates.tsx` | sticky split |
| `components/Process.tsx` | clip track |
| `components/Contact.tsx` | rewrite, includes footer |
| `components/SectionRail.tsx` | the `NN / LABEL` rail block, used by every section (only shared piece) |

### Delete (after the new page renders)
`Preloader, CursorGlow, ThemeToggle, SkillsTicker, ClientScroller, About, Gadgets, Packages, ContentSection, Experience, Skills, Testimonials, FAQ, Footer, Navbar` and `components/ui/expandable-tabs.tsx` (only used by Navbar). Grep for imports before each delete.

### Dependencies
- Add: `lenis`, `gsap`, `@gsap/react`, `three`, `@react-three/fiber@^8` (v8 because the repo is on React 18; v9 needs React 19), dev `@types/three`.
- Remove: `@studio-freight/react-lenis` (deprecated, renamed to `lenis`), `framer-motion`, `react-icons`, `usehooks-ts` once grep shows zero imports.
- Keep: `lucide-react` (admin page only; not used on the public page), `@upstash/redis`.

### Keeping admin/api working
- Work keeps reading `/api/projects` (admin writes Redis there). Initial render uses `MEDIA_PROJECTS` / `DEV_PROJECTS` from constants so SSR has content, then the client fetch replaces them.
- Work states: loading = ledger rows show titles from the SSR fallback with a `meta` "SYNCING" label in the rail; empty = "No entries yet. [REAL DATA: add projects in /admin]"; error = keep fallback rows, rail says "OFFLINE COPY". Image error = row shows a graphite box with the project title in mono, no spinner.
- Do not touch `app/admin`, `app/api`, `types`. Admin uses its own inline styles; confirm `/admin` still renders after globals.css rewrite (Phase 1 check).

### Build phases (one per Sonnet run)
| Phase | Scope | Acceptance |
|---|---|---|
| P1 Foundation | install/remove deps (keep framer-motion until P7), fonts, tokens, tailwind config, globals.css rewrite, layout, SmoothScroll migration, page.tsx renders only a placeholder `<main>` with old components temporarily removed from the tree | `npm run build` + `npm run lint` pass; fonts load (Network tab: 0 requests to fonts.googleapis.com at runtime); `/admin` logs in and lists projects; Lenis scrolls; reduced motion gives native scroll |
| P2 Nav + Hero | Nav, SectionRail, Hero static then GSAP | 390px: no horizontal scroll, headline two lines; Tab order: name, 4 anchors, hero CTA; cut animation scrubs; reduced motion shows final state |
| P3 Work | ledger, expand rows, states | 5 real rows; kill network to `/api/projects` and see "OFFLINE COPY"; rows open with Enter/Space; links open in new tab with `rel="noopener"` |
| P4 Stat Index | tablist + 4 panels | numbers equal computed lengths (23, 3, 6, IG value); arrow keys switch tabs; `aria-controls` ids valid; CV PDF link returns 200 |
| P5 Rates, Process, Contact | three sections | prices match `PACKAGES` exactly; every mailto has the right subject; copy button shows Copied and error state; no generic CTA text |
| P6 R3F | WorkHoverPlane | absent on touch and reduced motion; build output shows three in a separate chunk; idle: no rAF ticks (Performance panel) |
| P7 Cleanup | delete old components, remove deps, title dash fix, grep for `—` in app/components | build passes; `grep -r "framer-motion\|react-icons\|usehooks-ts\|studio-freight" app components` returns nothing; zero em dashes in rendered text |

---

## 7. References

Agy leads, all UNVERIFIED (URLs and award claims not checked by Opus; the specific SOTD dates in the research, e.g. Nov 2024 and Mar 2026, are unsupported and must not be quoted):
- aristidebenoist.com: grid + WebGL transitions (study transition timing)
- thibaud.film: editorial pacing for a filmmaker (study the film index)
- jasonbergh.com: project metadata hierarchy
- dennissnellenberg.com: freelance dev/designer, magnetic micro-interactions (study restraint, not copy)
- extraset.ch: specimen tables, exposed rules
- obys.agency: scale contrast, hairlines
- kasperlaigaardstudio.com: case-study index

Fonts:
- Antonio: https://fonts.google.com/specimen/Antonio
- General Sans: https://www.fontshare.com/fonts/general-sans
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono

Docs:
- GSAP: https://gsap.com/docs/v3/ and React guide https://gsap.com/resources/React/
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Lenis: https://github.com/darkroomengineering/lenis
- React Three Fiber: https://r3f.docs.pmnd.rs/
- Next.js fonts: https://nextjs.org/docs/app/building-your-application/optimizing/fonts
- WAI-ARIA tabs pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/

Swiss / typographic references Opus is confident exist:
- Josef Muller-Brockmann, "Grid Systems in Graphic Design" (book, 1981): the rail + column logic.
- Swissted by Mike Joyce: https://www.swissted.com (poster scale, one accent)
- Experimental Jetset: https://www.experimental-jetset.nl (modernist restraint on the web)
- Grilli Type: https://www.grillitype.com (Swiss foundry; specimen layouts)
- Typewolf: https://www.typewolf.com (condensed display pairings in use)
- Fonts In Use: https://fontsinuse.com (search "Antonio" and "condensed" for real-world lockups)

---

## 8. Test plan (agy) and verdict checklist (Opus)

### agy runs after every phase
1. `npm run build` and `npm run lint`: zero errors, zero new warnings.
2. `npm run start`, open `/` in Chrome: console has zero errors and zero hydration warnings.
3. Viewport 390x844: `document.documentElement.scrollWidth === 390` (no horizontal overflow); tap targets >= 44px; headline not clipped.
4. Also check 768 and 1280 and 1600 screenshots.
5. Keyboard only: Tab through the whole page; every interactive element shows the signal focus ring; tablist arrow keys work; rows open with Enter/Space; no focus trap; skip link "Skip to work" first.
6. Emulate `prefers-reduced-motion: reduce`: no movement, all content visible, no WebGL canvas in DOM.
7. Lighthouse (mobile, incognito): Performance >= 85, Accessibility >= 95, Best Practices >= 95, SEO = 100. LCP element must be hero text.
8. Network: no request to fonts.googleapis.com; three.js chunk only loads on Work hover with fine pointer.
9. `/admin`: login, edit a project title, save, reload `/` and see the change in Work.
10. `/sitemap.xml`, `/robots.txt`, `/google0b7c7c602fde1d81.html` return 200.
11. Grep rendered HTML for `—` (em dash): zero hits.
12. Every `href` resolves: anchors to existing ids, mailto has subject, external links open.

### Opus verdict checklist (slop gate)
- [ ] Logo-swap test: replace "Sachin Dada" with another name. If the page still fits them, it fails. Pass requires the timeline/razor concept, Odia teaching, BPUT, real rates and real project rows to be visible.
- [ ] Every number traces to `lib/constants.ts` or `data/projects.json`.
- [ ] No invented testimonials, logos, client names, outcomes, percentages or awards.
- [ ] No em dashes anywhere in UI text or metadata.
- [ ] Palette: exactly the 5 tokens; red only for playhead, active, CTA, focus.
- [ ] No bento, no 3-equal-card row, no eyebrow pills, no decorative dots, no glass, no glow, no gradients, no icon-set look.
- [ ] No generic CTA (Get Started, Learn More, Contact Me, Let's Talk). CTAs name the action and the package.
- [ ] No dead controls: every button does something, every link goes somewhere.
- [ ] Empty, loading and error states exist for Work and the copy button.
- [ ] Only one signature moment (hero cut); everything else is quiet.
- [ ] Hover gated by `(hover: hover) and (pointer: fine)`; UI transitions under 300ms; transform/opacity only (plus font-weight axis).
- [ ] Reduced motion path complete; mobile at 390 is a designed layout, not a squeezed desktop.
- [ ] Copy reads like the owner, not a template. Each section job (section 3) is met.

---

## 9. Open questions for the owner (max 5)

1. **Availability and channel:** is "Available for work" true right now, and which is the primary channel for briefs: Instagram DM or email? (Default if unanswered: email CTA first, Instagram second, no availability line.)
2. **Names and quotes:** which of the 7 names in `CLIENTS` were paying clients we may name? The 5 testimonials in `Testimonials.tsx` read as placeholders; are any real? (Default: show neither.)
3. **Projects:** can you add 3 to 6 more real projects in /admin (especially web builds), with a live URL for Solaris and one real outcome per project if you have one? Also fix two data conflicts: GDG Ranchi says 2024 but mentions Devfest 2025; 10th grade lists 2021 to 2022.
4. **Numbers:** are the Instagram figures (2.4K followers, 77 posts, 1.7L views/month) current, and as of what date? Are the `PACKAGES` rates still valid? (The FAQ quoted different prices; plan uses `PACKAGES`.)
5. **Photo:** do you want `profile.jpg` in the Contact section? (Default: no photo; the type is the face.)

Out of scope but flagged: `app/admin/layout.tsx` checks a hard-coded password in client code, so anyone can read it in the JS bundle. Fix separately with a server-side check.
