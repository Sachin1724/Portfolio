# Portfolio Redesign Plan — Bento Grid × Noir Editorial (`iamsachindada.com`)

**Owner:** Sachidananda Mallick (Sachin Dada)  
**Domain & Hosting:** `https://iamsachindada.com` (Vercel + Upstash Redis CMS)  
**Chosen Aesthetic:** **Bento Grid + Noir Editorial** (combining **Sample 01 Bento Graph** modular layouts, `01` section blocks, stat tiles, and comparison panels with **Sample 02 Noir Editorial** obsidian `#080808` ground, crisp white typography, overlapping hero showcase, and horizontal/bento project cards).  
**Primary Goal:** Position Sachin as a **Full-Stack Web, Mobile & Windows Software Developer** and seamlessly **onboard clients** from package selection directly to an instant email brief + kickoff call booking.

---

## 1. Aesthetic & Design System: Bento Grid × Noir Editorial

### Color Palette (Noir Primary + Crisp Light Toggle)
* **Noir Editorial (Default Primary Experience):**
  * `--bg`: `#080808` (Obsidian canvas)
  * `--surface`: `#111111` (Primary Bento card)
  * `--surface2`: `#181A18` (Elevated / sage-charcoal Bento tile)
  * `--surface-contrast`: `#EAEAE4` (High-contrast off-white stat/callout Bento tile, echoing Ref 1)
  * `--border`: `rgba(255, 255, 255, 0.12)` (Crisp `1px` structural borders)
  * `--text`: `#F5F5F2` (Stark off-white ink)
  * `--muted`: `#94948E` (Muted mono metadata)
  * `--accent`: `#D8FF3E` or `#FFFFFF` / `#22C55E` (Minimal status/action contrast — crisp white inverted fills `#F5F5F2` with `#080808` ink, plus emerald `#10B981` strictly for `"Available for Projects"` status dot)
* **Optional Light Paper Mode (`data-theme="light"`):**
  * `#F4F4F1` warm paper + `#161616` dark Bento header blocks + `#D8DDD5` sage tiles (preserving the exact Ref 1 palette when toggled).

### Typography
* **Display & Statement Headlines:** Clean neo-grotesque sans-serif (`Space Grotesk` or `Inter` / `Archivo`, tight tracking `-0.03em`) with uppercase Noir condensed/display accents for section numerals (`01`, `02`, `03`) and overlapping hero titles.
* **Body Copy:** `Inter` (`15px–16px`, clean `1.55` line height).
* **Metadata, Tags & Specs:** `JetBrains Mono` (`12px`, `tabular-nums`) for package codes, stack tags, timelines, and pricing hints.

### Structural Grammar
* **Bento Modularity (`rounded-2xl` / `16px–20px` crisp cards):** Modular grid cells (`col-span-5`, `col-span-7`, `col-span-3`, `col-span-6`) mixed with Noir full-bleed dark bands and huge right-aligned index numbers (`01`, `02`, `03`).
* **No Cinema/Film-Reel Clutter:** Remove the 3D spinning film reel (`ScrollReel.tsx`), NLE timecode (`TC 00:00:00:00`), `FILMOGRAPHY`, `CALL SHEET`, `CLIP 01`, and `VenomWebGL`. Keep smooth scroll (`Lenis`), crisp `GSAP` entrance/scroll choreography, and `Cmd + K` command palette.

---

## 2. Core Repositioning & Services Offered

### Identity & Positioning
* **Hero & SEO:** Lead 100% as a **Developer & Software Builder** — *"I design & engineer Websites, Shopify Stores, Android Apps & Custom Company Windows Software."*
* **Video Editing Placement:** Move **Freelance Video Editor / Cinematographer (2022–Present)**, **GDG Ranchi Media Partner**, and **BPUT Cultural Coordinator** into **Work Experience** (plus offer *Launch Promo Reels* as an optional onboarding add-on).

### 6 Buyable Service Packages (Each Directly Triggers Onboarding)
1. **01 / Landing Pages** — Startup & product launch pages engineered in Next.js with conversion-focused copy, SEO, analytics, and lead capture.
2. **02 / Web Designing (UI/UX)** — Wireframes, Figma design systems, Bento/Editorial layouts, and responsive prototypes ready for development.
3. **03 / Web Development** — Full-stack websites, SaaS MVPs, custom Admin CMS dashboards (`/admin`), REST APIs, and database backends (PostgreSQL, MongoDB, Redis).
4. **04 / E-Commerce & Shopify Stores** — Custom online storefronts or Shopify setups with catalog management, Stripe / Razorpay / UPI checkout, shipping, and GST billing.
5. **05 / Android App Development** — Native/cross-platform Android mobile applications for customer booking, delivery, business operations, or Play Store release.
6. **06 / Custom Windows Desktop Applications (Proprietary Company Software)** — Tailored `.exe` Windows applications for companies: POS billing counters, GST invoicing, inventory/warehouse systems, barcode/printer support, offline-first DB + cloud sync.

---

## 3. Page Architecture (Wireframe Map)

```text
00. STICKY NOIR TOP BAR + CMD+K PALETTE
    [ SACHIN DADA • AVAILABLE ]    [ Services ] [ Builds ] [ Experience ]    [ Start Project ↗ ]

01. HERO — NOIR OVERLAPPING STATEMENT + BENTO PROOF STRIP
    • Centered/asymmetric Noir statement headline overlapping stacked showcase tiles
      ("Websites, Shopify, Android & Custom Company Windows Software")
    • Inline Bento stat chips ("15+ Clients", "6 Platforms", "Odisha → Worldwide")
    • Primary CTAs: [ Buy Package / Onboard ↘ ]   [ Schedule a Meeting ]

02. SECTION 01 — SHIPPED SYSTEMS & BENTO CASE STUDIES
    • Noir Header Banner: [ SECTION 01 ] left | Huge [ 01 ] right
    • Bento Proof Grid:
      - Featured Dark Card: Skyro Private Limited (E-Commerce Store + GST Billing)
      - Visual Spec Card: Dristy Marketplace (B2B Wholesale Quick-Commerce)
      - Sage/Contrast Tiles: odia.iamsoubh.com | Solaris (Next.js + Stripe SaaS) | 15+ Clients | Win/Android/Web
    • Expandable Interactive Ledger / Horizontal Noir Showcase Strip with ← → controls
    • Secondary Tab: Video & Motion Archive (keeps existing media projects accessible)

03. SECTION 02 — CLIENT OPPORTUNITY + 6 BUYABLE SERVICE PACKAGES
    • 3-Column Bento Comparison (from Ref 1):
      [ Client Pain Points ]  |  [ What We Build (Dark) ]  |  [ 24h Onboarding Guarantee ]
    • 6 Buyable Package Cards (Landing, Web Design, Web Dev, E-Com/Shopify, Android, Windows Apps)
      - Each card lists deliverables, **"Starting from ₹..."** price hint, and a "Select & Onboard →" button
      - Clicking any card pre-selects that service and smoothly opens/scrolls to the Onboarding Engine

04. SECTION 03 — WORK EXPERIENCE (DEV + VIDEO EDITOR) & TECH MATRIX
    • Work Experience Timeline:
      - Full-Stack & Proprietary Software Builds (Skyro, Dristy, odia.iamsoubh, Custom Desktop/Web)
      - Freelance Video Editor / Cinematographer (2022–Present — The Viral Vir, The Lazy IITAN)
      - Media Partner — Google Developer Groups Ranchi (DevFest 2025)
      - Cultural Coordinator — BPUT (2024)
    • Education & Hackathons: B.Tech CSE (BPUT 2024–2028), 3rd @ BPUT, Selected @ Trident, 4th @ PMEC IEEE Edge AI
    • Tech Matrix Bento: Web (Next.js/React/TS/Node), Commerce (Shopify/Stripe/UPI), Mobile/Desktop (Android/Windows/SQLite), Media (Premiere/AE/DaVinci) + Resume PDF Download (`Resume_New.pdf`)
    • Odia Tech Teaching Strip: `@iamsachindada` channel proof (lightweight cards + modal)

05. SECTION 04 — SEAMLESS CLIENT ONBOARDING ENGINE + DIRECT CONTACT
    • Step 1: Pick Package(s) (pre-filled if clicked from hero/services) + Engagement Tier (Starter / Growth / Proprietary Custom)
    • Step 2: Optional Add-ons (+ Admin CMS, + Launch Promo Reels, + Monthly Maintenance)
    • Step 3: Client Name/Company, Email/WhatsApp, Timeline, Project Brief
    • Submit Action -> POST /api/onboard:
      1. Validates payload & logs lead in Upstash Redis (`leads:v1`) so zero inquiries are ever lost
      2. Sends instant structured email to `sachinmallickff.19@gmail.com` via Resend API (`RESEND_API_KEY` via `fetch`, zero extra deps) with clean `mailto:` fallback if `RESEND_API_KEY` is not set yet
      3. Shows instant confirmation screen with direct **WhatsApp / Instagram DM** follow-up + 50% advance / UPI workflow summary
    • Footer: Minimal Noir Colophon + Direct Socials + Copy Email
```

---

## 4. Technical Architecture & New Files

### Components to Build / Refactor
* **`components/Nav.tsx` + `components/CommandMenu.tsx`:** Noir sticky capsule/bar + `Cmd + K` (`cmdk`) quick launcher (jump to services, packages, projects, copy email, book call, download resume).
* **`components/Hero.tsx`:** Noir overlapping showcase hero with Bento proof strip and dual CTAs (`Buy Package / Onboard` + `WhatsApp / Direct Brief`).
* **`components/Work.tsx`:** Bento proof grid (`Skyro`, `Dristy`, `odia.iamsoubh`, `Solaris`) + horizontal/expandable showcase + secondary Media tab.
* **`components/Services.tsx`:** 3-column *Pain Points / What We Build / Guarantee* Bento + 6 buyable package cards (`Starting from ₹...`) wired to onboarding state.
* **`components/Experience.tsx`:** Unified Developer + Video Editor experience timeline, Education, Hackathons, Tech Matrix, and `Resume_New.pdf` link.
* **`components/OnboardingSection.tsx`:** Interactive 3-step client onboarding form + live brief summary + WhatsApp / Instagram DM follow-up.
* **`app/api/onboard/route.ts`:** Server route on Vercel that logs the lead in Upstash Redis and dispatches formatted onboarding emails to `sachinmallickff.19@gmail.com` via **Resend** (`RESEND_API_KEY`) — with graceful `mailto:` fallback if `RESEND_API_KEY` is not configured yet.

### Cleanup & Existing Fixes
* Remove cinema-only clutter: `ScrollReel.tsx`, `LimeCurtain.tsx`, `VenomWebGL.tsx`, `Timeline.tsx`, and unused components (`GlareHover.tsx`, `HoldButton.tsx`, `SplitFlapText.tsx`, `StarBorder.tsx`, `TextType.tsx`).
* Fix `lib/cf.ts` ESLint rule warning (`npm run lint` clean).
* Wire `public/assets/images/gadgets/*.png` (including `sony-a6700.png`).
* Update `app/layout.tsx` metadata & JSON-LD to reflect Developer-First positioning at `https://iamsachindada.com`.

---

## 5. Phased Execution Plan

* **Phase 1 — Data, Types & Email Backend:** Update `types/index.ts`, `lib/constants.ts`, `data/projects.json` (6 service packages, expanded web/desktop projects, clean experience/education), and build `POST /api/onboard` email endpoint.
* **Phase 2 — Bento × Noir Design Tokens & Chrome:** Update `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `Nav.tsx`, and `CommandMenu.tsx` (`Cmd + K`); remove cinema-only components.
* **Phase 3 — Core Sections & Onboarding Flow:** Build/refactor `Hero.tsx`, `Work.tsx` (Bento grid + showcase), `Services.tsx` (3-col opportunity + 6 buyable packages with starting prices), `Experience.tsx` (Dev + Video Editor + Stack + Resume), `Channel.tsx`, and `OnboardingSection.tsx` (3-step onboard + email + WhatsApp/IG DM).
* **Phase 4 — QA & Deploy to `iamsachindada.com`:** Run `npm run lint`, `npx tsc --noEmit`, `npm run build`, verify mobile (`390px`) & desktop (`1440px`) + email submission, commit to GitHub, and deploy to Vercel.
