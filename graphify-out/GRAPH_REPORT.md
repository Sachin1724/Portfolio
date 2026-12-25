# Graph Report - Portfolio  (2026-12-25)

## Corpus Check
- 152 files · ~74,021 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .example 2, (none) 2, .code-workspace 1)

## Summary
- 753 nodes · 1363 edges · 58 communities (28 shown, 30 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.85)
- Token cost: 592,280 input · 0 output

## Community Hubs (Navigation)
- Home Page Sections
- Architecture Pages
- Admin CMS Editor
- Hero and Motion UI
- Onboarding API and Booking
- Dependencies and Build
- Root Layout and Fonts
- Polish and Brands Specs
- Content API and Storage
- CardNav Menu
- Sector Art Illustrations
- Auth and OG Images
- Personal Brand Plans
- Bento Noir Redesign Plan
- TypeScript Config
- shadcn Config
- INVO Pocket App
- Client Work Screenshots
- Color Replace Script
- ESLint Config
- BPUT and SIH 2025
- ASUS TUF Laptop
- DJI Gimbal
- FiiO IEM
- Samsung S23
- Ulanzi Mic
- Edge-AI Portrait
- MasterChef Client
- DevFest Ranchi
- Solaris ESP32 Prototype
- After Effects
- Illustrator
- Photoshop
- Premiere Pro
- Blender
- BPUT Seal
- Mo Nimapada Client
- GDG Ranchi Client
- DaVinci Resolve
- Sony A6700
- OBS Studio
- Vaani Project
- Site Favicon
- Intro GIF
- Git Push Log
- Podcast Carousel Still
- Sundar Pichai Thumbnail
- Client Avatar Blazer
- Unidentified Client Logo
- Client Avatar Glasses
- Blank White Logo
- Desk Setup
- Comic Illustration
- Striped Shirt Cutout
- Google Verification

## God Nodes (most connected - your core abstractions)
1. `react` - 37 edges
2. `prefersReducedMotion()` - 33 edges
3. `Button()` - 23 edges
4. `Work()` - 18 edges
5. `next` - 18 edges
6. `Contact()` - 17 edges
7. `useContent()` - 17 edges
8. `Content` - 16 edges
9. `gsap` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Solaris: Real-Time Solar Energy Monitoring (ESP32, WebSockets, Node.js)` --conceptually_related_to--> `Solaris (Next.js + Stripe SaaS)`  [AMBIGUOUS]
  public/assets/Resume_New.pdf → plan.md
- `Freelance Video Editor & Media Creator (50+ edits)` --conceptually_related_to--> `Developer-First Positioning`  [AMBIGUOUS]
  public/assets/Resume_New.pdf → plan.md
- `BPUT B.Tech CSE (Expected 2028)` --conceptually_related_to--> `Education & Hackathons (BPUT B.Tech CSE, 3rd @ BPUT, Trident, 4th @ PMEC IEEE Edge AI)`  [INFERRED]
  public/assets/Resume_New.pdf → plan.md
- `Tool Icon Filename Slug Rule` --semantically_similar_to--> `Technical & Creative Skills (React/Next.js, DaVinci, Premiere, Audio)`  [INFERRED] [semantically similar]
  public/icons/README.txt → public/assets/Resume_New.pdf
- `Sachin portrait cutout (web), arms crossed, Edge-AI 2026 badge` --semantically_similar_to--> `Sachin portrait master, arms crossed, Edge-AI 2026 lanyard, cutout over foliage`  [INFERRED] [semantically similar]
  public/assets/sachin-portrait.webp → assets-src/sachin-portrait-master.png

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Accent colour evolution across redesigns (red, lime, orange)** — docs_plan_swiss_portfolio_swiss_paper_ink_signal_palette, docs_plan_v2_neon_portrait_lime_ccff33_accent_replaces_red, docs_spec_v8_dev_swiss_signal_orange_ff5b1f_accent, docs_spec_v6_code_cinema_red_tally_light_rec_token [INFERRED 0.85]
- **Real-facts-only honesty rules across plans** — docs_plan_personal_brand_no_popularity_metrics_rule, docs_plan_v6_conversion_ui_real_facts_only_rule, docs_spec_v6_code_cinema_r7_honesty_rule, docs_spec_v8_dev_swiss_antislop_hard_rules, docs_plan_swiss_portfolio_opus_slop_gate_verdict_checklist [INFERRED 0.85]
- **Button system iterations** — docs_spec_v3_polish_btn_system_fill_wipe_arrow_swap_2px_radius, docs_spec_v6_code_cinema_btnrec_btnghost_btncmd_variants, docs_plan_v7_buttons_unified_button_component, docs_spec_v3_polish_btnarrow_component [INFERRED 0.85]
- **Client Onboarding Flow (packages -> form -> /api/onboard -> Redis + Resend)** — ui_plan_service_cards_pricing, ui_plan_onboarding_conversion_module, plan_onboard_api, readme_resend_api, readme_upstash_redis_leads_v1, readme_mailto_fallback [INFERRED 0.95]
- **INVO Pocket Security Layers** — final_report_sqlcipher_aes_256, final_report_secure_storage_service, final_report_zero_knowledge_cloud_sync, final_report_biometric_app_lock [EXTRACTED 1.00]
- **Bento x Noir Design System** — ui_plan_color_tokens, ui_plan_three_voice_typography, ui_plan_asymmetric_bento_grid, ui_plan_motion_guardrails, plan_noir_color_palette [INFERRED 0.85]
- **Portfolio carousel images** — public_assets_images_carousel1_photo, public_assets_images_carousel2_photo, public_assets_images_carousel3_photo, public_assets_images_carousel4_photo, public_assets_images_carousel5_thumbnail [INFERRED 0.85]
- **Owner portrait variants** — assets_src_sachin_portrait_master_portrait, public_assets_sachin_portrait_portrait, public_assets_images_profile_pic_portrait, public_assets_images_profile_photo, public_assets_images_intro_illustration [INFERRED 0.85]
- **Creative software stack** — public_assets_images_davinci_resolve_davinci_resolve, public_assets_images_obs_obs_studio, public_assets_images_adobe_illustrator_adobe_illustrator, public_assets_images_adobe_after_effects_adobe_after_effects, public_assets_images_adobe_photoshop_adobe_photoshop, public_assets_images_adobe_premiere_pro_adobe_premiere_pro, public_assets_images_blender_blender [INFERRED 0.85]
- **Creator gear kit** — public_assets_images_gadgets_asus_tuf_a15_asus_tuf_gaming_a15, public_assets_images_gadgets_dji_osmo7p_dji_osmo_mobile_7p, public_assets_images_gadgets_fiio_jd1_fiio_jd1_iem, public_assets_images_gadgets_samsung_s23_samsung_galaxy_s23, public_assets_images_gadgets_sony_a6700_sony_a6700, public_assets_images_gadgets_ulanzi_mic_ulanzi_wireless_microphone [INFERRED 0.85]
- **Adobe Creative Cloud apps** — public_assets_images_adobe_illustrator_adobe_illustrator, public_assets_images_adobe_after_effects_adobe_after_effects, public_assets_images_adobe_photoshop_adobe_photoshop, public_assets_images_adobe_premiere_pro_adobe_premiere_pro [INFERRED 0.95]
- **Client logo/avatar wall (circular badges)** — public_assets_images_clients_client_1_image, public_assets_images_clients_client_2_image, public_assets_images_clients_client_3_image, public_assets_images_clients_client_4_image, public_assets_images_clients_client_5_image, public_assets_images_clients_client_6_image, public_assets_images_clients_client_7_mark_image [INFERRED 0.85]
- **Portfolio work case-study screenshots** — public_assets_images_work_dristy_image_png, public_assets_images_work_odia_iamsoubh_image, public_assets_images_work_skyro_image, public_assets_images_work_vaani_image, public_assets_images_work_portfolio_image [INFERRED 0.85]
- **E-commerce storefront builds** — public_assets_images_work_skyro_image, public_assets_images_work_dristy_image_png, public_assets_images_work_dristy_image, public_assets_images_work_odia_iamsoubh_image [INFERRED 0.75]

## Communities (58 total, 30 thin omitted)

### Community 0 - "Home Page Sections"
Cohesion: 0.05
Nodes (58): metadata, NotFound(), Home(), revalidate, Brands(), row(), Mark(), Button() (+50 more)

### Community 1 - "Architecture Pages"
Cohesion: 0.05
Nodes (35): ArchitecturePage(), generateMetadata(), ArchDiagram(), css(), renderQueue, Status, Tab, CommandItem (+27 more)

### Community 2 - "Admin CMS Editor"
Cohesion: 0.08
Nodes (41): AdminPage(), flash(), importJson(), reset(), save(), CollectionEditor(), FieldInput(), Props (+33 more)

### Community 3 - "Hero and Motion UI"
Cohesion: 0.11
Nodes (34): AdminLogin(), CountUp(), FooterWordmark(), LETTERS, Hero(), go(), HeroShape(), Magnetic() (+26 more)

### Community 4 - "Onboarding API and Booking"
Cohesion: 0.06
Nodes (35): ADDONS, env(), esc(), hits, POST(), TIERS, TIMELINES, CallPicker() (+27 more)

### Community 5 - "Dependencies and Build"
Cohesion: 0.06
Nodes (43): dependencies, gsap@^3.15.1, @gsap/react@^2.1.2, mermaid@^11.17.2, next@^15.0.0, react@^19.3.1, react-dom@^19.3.1, devDependencies (+35 more)

### Community 6 - "Root Layout and Fonts"
Cohesion: 0.06
Nodes (25): metadata, anton, arimo, bricolage, jetbrainsMono, metadata, odia, personJsonLd (+17 more)

### Community 7 - "Polish and Brands Specs"
Cohesion: 0.06
Nodes (19): SPEC v3: polish pass, BtnArrow component, lede class, Mobile pass at 390x844, String ledger, SPEC v4: Brands section (ledger + logo roll), Dristy Marketplace, odia.iamsoubh.com (+11 more)

### Community 8 - "Content API and Storage"
Cohesion: 0.10
Nodes (22): Ctx, DELETE(), dynamic, PUT(), validShape(), dynamic, GET(), cfEnv() (+14 more)

### Community 9 - "CardNav Menu"
Cohesion: 0.08
Nodes (20): SwapIcon(), CardNav(), anchor(), ctaButton(), onPointerEnter(), setOpen(), CardNavCta, CardNavItem (+12 more)

### Community 10 - "Sector Art Illustrations"
Cohesion: 0.07
Nodes (16): ART, LINE, S, SectorArt(), SectorKind, PLAN v6: Conversion UI, Aceternity Lamp footer CTA band, Aceternity Spotlight (ported) (+8 more)

### Community 11 - "Auth and OG Images"
Cohesion: 0.11
Nodes (19): POST(), tries, contentType, size, alt, contentType, size, adminPassword() (+11 more)

### Community 12 - "Personal Brand Plans"
Cohesion: 0.09
Nodes (11): PLAN: Personal brand, not a statistics page, Odia web dev teaching, Positioning line: I edit like a developer and build like an editor, Red vertical playhead, PLAN v2: Neon lime, portrait, and motion, Clip wipe between grounds, Lime curtain before Contact, ToolsMarquee (+3 more)

### Community 13 - "Bento Noir Redesign Plan"
Cohesion: 0.09
Nodes (23): Portfolio Redesign Plan: Bento Grid x Noir Editorial, 3-Step Client Onboarding Engine, Education & Hackathons (BPUT B.Tech CSE, 3rd @ BPUT, Trident, 4th @ PMEC IEEE Edge AI), iamsachindada.com (Vercel + Upstash Redis CMS), Noir Editorial Color Palette + Light Paper Mode, POST /api/onboard (Redis log + Resend email), Phase 2: Bento x Noir Design Tokens & Chrome, Phase 3: Core Sections & Onboarding Flow (+15 more)

### Community 14 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "shadcn Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, registries, @react-bits (+9 more)

### Community 16 - "INVO Pocket App"
Cohesion: 0.15
Nodes (11): Biometric App Lock (Local Auth), Cloud Firestore, Google / Firebase Auth, GST Line Items and Live GST Reports (Excel Export), INVO Pocket (Flutter Invoice App), Profile Transfer QR, SecureStorageService (Keystore/Keychain Key), Soft Delete (deletedAt) Recently Deleted Bin (+3 more)

### Community 17 - "Client Work Screenshots"
Cohesion: 0.21
Nodes (12): Mirror selfie portrait of young man holding phone, Skyro logo: blue bird with neural-network nodes and chrome SKYRO wordmark, Dristy (B2B quick-commerce wholesale marketplace), D Marketplace wholesale homepage (early version, category cards + popular products), Dristy D Marketplace B2B wholesale homepage (factory wholesale banner, Quick Reorder, Sell on Dristy), iamsoubh, Bara Mase Tera Parba Odia festival calendar landing page by IAMSOUBH, Bara Mase Tera Parba Odia festival calendar (2027 edition) (+4 more)

### Community 18 - "Color Replace Script"
Cohesion: 0.22
Nodes (6): dir, files, fs, path, replacements, walkDir()

### Community 19 - "ESLint Config"
Cohesion: 0.33
Nodes (5): extends, rules, @next/next/no-img-element, react/no-unescaped-entities, next/core-web-vitals

### Community 20 - "BPUT and SIH 2025"
Cohesion: 0.40
Nodes (5): Biju Patnaik University of Technology, Odisha, Smart India Hackathon 2025, SIH 2025 video still: Prof. Amiya Kumar Rath, VC BPUT Odisha, Smart India Hackathon 2025 team evaluation with judges at laptops, Sachin selfie in brown hoodie with BPUT Odisha lanyard

### Community 21 - "ASUS TUF Laptop"
Cohesion: 0.67
Nodes (4): ASUS TUF Gaming A15, ASUS TUF Gaming laptop product photo, ASUS TUF Gaming A15, ASUS TUF Gaming A15 render with RGB keyboard

### Community 22 - "DJI Gimbal"
Cohesion: 0.67
Nodes (4): DJI Osmo Mobile 7P, DJI smartphone gimbal render with green glow, DJI Osmo Mobile 7P, DJI Osmo Mobile gimbal product photo

### Community 23 - "FiiO IEM"
Cohesion: 0.67
Nodes (4): FiiO JD1 IEM, FiiO JD1 IEMs with braided cable render, FiiO JD1 IEM, FiiO x JadeAudio in-ear monitors photo

### Community 24 - "Samsung S23"
Cohesion: 0.67
Nodes (4): Samsung Galaxy S23 render with orange edge glow, Samsung Galaxy S23, Samsung Galaxy S23 product photo, Samsung Galaxy S23

### Community 25 - "Ulanzi Mic"
Cohesion: 0.67
Nodes (4): Ulanzi OLED wireless mic set render, Ulanzi Wireless Microphone, Ulanzi wireless lavalier mic kit in charging case, Ulanzi Wireless Microphone

### Community 26 - "Edge-AI Portrait"
Cohesion: 1.00
Nodes (3): Sachin portrait master, arms crossed, Edge-AI 2026 lanyard, cutout over foliage, Edge-AI 2026 (Renesas/AMD/IEEE event), Sachin portrait cutout (web), arms crossed, Edge-AI 2026 badge

### Community 27 - "MasterChef Client"
Cohesion: 1.00
Nodes (3): MasterChef Fine Dining full wordmark logo, MasterChef 'mc' orange-yellow round mark, MasterChef Fine Dining

## Ambiguous Edges - Review These
- `No popularity metrics rule` → `Channel views/followers line exception`  [AMBIGUOUS]
  docs/SPEC-v8-dev-swiss.md · relation: conceptually_related_to
- `Developer-First Positioning` → `Freelance Video Editor & Media Creator (50+ edits)`  [AMBIGUOUS]
  public/assets/Resume_New.pdf · relation: conceptually_related_to
- `Solaris (Next.js + Stripe SaaS)` → `Solaris: Real-Time Solar Energy Monitoring (ESP32, WebSockets, Node.js)`  [AMBIGUOUS]
  public/assets/Resume_New.pdf · relation: conceptually_related_to
- `Mirror selfie portrait of young man holding phone` → `iamsoubh`  [AMBIGUOUS]
  public/assets/images/clients/iamsoubh-face.jpg · relation: conceptually_related_to

## Knowledge Gaps
- **87 isolated node(s):** `next/core-web-vitals`, `agy/Opus/Sonnet build workflow`, `Lime curtain before Contact`, `Clip wipe between grounds`, `ToolsMarquee` (+82 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 313 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Hero and Motion UI` to `Home Page Sections`, `Architecture Pages`, `Admin CMS Editor`, `Onboarding API and Booking`, `Dependencies and Build`, `Root Layout and Fonts`, `CardNav Menu`, `Sector Art Illustrations`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `next/core-web-vitals`, `agy/Opus/Sonnet build workflow`, `Lime curtain before Contact` to the rest of the system?**
  _87 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home Page Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.05171907140758154 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Auth and OG Images` to `Home Page Sections`, `Architecture Pages`, `Hero and Motion UI`, `Onboarding API and Booking`, `Dependencies and Build`, `Root Layout and Fonts`, `Content API and Storage`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Architecture Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.05021173623714459 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `No popularity metrics rule` and `Channel views/followers line exception`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Developer-First Positioning` and `Freelance Video Editor & Media Creator (50+ edits)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._