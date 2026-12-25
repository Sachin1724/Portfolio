# UI Design Plan — Bento Grid × Noir Editorial (`iamsachindada.com`)

**Direction:** **Bento Grid × Noir Editorial** (combining the modular stat/comparison grids of Ref 1 with the stark Noir editorial typography and horizontal project strip of Ref 2).  
**Primary Goal:** Make visitors understand Sachin's full engineering scope (**Web, Shopify, Android, Custom Company Windows Apps**) in 3 seconds and onboard directly into an email brief.

---

## 1. Visual System & Tokens

### Color Palette (No Pure `#000000`, High-Contrast Noir + Editorial Stone)
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#09090B` | Obsidian zinc-charcoal page canvas |
| `--surface` | `#111113` | Primary Bento card surface (`border: 1px solid rgba(255,255,255,0.10)`) |
| `--surface-elevated` | `#18181B` | Hover / secondary Bento tile |
| `--surface-paper` | `#EAEAE4` | High-contrast off-white Bento tile (ink `#111113`) for key proof & CTAs |
| `--surface-sage` | `#D4D9D1` | Muted sage-stone Bento tile (Ref 1 signature) for secondary highlights |
| `--text` | `#F4F4F0` | Primary off-white ink |
| `--muted` | `#94948E` | Secondary descriptions & mono metadata |
| `--accent` | `#D4FF33` | Singular electric citron-lime accent (focus rings, active index, primary badge) |
| `--status` | `#10B981` | Live `"Available for Projects"` dot only |

* **Materiality:** No neon outer glows, no purple/blue AI gradients, no emojis. Use crisp `1px` inner edge borders (`border-white/10` + `inset 0 1px 0 rgba(255,255,255,0.06)`) and subtle background-tinted shadows only where elevation matters.
* **Light Mode Toggle:** Swaps canvas to `#F4F4F1` warm paper with `#111113` dark Bento section headers (Ref 1 exact look).

### Typography (3-Voice Hierarchy)
| Role | Font | Scale & Tracking |
|---|---|---|
| **Statement / Display** | `Space Grotesk` (`500`, `600`, `700`) | `clamp(2.25rem, 5.5vw, 4.75rem)`, `tracking-[-0.03em]`, `leading-[1.02]` |
| **Giant Section Indices** | `Anton` (`400`) | `clamp(4rem, 9vw, 7.5rem)`, `leading-[0.9]`, `tabular-nums` (`01`, `02`, `03`) |
| **Body Copy** | `Plus Jakarta Sans` (`400`, `500`) | `15px–16px`, `leading-[1.6]`, `max-w-[62ch]` |
| **Specs / Prices / Meta** | `JetBrains Mono` (`400`, `600`) | `12px` (`text-xs` minimum), `uppercase`, `tracking-[0.08em]`, `tabular-nums` |

---

## 2. Layout Grid & Breakpoints

* **Container:** `max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10`
* **Desktop (`>=1024px`):** Asymmetric 12-column Bento grid (`grid-cols-12 gap-4 lg:gap-5`) — avoid generic 3-equal-card rows by mixing spans (`5 + 7`, `6 + 3 + 3`, `4 + 5 + 3`).
* **Mobile (`<768px`):** Aggressive single-column stack (`grid-cols-1`), horizontal scroll-snap (`snap-x snap-mandatory`) for the Noir showcase strip, `min-h-[100dvh]` on hero (never `h-screen`), and `>=44px` tap targets.

---

## 3. Section-by-Section UI Wireframe

### `00` Floating Noir Header & `Cmd + K` Bar (`Nav.tsx` + `CommandMenu.tsx`)
* **Layout:** `sticky top-3 z-40` capsule bar (`backdrop-blur-xl bg-[#111113]/85 border border-white/10 rounded-full`).
* **Left:** `SACHIN DADA` wordmark + green dot `Available`.
* **Center:** `Work` · `Packages` · `Experience` · `Stack`.
* **Right:** `Cmd+K` pill trigger, `ThemeToggle`, and inverted primary pill **`Onboard / Hire ↗`**.

### `01` Hero — Asymmetric Noir Statement + Bento Proof (`Hero.tsx`)
* **Structure (Asymmetric 12-Col Split, NOT centered):**
  * **Left (`col-span-7`):**
    * Mono pill badge: `FULL-STACK WEB • ANDROID • WINDOWS SOFTWARE`
    * Statement Headline (`Space Grotesk` bold): *"I engineer **Web & Shopify** platforms, Android apps, and **custom Windows software** for growing companies."* (with inline dark/paper pill highlights matching Ref 1).
    * 2-line subcopy (`B.Tech CSE • Odisha, India • Built Skyro, Dristy, odia.iamsoubh & Solaris`).
    * Dual CTAs: Primary inverted button **`Buy a Package / Onboard ↘`** (`active:scale-[0.98]`) + Secondary outline **`See Shipped Builds`**.
  * **Right (`col-span-5`):**
    * Stacked Noir editorial showcase cards overlapping a crisp portrait / build preview (`Skyro POS`, `Dristy B2B`, `Win32 Desktop`) + bottom 2-cell mini Bento (`15+ Clients Served` | `6 Platforms`).

### `02` Section `01` — Shipped Proof Bento + Noir Showcase (`Work.tsx`)
* **Header Band:** Full-width `#141416` Bento header with pill **`SECTION 01`** + title **`Systems & Shipped Proof`** on the left, and giant **`01`** (`Anton`, `tabular-nums`) + 2-line summary on the right.
* **Asymmetric Bento Proof Grid:**
  * Row 1: `col-span-5` dark `#0D0D0F` highlight card (**Skyro Private Limited** — E-Commerce Store + GST Billing) + `col-span-7` architecture preview card (**Dristy Marketplace** — Wholesale B2B Quick-Commerce with live stack & URL).
  * Row 2: `col-span-6` sage `#D4D9D1` contrast tile (**odia.iamsoubh.com** & **Solaris SaaS** with Next.js/TypeScript/Stripe tags) + `col-span-3` paper `#EAEAE4` metric tile (**`15+` Clients Served**) + `col-span-3` dark `#18181B` metric tile (**`WEB / AND / WIN` Custom Builds**).
* **Noir Horizontal Project Strip (Ref 2):** Scrollable `4:5` dark showcase cards with `← →` buttons + clean filter tab (`Web & Systems [Default]` | `Video & Media Archive`) + expandable detail drawer (`Problem → Architecture → Stack → Live/GitHub`).

### `03` Section `02` — Client Opportunity + 6 Buyable Service Packages (`Services.tsx`)
* **Header:** `SECTION 02` pill | giant `02` numeral.
* **Asymmetric Opportunity Strip (Ref 1 inspired):**
  * `col-span-4` (`#18181B`): **Client Pain Points** (slow generic sites, manual Excel billing, disconnected Shopify/inventory, ghosting agencies).
  * `col-span-5` (`#EAEAE4` high-contrast paper): **What We Build** (fast Next.js apps, custom Shopify stores, Android apps, proprietary Windows `.exe` software).
  * `col-span-3` (`#D4D9D1` sage): **24h Onboarding Guarantee** (60s brief → instant email + kickoff within 24 hours).
* **6 Buyable Service Cards (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`):**
  1. `01 / WEB DESIGN` — **Landing Pages** (`Starting from ₹12,000`)
  2. `02 / UI-UX` — **Web Designing (Figma + System)** (`Starting from ₹10,000`)
  3. `03 / FULL-STACK` — **Web Development & CMS** (`Starting from ₹25,000`)
  4. `04 / COMMERCE` — **E-Commerce & Shopify Stores** (`Starting from ₹20,000`)
  5. `05 / MOBILE` — **Android App Development** (`Starting from ₹30,000`)
  6. `06 / PROPRIETARY` — **Custom Windows Desktop Apps** (`Starting from ₹35,000`)
* **Card Anatomy:** Mono index + starting price pill → Bold title → 2-line business outcome → 3 `+` deliverables → full-width **`Select & Onboard →`** button that pre-selects that package in Section `04`.

### `04` Section `03` — Experience (Dev + Video Editor) & Stack Bento (`Experience.tsx` + `StatIndex.tsx`)
* **Asymmetric 2-Column Sticky Split:**
  * **Left (`col-span-4`, `lg:sticky lg:top-24`):** Giant `03`, *"Builder & Editor"*, brief positioning note showing how video editing sharpens pacing & UI craft, plus **`Download Resume (PDF)`** (`/assets/Resume_New.pdf`).
  * **Right (`col-span-8`):** Hairline-divided (`divide-y divide-white/10`) experience ledger (avoiding boxy card overuse):
    * **Full-Stack Web & Desktop Developer** (`Freelance • 2023–Present`)
    * **Video Editor & Cinematographer** (`Freelance • 2022–Present` — *The Viral Vir, The Lazy IITAN*)
    * **Media Partner — Google Developer Groups Ranchi** (`DevFest 2025`)
    * **Cultural Coordinator — BPUT** (`2024`)
    * **Education & Hackathons** (`B.Tech CSE @ BPUT 2024–2028`, `3rd @ BPUT`, `Selected @ Trident`, `4th @ PMEC IEEE Edge AI`)
* **Compact Stack & Gear Bento:** Tabbed panel (`Web & Backend`, `Mobile & Windows`, `Media & Design`, `Hardware Kit` using `public/assets/images/gadgets/*.png`) + lightweight **Odia Dev Teaching (`@iamsachindada`)** card row.

### `05` Section `04` — Seamless Client Onboarding & Direct Follow-Up (`OnboardingSection.tsx`)
* **Asymmetric `7 + 5` Conversion Module:**
  * **Left (`col-span-7`):** Interactive 3-step form:os
    1. **Package Picker** (multi/single-select pills for all 6 services, pre-filled on click)
    2. **Tier & Add-on** (`Starter` / `Growth` / `Proprietary Custom` + optional `+ Admin CMS`, `+ Launch Promo Reels`, `+ Monthly Care`)
    3. **Client Details** (Name/Company, Email, WhatsApp/Phone, Timeline, Requirements — labels above inputs, inline validation errors)
    * **States:** Idle → Submitting skeleton/progress → Success confirmation card (or inline error + instant `mailto:` fallback).
  * **Right (`col-span-5`):** Live **Brief Summary Card** showing selected package, starting estimate, payment structure (`50% advance / 50% delivery`), and direct **WhatsApp / Instagram DM** quick-connect buttons (`@iamsachindada`).
* **Backend (`POST /api/onboard`):** Sends formatted email to `sachinmallickff.19@gmail.com` via Resend (`RESEND_API_KEY`) and logs the lead in Upstash Redis (`leads:v1`).

---

## 4. Motion, Accessibility & Performance Guardrails

* **Single Scroll Engine:** Keep **Lenis + GSAP (`ScrollTrigger`)** cleanly scoped for section entrance reveals and horizontal showcase scrolling; use pure CSS `cubic-bezier(0.16, 1, 0.3, 1)` (`200ms–300ms`) for Bento hover borders, button tactile press (`scale-[0.98]`), and tab transitions.
* **No Heavy WebGL Bloat:** Remove `ScrollReel`, `VenomWebGL`, `LimeCurtain`, and eager Instagram iframes so mobile LCP stays fast and clean.
* **Accessibility:** Full `prefers-reduced-motion` bypass, `Cmd + K` keyboard navigation, visible `#D4FF33` focus rings, and `>= 12px` minimum text size everywhere.
