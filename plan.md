# Portfolio Redesign Plan — Developer-First Swiss Edition (`iamsachindada.com`)

**Owner:** Sachidananda Mallick (Sachin Dada)  
**Domain & Hosting:** `https://iamsachindada.com` (Vercel + Upstash Redis CMS)  
**Core Goal:** Reposition the portfolio as a **Full-Stack Web Developer & Product Builder** first, move **Video Editor / Cinematographer** craft into **Work Experience**, showcase the **types of websites & web systems** built, and convert visitors through an interactive **"What do you want to build?"** scoping flow and **Schedule a Meeting** booking CTA.

---

## 1. Strategic Repositioning

| Area | Current State ("Cut & Code" Cinema Hybrid) | Target State (Developer-First Swiss Editorial) |
|---|---|---|
| **Primary Identity** | Video editor + web developer (`I cut films and build the web`) | **Full-Stack Web Developer & Product Builder** (Next.js, React, TypeScript, Node.js) |
| **Visual Metaphor** | Film reel (`ScrollReel`), NLE timecode (`TC 00:00:00:00`), `FILMOGRAPHY`, `CALL SHEET`, `CLIP 01` | **Swiss Architectural Grid & Engineering Spec** (`01 / WORK`, `BUILD LOG`, `SYSTEMS`, `SCOPE`) |
| **Work Priority** | 4 video/reel items + 1 dev repo (`Solaris`) | Lead with **real web builds** (`Skyro`, `odia.iamsoubh.com`, `Dristy Marketplace`, `Solaris`); media archive secondary |
| **Work Experience** | `FILMOGRAPHY` header | **Work Experience** featuring **Freelance Video Editor / Cinematographer (2022–Present)**, **GDG Ranchi Media Partner**, **BPUT Cultural Coordinator**, plus **B.Tech CSE** & **Hackathons** |
| **Services** | Video/reel packages (`Reel Retainer`, `Brand Starter`, `Full Video Starter`, `Landing Page`) | **Types of Websites & Systems Built** (`Landing Pages`, `Business & Brand Websites`, `E-Commerce & Billing`, `Custom Web Apps & B2B`) |
| **Conversion CTA** | `mailto:` brief + Instagram DM keywords | Interactive **"What to Build?"** project selector + **Schedule a Meeting** (Cal.com / Google Calendar) + direct brief |

---

## 2. Award-Winning Online References & Benchmarks

### Developer Portfolio Benchmarks (Awwwards / Engineering Craft)
* **Dennis Snellenberg** (`dennissnellenberg.com`) — Multiple Awwwards SOTD winner. Benchmark for a solo developer presenting with agency-level clarity, strong service framing, magnetic interactions, and clear conversion paths.
* **Aristide Benoist** (`aristidebenoist.com`) — Swiss-inspired modular grid + elite frontend motion. Study the grid discipline, typographic hierarchy, and clean hover transitions.
* **Rauno Freiberg** (`rauno.me`) — Design engineering benchmark. Minimal monochrome palette, tactile component states, zero bloat, and keyboard-first polish.
* **Paco Coursey** (`paco.me`) — Ultra-fast functional minimalism centered on shipped tools, software craft, and writing.
* **Bruno Simon** (`bruno-simon.com`) & **Jesper Landberg** (`jesperlandberg.com`) — Awwwards **Developer Award** benchmarks for memorable technical polish.

### Swiss Editorial & Grid References
* **Swissted** (`swissted.com`) — Poster typography scale, strict alignment, and restrained singular accent color.
* **Swiss Themes / SwitzFolio** (`swissthemes.design`) — Modern web adaptation of International Typographic Style (12-column grids, hairline dividers, sharp edges).
* **Minimal Gallery** (`minimal.gallery`) & **Awwwards Developer / Portfolio Honors** (`awwwards.com`) — Ongoing inspiration for editorial grids and clean micro-interactions.

---

## 3. Design System (Swiss International Style)

### Color System (High-Contrast Minimal + Singular Accent)
* **Light Mode (Classic Swiss Paper):**
  * `--bg`: `#F4F3EE` (Warm archival paper)
  * `--surface`: `#FFFFFF` (Crisp cell surface)
  * `--surface2`: `#EAE8E1` (Secondary grid fill)
  * `--text`: `#111111` (Ink black)
  * `--muted`: `#5A5A55` (Graphite metadata)
  * `--border` / `--rule`: `#D2D0C8` / `#111111` (Exposed hairline structure)
  * `--accent`: `#E63928` (Swiss Vermilion Red — or keep `#CCFF33` / `#111111` high-contrast if preferred)
* **Dark Mode (Swiss Nocturne):**
  * `--bg`: `#0D0D0D`, `--surface`: `#141414`, `--text`: `#F2F1EC`, `--muted`: `#8E8E88`, `--border`: `#2B2B29`

### Typography
* **Display & Body:** Clean neo-grotesque sans-serif (`Archivo` or `Inter` / `General Sans`) with tight headline tracking (`-0.02em` to `-0.03em`) and dramatic scale contrast.
* **Technical Metadata & Indices:** `JetBrains Mono` / `IBM Plex Mono` (`tabular-nums`) for section numbers (`01 / WORK`), stack tags, architecture specs, and timelines.

### Geometry & Motion Principles
* **Sharp Grid Discipline:** Consistent `1px` hairline structural rules dividing rows and columns, `0px` (or restrained `2px`) borders instead of glassmorphism/glow blobs.
* **Purposeful Motion (`GSAP` + `Lenis`):**
  * Masked line/character text reveals (`SplitText`) on section headings.
  * Smooth scroll (`Lenis` synced to `ScrollTrigger`).
  * Full `prefers-reduced-motion` support and zero idle GPU drain.

---

## 4. Award-Winning Component Architecture

### A. Components to Keep & Adapt (Already in `components/`)
* `SplitText.tsx` — Masked character/line typographic reveals.
* `SectionRail.tsx` & `SectionRule.tsx` — Swiss `01 / LABEL` left rail + hairline section dividers.
* `ToolsMarquee.tsx` — Infinite tech stack strip with pause control & reduced-motion fallback.
* `StatIndex.tsx` — Accessible WAI-ARIA tablist (`STACK`, `HARDWARE KIT`, `HACKATHONS`).
* `Magnet.tsx` — Subtle magnetic pointer pull for primary CTAs (replacing heavy `VenomWebGL`).
* `PixelTransition.tsx` / `VideoDialog.tsx` — Repurpose cleanly where needed without cinema clutter.

### B. Cinema Components to Remove or Replace
* **Remove:** `ScrollReel.tsx` (3D film reel), `LimeCurtain.tsx`, `VenomWebGL.tsx` (gooey nav button), `Timeline.tsx` (NLE bottom scrubber), `CinemaLayer.tsx` (letterbox bars / light leaks), plus unused legacy files (`GlareHover.tsx`, `HoldButton.tsx`, `SplitFlapText.tsx`, `StarBorder.tsx`, `TextType.tsx`, `app/api/og`, `app/api/img-proxy`).
* **Reason:** Removing extra WebGL/canvas layers sharpens the developer positioning, removes film-editor visual bias, and boosts mobile Lighthouse performance.

### C. New Components to Build
1. **`CommandMenu.tsx` (`Cmd + K` via `cmdk`):**
   * Keyboard-accessible command palette (`Cmd+K` / `Ctrl+K`) to jump to sections, open live projects, copy email, download Resume PDF, toggle theme, or jump straight to **Schedule a Meeting**.
2. **`WorkHoverPreview.tsx` + Developer Ledger (`Work.tsx`):**
   * Data-dense Swiss table rows (`NO / PROJECT / TYPE / STACK / ACTION`) for shipped web builds.
   * On desktop fine-pointer hover, a sharp framed preview thumbnail smoothly tracks the cursor (`lerp`).
   * Expanding a row reveals **Problem → Solution / Architecture → Tech Stack → Live URL & GitHub**.
3. **`WebsiteServices.tsx` (Replaces `Services.tsx`):**
   * Interactive 4-cell Swiss grid detailing **what kinds of websites & systems we build**, each with deliverables, ideal use-case, stack, and a **"Build This →"** trigger that pre-selects that service in the **"What to Build"** CTA.
4. **`WhatToBuildCTA.tsx`:**
   * Interactive scoping widget right above/inside Contact:
     * Step 1: **What are we building?** (*Landing Page*, *Business Website + CMS*, *E-Commerce + Billing*, *Custom Web App / MVP*)
     * Step 2: **Timeline** (*1–2 Weeks*, *2–4 Weeks*, *Flexible*)
     * Step 3: **Action** → **Schedule a 15-min Call** (pre-filled context) OR **Send Project Brief** (prefilled email / quick submission).
5. **`ScheduleMeeting.tsx`:**
   * Integrated **Cal.com** (`@calcom/embed-react` modal/inline) or **Google Calendar Appointment Schedule** button/drawer so clients can book a discovery call directly from `iamsachindada.com`.

---

## 5. Section-by-Section Blueprint

### `00` Navigation & Command Bar (`Nav.tsx` + `CommandMenu.tsx`)
* **Left:** `SACHIN DADA` + subtle green availability indicator (`AVAILABLE FOR PROJECTS`).
* **Center:** Clean flat links — `Work`, `Services`, `Experience`, `About`, `Contact`.
* **Right:** `Cmd + K` trigger, Theme Toggle, and primary `Book a Call` / `What to Build` CTA.

### `01` Hero (`Hero.tsx`)
* **Kicker:** `FULL-STACK WEB DEVELOPER • ODISHA, INDIA`
* **Headline:** *"I engineer fast websites, e-commerce systems & web apps."*
* **Subcopy:** *"Sachidananda Mallick — B.Tech CSE student & developer building production web products with Next.js, TypeScript, and Node.js. 10+ client collaborations."*
* **Primary CTAs:**
  * **Primary:** `What do you want to build? →` (jumps to interactive scope builder)
  * **Secondary:** `Schedule a Meeting` (opens booking modal / Cal.com)
* **Proof Strip:** Real shipped brands (`Skyro Private Limited`, `odia.iamsoubh.com`, `Dristy Marketplace`) + Hackathon highlights (`3rd @ BPUT`, `4th @ PMEC IEEE Edge AI`).

### `02` Selected Work (`Work.tsx`)
* **Primary Tab / Default View — Web & Systems:**
  1. **Skyro Private Limited** — E-Commerce Website & Billing System (`Next.js`, `TypeScript`, Checkout/Billing)
  2. **odia.iamsoubh.com** — Production Website & E-Commerce Pages (Live URL)
  3. **Dristy Marketplace** — B2B Quick-Commerce Wholesale Platform (Live URL)
  4. **Solaris** — Full-Stack Solar Panel Management System (`Next.js`, `TypeScript`, `MongoDB`, `Stripe` + GitHub)
* **Secondary Tab — Media & Video Archive:** Existing 4 media projects preserved cleanly for visitors exploring your editing background.

### `03` Services — Websites We Serve (`WebsiteServices.tsx`)
1. **01 / High-Converting Landing Pages**
   * For startups, product launches, and personal brands needing speed, SEO, and clear conversion.
   * *Includes:* Custom Next.js/React build, responsive Swiss/editorial UI, analytics & SEO, contact/booking integration.
2. **02 / Business & Brand Websites (+ Admin CMS)**
   * Multi-page company sites where teams can edit projects, pages, and content without touching code.
   * *Includes:* Custom CMS dashboard (`/admin`), Redis/KV storage, fast edge caching, metadata & OG cards.
3. **03 / E-Commerce & Billing Systems**
   * Online storefronts and internal billing tools tailored for Indian & global businesses.
   * *Includes:* Product catalog, cart & checkout (Stripe / UPI), invoice/billing workflows, order tracking.
4. **04 / Custom Web Apps & B2B Platforms**
   * Full-stack SaaS MVPs, marketplaces, and workflow portals built for real operations.
   * *Includes:* Auth & role guards, REST/App Router APIs, MongoDB / PostgreSQL / Redis, cloud deployment.
* *(Optional footnote: "Also available: Launch reels & product video editing for clients we build for.")*

### `04` About (`About.tsx`)
* Developer manifesto: engineering clean interfaces, cutting friction in user flows, and building practical products.
* Direct link to **Download Resume (`Resume_New.pdf`)** + GitHub / LinkedIn.

### `05` Work Experience, Education & Hackathons (`Experience.tsx`)
* **Work Experience (Where Video Editing Lives):**
  1. **Web Developer & Freelance Builder** — Client & Production Systems (`Skyro`, `odia.iamsoubh.com`, `Dristy Marketplace`)
  2. **Freelance Video Editor / Cinematographer** (`2022 – Present`) — Short-form & long-form video production, motion graphics, and end-to-end delivery for *The Viral Vir*, *The Lazy IITAN*, and brands.
  3. **Media Partner — Google Developer Groups (Ranchi)** (`2025`) — Official DevFest 2025 coverage & short-form production.
  4. **Cultural Coordinator — BPUT** (`2024`) — Event media, promotional assets, and team coordination.
* **Education & Hackathons:**
  * `B.Tech in Computer Science & Engineering` — BPUT, Odisha (`2024 – 2028`)
  * `Higher Secondary (12th)` & `Secondary (10th)` — Chandrasekhar Academy *(cleanly verified dates)*
  * Hackathons: `3rd @ BPUT Hackathon`, `Selected @ Trident Hackathon`, `4th @ PMEC IEEE Edge AI National Hackathon`.

### `06` Tech Stack & Odia Dev Content (`StatIndex.tsx` + `Channel.tsx`)
* **Tech Stack (`TOOLS`):** Frontend (`Next.js`, `React`, `TypeScript`, `Tailwind`), Backend (`Node.js`, `Express`, `MongoDB`, `PostgreSQL`, `Upstash Redis`), Design/Media (`Figma`, `Premiere Pro`, `After Effects`, `DaVinci Resolve`).
* **Hardware Kit (`KIT`):** Wire the existing `public/assets/images/gadgets/*.png` assets (including `sony-a6700.png`).
* **Odia Tech Content (`Channel.tsx`):** Teaching web development in Odia (`@iamsachindada` / YouTube) — replace eager triple Instagram iframes with lightweight thumbnail cards that open `VideoDialog` on click (huge mobile speed win).

### `07` "What to Build?" CTA + Schedule a Meeting + Footer (`Contact.tsx`)
* Interactive **What do you want to build?** scope picker.
* Primary **Schedule a Meeting** (Cal.com / Google Calendar) + **Send Brief** (`mailto:sachinmallickff.19@gmail.com`) + Copy Email + Socials (`GitHub`, `LinkedIn`, `Instagram`, `YouTube`).

---

## 6. Technical & Audit Fixes to Include
* **Admin Auth on Vercel:** Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in Vercel Production env vars so `/admin` login works alongside `UPSTASH_REDIS_REST_*`.
* **SEO & Social Previews:** Update `app/layout.tsx` metadata/JSON-LD to reflect **Full-Stack Web Developer** at `https://iamsachindada.com`; verify `/opengraph-image`, `/icon.svg`, `/apple-icon`, `/sitemap.xml`, and `/robots.txt`.
* **Data Hygiene:**
  * Add `Skyro Private Limited`, `odia.iamsoubh.com`, and `Dristy Marketplace` into `DEV_PROJECTS` (`data/projects.json`).
  * Fix `lib/constants.ts` Sony A6700 image path (`/assets/images/gadgets/sony-a6700.png`) and remove stale `TODO`s.
  * Link `public/assets/Resume_New.pdf` in `About` / `Nav` / `CommandMenu`.
  * Fix `lib/cf.ts` ESLint rule warning so `npm run lint` passes with zero errors.

---

## 7. Implementation Roadmap

### Phase 1 — Content, Data & Config Cleanup
* Update `lib/constants.ts`, `data/projects.json`, `types/index.ts`, and `app/layout.tsx` metadata for Developer-First positioning, expanded `DEV_PROJECTS`, Website Service categories, and cleaned `EXPERIENCE` / `EQUIPMENT` data.
* Fix `lib/cf.ts` lint issue.

### Phase 2 — Core Swiss Developer Layout & Cleanup
* Refactor `Nav.tsx`, `Hero.tsx`, `Work.tsx` (web builds first + cursor hover preview), `Experience.tsx` (developer + editor history), `About.tsx` (with Resume link), and `Channel.tsx` (lightweight cards).
* Remove cinema-only bloat (`ScrollReel.tsx`, `LimeCurtain.tsx`, `VenomWebGL.tsx`, `Timeline.tsx`, unused components).

### Phase 3 — Conversion Engine ("What to Build?" + Booking + `Cmd+K`)
* Build `WebsiteServices.tsx` (types of websites served).
* Build `WhatToBuildCTA.tsx` + `ScheduleMeeting.tsx` (Cal.com / Google Calendar booking integration).
* Add `CommandMenu.tsx` (`Cmd + K` via `cmdk`).

### Phase 4 — QA, Performance & Production Deploy
* Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
* Verify desktop (`1440px`) and mobile (`390px`), keyboard navigation, reduced motion, and Lighthouse scores.
* Commit, push to GitHub, and deploy to `https://iamsachindada.com` on Vercel.
