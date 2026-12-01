# PLAN: Personal brand, not a statistics page

Owner feedback: "I do not need to show how much my personal brand is popular, not a statistics page."
Rule from now on: the public page shows a person (voice, taste, craft, point of view) and proof of work (clients, competitions, projects). It shows **no** follower counts, reach, views, likes, shares, saves, engagement or audience demographics. Instagram appears only as a handle link.
Unchanged: Swiss grid, Antonio / General Sans / JetBrains Mono, GSAP, Lenis, the one R3F scene (`WorkHoverPlane`), the Stat Index tabs (minus IG), palette, "Cut and Code" concept from `PLAN-swiss-portfolio.md`.

---

## 1. Remove (file by file)

| File | Target | Action |
|---|---|---|
| `components/Audience.tsx` | whole file (untracked) | Delete. Caller deletes it (agy has no shell): `rm components/Audience.tsx`. |
| `app/page.tsx` | line 1 `import Audience`, line 17 `<Audience />` | Remove both. Step 6 mounts `<About />` in the same slot. |
| `components/Nav.tsx` | line 15 `{ id: "audience", label: "AUDIENCE", ... }` | Replace with `{ id: "about", label: "ABOUT", href: "#about", ready: true }` (step 6, same edit as the mount). |
| `components/Hero.tsx` | line 8 `import { INSIGHTS }`; lines 124 to 127 (`{INSIGHTS.handle}` and `/ {followers} followers ({period})`) | Remove import and the count. New line in section 3. |
| `components/StatIndex.tsx` | line 11 import; `"ig"` in `TabId` (15); `ig: null` in `tabRefs` (72); `igFollowers` (80); IG entry in `tabs` (108 to 112); `igSocial`/`ytSocial` (156 to 161); whole `IG PANEL` block (653 to 748) | Remove all. `SOCIAL_LINKS` import becomes unused, remove it from the import list. |
| `components/StatIndex.tsx` | line 34 `result: "Attended (details to confirm)"` | Change to `"Attended"`. "Details to confirm" is a note to us, not to clients. |
| `lib/insights.ts` | whole file | **Delete** (caller: `rm lib/insights.ts`). Dead data invites someone to re-add it; it stays in the owner's export and git history if ever needed privately. |
| `lib/constants.ts` | `HERO_STATS` (30 to 35), `IG_STATS` (158 to 162) | Delete both. Unused today (grep confirms) and both are follower/view numbers. |

### Stat Index verdict (tab by tab)
- **TOOLS 23, ROLES 03, KIT 06, CLIENTS 03**: keep. They count his craft and his work, not his audience.
- **COMPETITIONS 04**: keep. Results are earned proof. IIT Bhubaneswar row reads "Attended", nothing more.
- **IG 3,674**: cut. It is the only tab whose number measures popularity, and it is the biggest numeral in the console, so it sets the tone for the whole section. Its two useful pieces move: the Odia line and the Instagram / YouTube links go to the new About section.
- Mobile tab grid with 5 tabs: keep `grid-cols-2 sm:grid-cols-3 lg:grid-cols-1`; give the last tab (CLIENTS) `col-span-2 sm:col-span-1` so the 390px grid has no orphan cell.

### SectionRail numbering
No renumber needed. About takes Audience's slot, so the order stays 01 HOME, 02 WORK, **03 ABOUT**, 04 STAT INDEX, 05 RATES, 06 PROCESS, 07 CONTACT. Nav order: WORK, ABOUT, INDEX, RATES, CONTACT.

---

## 2. Personal brand without numbers

### Positioning line (one sentence, used in About pull line and as meta description seed)
**"I edit like a developer and build like an editor."**
It carries the playhead concept: the same blade cuts a reel and a codebase.

### Where the brand lives
- **Hero**: what he does (existing headline, unchanged).
- **Work (02)**: proof by project.
- **About (03, new)**: the voice. First person, his reasons, the Odia teaching as the differentiator, the handle as a channel.
- **Stat Index (04)**: proof by facts (tools, roles, kit, competitions, client names).
- **Contact (07)**: one action.
Clients and competitions stay in the hero `<dl>` (already real, already plain text). No testimonials, no logos, no photo until the owner adds one.

### About section: layout family "offset manifesto"
Different from Work (full-width row ledger) and Stat Index (button column + panel). Swiss asymmetry: rail in cols 1 to 3, cols 4 to 5 left empty, text in cols 6 to 11, col 12 empty. The pull line is the only element that crosses the empty columns. A 1px red vertical playhead sits on the col 5 / col 6 gutter and runs the height of the body text: the cut line from the hero, now standing up.

Desktop 1440 (12 cols):
```
| 1   2   3 | 4   5 | 6   7   8   9   10  11 | 12 |
| 03 / ABOUT|       |                        |    |
| SINCE 2022|  I EDIT LIKE A DEVELOPER AND        |   <- d2, cols 4-11, display-mask reveal
|           |  BUILD LIKE AN EDITOR.             |
|           |       |                        |    |
|           |      ||  I'm Sachin. My full ...|    |   <- body, lead size first para
|           |      ||  Both jobs come down ...|    |   <- red 1px playhead on gutter 5|6
|           |      ||  I also teach web ...   |    |
|           |      ||                         |    |
|           |      ||  CUT    Video editing since 2022 ...
|           |      ||  CODE   Websites, stores and billing ...   <- marks: mono label + body,
|           |      ||  TEACH  Web development lessons in Odia ...   no row borders
|           |      ||                         |    |
|           |      ||  [Send a project brief ->]  @iamsachindada on Instagram ->  YouTube ->
```
Mobile 390 (4 cols): rail collapses to one meta line (`03 / ABOUT ... SINCE 2022`), pull line at d2 full width, then a **horizontal** 1px red rule (the hero cut, lying down), then paragraphs and marks full width, CTA full-width 48px, links stacked with 44px targets.

Motion (restrained, `gsap.matchMedia` with `prefers-reduced-motion: no-preference` like Rates):
- Pull line: inner span `yPercent: 100 -> 0`, 0.7s `power3.out`, `once: true` (same as other headings).
- Playhead: `scaleY 0 -> 1`, `transform-origin: top`, `scrub: 0.6` from section `top 70%` to `bottom 60%`. On mobile the same tween runs on the horizontal rule as `scaleX`.
- Reduced motion: both drawn, no tween.
No new library, no new R3F scene.

### Draft copy (final unless the owner edits it; no em dashes, contractions are intentional)
Rail: `03 / ABOUT`, meta `SINCE 2022`.
Heading (visually the pull line, `<h2 id="about-heading">`): `I EDIT LIKE A DEVELOPER AND BUILD LIKE AN EDITOR.`

Para 1 (lead size):
> I'm Sachin. My full name is Sachidananda Mallick, and I'm doing my B.Tech in Computer Science at BPUT in Odisha. I started editing videos for clients in 2022. Soon after, I started building websites, and I never picked one over the other.

Para 2:
> Both jobs come down to the same thing for me: cutting what doesn't need to be there. In a reel, that's the extra second before the hook. On a website, it's the extra click before someone can buy. I'd rather hand you less, done properly.

Para 3:
> I also teach web development in Odia on Instagram. A lot of good tutorials assume you think in English. Language shouldn't decide who gets to learn tech, so I make them in Odia. Teaching keeps my explanations short and my code readable.

Para 4:
> If you need a reel cut, a store built, or both, you deal with one person from the first frame to the last deploy.

Marks (`<dl>`, mono label as `<dt>`, body as `<dd>`):
- `CUT` Video editing since 2022. Reels, brand promos, event highlights and tutorials.
- `CODE` Websites, online stores and billing systems for Skyro Private Limited, odia.iamsoubh.com and Dristy.
- `TEACH` Web development lessons in Odia, posted on Instagram.

Actions: primary `Send a project brief ->` (reuse the hero mailto exactly); text links `@iamsachindada on Instagram ->` and `YouTube ->` from `SOCIAL_LINKS` (`target="_blank" rel="noopener noreferrer"`). No counts next to either.

---

## 3. Hero adjustments
- Replace lines 117 to 128 with one mono meta line, no count:
  `<a href={instagramUrl}>@iamsachindada</a> / Web dev lessons in Odia`
  Handle is a string literal `"@iamsachindada"` (no insights import).
- Keep the paragraph, the Clients / Hackathons `<dl>`, both CTAs and all GSAP as is.

---

## 4. Fixes from the screenshot

### Display heading clipping (root cause)
Work (line 244) and Audience put `overflow-hidden pb-[0.2em]` on a wrapper `<div>` that has no display font size, so `0.2em` resolves against the 16px body size (about 3px), not the 9rem heading. Combined with `text-d1` line-height 0.88, the glyph box is taller than the mask and gets cut. Rates (83) and Process (58) put `pb-[0.12em]` on the `<h2>` itself, which is why they look closer to right. Hero (88, 101) uses 0.08em, Contact (145) 0.12em. Four different values for one problem.

One fix, set once. Add at the **end** of `app/globals.css`, outside any `@layer` (unlayered CSS after the Tailwind directives wins over `text-d1`'s line-height by source order):
```css
.display-mask { display: block; overflow: hidden; line-height: 1; padding-bottom: 0.14em; }
```
Apply it to the element that carries the display font size, and animate an inner span:
- Work, Rates, Process, About: `<h2 className="display-mask font-display ... text-d1 ...">` containing `<span className="work-heading-line block">SELECTED WORK</span>` (rename per section). Delete the old wrapper `<div className="overflow-hidden ...">` and the per-heading `pb-[...]`; move the `mb-10 lg:mb-14` from the old wrapper onto the `<h2>`.
- Hero (two spans) and Contact (one span): swap `block overflow-hidden pb-[0.08em]` / `pb-[0.12em]` for `display-mask`. They sit inside the h1/h2, so `em` already resolves correctly.
- Stat Index h2 has no reveal; add `display-mask` anyway so every display heading has the same box.
- GSAP selectors (`.work-heading-line` etc.) keep their class names, now on the inner span; no JS change beyond that.

### Grey pill on the 18-24 bar
Moot: the bar chart is deleted with `Audience.tsx`.

---

## 5. Build steps (agy edits files only; caller runs every shell command)

Run after every step: `npx tsc --noEmit` and `npm run lint` (both clean).

1. **Unmount Audience.** Edit `app/page.tsx` (remove import + mount), `components/Nav.tsx` (remove AUDIENCE item). Caller: `rm components/Audience.tsx`.
   Check: `rg -n "Audience|audience" app components` returns nothing.
2. **Hero handle line.** Edit `components/Hero.tsx` per section 3.
   Check: `rg -n "INSIGHTS|followers" components/Hero.tsx` returns nothing; hero shows `@iamsachindada / Web dev lessons in Odia`.
3. **Stat Index without IG.** Edit `components/StatIndex.tsx` per section 1 (tab, refs, panel, imports, IIT row, CLIENTS col-span).
   Check: `rg -n "\"ig\"|panel-ig|INSIGHTS|SOCIAL_LINKS" components/StatIndex.tsx` returns nothing; arrow keys cycle 5 tabs; End lands on CLIENTS.
4. **Data cleanup.** Edit `lib/constants.ts` (delete `HERO_STATS`, `IG_STATS`). Caller: `rm lib/insights.ts`.
   Check: `rg -n "insights|HERO_STATS|IG_STATS" app components lib` returns nothing; tsc clean.
5. **Heading mask.** Edit `app/globals.css` (add `.display-mask`), then `Hero.tsx`, `Work.tsx`, `StatIndex.tsx`, `Rates.tsx`, `Process.tsx`, `Contact.tsx` per section 4.
   Check: `rg -n "overflow-hidden pb-\[|pb-\[0\.(08|12|2)em\]" components` returns nothing; DevTools on each h2: computed `line-height` equals `font-size`; no cut tops or bottoms on S, G, Q, comma or period at 1440 and 390.
6. **About section.** Create `components/About.tsx` (client component, `useGSAP` + `ScrollTrigger` + `SectionRail`, same pattern as `Rates.tsx`). Copy from section 2 verbatim. `<section id="about" aria-labelledby="about-heading">`. Inner desktop grid: pull line `lg:col-start-4 lg:col-end-12`, body `lg:col-start-6 lg:col-span-6`, playhead `absolute` 1px `bg-signal` on the col 5/6 gutter, `aria-hidden`. Mount in `app/page.tsx` between `<Work />` and `<StatIndex />`; add `ABOUT` nav item after WORK.
   Check: nav ABOUT scrolls to and focuses `#about-heading`; `rg -n "—" components/About.tsx` returns nothing; body text max 62ch; one h2.
7. **Banned-content sweep** (caller):
   `rg -n -i "3,?674|310,?000|310_000|190_000|19_000|follower|reel views|viewers|engagement|likes|reach|2\.4K|1\.7L" app components lib`
   Expected: nothing (if a word like "reach" hits in unrelated copy, read it and judge; no metric may remain).
8. **Screenshots** (caller, `npm run dev`): 1440x900 and **true 390** (DevTools device mode 390x844, DPR 3, not a narrowed desktop window). Capture hero, Work heading, About, Stat Index (each of 5 tabs at 390), Contact. Pass: no horizontal scroll (`document.documentElement.scrollWidth === 390`), no clipped display glyphs, no number on the page that counts people, views or likes.

---

## 6. Memory and doc updates (after step 8 passes)
- `docs/PLAN-swiss-portfolio.md` section 3: delete the IG row from the Stat Index table and `[ 2.4K IG ]` from its wireframe; insert "03 About (offset manifesto), see PLAN-personal-brand.md"; renumber nothing else.
- Add to the top of `docs/PLAN-swiss-portfolio.md` rules line, and to project memory: **"No popularity metrics on the public page: no followers, views, reach, likes, engagement or audience demographics. Instagram is a link only. Brand = voice + craft + real proof (clients, competitions, projects)."**
- Memory: the `display-mask` class is the only way to mask a display heading; never put `em` padding on a wrapper without the display font size.
- `final_report.md`: note Audience removal and the reason in one line.

---

## 7. Risks
- **Copy voice.** Draft is written from facts only, but it is still my wording in his mouth. Owner should read section 2 aloud once and change any line that does not sound like him before step 6 ships.
- **`.display-mask` vs Tailwind order.** If globals.css puts it inside `@layer components`, `text-d1` (utilities) overrides `line-height: 1` and the clipping returns. Step 5 check (computed line-height) catches it.
- **Hero spacing shift.** `line-height: 1` on the hero mask spans makes the two lines slightly taller than 0.94; check the playhead gap at 1440 still reads as one cut, tighten the playhead `my-*` if not.
- **Five tabs on mobile.** CLIENTS spanning two columns must not look like a featured tab; same type size, same border.
- **Re-creep.** `final_report.md` and old docs still mention IG stats; the step 7 sweep covers `app`, `components`, `lib` only, which is what ships.
- **YouTube link.** It is in `SOCIAL_LINKS` today; if the channel is inactive the owner may want it dropped. Default: keep, no count shown.
