# PLAN v8: Apple white, every section a card

Owner ask: drop the cream background for an Apple white, and give every section its own container so sections are easy to tell apart and the page reads as one bento grid.

Inputs: `design-taste-frontend` (one system, equal edges, one card style, two boxes deep at most), `ui-ux-pro-max` design system for "developer portfolio, minimal white, bento" (monochrome plus one blue accent, background `#FAFAFA`, border `#E4E4E7`, contrast 4.5:1, 150-300ms hovers), `stitch-design-taste` (no pure black, one accent under 80% saturation, no purple glow, cards only where elevation means hierarchy, tinted whisper shadows).

## 1. Palette (tokens only, `app/globals.css :root`)

All colour already flows through tokens, so this is mostly a token swap.

| Token | Now (cream) | New (Apple white) | Role |
|---|---|---|---|
| `--bg` | `#F0EFE0` | `#F5F5F7` | Page ground between the cards (Apple's page grey-white) |
| `--panel` (new) | none | `#FFFFFF` | Each section's card |
| `--surface` | `#F7F6EA` | `#F5F5F7` | Tiles inside a section card (grey on white, Apple style) |
| `--surface-2` | `#E3E2CF` | `#EBEBEF` | Pressed, hover, tag fills |
| `--hair` | `#CFCFBB` | `#E5E5EA` | 1px card and divider lines |
| `--fg` | `#16244A` | `#16244A` (keep) | Navy ink stays as the brand voice; never pure black |
| `--muted` | `#4A5675` | `#5E6478` | Secondary text, 5.9:1 on white |
| `--accent` / `--mark` | `#304B8E` | `#304B8E` (keep) | The one accent |
| light blue `#83D7EA` | | keep, highlight only | Spotlight, wipe, featured card |
| `paper` (tailwind) | `#F7F6EA` | `#FFFFFF` | Hero panel |
| `snow` (tailwind) | `#F0EFE0` | `#F5F5F7` | Text on navy |

Dark theme: `--bg #0B0B0C`, `--panel #161618`, `--surface #1E1E21`, `--hair #2C2C30`. Unchanged otherwise.

## 2. Section cards

- New class `.section-card` in `@layer components`: `background: var(--panel); border: 1px solid var(--hair); border-radius: 32px (24px under 640px); box-shadow: 0 1px 2px rgba(22,36,74,.04), 0 8px 24px rgba(22,36,74,.04)` (tinted whisper, no glow).
- `app/page.tsx`: the page gets a 12px gutter (`px-3 sm:px-4 lg:px-5`) and a `gap-3 lg:gap-4` vertical stack; each section's outer element becomes a `.section-card`. The hero keeps its own navy band (it already is a card).
- Inner padding moves into the card: `p-5 sm:p-8 lg:p-12`. Each section drops its own `max-w-[2400px] px-*` wrapper in favour of the card's padding, so left and right edges line up on every card.
- Remove the dotted `.motif` dividers in `page.tsx`: the gaps between cards now do that job.
- Nesting stays two deep at most: section card, then tiles. Tiles use `--surface` (grey on white). No card inside a tile.

## 3. Per section

| Section | Change |
|---|---|
| Marquee (text strip) | Its own short card, 1 line, no extra padding |
| Work | Card. The navy "Systems & Shipped Proof" header band stays as the first tile; project tiles grey on white |
| Brands | Card. Logo strip fades into the card edge (mask stays) |
| Packages | Card. Sector tiles with their illustrations sit grey on white; package cards white with hair border inside a grey tile row; featured card stays navy |
| Developer journey | Card. Ledger rows on white |
| Channel | Card |
| Contact | Card. The booking steps sit in a grey tile; the summary in a second grey tile |
| Footer | Its own last card (links, copyright, wordmark) |

## 4. Motion

- Cards rise once on first view: `y 24 -> 0, opacity 0 -> 1`, 500ms, through the existing `revealOnScroll` (no new library). Under reduced motion, shown at once.
- Card hover: none (a section is not a link). Tiles that are links keep the 2px lift.

## 5. Steps

1. Tokens and `.section-card` (globals.css, tailwind.config.ts). Screenshot at 1440 and 390.
2. `page.tsx` stack plus each section's outer wrapper (Marquee, Work, Brands, Services, Experience, Channel, Contact, footer split from Contact).
3. Sweep hard-coded colours that assumed cream (`#F0EFE0`, `#F7F6EA`, `bg-paper/80`, `text-snow` checks on light tiles, SVG fills in `SectorArt`).
4. Contrast and phone pass (390, 320), dark theme pass.

## 6. Done when

- Page ground `#F5F5F7`, every section a white rounded card with equal edges, 12-16px gaps.
- No cream left (`rg -i "f0efe0|f7f6ea|e3e2cf|cfcfbb" app components` returns only intentional matches).
- Text contrast 4.5:1 or better, `tsc` and `eslint` clean.
