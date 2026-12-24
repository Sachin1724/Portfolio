# PLAN v7: One button system (no asterisk)

Owner verdict: "I don't like the buttons, the asterisk symbol." Today there are six button styles, built six different ways:

| Where | How it is built today | Problem |
|---|---|---|
| `components/Btn.tsx` (`Btn`, `BtnRec`, `BtnGhost`, `BtnCmd`) | `.btn` + `.btn-primary/secondary` in `globals.css`, text-roll label | Mostly unused; four wrappers for one job |
| Hero CTAs | Inline Tailwind, hard-coded `#304B8E` | Off-system colour, own radius |
| Work `detailBtn` | Mono, 12px, uppercase, `border-current` pill | Reads as a tag, not a button; 7 asterisks |
| Services cards | `.btn` + `!bg-lime` overrides | Overrides fight the system |
| CardNav CTA | `.card-nav__cta` in `CardNav.css` | Separate CSS, separate hover |
| Chips ("Also built to order", sector tags) | Inline Tailwind | Look clickable and non-clickable at once |

`<Asterisk />` appears 26 times in 11 files.

## 1. The system

One component, `components/Button.tsx`, replaces `Btn.tsx` and every inline button. It renders `<a>` when given `href`, else `<button>`.

```
<Button variant="primary" size="lg" href="#contact" icon="arrow">Book a call</Button>
```

| Prop | Values | Default |
|---|---|---|
| `variant` | `primary` (filled ink), `accent` (filled light blue, for dark grounds), `secondary` (outline), `ghost` (text + underline) | `primary` |
| `size` | `sm` 40px, `md` 48px, `lg` 56px (all keep a 44px tap target) | `md` |
| `icon` | `arrow` (right), `external` (up-right, opens a new tab), `none` | `arrow` for primary, `none` otherwise |
| `magnetic` | boolean | `true` only for `lg` primary |
| `full` | full width | `false` |

Tokens (all existing): ink `--fg`, ground `--bg`, light blue `#83D7EA` as `--lime`, radius `9999px` (pill), font: body sans 15px/600, sentence case. **No mono, no uppercase, no asterisk.**

Icons: `lucide-react` is already installed. `ArrowRight` and `ArrowUpRight`, 16px, stroke 2.

## 2. Motion (GSAP + CSS, nothing new installed)

| Effect | Source | Built with | Applies to |
|---|---|---|---|
| **Fill wipe**: a light-blue layer slides in from the left under the label on hover | Aceternity "Hover Border/Fill" buttons | CSS `clip-path: inset(0 100% 0 0)` to `inset(0)` on `::before`, 420ms ease-out | `primary`, `secondary` |
| **Arrow swap**: the arrow slides out to the right and a copy slides in from the left | React Bits button hovers, Linear CTAs | Two stacked icons, `translateX` 240ms | anything with an icon |
| **Magnetic pull**: the button leans 6px toward the pointer, springs back | GSAP magnetic pattern (existing `Magnetic.tsx`) | `gsap.quickTo`, critically damped (no overshoot) | `lg` primary only (hero, form submit) |
| **Press**: scale 0.97 on pointer-down, instant | Apple fluid-interface rule (feedback on press, not release) | CSS `:active` 100ms | all |
| **Loading**: label swaps to "Sending..." with a 2px progress line along the bottom | React Bits "ShinyText" idea, calmer | CSS `@keyframes` on a `::after` bar | form submit |
| **Featured glow** (one place only): moving light arc border | Aceternity "Moving Border" (already built as `.moving-border`) | existing CSS | featured package card button |

Rules: hover effects only on `(hover: hover) and (pointer: fine)`. Reduced motion: no wipe, no magnetic, no arrow travel; colour change only. Focus ring: 2px `--ring`, offset 2px, always visible on keyboard focus. No text-roll (current `.btn-roll`): it doubles the label in the DOM and fights the arrow swap.

## 3. Where each variant goes

| Place | Today | New |
|---|---|---|
| Nav CTA | `card-nav__cta` + asterisk | `Button primary sm`, arrow |
| Hero | 2 inline pills + asterisks | `primary lg` "Book a call" (magnetic) + `secondary lg` "See live work" |
| Work cards | mono uppercase pills | `secondary sm` "Details", `ghost` site link with `external` icon (e.g. "skyrostore.in ↗") |
| Work booking tile (dark) | lime mono pill | `accent md` "Book a call" |
| Package cards | `.btn` + overrides | `secondary md full`; featured card `accent md full` inside the moving border |
| "Also built to order" | chip buttons | `secondary sm`, no icon |
| Sector tags, tech tags | look like buttons | plain tags: no border hover, no pointer, smaller (`12px`, `surface-2` fill) so they stop looking clickable |
| Contact submit | `.btn-primary` + text roll | `primary lg full` "Book the call", loading state |
| Contact "Email it instead", DM, email | `.btn-secondary` + asterisk | `secondary md` with `external` / no icon |
| Footer links | `btn-link` mono | `ghost sm` |
| Experience resume | `btn-primary` + asterisk | `secondary md` "Download resume (PDF)" with a download icon |

## 4. Steps (one change each)

1. Build `components/Button.tsx` and its CSS (`globals.css` `@layer components`: `.button`, variants, sizes, wipe, arrow swap, loading, reduced motion). Add a `Tag` component for non-clickable tags.
2. Swap Hero, Nav and Contact (highest traffic). Screenshot at 1440 and 390.
3. Swap Work, Services, Experience, Channel, Stack, VideoDialog, CommandMenu.
4. Delete `Btn.tsx`, `Asterisk.tsx`, `.btn*`, `.btn-roll*`, `.btn-link`, `.card-nav__cta` styles, the Work `detailBtn` string. Check: `rg "<Asterisk|btn-roll|detailBtn|BtnLabel" components` returns nothing.
5. Keyboard pass (Tab through the page, every button shows the ring) and reduced-motion pass.

## 5. Done when

- One `Button` and one `Tag`; no asterisk anywhere.
- Every button: sentence case, 44px+ target, visible focus, press feedback on pointer-down.
- Hover wipe and arrow swap feel instant (under 250ms to respond), and never run on touch.
- `tsc` and `eslint` clean.
