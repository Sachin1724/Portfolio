# SPEC v8: Developer-first Swiss portfolio

Source plan: `plan.md` (repo root). This spec is the binding version: where they differ, this file wins.
Owner facts live only in `lib/constants.ts` and `data/projects.json`. Never invent clients, dates, numbers, testimonials or logos.

## Design Read

Reading this as: a freelance developer portfolio for founders and small businesses in India who need a website built, in a Swiss International Style (paper, ink, hairline rules, one signal colour), dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Hard rules (antislop, apply to every file you touch)

- No em dash character in any UI text. Use comma, colon, period or parentheses.
- No buzzwords: seamless, cutting-edge, powerful, revolutionary, next-gen, effortless, ultimate.
- No generic CTAs: Get Started, Learn More, Explore, Discover, Try Now.
- No numbers except: "10+ client projects" (owner confirmed) and the Channel line "200K+ views across Instagram, 3.7K followers". Nothing else.
- Every button/link has a real action. No dead controls. Icon-only buttons get aria-label.
- Visible focus ring on everything (2px solid, accent colour, 2px offset). Never `outline: none` without replacement.
- `cursor: pointer` on all controls (set once in base CSS).
- Touch targets at least 44px. No horizontal scroll at 360px width.
- All motion stops under `prefers-reduced-motion: reduce`. Marquee keeps its pause button.
- No glassmorphism, no glow, no gradients, no blobs, no background grids, no drop shadows (hairline rules give the structure instead).
- Radius: 0 on cells, rows, dialogs. 2px on buttons and chips. Nothing pill-shaped.
- Arrows only on links that leave the site (`↗`). Internal buttons have no arrow.

## Tokens (replace current lime / cinema tokens in `app/globals.css` + `tailwind.config.ts`)

Light (default, Swiss paper):
- `--bg #F4F3EE`, `--surface #FFFFFF`, `--surface-2 #EAE8E1`
- `--fg #111111`, `--muted #5A5A55` (6.2:1 on bg)
- `--rule #111111` (structural 1px lines), `--hair #D2D0C8` (secondary dividers)
- `--accent #FF5B1F` (signal orange). Text on accent is always `#111111` (6.1:1).
  The accent is a FILL and MARK colour only in light mode (2.8:1 on paper, so never accent-coloured text on paper).

Dark (`html[data-theme="dark"]`, and `prefers-color-scheme: dark` when no stored choice):
- `--bg #0D0D0D`, `--surface #141414`, `--surface-2 #1C1C1A`, `--fg #F2F1EC`, `--muted #8E8E88` (5.9:1), `--rule #F2F1EC`, `--hair #2B2B29`, `--accent #FF5B1F` (6.3:1, may be text here).

Why orange: owner asked for a fresh, energetic colour; signal orange is the classic Swiss poster accent, breaks clearly from the old cinema lime, and holds 6:1 with ink. Used in exactly these places: availability square, active/selected states (work row index, selected scope chip, active tab underline), primary button fill, focus ring, text selection. Nowhere else.

Remove the `data-ground` paper/ink alternating system and `GroundWipe`. Sections separate by a full-width 1px `--rule` line plus the section index rail, not by flipping background colours.

## Type

Replace Anton, Instrument Serif and Inter with two families via `next/font/google`:
- `Archivo` (variable, use `axes: ["wdth"]`): display at weight 800 with `font-stretch: 112%`, tracking `-0.03em`, line-height 0.92. Body at 400/500, normal width, 16px base, line-height 1.55. Reason: a neo-grotesque with a width axis gives Swiss poster contrast from one family; it is not the default AI pick.
- `JetBrains Mono` 400/500 for metadata only: section indices, stack tags, years, table headers. Size 12 to 13px, `tabular-nums`, letter-spacing 0.02em, uppercase allowed only on the index labels. Reason: indices and specs read as engineering data.

Scale (clamp): hero `clamp(2.75rem, 7.4vw, 7.5rem)`, h2 `clamp(2rem, 4.6vw, 4.25rem)`, h3 `1.375rem`, lead `clamp(1.125rem, 1.5vw, 1.375rem)`.

## Identity motif

The section rail: every section opens with a mono label `01 / WORK` on the left (col 1-3 of a 12-col grid) and the heading on col 4-12, with a 1px `--rule` line above spanning the full width. The orange square (8x8px, no radius) marks "the live thing": availability, the hovered/open work row, the chosen scope. That square plus the rail is the brand; keep both consistent everywhere.

## Layout grid

12 columns, `max-width 1440px`, side gutter `clamp(16px, 4vw, 48px)`, column gap 24px. Mobile: single column, rail label sits above the heading. Section vertical padding varies on purpose (Work and Contact larger than Stack) so rhythm is not uniform.

## Page order (`app/page.tsx`)

Nav, then `<main>`: Hero (no index), 01 Work, 02 Services, 03 About, 04 Experience, 05 Stack (StatIndex + ToolsMarquee + Channel), 06 Contact (scope builder). Footer inside Contact.

Remove from the page and delete the files if nothing else imports them: `CinemaLayer`, `LazyScrollReel`, `ScrollReel`, `Timeline`, `LimeCurtain`, `GroundWipe`, `VenomWebGL`, `VenomBtn` (if only cinema), `Process`, `Brands`, `GlareHover`, `HoldButton`, `StarBorder`, `CrewPass`, `Lanyard`, `ClickSpark`, `Noise`, `PixelTransition`, `Counter` (only if unused after the refactor). Then remove `three`, `@react-three/fiber`, `@types/three` from package.json if no import remains. Check `app/api/og` and `app/api/img-proxy` exist before touching; delete only if unused.

Keep and reuse: `SplitText`, `SectionRail`, `SectionRule`, `ToolsMarquee`, `StatIndex`, `Magnet`, `VideoDialog`, `ThemeToggle`, `SmoothScroll`, `ContentProvider`, `EmbedFrame`, `Btn`.

The admin board (`/admin`, `lib/content*.ts`, `components/admin`) must keep working: keep the `Content` shape. Do not rename content keys.

## Sections

### Nav
Left: `Sachin Dada` wordmark (Archivo 800) + orange square + `Available for projects` (mono, hidden under 640px except the square). Centre links: Work, Services, About, Experience, Contact (all real anchors). Right: `⌘K` button (shows `Ctrl K` on non-Mac), ThemeToggle, primary button `Start a project` (jumps to `#contact`). Mobile: menu button opens a full-screen sheet (keep the existing fixed sheet logic from commit f686e34, restyle it). Nav is solid `--bg` with a bottom 1px `--rule`, no blur.

### Hero
Grid: text col 1-8, portrait col 9-12 (`/assets/sachin-portrait.webp`, `next/image` with `priority`, real width/height, 0 radius, 1px rule frame, grayscale off).
- Mono kicker: `Full-stack web developer, Odisha, India`
- H1 (SplitText line reveal): `I build fast websites, online stores and web apps for businesses that need them to work.`
- Lead: `I'm Sachidananda Mallick. I design and ship production sites with Next.js, TypeScript and Node.js, from the first sketch to the deploy. 10+ client projects so far, and I'm studying CSE at BPUT.`
- Buttons: primary `Tell me what you're building` (to `#contact`), secondary `Request a call` (calls the shared `openCallRequest()` helper, see Contact).
- Proof strip under a hairline: a 3-cell mono row `NOW BUILDING` with Skyro Private Limited, odia.iamsoubh.com (link ↗), Dristy Marketplace (link ↗). Second row `HACKATHONS`: 3rd at BPUT Hackathon, 4th at PMEC IEEE Edge AI National Hackathon, Selected at Trident Hackathon.

### 01 Work (`Work.tsx`)
Two tabs (WAI-ARIA tablist, arrow-key nav): `Web builds` (default) and `Video archive`.
Web builds is a ledger table, one row per project, columns: `No`, `Project`, `Type`, `Stack`, `Link`. Data comes from `content.projects.DEV_PROJECTS`. Add to `data/projects.json` DEV_PROJECTS before Solaris (use only the facts below, no invented stack):
1. Skyro Private Limited, type "E-commerce site and billing system", description "Storefront and the billing system behind it, built for an active client.", no link.
2. odia.iamsoubh.com, type "Website and e-commerce pages", description "I build and manage the site and its store pages as the business needs them.", live_url https://odia.iamsoubh.com
3. Dristy Marketplace, type "B2B quick-commerce platform", description "Wholesale ordering that moves stock from factory straight to retailers, fast.", live_url https://dristymarketplace.com/
4. Solaris (existing, keep its stack and GitHub).
Add an optional `type?: string` field to `Project` in `types/index.ts` (and the admin schema in `lib/admin-schemas.ts` if it validates fields).
Rows are `<button aria-expanded>`; opening a row reveals description, full stack list, and Live ↗ / GitHub ↗ links. The open row gets the orange square in the `No` column. On fine pointers only (`(hover: hover) and (pointer: fine)`), a 320x200 framed preview of `project.image` follows the cursor with lerp (0.15) while hovering the table; projects without an image show no preview. Mobile: stacked rows, no preview.
Video archive: the existing MEDIA_PROJECTS as a simple 2-col grid of framed thumbnails that open `VideoDialog` or the link.

### 02 Services (`Services.tsx`, rewritten in place)
Heading: `What I build`. Four rows (not cards), full-width, separated by hairlines, each with a large mono index, title, one-line who-it's-for, a deliverables list, and a button `Scope this build` that sets the scope picker in Contact to that type and scrolls there (shared state via a tiny module-level event or URL hash `#contact?type=landing`; pick the simplest that works).
Content (store in `PACKAGES` so the admin can edit; map `badge` to index, `name` to title, `description`, `features` to deliverables, `emailSubject` to the scope key):
1. `landing` Landing pages. For a launch, a product, or a personal brand that needs one page that loads fast and gets people to act. Deliverables: custom Next.js build, responsive layout, SEO and analytics, contact or booking hookup.
2. `business` Business websites with an admin panel. For companies that want to update projects, pages and copy without touching code. Deliverables: multi-page site, your own `/admin` editor, fast edge caching, social share cards.
3. `commerce` Online stores and billing. For shops selling in India or abroad. Deliverables: product catalogue, cart and checkout (Stripe or UPI), invoices and billing flow, order tracking.
4. `app` Custom web apps and B2B platforms. For a workflow, marketplace or MVP that runs real operations. Deliverables: logins and roles, APIs, MongoDB, PostgreSQL or Redis, cloud deploy.
Footnote line: `I also edit launch videos and reels for projects I build.`
Row 1 and 4 can be visually heavier (larger title) to break uniformity; justify nothing else.

### 03 About
Two paragraphs in the owner's voice (keep existing About facts, rewrite for developer-first), portrait not repeated. Links: `Download resume` (`/assets/Resume_New.pdf`, `download` attribute), GitHub ↗, LinkedIn ↗.

### 04 Experience
Heading `Experience`. Ledger rows (year column in mono, role, organisation, one line). Order:
1. Web developer, freelance. Skyro Private Limited, odia.iamsoubh.com, Dristy Marketplace. Use no year unless one exists in constants.
2. Then the existing `EXPERIENCE` entries unchanged in facts (video editor/cinematographer 2022 - Present, GDG Ranchi media partner 2025, BPUT cultural coordinator 2024). Show the 7 client logos from `CLIENTS` (the ones with `logo`) as a small monochrome logo row inside the video-editor entry, labelled `Edited for`.
Then `Education` (from `EDUCATION`, unchanged facts) and `Hackathons` (the three results above; IIT Bhubaneswar stays hidden).

### 05 Stack
`StatIndex` tabs: Stack, Kit, Hackathons (drop Hackathons tab if it duplicates Experience; keep Stack and Kit). Kit uses `public/assets/images/gadgets/*.png`; fix the Sony A6700 path to `/assets/images/gadgets/sony-a6700.png`. `ToolsMarquee` sits under it. Then `Channel`: heading `I teach web development in Odia`, the mono line `200K+ views across Instagram, 3.7K followers`, and the reels as lightweight link cards (title + `Watch on Instagram ↗`), no eager iframes. If an iframe is kept, load it only after a click.

### 06 Contact (scope builder, `Contact.tsx`)
Heading: `What do you want to build?`
Form (real `<form>`, `fieldset` + `legend`, native radio inputs styled as chips, keyboard works by default):
1. `Project type`: Landing page, Business website + admin, Online store + billing, Custom web app / MVP.
2. `Timeline`: 1 to 2 weeks, 2 to 4 weeks, Flexible.
3. `Anything else?` optional textarea with a visible label.
Two actions:
- Primary `Email this brief`: opens `mailto:sachinmallickff.19@gmail.com` with subject `New project: <type>` and a body listing type, timeline, notes.
- Secondary `Request a call`: same mailto with subject `Call request: <type>` and body asking for two time slots. Implement as `openCallRequest(scope?)` in `lib/booking.ts` reading `BOOKING_URL` (exported constant, currently `null`). When `BOOKING_URL` is set later, the helper opens that URL in a new tab instead. One constant swap, no embed library.
If no project type is chosen, show an inline message next to the fieldset (`Pick a project type first`) and move focus to the first radio. After a mailto opens, show a short status line `Your email app should open now. If it didn't, write to sachinmallickff.19@gmail.com` with a Copy email button (shows `Copied` for 2s).
Below: socials row (GitHub, LinkedIn, Instagram, YouTube, from `SOCIAL_LINKS`), footer line `© 2026 Sachidananda Mallick` and a back-to-top link.

### Command menu (`components/CommandMenu.tsx`)
Native `<dialog>` opened by Cmd+K / Ctrl+K and the Nav button, closed by Escape. Input with a visible label `Jump to`, filtered list (role listbox / option, arrow keys move, Enter runs). Commands: go to each section, open odia.iamsoubh.com, open Dristy Marketplace, copy email, download resume, toggle theme, request a call. Empty filter result shows `No match`. No `cmdk` dependency.

## Motion (MOTION 2)
- Section headings: SplitText line mask reveal, once, 600ms, `cubic-bezier(0.23,1,0.32,1)`, stagger 60ms. Purpose: marks the start of each chapter.
- Work row open: height via `grid-template-rows 0fr to 1fr`, 220ms. Purpose: keeps place in the list.
- Cursor preview: lerp follow, fades 150ms. Purpose: shows the build without leaving the list.
- Lenis smooth scroll stays (existing `SmoothScroll`).
- Nothing floats, bounces or fades up by default. Reduced motion: all of the above off, content visible.

## SEO
`app/layout.tsx` metadata and JSON-LD: title `Sachin Dada, full-stack web developer`, description from the hero lead, `Person` jobTitle `Full-stack web developer`, url `https://iamsachindada.com`. Keep existing OG image route working; update its text if it says video editor.

## Done means
`npx tsc --noEmit`, `npm run lint`, `npm run build` all pass with zero errors. No unused imports of deleted files.

## Motion v2 (owner feedback 2026-12-03: "page looks static, no animations, no micro interactions, no hover views")

Dial raised to ENERGY 3 / RHYTHM 3 / MOTION 3. The page must show what a front-end developer can do, but every motion has a named purpose. Tools already installed: GSAP (+ ScrollTrigger, SplitText component in repo), Lenis. No new deps.

Shared tokens in globals.css: `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`. Never `ease-in`, never `transition: all`, never `scale(0)`. All hover motion inside `@media (hover: hover) and (pointer: fine)`. Under `prefers-reduced-motion: reduce`: no movement, keep only opacity/colour changes, content always visible.

1. Buttons (.btn, all of them): press feedback `scale(0.97)` on :active, 140ms. Text roll on hover: label duplicated (second copy aria-hidden), both translateY(-100%) in 260ms ease-out, inside overflow hidden. Primary buttons also get a magnetic pull (max 6px, lerp, fine pointer only), resets on leave. Purpose: feedback.
2. Links with ↗: arrow translates (2px, -2px) on hover; underline draws via `background-size` 0% to 100% from left on hover (180ms). Purpose: feedback.
3. Nav: one shared active indicator (2px accent bar) that slides between links with transform (translateX + scaleX) 300ms ease-in-out, instead of per-link borders. A 2px accent scroll-progress bar on the nav's bottom edge (transform scaleX driven by scroll, transform-origin left). Purpose: spatial position.
4. Section openers: the full-width rule draws from left (scaleX 0 to 1, 900ms ease-in-out) when the section enters, then the mono index label types/fades in, then the h2 line-mask reveal (existing SplitText). Once per section. Purpose: marks a new chapter; this is the identity motif in motion.
5. Hero: on load, headline lines rise from mask (existing), portrait reveals with clip-path inset(100% 0 0 0) to inset(0) 1100ms ease-in-out with a slight scale 1.08 to 1 on the image inside, proof-strip items stagger in 60ms apart. Add a live local-time readout in the kicker row: `Odisha, IST 14:32` updating every minute (Intl.DateTimeFormat, Asia/Kolkata; render only after mount to avoid hydration mismatch). On scroll the portrait drifts at 0.9x (subtle parallax, ScrollTrigger scrub). Purpose: first impression, a real person working now.
6. Work ledger (the showpiece):
   - Row hover: an accent fill (surface-2 in light, surface in dark; NOT orange) wipes in from the left via clip-path/scaleX on a pseudo-element, 300ms ease-out; title shifts 12px right; index number swaps to the orange square. Leave reverses faster (180ms).
   - Cursor preview: 360x225 framed preview (1px rule border) follows the cursor with lerp 0.12 and a slight rotation from horizontal velocity (clamped +-6deg). Enters with clip-path inset reveal + scale 0.96 to 1 (220ms), switches image between rows with a vertical slide (images stacked in one strip, translateY to the active index) so moving between rows feels continuous. Rows with no image (Skyro) show a typographic card: project name in display type on the accent fill with on-accent text.
   - Preview images now exist for odia.iamsoubh.com and Dristy (data/projects.json `image`). Preload them on first hover of the table.
   - Row open/close keeps the 0fr to 1fr reveal; the expanded description lines stagger in 40ms.
   Purpose: show the build without leaving the list.
7. Services rows: hover inverts the row (fg background, bg text) with a clip-path wipe from the left 350ms ease-in-out; the big index rolls (old number up, new copy of it from below). On touch, no inversion. "Scope this build" click: the chosen chip in Contact pulses its orange square once (scale 0.9 to 1, 200ms) after the scroll lands. Purpose: affordance and state confirmation.
8. Tabs (Work, Stack): sliding underline indicator (shared element, transform), panel crossfade 160ms. Purpose: spatial consistency.
9. ToolsMarquee: speed reacts to scroll velocity (Lenis velocity, skew max 4deg on the track, eased back to 0), still pausable, static under reduced motion. Purpose: makes the stack feel alive as you scroll; owner asked for motion.
10. Contact chips: press scale 0.97; when checked the square scales in from 0.6 with opacity (160ms ease-out). Submit button shows a brief "Opening your email app…" label swap with blur(2px) crossfade (200ms) before the mailto fires.
11. Footer closer: a full-width `Sachin Dada` wordmark in display type (font-size fit to container, ~16vw) at the very bottom, letters rising from a mask with 30ms stagger when it enters the viewport; on fine pointers each letter lifts 6% on hover. Purpose: a memorable sign-off, poster style.
12. Experience and Stack ledger rows: hover shows the same left wipe fill as Work (lighter, surface-2), no movement. Kit tab: gadget image scales 1.04 on hover inside its frame (overflow hidden).
13. Command menu: NO open animation (keyboard-triggered, used often). Leave as is.
14. Custom cursor: NO. Keep the native cursor.

Performance: transform/opacity/clip-path only; one rAF loop per effect that sleeps when idle; ScrollTriggers created in useGSAP with cleanup; `will-change` only while animating.

## v9 additions (owner 2026-12-03): beyond strict Swiss, modern type, WebGL 3D

Vibe: Swiss base (grid, hairline rules, orange square, mono indices stay) plus a playful developer layer. Dial ENERGY 3 / RHYTHM 3 / MOTION 3.

### Type (replaces Archivo)
- Display + body: `Bricolage Grotesque` via next/font/google, variable, `axes: ["opsz", "wdth"]`. Headlines weight 750-800, opsz 96, wdth ~88 (slightly condensed), tracking -0.035em, line-height 0.9. Body 400/500 at opsz 14 (the optical size cut is built for text). Reason: one family with real optical sizes; modern, warm, a little quirky, not an AI default.
- Accent: `Instrument Serif` italic 400 for one or two key words per heading. Accent words render in serif italic, slightly larger (1.05em), with a 3px orange underline drawn in from the left when the heading reveals (scaleX, 600ms ease-in-out, after the line reveal). Max one accent phrase per heading.
- Labels stay `JetBrains Mono`.
- Heading copy with accents (asterisks mark the serif italic words; parse `*...*` in SplitText or a small <Accent> helper so line-mask reveals still work):
  - Hero: `I build *fast* websites, online stores and web apps for businesses that need them to work.`
  - Work: `Selected *work*`
  - Services: `What I *build*`
  - About: `I build for the web and cut what gets *in the way*.` (use the existing About heading text, only add the accent)
  - Experience: `Where I've *worked*`
  - Stack: `Stack and *kit*`
  - Channel: `I teach web development in *Odia*`
  - Contact: `What do you want to *build*?`
- Re-tune the hero clamp so the hero headline is at most 5 lines at 1440 and 7 at 390.

### WebGL centerpiece: 3D keycaps (hero right column)
Concept: a small cluster of mechanical-keyboard keycaps floating in 3D. They spell the developer's tools of the trade: `⌘`, `K`, `S`, `D`, `{ }`, `</>`, plus 2-3 blank caps. One cap (`K`) is orange, the rest ink (light theme) or paper-grey (dark theme), matte with a soft rim light.
Purpose: identity (a developer's keyboard, initials S D) AND function: the `⌘` + `K` caps are a real control. Clicking either cap (or pressing Cmd/Ctrl+K) opens the command menu; when the menu opens, the two caps visibly press down (translateY -0.15 units, 120ms) so the 3D object reacts to the real shortcut.
Behaviour:
- Caps idle with a slow, independent float (sin offsets, amplitude tiny), whole cluster rotates toward the cursor (spring/lerp, max ~12deg), scroll rotates the cluster on Y and moves it up at 0.9x (parallax) while the hero is in view.
- Hovering a cap (raycast) lifts it slightly and changes cursor to pointer only on the ⌘/K caps (the only clickable ones). Other caps press on hover only, no click action.
- Keyboard users: the scene is decorative for AT (aria-hidden canvas); the existing Nav `Ctrl K` button stays the accessible control.
Implementation:
- Plain `three` (not R3F, smaller): RoundedBoxGeometry from `three/examples/jsm/geometries/RoundedBoxGeometry.js` with a slight concave top via a second scaled rounded box, legends drawn into CanvasTexture using the loaded Bricolage/JetBrains font (wait for document.fonts.ready).
- MeshStandardMaterial roughness ~0.55, one hemisphere light + one directional key light + a thin orange rim light. No bloom, no post-processing, no shadows map (fake contact shadow with a blurred radial texture plane under the cluster, low opacity).
- Load it with next/dynamic `ssr: false`, start after `requestIdleCallback` (fallback setTimeout 600ms) so it never blocks LCP. Reserve the exact space with an aspect-ratio box so there is no layout shift. Before WebGL is ready, show a static flat SVG of the same caps (also the fallback when WebGL is unavailable).
- DPR capped at min(devicePixelRatio, 1.75) desktop, 1.25 on coarse pointers. Render loop pauses when the hero is off-screen (IntersectionObserver) and when the tab is hidden. Dispose geometries, materials, textures and renderer on unmount.
- prefers-reduced-motion: render a single static frame, no float, no cursor follow, no scroll motion; clicks on ⌘/K still work.
- Theme switch updates cap and light colours live (read CSS variables).
- Budget: three adds roughly 150 KB gzip; it must load only via the dynamic chunk, not in the main bundle.

### Portrait moves
The portrait leaves the hero (keycaps take that column) and goes to About, right column, same 1px rule frame, clip-path reveal on enter, with the caption `Sachidananda Mallick, Odisha` in mono. next/image, lazy (it is below the fold now), real width/height.

### Playful dev touches (small, real)
- Hero kicker live clock already specified (Odisha, IST).
- Services: each row shows a one-line code chip of the real stack for that build type in mono (for example `next build && vercel deploy`, `POST /api/orders`), revealed on row hover. Keep them true to the deliverables listed; no invented claims.
- Footer: under the wordmark a mono line `Built with Next.js, GSAP and three.js. Type: Bricolage Grotesque, Instrument Serif, JetBrains Mono.` Purpose: a developer portfolio showing its own stack.

### v9 interactive elements (researched 2026-12-03: Magic UI, Aceternity, React Bits, Cult UI, TentUI, shadcn registries)
Patterns are re-implemented with GSAP/CSS/native APIs already in the repo; no shadcn CLI installs, no framer-motion, no Radix.
1. Text scramble (Magic UI "Hyper Text" pattern) on mono labels: section indices (`01 / WORK`) and the hero kicker decode from random glyphs into the real text once on enter (~500ms, monospace keeps width stable, final text is in the DOM from the start for screen readers via aria-label). Re-scrambles on hover of nav links' mono hints only. Purpose: developer voice in the identity motif.
2. Scroll-scrubbed word reveal (Magic UI "Text Reveal") on the first About paragraph only: words go from muted to fg as the paragraph crosses the viewport (ScrollTrigger scrub, opacity/colour only). This is the page's one scroll "moment"; nowhere else.
3. Hover cards on the hero proof strip: hovering or focusing `odia.iamsoubh.com` / `Dristy Marketplace` shows a 280x175 framed preview (the same work images) above the link, scale 0.96 to 1 + opacity, 180ms ease-out, origin at the link. Fine pointer and keyboard focus only; touch just follows the link.
4. Kbd keycaps: a <Kbd> component (2px radius, 1px hair border, 2px bottom border, mono 12px) used for the Nav `Ctrl K` hint and a footer row in the command menu (`↑↓ to move`, `Enter to open`, `Esc to close`). Visually echoes the 3D keycaps.
5. Theme switch with the View Transitions API: `document.startViewTransition` with a clip-path circle growing from the toggle button's centre (400ms ease-in-out). Falls back to the instant switch where unsupported or under reduced motion.
6. Stack diagram in Services row 04 (Custom web apps): a small inline SVG `Browser → Next.js → API → Database → Deploy` with hairline connectors and one orange dot travelling along the line (2.8s loop, pauses when off-screen and under reduced motion, pause on hover). Labels are real deliverables from that row. No glow.
7. Toast (Sonner pattern) for copy actions: `Email copied` slides up from the bottom-left, aria-live polite, 2s, exit faster than enter. Used by Copy email in Contact and the command menu.
Rejected as slop for this page: glowing/animated beams, border beams, shine borders, meteors, sparkles, aurora or gradient backgrounds, dot/grid backgrounds, globes, docks, confetti, particles, bento grids, 3D card marquees, lamp effects.

## v11 (owner 2026-12-03)

### A. Hero: bring back the earlier centred composition, rebuilt with v9 elements
Reference: the committed hero (`git show HEAD:components/Hero.tsx`): centred headline, lede, two CTAs, then a "stage" with the portrait centre-stage, floating tiles around it, and thin connector lines from tiles to the portrait. Owner says the current split hero feels static; restore that composition, but with today's system:
- Copy and type stay v9: kicker with ScrambleText + live clock, `I build *fast* websites, online stores and web apps for businesses that need them to work.` (Bricolage + serif accent + drawn underline), lede, `Tell me what you're building` + `Request a call` (Magnetic, text roll). Centre-aligned; hero h1 max 3 lines at 1440 (widen measure), max 6 at 390.
- Stage (lg+): portrait `/assets/sachin-portrait.webp` centred, grayscale, bottom fade with a mask, `priority` + fetchpriority high (it is the LCP again). Around it, 4 floating tiles = the real web builds from content.projects.DEV_PROJECTS: odia.iamsoubh.com and Dristy (their screenshots), Solaris (its image), Skyro (typographic accent card: name in display type on orange with on-accent text). Tiles: 1px rule frame, 0-2px radius, NO glass, NO blur, NO glow, NO shadow. Each tile has a mono label (project type) and is a real link (live URL, or #work for Skyro/Solaris). Slight rotations (-6..6deg) as before.
- The 3D keycaps (KeycapsScene, unchanged behaviour: ⌘/K open the menu, press on Ctrl+K) become one more floating element in the stage, smaller (about 260px wide), upper right of the portrait.
- 2 info cards (hairline framed, mono): `NOW BUILDING / Skyro Private Limited` and `HACKATHONS / 3rd at BPUT, 4th at PMEC IEEE Edge AI`. They replace the old proof strip rows (remove that strip; keep the facts only here).
- Connector lines: thin SVG paths (1px, rule colour, one in accent) from two tiles to the portrait, drawn in with stroke-dashoffset after the tiles land. No drop-shadow.
- Motion: load timeline (kicker, lines, lede/CTAs, portrait rise + clip reveal, tiles/cards stagger 70ms, lines draw). Idle: each tile floats on its own slow sine (2-4px, different phases), pausing off-screen. Cursor: depth parallax, the portrait moves least, tiles more, keycaps most (fine pointer only, lerp). Scroll: stage drifts up at 0.9x and tiles spread slightly apart as the hero leaves. Tile hover: lift 2px, image zoom 1.03 inside frame, label underline draws. Reduced motion: everything static and visible.
- Mobile (<lg): portrait centred (320px tall), then a 2x2 grid of the 4 tiles, then keycaps hidden (performance) and the two info cards stacked. No floating, no lines.
- Portrait leaves About again (About keeps its text, word reveal and links; restore its original column layout without the image).
- Keep the hero inside one screen at 1440x900 if possible (stage height clamp(380px, 56svh, 560px)); the next section must not peek in with its heading.

### B. Architecture pages: Mermaid-style diagrams
- Replace the box rows on /architecture/[type] with real Mermaid flowcharts (`mermaid@11` is installed; load it only on these pages with a dynamic import inside a client component; never in the home bundle).
- Write one Mermaid `flowchart LR` definition per type in lib/architecture.ts (keep the existing labels/notes; notes become edge labels or a node's second line). Use subgraphs for the lanes (Visitor path / Editor path, Customer path / Back office, Request path / Release), decision diamonds where real (e.g. commerce: `Payment ok?` yes -> Order, no -> back to Checkout; app: `Role allowed?`), cylinders for databases/content store `[(Database)]`, stadium nodes for people `([You])`.
- Theme: `theme: "base"` with themeVariables from our tokens (read CSS vars at runtime so light/dark both work; re-render on theme change): node fill surface, border rule, text fg, line colour muted, subgraph fill transparent with hair border, font family JetBrains Mono for edge labels and Bricolage for nodes, 0 radius. Accent orange only for the start node and the main-path edges.
- Motion: on load the edges draw in (stroke-dashoffset) in path order, then a slow flowing dash animation on the main-path edges (linear, pauses off-screen, off under reduced motion). Node hover: border goes accent, related edges highlight.
- Each page gets a `Diagram / Source` tab pair (WAI-ARIA tabs): Source shows the exact Mermaid text in a mono code block with a Copy button (uses the existing toast). Developer flex, honest.
- Mobile: render `flowchart TB` (top to bottom) variant below 640px; diagram must not overflow horizontally (wrap in a scroll container only as a last resort, with a visible hint).
- Loading state: hairline skeleton frame with `Drawing diagram…`; error state: show the Source tab content with a line `Diagram could not render, here is the source.`
- Add the site Nav (or a compact version with a back link and the command menu) so these pages are not dead ends; "Scope this build" goes to `/#contact?type=<key>` and Contact must preselect from that query on load.

## v12 (owner 2026-12-03): "What I build" as a GSAP card deck
Replace the hairline rows in Services (03 / SERVICES, `What I *build*`) with a stacked card deck driven by GSAP ScrollTrigger.
- Four cards, one per service (content.packages, admin-editable, same content as now: index, title, who-it's-for line, deliverables, code chip, `Scope this build`, `See the architecture`; card 04 keeps the StackDiagram).
- Desktop (lg+, fine or coarse pointer, motion allowed): the section pins; cards are stacked in one place. As you scroll, the next card slides up from below (yPercent 100 -> 0) over the current one; the card underneath scales to 0.94, moves up ~24px and dims (its content opacity 0.5), so you see the edges of the stack behind like a physical deck (each lower card offset a few px upward so 1-3 card tops peek above). scrub: true, ease none per segment, snap to each card (snap: 1/3, duration 0.25-0.4, ease power1.inOut). Pin length about 100vh per card.
- Card look: big, about 72vh tall max 640px, full content width, 1px rule border, surface background, 2px radius, NO shadow (depth comes from the peeking edges and the scale), large mono index top-left, title in display type with one serif accent word allowed, deliverables in two columns, actions bottom row. One card at a time is "active": its index square turns accent.
- A small mono progress readout on the rail: `01 / 04` updating with the active card, plus 4 clickable dots/bars that scroll to each card (real buttons, keyboard accessible).
- Hover (fine pointer): active card's border goes fg, CTA roll as elsewhere. Keep the existing hover inversion off for cards (it fought with the stack).
- Mobile (<lg) and reduced motion: no pin. Cards render as a normal vertical list with CSS `position: sticky; top: 80px + n*12px` stacking (cheap native stacking) on mobile with motion allowed; under reduced motion a plain list, all visible.
- Keyboard: tabbing into a card's controls scrolls that card into its active position (focusin -> ScrollTrigger scroll to that card) so focused controls are never hidden under another card.
- ScrollTrigger must refresh after fonts/images load and be killed on unmount; no layout shift for following sections (pinSpacing true).

## v12b deck v2 (owner rejected v12 as "too empty, vacant spaces"; approved this plan 2026-12-03)
- Pinned two-column layout: left cols 1-4 stay put: `03 / SERVICES` rail label, the h2 `What I *build*`, `01 / 04` readout, 4 clickable progress bars, a muted line `Scroll through the four kinds of builds.` Right cols 5-12: the deck, 1-3 card tops peeking above the active card.
- Cards about 460px tall (not 72vh). Inside: left half text (index square, title, who-it's-for, deliverables tight list, code chip, actions `Scope this build` + `See the architecture` always visible at the bottom), right half a real visual filling its half edge to edge inside a 1px rule frame (thin browser-chrome bar for screenshots: 3 tiny squares + mono URL).
- Visual + proof line per card (owner confirmed true):
  01 Landing pages: /assets/images/work/odia-iamsoubh.jpg, URL bar `odia.iamsoubh.com`, proof `Built: odia.iamsoubh.com ↗` (link).
  02 Business site + admin: /assets/images/work/portfolio.jpg (this site), URL bar `iamsachindada.com`, proof `Built: this site, with its own /admin editor`.
  03 Online store + billing: Skyro logo /assets/images/clients/skyro-logo.png centred on #111, proof `Built: Skyro Private Limited`.
  04 Custom web app / B2B: /assets/images/work/dristy.jpg, URL bar `dristymarketplace.com`, proof `Built: dristymarketplace.com ↗` (link); keep the StackDiagram under the card text or under the visual, whichever fits without crowding.
- Motion: next card slides up, the one underneath scales 0.95 + content dims to 0.5; snap per card. Visuals rest grayscale and colour up when their card is active (and on hover); slow inner parallax (image translateY -4%..4% across its card's segment).
- Phone: visual on top of text inside each card, CSS sticky stacking, no pin. Reduced motion: plain list, all visible, colour images.
- No empty bands: section top padding small enough that the pinned view has no blank strip above the heading; the pinned viewport content is vertically centred.

## v13 navbar: Condense + Card Nav (owner chose 2026-12-03; inspired by React Bits "Card Nav", built with GSAP + Flip, no new deps)
- State A (scrollY < ~120px): the current full-width bar unchanged (wordmark + availability, centre links, Ctrl K, theme, Start a project).
- State B (scrolled past the hero top): the bar condenses with GSAP Flip into a centred floating bar, max-width ~720px, 1px rule border, bg surface, 2px radius, NO shadow/blur, top 12px. Contents: wordmark, a mono live section readout `03 / 07 SERVICES` (updates via the existing active-section observer; ScrambleText on change), a `Menu` button (aria-expanded, aria-controls), theme toggle (icon), primary `Start a project`. Ctrl K stays available via keyboard and inside the panel. Condense/expand 450ms --ease-in-out, reversible both ways, no layout jump (keep a fixed-height spacer so content does not shift).
- Menu open: the floating bar grows downward (height via Flip or clip-path on a panel, not animating layout every frame) into a panel with 3 cards side by side (stacked on phone), each card numbered in mono, hairline separated, cards stagger in 60ms (y 16px + opacity, ease-out 300ms):
  01 WORK: the odia.iamsoubh.com screenshot thumbnail (grayscale, colour on hover) + links Skyro / odia.iamsoubh.com / Dristy / Solaris to #work (live links get ↗ to the site) + `See all work`.
  02 SERVICES: the 4 service names as links that scroll to the deck card (use the deck's progress API / scroll to that card) + `See the architecture` link.
  03 CONTACT: `Start a project` (to #contact), `Request a call` (openCallRequest), `Copy email` (toast), Instagram / GitHub / LinkedIn / YouTube text links ↗, and the `Ctrl K` Kbd hint "Jump anywhere".
  Plus a top row of the 7 section anchors (01 Work ... 07 Contact) in mono, current one with the orange square.
- Close: Escape, clicking outside, choosing a link (close then scroll), or the button (label swaps Menu/Close with the existing text roll). Focus moves into the panel on open (first link) and returns to the Menu button on close; Tab is trapped inside the open panel. Body scroll stops while open (lenis.stop/start).
- Phone (<lg): the bar is always the condensed version (wordmark, readout, Menu); the panel opens full-width under it with the cards stacked and the 7 anchors as large rows; this replaces the old mobile sheet. Keep 44px targets.
- Reduced motion: no Flip/stagger; state swaps instantly; everything else works.
- The scroll-progress bar stays on the bottom edge of whichever bar is showing.
- Keep the architecture pages' compact header as is.

## v13b radius scale and hero frames (owner approved 2026-12-03)
- Supersedes every earlier `0-2px radius` line. Tokens in app/globals.css `:root`: `--r-chip` 8px (Kbd, code chips, theme/Ctrl K chips), `--r-btn` 10px (buttons, inputs, contact chips), `--r-card` 14px (tiles, info cards, previews, floating nav bar), `--r-panel` 18px (services deck cards, nav panel, command dialog, diagram frame, client wall grid). Toast 12px, deck screenshot frame 12px, mermaid nodes rx 8. 1px borders, no shadows, avatars stay circles, ledger rows stay hairline rows.
- Hero portrait is full colour. Behind it, two copies of the same cutout with an SVG alpha-dilate filter show a sticker-style silhouette outline ring (rule colour, -2deg, shifted 12px up-left; orange, +2deg, shifted 12px down-right; origin at 50% 40% of the portrait). They fade/scale in after the reveal, have their own cursor-depth parallax, and are static under reduced motion. Phone keeps only the orange one.
