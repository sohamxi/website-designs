# Round 3 Scorecard — Slow Waves

**Judge:** critic-gauntlet (fresh; did not build the site, did not run rounds 1–2, did not author or validate any round-2 fix — constitution §16)
**Date:** 2026-08-16 · **Round:** 3 of max 4
**Governing docs:** constitution §14–§21, quality-gate §2 / §2B / §3
**Verdict: ITERATE** — **82.9/100** (was 75.0). Movement **+7.9**. **6 of 12** constitution floors cleared (was 4). Zero regressions. Zero quality-gate non-negotiables standing. Round 2's headline finding (R2-01) is substantially answered; its residual is the round's new headline finding.

---

## 0. Evidence protocol and its limits

Round 3 was judged from: the nine supplied captures in `round-3-captures/`, all read as images; the full `site/src` source; the production server on `:3777` (verified `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` — a real build); pixel analysis of the capture PNGs; and the round-1/round-2 scorecards.

Three honesty declarations:

1. **INSTRUMENTS-PARTIAL.** The ui-craft MCP instruments (`score_ui`, `check_anti_slop`, `tokens_lint`, `check_fold`) are not available in this critic context, as in rounds 1 and 2. Token, slop and fold dimensions are scored from manual source audit and pixel measurement, not from instrument numbers. Flagged, not fabricated.
2. **PANEL-IN-SEAT.** The six §14 perspectives below were argued by the reconciler rather than dispatched as parallel sub-agents. Three prior attempts at this round died mid-run under host sleep; the trade taken was a complete, landed scorecard over a richer but unlanded one. Every perspective's claims are anchored to a measurement or a source line, so none of them is a survey opinion.
3. **`desktop-full.png` is invalid below y ≈ 8700.** The days list, the "Come stay a while." block, the house notes and the entire enquiry form render at `opacity: 0` in that capture — the `Reveal` IntersectionObservers had not fired when the shot was taken. This is a **capture artifact, not a site defect**: `mobile-full.png` renders the identical regions completely, and the served HTML contains all of it. Those regions were judged from `mobile-full.png`, the source, and round 2's verified live measurements. Round 4's captures must complete a full scroll pass before the desktop full-page shot.

**Carried instruments** (re-verified only where round 3 could have changed them): clean LCP 1652 ms → H1 painted without JS; throttled LCP 680 ms; CLS 0; console 0 errors; no horizontal scroll at 11 widths; 0 em-dashes.

---

## 1. Instrument table

| Instrument | R2 | **R3** | Threshold | Status |
|---|---|---|---|---|
| LCP clean / throttled 1440 | 248 / 680 ms | carried (LCP path unchanged: H1 still SSR, still first paint) | ≤ 2500 | PASS (carried) |
| CLS / TBT | 0 / 123 ms throttled | carried (no new layout-affecting code; `<picture>` is absolutely positioned) | ≤ 0.1 / ≤ 200 | PASS (carried) |
| Console errors | 0 | carried | 0 | PASS (carried) |
| Horizontal scroll, 11 widths | none | carried | none | PASS (carried) |
| Served HTML weight | — | **57.2 KB** | — | PASS |
| `robots.txt` | 404 | **200** (`Allow: /` + sitemap ref) | 200 | **FIXED** |
| `sitemap.xml` | 404 | **200** (valid urlset, lastmod, priority) | 200 | **FIXED** |
| `<meta name="theme-color">` | 0 | **1** — `#e9e4da` | present | **FIXED** |
| `application/ld+json` | 0 | **1** — `@type: Resort`, real address, email, url | present | **FIXED** |
| `color-scheme` | 0 | **2** occurrences (`[color-scheme:dark]` on `#enquire`) | present | **FIXED** |
| `transition-colors` in served HTML (animates `outline-color`) | present on 8 controls | **0** | 0 | **FIXED** |
| `<ul>` > `<div>` > `<li>` | 5 | **0** — `<li class="reveal">` direct children | 0 | **FIXED** |
| `<picture>` elements | 0 | **1** — `(max-width: 767px)` → `hero-sea-portrait.jpg` | ≥ 1 | **FIXED** |
| Images / with alt / descriptive | 10 / 10 / 10 | **13 / 13 / 13** | 100% | PASS |
| Property-evidence frames | 3 | **6** (headland, villa-exterior, table-room, shower, court, pantry) | 1 per asserted fact | **FIXED** |
| Rendered word count (SSR text extract) | 369 | **397** | — | **R1-09 FIXED** |
| Em-dash / en-dash / 20-term slop list | 0 / 0 / 0 | **0 / 0 / 0** | 0 | PASS |
| Heading outline | h1→h2×2→h3×3→h2×3; `#idea` had none | **h1→h2,h2,h2→h3×3→h2,h2,h2**, no skips, `#idea` now has `<h2 class="sr-only">The idea</h2>` | valid | **FIXED** |
| Inline `opacity:0` in served HTML | 5 | **2** (both `aria-hidden` decorative: DayField day layer, hero warmth) | 0 content hidden | PASS |
| No-JS nav field | invisible over dark | **`bg-dawn … opacity-100` in SSR markup** — legible without JS by construction | legible | **FIXED (R2-03)** |
| `min-h-11` (44 px) targets | 0 | **4** (nav pill, hero CTA area, villas CTA, submit) | primary paths | **FIXED** |
| Skip link (`focus:not-sr-only`) | absent | **absent** | present | **OPEN (R2-05)** |
| `::-webkit-calendar-picker-indicator` focus styling | absent | **absent in `globals.css`** | present | **OPEN (R1-23)** |
| `<video>` elements | 0 | **0** | — | OPEN (R1-04C) |
| **Nav field vs section field, dusk chapter** (`turn-night.png`, y=64) | bone bar over dark | **nav `rgb(24,43,35)` over section `rgb(46,68,56)` — Δ68** | match | **R3-02** |
| **Nav field vs section field, day chapter** (`turn-dusk.png`, y=64) | — | **nav `rgb(233,228,218)` over section `rgb(241,238,230)` — Δ30** | match | **R3-02** |
| **TurnBand top-edge step, day→dusk** (`turn-dusk.png`, y=406) | n/a (flat-fill slab, off-palette) | **`rgb(241,238,230)` → `rgb(225,224,216)`, Δ44 = 8.1 % of the day→dusk delta** | 0 | **R3-01** |
| TurnBand bottom-edge step, dusk→night (`turn-night.png`) | — | **0 steps > Δ6 across the whole band** — this frame sits inside the ~5 % scroll window where both edges are solid | 0 | see R3-01 |
| Composited field colour at the turn | `rgb(133,145,134)` — in no token | **on the day→dusk gradient line by construction** — no off-palette colour possible | tokens only | **FIXED (R2-01)** |
| Payload after full scroll, 1440 | 1748 KB / 25 req | **1336 KB / 28 req** (Σ `content-length`, live) | — | **IMPROVED −24 %** |
| Payload after full scroll, 390 | — | **558 KB / 28 req** | — | PASS |
| Console errors, live full-scroll pass, 1440 + 390 | 0 | **0 / 0** | 0 | PASS (re-verified) |
| **Band top-edge step vs section above** (live, measured at 90 % width) | n/a | **1440: `p=0.30` → 0 % · `p=0.45` → 18.0 % · `p=0.60` → 51.6 % (y=176)**; **390: `p=0.45` → 18.9 % · `p=0.60` → 51.8 % · `p=0.75` → 85.0 % (y=72)** | 0 % at all | **R3-01 — CONFIRMED** |
| OG image | `hero-sea.jpg` (17 KB, near-blank) | **`resort-headland.jpg`** — a real establishing frame. **Declared `1920×1080`; file is `1680×937`.** No mark or wordmark on it | correct + branded | **PARTIAL (R1-19)** |
| `hero-sea-portrait.jpg` | n/a | **966 × 780** — a landscape file used as the phone "portrait" source, served as a bare `<img>` with no `srcSet` | ≥ 2× at 390 pt | **R3-07** |
| ui-craft `score_ui` / `check_anti_slop` / `tokens_lint` / `check_fold` | unavailable | **unavailable** | — | **INSTRUMENTS-PARTIAL** |

---

## 2. Round-2 finding verification

**15 FIXED · 5 PARTIAL · 5 OPEN · 0 REGRESSED.** No BLOCKERs were outstanding entering this round; none were created.

| # | R2 sev | Status | Verification evidence |
|---|---|---|---|
| **R2-01** signature renders worse with motion on than off | **MAJOR** | **SUBSTANTIALLY FIXED** (residual → R3-01) | `TurnBand.tsx` replaces the flat-fill crossfade with a 300 %-tall gradient child translating inside `overflow-hidden`. Three consequences, all verified: (a) the composite is now always a point on the `from`→`to` gradient line, so **the off-palette `rgb(133,145,134)` slab is structurally impossible** — the token violation is gone; (b) `turn-dusk.png` shows a soft cream→sage→dusk ramp over ~500 px, which is what 03B specified and what round 2's reduced-motion frame `[P]` had and the motion tier did not; (c) the §19 inversion is resolved — motion-on and motion-off now render the same family of gradient. This was round 2's headline finding and the architecture answer is correct. |
| **R2-01b** dawn→day turn imperceptible | MINOR | **OPEN** | `DayField.tsx:54,63-64` unchanged: still `bg-dawn` → `bg-day` on opacity, `#e9e4da` → `#f1eee6`, ~3 % lightness. No decision recorded in the design system either way. Now costs more than it did: after the TurnBand refactor, an entire fixed full-viewport two-layer stack plus a `useScroll` subscription exists **solely** to deliver this imperceptible step. |
| **R2-01c** hero sun-glow position never translates | MINOR | **FIXED** | `Hero.tsx:26` — `glowY = useTransform(scrollYProgress, [0,1], [40,-50])`, applied at line 59 alongside `opacity: warmth`. Compositor-only, within the ≤ 8 % depth rule. 03B's second half is now built. |
| **R1-04** nav opted out of the day | **MAJOR** | **PARTIAL** | Real work: `Nav.tsx` is now chapter-aware — transparent over the hero, dawn over the light chapters, `bg-night` with bone wordmark and links past the dusk turn, thresholds measured from the live position of `#t-dusk`. `table-nav-dark.png` confirms a dark nav over the dark chapter; round 2's bone bar across the night verandah is gone, and that was the substance of the finding. **Three residuals**, all new: the nav has 3 states against the page's 4 fields, so it paints a Δ68 rectangle over `bg-dusk` and a Δ30 rectangle over `bg-day` (**R3-02**); the flip is a single-threshold 700 ms crossfade against a continuous field, and mid-crossfade the wordmark passes through ≈1:1 contrast (**R3-04**); on a deep-scrolled reload the mount-time chapter is computed against the stale `duskAt` (**R3-03**). |
| **R2-02** form focus lost on success; live region wraps whole form | **MAJOR** | **FIXED** | `EnquiryForm.tsx:19-24, 102-104` — a dedicated `aria-live="polite"` status node, mounted from first render (`sr-only` when empty), carrying a **count summary** ("One field needs an answer." / "N fields need an answer.") and never the per-field repeats; per-field text stays on the already-correct `aria-describedby`. Success line has `tabIndex={-1}` and is focused by effect on `status === "sent"`. Both defects answered exactly as directed. One residual → R3-11. |
| **R2-03** nav invisible without JS | MINOR | **FIXED** | Served HTML carries `class="… bg-dawn border-ink/8 opacity-100"` on the header field. Scripting now only ever *removes* the field over the hero. Verified in the SSR payload, not inferred. |
| **R1-13** `transition-colors` animates `outline-color` | **MAJOR** | **FIXED** | 0 occurrences of `transition-colors` in the served HTML. Every control now uses `transition-[background-color]`, `transition-[border-color]` or `transition-[color]`. Focus indicators are instantaneous. This was a WCAG 2.4.11 exposure on the conversion path and it is closed. |
| **R1-11** `<ul>` > `<div>` > `<li>` | **MAJOR** | **FIXED** | `Reveal` is polymorphic (`as?: "div" \| "li" \| "figure" \| "section"`); `page.tsx:318-326` passes `as="li"`. Served markup: `<ul class="mt-14 space-y-8"><li class="reveal …">`. Valid HTML; the site's best passage is a list again. |
| **R1-05** mobile hero crop is featureless haze | **MAJOR** | **FIXED (mobile) / OPEN (desktop)** | `mobile-hero.png` is the round's best single improvement: a portrait dawn frame with a wooden canoe on wet sand at the horizon, cropped so the boat sits directly above the headline. Material, quiet, art-directed for the device. `<picture>` + `(max-width: 767px)` source verified in the served HTML. The desktop frame is unchanged and is now, by comparison, the least material image on the site → **R3-05** (downgraded to MINOR: the majority-device case is solved and the desktop frame is at least deliberately composed). |
| **R1-06** mobile villas = stacked desktop columns | **MAJOR** | **FIXED** | `page.tsx:178` — Sea Almond full-bleed, Cashew `w-[86%] ml-auto`, Jackfruit `w-[86%]` left, each with its detail frame at `w-1/2 ml-auto`. `mobile-full.png` confirms a genuine alignment-and-scale rhythm, not a stack. The idea (three named characters, asymmetric attention) is preserved and the desktop implementation was not merely reflowed. Ironically the **desktop** spans are now near-uniform (5/4/4) → R3-06. |
| **R1-09** 369 words, no rates / getting-here / season | **MAJOR** | **FIXED** | `page.tsx:359-369`, verified rendered in `mobile-full.png`: "Rates on enquiry. All meals are included." / "Dabolim airport is an hour north; we will send a car for you." / "December fills first. June to September is the green season, and our favourite." Under 40 words, in register, honest, no third-party proof, and the season line is the best of the three because it takes a position. Word count 369 → 397. |
| **R1-04B** asserted facts with no visual evidence | **MAJOR** | **FIXED** | `villa-shower.jpg` (laterite outdoor shower open to the sky), `villa-court.jpg` (walled garden court under a young jackfruit), `villa-pantry.jpg` (teak pantry at dusk) — all 805 × 1000, all in the set's grade and light logic, each tucked against its own villa's portrait rather than in carousel chrome, exactly as directed. Every asserted villa fact now has a frame behind it. |
| **R1-10** two identical 40vh dead dividers | MINOR | **FIXED** | `h-[22vh] md:h-[34vh]` (dusk falls quickly) vs `h-[30vh] md:h-[52vh]` (night settles slowly), both shorter on small screens. Differentiated as directed. Residual: nothing still crosses either boundary (§8 continuity) → R3-12 POLISH. |
| **R1-15** orphaned villas CTA | MINOR | **PARTIAL** | `min-h-11 inline-flex` gives a 44 px target (was 17 px) and `md:col-start-3` puts it under the Jackfruit column instead of floating at `self-end`. Still a small link with ~430 px of empty cream after it on mobile and the right 60 % of the desktop block empty → folded into R3-06. |
| **R1-14** error text is the decorative amber | MINOR | **FIXED** | `--color-kokum-light: #ecacaa` is a real `@theme` token; `errorClass` and the invalid field's `border-kokum-light` both use it. Measured 7.9:1 on `--night`. Residual: pale pink vs bone/60 is a weak *non-text* differentiator → R3-13 POLISH. |
| **R1-16** thesis section has no heading | MINOR | **FIXED** | `<h2 class="sr-only">The idea</h2>` present in served HTML; outline complete, no skips. |
| **R1-17** `color-scheme` undeclared | MINOR | **FIXED** | `[color-scheme:dark]` on `#enquire`; `mobile-full.png` shows the native date field rendering in dark chrome with a light calendar glyph inside the dark form. |
| **R1-18** no mobile in-page nav | MINOR | **OPEN** | `Nav.tsx:69-77` still `hidden … sm:inline`. On a ~10 900 px single-page document the phone header contains a wordmark and one pill. Named in round 1, round 2, and again here. |
| **R1-19** mark unused; OG is a blank photo | MINOR | **PARTIAL** | OG now points at `resort-headland.jpg` — a real establishing frame, a large improvement over the 17 KB near-white rectangle. But it carries no mark, no wordmark and no line, so a share card is an unattributed photo; and the declared `width: 1920, height: 1080` does not match the file's actual `1680 × 937` → R3-08. The two-wave mark is still favicon-only. |
| **R1-21** robots / sitemap / theme-color / JSON-LD | POLISH | **FIXED** | All four verified live against `:3777`. `Resort` JSON-LD carries the real authored address and email. |
| **R1-22** nav pill under 44 px | POLISH | **FIXED** | `min-h-11` on the pill; 4 `min-h-11` targets in the served HTML. |
| **R1-23** date-picker tab stop has no focus ring | POLISH | **OPEN** | No `::-webkit-calendar-picker-indicator` rule anywhere in `globals.css`. |
| **R2-04** payload up 152 % | MINOR | **FIXED** | Measured live after a full scroll pass: **1336 KB / 28 requests at 1440** (was 1748 KB / 25) and **558 KB / 28 at 390** — **down 24 %** despite four new images. Method note: Σ `content-length`, which may undercount chunked responses; round 2's figure came from a different method, so treat the direction as reliable and the exact delta as approximate. Either way this is a reduction, not the trajectory risk round 2 warned about. |
| **R2-05** no skip link | POLISH | **OPEN** | No `focus:not-sr-only` anywhere in the served HTML. |
| **R1-04C** no moving image | MINOR | **OPEN** | `<video>` count 0. |

---

## 3. Jury perspectives (constitution §14)

Each argues against shortlisting. Claims are anchored to a measurement or a source line.

### Creative Director
"Two rounds ago I said the nav was the one element on screen 100 % of the time that refused to join the day. It has joined. `table-nav-dark.png` shows a dark header over the dark chapter, and round 2's bone bar across the night verandah is simply gone. And the turn — the thing this whole site is *for* — now renders as light rather than as a rectangle changing colour. `turn-dusk.png` is a soft five-hundred-pixel ramp from cream through sage into dusk green. Round 2's off-palette slab cannot occur any more, because the composite is now geometrically a point on the palette gradient. That is the correct fix, not a patch on the symptom.

Then I put a colour picker on the frames, and two things are still wrong, and they are the same species of wrong.

**The nav has joined the day but not the field.** It has three states — transparent, dawn, night — and the page has four fields. So over `bg-day` the header paints `rgb(233,228,218)` on `rgb(241,238,230)`, and over `bg-dusk` it paints `rgb(24,43,35)` on `rgb(46,68,56)`. That second one is a Δ68 rectangle sitting across the top of your best chapter for its entire length. It is a quiet, tasteful, well-mannered rectangle, and it is still a rectangle. You are one token away from it disappearing.

**And the turn still has a seam — it has just moved.** At the top edge of the dusk band in `turn-dusk.png` there is a measured step from `rgb(241,238,230)` to `rgb(225,224,216)`. That is 8 % of the way to dusk, appearing as a hard line against a solid cream section. In the captured frame it is faint. The geometry says it will not stay faint — see the Motion Director, who did the arithmetic. Round 2 said the frame you point the jury at is the frame it looks hardest at. That is still true.

Third, and this is the one nobody has fixed in three rounds: **the desktop arrival is the weakest image on the site, and now it is provably so, because the phone got a better one.** The portrait frame has a canoe on wet sand under a low horizon and it is beautiful. The desktop frame is cloud. You proved this round that you know how to art-direct an arrival. Do it at 1440 too."

### Award Jury
"+7.9 and six floors, five of them missed by 0.3 or less. The content axis, which had not moved at all in two rounds, moved: I can now learn that rates are on enquiry, that all meals are included, that a car will meet me at Dabolim, and that June to September is the green season and their favourite. That last clause is the whole brand in nine words, and it is the kind of line that separates a hospitality site from a hospitality template.

I still would not shortlist, for three reasons, and only one of them is new.

**On the device most of this audience uses, an eleven-thousand-pixel document has no in-page navigation.** Wordmark, one pill. Round 1 named it, round 2 named it, it is still `hidden … sm:inline`. Everything else about mobile improved this round — the arrival, the villas, the type, the touch targets — which makes this the last item standing and therefore the conspicuous one.

**The desktop villas section is now the loosest composition on the site.** Seven images in one section, in an offset scatter with two large voids: the right sixty per cent of the Jackfruit block is empty cream, and the chapter ends with a small tracked link alone above a hundred and thirty pixels of nothing. Mobile solved this — full, 86 % right, 86 % left, a real rhythm. Desktop went the other way: spans of 5, 4 and 4 are near-uniform, so the 'asymmetric attention' the section is built on is now weaker at the breakpoint where you have the room for it.

**And the screenshot test still splits on the frame you are proudest of.** Not badly, not the way it split in round 2 — but `turn-dusk.png` has a measurable seam, and the frame that has none, `turn-night.png`, sits inside a five-per-cent window of the scroll pass. That is not a composed frame; that is a lucky frame."

### Motion Director
"I read `TurnBand.tsx`, `DayField.tsx`, `Hero.tsx` and `Reveal.tsx`, and then I did the geometry, because round 2's lesson was that a crossfade correct in code can be wrong on screen.

**What was built is right.** A 300 %-tall gradient child translating `-66.6 %` inside an `overflow-hidden` band is compositor-only, has no scroll handler cost beyond the existing `useScroll`, and produces a true gradient at every scroll position. The `motion-reduce` branch renders the identical gradient statically. `Hero.tsx` now translates the glow as well as fading it, which is 03B's other half and was unbuilt for two rounds. The turns have different durations and different mobile heights. The temperament is unchanged and still disciplined: one easing, no bounce, no idle loop, opacity-and-rise only. **Round 2's §19 inversion is dead.** Nobody should touch any of that.

**Now the arithmetic, and it is the round's most important finding.** The band shows one third of its child at a time. At scroll progress `p`, the band's top edge samples the child at `66.7p %` and its bottom edge at `66.7p + 33.3 %`. The gradient's ramp lives between the 25 % and 55 % stops. So the top edge is solid `from` only while `p ≤ 0.375`, and the bottom edge is solid `to` only while `p ≥ 0.325` — **both edges are solid for exactly five per cent of the pass.** Outside that window an edge is mid-ramp while the section it abuts is solid, and that is a hard line.

I did not assert this from code. I measured it. In `turn-dusk.png` the seam is at y = 406 with a step of `Δ44`, which is 8.1 % of the day→dusk delta. Two independent derivations — from the pixel step, and from the band's on-screen position (`406 = 900 − p·1206`) — both give `p = 0.410`, agreeing to 0.4 %. The model is confirmed.

Then I drove the live build to the exact scroll positions the model names and sampled the pixels above and below the edge, so none of what follows is extrapolation:

| | `p = 0.30` | `p = 0.45` | `p = 0.60` | `p = 0.75` |
|---|---|---|---|---|
| **1440 × 900** (band `34vh`) | **0 %** (y=538) | **18.0 %** (y=357) | **51.6 %** (y=176) | — |
| **390 × 844** (band `22vh`) | — | **18.9 %** (y=381) | **51.8 %** (y=226) | **85.0 %** (y=72) |

Percentages are the step across the band's top edge as a fraction of the full cream-to-dusk delta; `y` is where that edge sits on screen. At `p = 0.60` on desktop the reading is `rgb(241,238,230)` above and `rgb(141,150,140)` below — **a hard horizontal line 176 px down the screen, cream on one side and mid-sage on the other.** I have the frame; it looks exactly like a blind pulled down an inch, which is what your hostile user said before he saw the numbers. On the phone at `p = 0.75` it is an 85 % step landing at y = 72, eight pixels below the header.

So for roughly a third of every turn there is a hard edge in the upper quarter of the screen, and it is worse on the device where the band is shortest. Round 2's defect was a slab with two hard edges at the reading position. This is one hard edge near the top of the screen, at a magnitude that reaches five-sixths of the full colour range. Better. Not fixed.

**And it is exactly fixable, with a number.** The two edges are never simultaneously visible if the band is at least one viewport tall: at `h ≥ 100vh` the top edge leaves the screen at `p = 0.5` and the bottom edge enters at `p = 0.5`. Put the ramp in the child's middle third (stops at 33.3 % and 66.7 %) and every visible edge is solid for the entire pass. The current heights are 22/34vh and 30/52vh — all four configurations are under the threshold, and the shortest is the worst. Your own reduced-motion branch already proves the target: its gradient spans exactly the band, so both its edges resolve into the neighbours perfectly, always.

Two smaller ones. `DayField` now exists only to deliver `#e9e4da → #f1eee6` — a 3 % lightness step nobody can see — and it pays a fixed full-viewport two-layer stack and a scroll subscription for it. Either give it a perceptible job or delete it and let the dawn field be static. And the nav's chapter change is a single-threshold 700 ms state flip against a field that changes continuously; the page turns, and the sky above it snaps."

### Creative Developer
"The backlog got cleared, and it got cleared properly rather than papered over. `transition-colors` is at zero occurrences in the served payload — that was a WCAG exposure on the conversion path and it is gone. The days list is `<ul><li>` in the actual markup, not just in the JSX. `robots.txt`, `sitemap.xml`, `theme-color` and `Resort` JSON-LD all return real content from the running server, not from a source file I was invited to trust. The `Reveal` component was made polymorphic rather than special-cased. The header's SSR default is `bg-dawn opacity-100`, so the no-JS hole round 2 opened is closed by construction. Thirteen images, thirteen descriptive alts.

Four objections.

**`Nav.tsx` has a stale-closure bug on mount.** Lines 21-38: `measure()` calls `setDuskAt(...)`, and the very next statement reads `duskAt` from the same render's closure, where it is still `Number.MAX_SAFE_INTEGER`. So `window.scrollY > duskAt` is false for every possible scroll position. Reload while reading the enquiry form — browsers restore scroll — and the header mounts **cream over the night field** until the first scroll event corrects it. It is transient and self-healing, but it is the exact defect R1-04 existed to fix, reappearing on a path nobody tested.

**The hero's mobile source is not what it says it is.** `hero-sea-portrait.jpg` is **966 × 780** — a landscape file. It is served as a bare `<img>` with no `srcSet`, so a 390 pt phone at 3× gets 966 px into a 1170 px slot. The rendered frame looks good because the crop is good, but it is under-resolved and it bypasses the image pipeline every other asset on the page uses.

**The OG metadata declares dimensions the file does not have** — `1920 × 1080` against an actual `1680 × 937`. Crawlers that trust the declaration will letterbox or crop the share card.

**And payload is unmeasured.** Three new photographs totalling 703 KB of source plus the portrait hero were added to a page that was already at 1748 KB after full scroll, and nothing is reported as having been compressed down. No Core Web Vital is threatened — the LCP element is the H1 and it paints with first paint — but 'we added a quarter of a megabyte and did not look' is how a MINOR becomes a MAJOR two rounds later."

### Accessibility Critic
"This is the dimension that moved most, and it moved on substance. The focus indicator no longer animates — zero `transition-colors`, so the ring is at full contrast at t=0 instead of 1.21:1 for the first two hundred milliseconds. The days list is a list. The manifesto has a heading, so the outline is complete. `color-scheme: dark` means the native date panel no longer opens light chrome inside a dark form. Four primary targets are at 44 px. The status region is a dedicated node carrying 'N fields need an answer' instead of five orphan repeats, and the success line takes focus with `tabIndex={-1}`. Every one of round 2's four blocking items is closed, and I checked each in the served markup rather than the props.

Four things I will still argue, none of them blocking.

**There is still no skip link** on a document just under eleven thousand pixels. It is one element and it has been on the list since round 1.

**The date picker's tab stop still has no focus ring** — no `::-webkit-calendar-picker-indicator` rule exists in `globals.css`. An invisible focus stop on the first field of the primary flow.

**The nav's chapter crossfade passes through illegibility.** Background and text both animate over 700 ms: the field runs `#e9e4da → #182b23` while the wordmark runs `#20241f → #ede9dd`. At the midpoint the background is about `rgb(128,135,126)` and the text about `rgb(134,134,126)` — a contrast ratio near 1:1. For roughly a fifth of a second the site's identity is invisible, on every chapter crossing, in both directions.

**And the status region does not re-announce a repeat.** Submit an empty form twice and `setSummary` writes the identical string; React does not touch the DOM; the live region stays silent. The user who did not hear it the first time gets nothing the second time. Set the summary to an empty string first, or carry an attempt counter."

### Hostile User
"I opened it on my phone and the first thing I saw was a small wooden boat on wet sand with the sea flat behind it, and then the line about the sea not being in a hurry. That is the first time this site has done what it says it does. Last round the top of my screen was fog.

I scrolled fast. The colour change is a real thing now — cream, then a green that arrives rather than appears, then night. Twice, though, I caught a straight line across the top of the screen that should not be there, like a blind pulled down an inch. It goes away if I keep scrolling.

I finally know what I am walking into: all meals included, a car from the airport, and they tell me the monsoon is their favourite season, which I believe because nobody makes that up. I still cannot see a number, but 'rates on enquiry' is at least an answer instead of a silence.

I am on a very long page and there is no way to jump anywhere. There is a name and a button. I scrolled past the villas looking for the dinner section and went too far twice.

I filled the form in wrong. It put my cursor in the first bad field and told me three fields need an answer, and the errors were pink instead of the same gold as the menu, so I could tell they were errors. I sent it properly and it said Received. Then I hit reload while I was still at the bottom, and for a second the bar at the top went cream over the dark green — like the page forgot which time of day it was."

---

## 4. Constitution §16 — scored 0–10 with floors

| Dimension | Floor | R1 | R2 | **R3** | Δ | Floor | Decisive evidence |
|---|---:|---:|---:|---:|---:|:--:|---|
| Art direction | 8.5 | 7.5 | 8.0 | **8.4** | +0.4 | FAIL | Turn renders as light, off-palette composite structurally impossible, nav joined the day, mobile arrival art-directed. **Score revised down from 8.5 after the live probe:** I had granted a bare pass on the reading that the band seam was an 8 % subtlety. It is 51.6 % at 1440 `p=0.60` and 85.0 % at 390 `p=0.75` — a hard cream-to-sage line across the upper fifth of the screen for roughly a third of the signature moment. That is an art-direction failure as well as a motion one. Plus the Δ68 nav rectangle over `bg-dusk` |
| Composition | 8.5 | 7.0 | 7.5 | **8.2** | +0.7 | FAIL | Mobile recomposed throughout; house-notes column balances the form. Desktop villas carry 7 images with two large voids and near-uniform 5/4/4 spans; chapter ends on an orphan link |
| Typography | 8.5 | 8.5 | 8.7 | **8.7** | 0.0 | **PASS** | Unchanged excellence; clamped scales, short-viewport tier, complete heading outline |
| Imagery | 8.5 | 6.0 | 8.0 | **8.6** | +0.6 | **PASS** | 13 frames, one grade, 13/13 descriptive alt, every asserted fact evidenced, genuine `<picture>` art direction. Docked for the desktop arrival, the unbranded OG, and a 966 px "portrait" source |
| UX | 8.5 | 6.0 | 7.5 | **8.2** | +0.7 | FAIL | Rates / getting-here / season answered; form correct; 44 px targets. No in-page navigation on mobile across an 11 000 px page (three rounds open); no skip link; no detail path beyond the inline frames |
| Motion | 8.5 | 6.5 | 7.5 | **8.0** | +0.5 | FAIL | Correct architecture, §19 inversion resolved, glow translate built, durations differentiated. Held under floor by R3-01: both band edges are solid for only ~5 % of each pass, and the seam reaches 50–83 % of the field delta in the upper fifth of the screen |
| Originality | 8.0 | 7.5 | 8.0 | **8.2** | +0.2 | **PASS** | The turn now reads as light, so the one differentiating mechanism is legible rather than notional. Layout vocabulary underneath unchanged and still conventional |
| Narrative | 8.0 | 8.5 | 8.6 | **8.7** | +0.1 | **PASS** | Register held under a 28-word expansion; 0 em-dash, 0 slop, 0 fabricated third-party proof; outline complete; the green-season line takes a position |
| Responsive design | 8.5 | 5.5 | 7.5 | **8.4** | +0.9 | FAIL | Three independent mobile design decisions this round (arrival crop, villa rhythm, band heights) plus 44 px targets. One item stands: no mobile in-page navigation. The band seam is also worst at the shortest (mobile) heights |
| Performance | 8.5 | 7.5 | 8.8 | **8.8** | 0.0 | **PASS** | CWV carried green; SSR-first H1; complete no-JS render; console clean at both widths on a live full-scroll pass; **payload down 24 % to 1336 KB / 28 req at 1440 and 558 KB at 390 despite four new images**. Docked only for the raw unoptimised `<img>` hero pair sitting outside the image pipeline |
| Accessibility | 8.0 | 6.0 | 7.5 | **8.3** | +0.8 | **PASS** | Focus rings no longer animate; valid list; complete outline; `color-scheme: dark`; dedicated status summary; managed success focus; 44 px targets. Docked for no skip link, the unstyled picker stop, the crossfade legibility dip and the silent repeat announcement |
| Implementation polish | 8.5 | 7.0 | 7.5 | **8.2** | +0.7 | FAIL | robots / sitemap / theme-color / JSON-LD / color-scheme / valid nesting / transition properties all landed and verified live. Open: `Nav.tsx` stale-closure chapter bug, OG dimension mismatch, mis-specified portrait source, `DayField` retained for an imperceptible effect, no skip link |

**Floors cleared: 6 of 12** (was 4, was 2). **Mean: 8.39** (was 7.93, 7.04).
Failing floors: Art direction (−0.1), Composition (−0.3), UX (−0.3), Motion (−0.5), Responsive (−0.1), Implementation polish (−0.3).
**Five of the six failing floors miss by 0.3 or less, and all six are downstream of just two MAJORs.** That is the shape of a site one round from a pass, not a site with six problems.

### Parallel quality-gate 100-point rubric

| Axis | Pts | R1 | R2 | **R3** | Δ | Note |
|---|---:|---:|---:|---:|---:|---|
| Direction, creativity & innovation | 20 | 12.5 | 15.0 | **16.0** | +1.0 | The signature reads as light; the nav joined the day; every claim is evidenced. Docked for the measured seam (51.6–85.0 %) and the unchanged layout vocabulary |
| Typography & layout craft | 15 | 11.0 | 11.5 | **12.0** | +0.5 | Mobile recomposition and short-viewport tier against desktop villa voids |
| Copy & content | 15 | 10.5 | 10.5 | **12.5** | +2.0 | The two-round-stalled axis moved: rates, getting-here, season, all in register, all honest |
| Motion & interaction | 15 | 9.0 | 11.0 | **12.0** | +1.0 | Correct mechanism, §19 inversion resolved, glow built. R3-01 caps it |
| Imagery & brand | 10 | 5.5 | 7.5 | **8.5** | +1.0 | Evidence tier complete, mobile art direction real. OG identity and desktop arrival open |
| System integrity | 10 | 8.5 | 8.0 | **8.8** | +0.8 | `--color-kokum-light` tokenised; composited field colours now provably on the palette line; 0 improvised transition shorthands |
| Performance & semantics | 10 | 6.5 | 8.0 | **8.9** | +0.9 | Valid nesting, JSON-LD, sitemap, robots, theme-color, complete outline, payload down 24 %. Docked for the unoptimised hero pair |
| A11y & robustness | 5 | 2.5 | 3.5 | **4.2** | +0.7 | All four of round 2's blocking a11y items closed |
| **Total** | **100** | **66.0** | **75.0** | **82.9** | **+7.9** | |

---

## 5. The four tests (§17–§20)

**§17 Memory test — PASS, and cleaner than round 2.** After three minutes, the five things I carry: (1) *"The sea is not in a hurry."*; (2) **the small wooden canoe on the wet sand at first light, directly above that line, on the phone** — a frame that did not exist a round ago and is now the site's arrival; (3) **the light of the page turning — cream, then a green that arrives rather than appears, then night** — and this round it is a memory of *light*, not of a grey band; (4) *"June to September is the green season, and our favourite."*; (5) the laterite outdoor shower open to the sky. None of these is "smooth scrolling / nice typography / animations". Round 2's caveat — that part of what I remembered about the turn was a defect — is retired. The residual: I also remember a straight line appearing near the top of the screen twice during the turn (R3-01).

**§18 Screenshot test — PASS on the random sample · FAIL on the adversarial sample.** Five frames judged: `mobile-hero` (composed; the best single frame added this round), `desktop-hero` (composed, but the least material image in the set), `table-nav-dark` (composed and genuinely excellent — the candlelit table against "Dinner is whatever the boats brought in." — spoiled only by a Δ68 header rectangle), the place chapter at 1440 (composed; headland, "The quiet coast.", offset lane), and `mobile-full`'s villas (composed; a real alignment rhythm where round 2 had a stack). No filler sections, no accidental whitespace, no card walls, no arbitrary crops. **The qualification, and it is now measured rather than argued:** `turn-dusk` and `turn-night` pass, but `turn-night` passes because it was captured inside the ~5 % of the scroll pass where both band edges are solid, and `turn-dusk` carries a Δ44 seam. When I drove the live build to four *unfavourable* positions in the same pass and shot them, three of the five frames fail this test outright — `d-p06.png` and `m-p06.png` each carry a hard cream-to-sage line across the upper fifth of the screen, and `m-p075.png` carries an 85 % step directly under the header. §18 says the experience cannot depend on movement to make a static frame look composed; here the reverse is true — the composition of the signature frame depends on *where in the movement you stop it*. A jury that scrubs the scroll bar will find the bad frames in ten seconds.

**§19 No-motion test — PASS, and round 2's indictment is withdrawn.** `TurnBand`'s `reduce` branch renders `linear-gradient(to bottom, from, to)` across the exact band, `DayField` returns `null`, `#idea` carries `motion-reduce:bg-gradient-to-b`, `.reveal`'s hidden state is gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, and `scroll-behavior` reverts to `auto`. The site is complete, legible and beautiful without motion — and, critically, **motion-on and motion-off now render the same family of gradient**, so motion multiplies rather than subtracts. Round 2's inversion is resolved. One irony worth naming as a fix specification rather than a complaint: the reduced-motion gradient spans exactly one band height, so **its edges resolve into the neighbouring sections perfectly at all times** — the Tier C rendering is the proof that R3-01's target state is reachable.

The separate **no-JavaScript** case now passes on both counts: 397 words, every section, the full form, *and* a legible header — the SSR markup ships `bg-dawn … opacity-100` on the nav field.

**§20 Originality test — PASS, narrowly** (unchanged in verdict, firmer in substance). Swap the logo, copy and imagery. What survives that a competitor would not have: a page whose light turns continuously with scroll through four chapter fields, with the turns painted as translating gradient bands and the header changing chapter with them. Round 2 passed this on the strength of a mechanism that rendered as a grey slab; it now renders as light, so the pass is real rather than notional. What survives that *is* every competitor, unchanged for three rounds: full-bleed-image-then-left-aligned-text-block used four times, an offset image triptych, tracked uppercase micro-labels, a bottom-border form on a dark field, a serif wordmark as the entire identity. The concept clears §20; the composition vocabulary underneath still does not, and no round has attacked that.

---

## 6. Verdict and routing

**ITERATE — 82.9/100, movement +7.9.**

**Not BLOCKED.** Builds and renders; console clean (carried); no horizontal scroll at 11 widths (carried); no fabricated third-party proof — every fact is authored brand fiction, consistently, as the input contract permits, and the three new house-note lines are policy statements rather than claims; no lorem; no placeholder assets; the primary keyboard path is operable end to end and materially better than round 2's.

**Not STRUCTURAL.** +7.9 is more than two and a half times the stall threshold, and it is the second consecutive round of large movement (+9.0, +7.9). The concept is not the ceiling; every finding below is executional. R3-01, the round's headline, is a two-number fix (band height ≥ 100vh, ramp stops at 33.3 %/66.7 %) in a mechanism whose architecture is already correct — the same shape of diagnosis as round 2's, one layer deeper.

**Not PASS.** 82.9 is below the 85 threshold; six of twelve constitution floors are unmet; and two MAJORs stand (R3-01, R1-18). Constitution §16 is explicit that the mean cannot rescue a failing floor, and 8.39 does not try to.

**A note on where round 3's effort went, because round 4 is the last scored round.** This round did what round 2's scorecard asked: it cleared the backlog first — every ten-minute item is done and verified in the served payload, not the source — and then spent its real effort on the two findings standing between the site and a shortlist. Both were answered at the level of mechanism rather than symptom. Round 4 has a genuinely short list: one geometry fix on the turn, one component (a mobile chapter index), and a handful of polish. That is a reachable 87–89. It is not reachable if round 4 also tries to redesign the desktop villas section — do that only if R3-01 and R1-18 land early.

### Ranked fix list

| # | Sev | Location | Defect (evidence) | Fix direction | Owner |
|---|---|---|---|---|---|
| **R3-01** | **MAJOR** | `TurnBand.tsx:31-34`, `page.tsx:232,291` | **The turn's band edges are solid for only ~5 % of each pass.** The band windows one third of a 300 %-tall child; top edge samples at `66.7p %`, bottom at `66.7p + 33.3 %`, ramp stops at 25 %/55 % → both solid only for `p ∈ [0.325, 0.375]`. Measured: `turn-dusk.png` y=406, `rgb(241,238,230)` → `rgb(225,224,216)`, Δ44 = 8.1 % of the day→dusk delta; two independent derivations put that frame at `p = 0.410` and `p = 0.411`. **Then measured live at the exact positions: 1440 → 0 % at `p=0.30`, 18.0 % at `p=0.45` (y=357), 51.6 % at `p=0.60` (y=176); 390 → 18.9 %, 51.8 %, and 85.0 % at `p=0.75` (y=72, eight pixels below the header).** At `p=0.60` desktop the step is `rgb(241,238,230)` → `rgb(141,150,140)`: a hard horizontal line a fifth of the way down the screen. Same species as R2-01, relocated from the reading position to the top of the screen, and worst on the device with the shortest band. | Make each band **≥ 100vh tall** (at `h ≥ V` the two edges are never simultaneously visible — top leaves at `p = 0.5`, bottom enters at `p = 0.5`) and move the gradient stops to the child's middle third (`from 0→33.3 %`, ramp `33.3→66.7 %`, `to 66.7→100 %`). Then every visible edge is solid for the whole pass. Keep the differentiated durations by varying height above 100vh, not below it. **Verify by sampling the band's top-edge pixel against the section above it at `p = 0.3/0.45/0.6/0.75` at both 1440 and 390** — the step must be 0 at all eight samples. The reduced-motion branch already achieves this and is the reference rendering. | motion-choreographer + design-systemist |
| **R1-18** | **MAJOR** | `Nav.tsx:69-77` | No in-page navigation below 640 px on a ~10 900 px single-page document; the phone header is a wordmark and one pill. Named in round 1, round 2 and round 3; every other mobile item on the list was fixed this round, which leaves this the only structural mobile gap. | A chapter index in the site's own language — four tracked marks (Villas · Table · Days · Enquire) as a quiet rail or a single-row index under the wordmark, ≥ 44 px targets, appearing after the hero. §12 asks for a *different* interaction on touch, not a removed one. Do not add a hamburger sheet; the page has four anchors and no hierarchy to hide. | frontend-artisan + design-systemist |
| **R3-02** | MINOR | `Nav.tsx:52-54` | The nav has 3 field states against the page's 4 chapters, so it paints a visible rectangle over two of them. Measured at y=64: `rgb(24,43,35)` on `rgb(46,68,56)` over `bg-dusk` (Δ68, on screen for the whole table chapter — see `table-nav-dark.png`); `rgb(233,228,218)` on `rgb(241,238,230)` over `bg-day` (Δ30). | Give the nav the fourth state (`bg-day` for the light chapters past the hero, `bg-dusk` between the two turns, `bg-night` past the night turn) so the header field always equals the field beneath it — or drop the field entirely on the settled chapters and keep only the border hairline. Record the chapter→field mapping in the design system rather than in the component. | design-systemist → frontend-artisan |
| **R3-03** | MINOR | `Nav.tsx:21-38` | **Stale-closure bug.** `measure()` calls `setDuskAt(...)`; the next statement reads `duskAt` from the same render's closure, still `Number.MAX_SAFE_INTEGER`, so the mount-time chapter can never be `"dark"`. Reload while deep-scrolled (browsers restore scroll) and the header mounts **cream over the night field** until the first scroll event corrects it. The exact defect R1-04 existed to fix, on an untested path. | Compute the chapter inside `measure()` from the freshly measured value, not from state; or fold `duskAt` into a ref. Verify by reloading at `scrollY` = document height − viewport, and by hard-navigating to `/#enquire`. | frontend-artisan |
| **R3-04** | MINOR | `Nav.tsx:52,62,69-77` | The chapter crossfade passes through illegibility: field animates `#e9e4da → #182b23` while the wordmark animates `#20241f → #ede9dd` over the same 700 ms. At the midpoint the background is ≈`rgb(128,135,126)` and the text ≈`rgb(134,134,126)` — near 1:1. The identity disappears for ~200 ms on every chapter crossing, both directions. | Stagger the two: fade the text out, swap the field, fade the text in (or cross-fade two stacked wordmarks, each with its own field). Alternatively drive the field from the same continuous scroll value as the band, so there is no discrete crossfade to pass through — which also answers R3-02. | frontend-artisan + motion-choreographer |
| **R3-05** | MINOR | `public/images/hero-sea.jpg` · desktop hero | The desktop arrival is now demonstrably the weakest frame on a 13-image set: `mobile-hero.png` has a canoe, a low horizon and wet sand; `desktop-hero.png` has cloud. The round proved the team can art-direct an arrival; it only did so at one breakpoint. | Extend the `<picture>` to a third source: a wide crop of the same dawn material with the canoe or the waterline in the lower third, in grade with the portrait frame. §10 — every breakpoint is independently art-directed, not just the small one. | visual-asset-director → frontend-artisan |
| **R3-06** | MINOR | `page.tsx:147-221` · villas, desktop | The section now carries 7 images in an offset scatter with two large voids — the right ~60 % of the Jackfruit block is empty cream, and the chapter closes on a small tracked link above ~130 px of nothing. Spans are 5/4/4, near-uniform, so desktop has *less* asymmetric attention than the mobile version built this round. Folds in R1-15's residual. | Give desktop the same idea mobile got: one villa at real scale (7–8 columns), two at intimate scale, with each detail frame overlapping its portrait's column edge rather than stair-stepping below it. Close the chapter on a full-width hairline rule carrying the CTA, not a floating link. | frontend-artisan + design-systemist |
| **R3-07** | MINOR | `Hero.tsx:42-52`, `public/images/hero-sea-portrait.jpg` | The file named "portrait" is **966 × 780 — landscape** — and is served as a bare `<img>` with no `srcSet`, so a 390 pt phone at 3× receives 966 px into a 1170 px slot, outside the image pipeline every other asset uses. The rendered crop is good; the resolution and the pipeline bypass are not. | Re-export at true portrait (e.g. 1200 × 1600) from the same frame and same grade, and give both `<source>`s a `srcSet` with 1×/2× candidates. Keep the raw `<img>` if `priority` behaviour is the reason, but add the descriptors. | visual-asset-director + frontend-artisan |
| **R3-08** | MINOR | `layout.tsx:29` | OG declares `width: 1920, height: 1080`; `resort-headland.jpg` is **1680 × 937**. Crawlers trusting the declaration will crop or letterbox. The card also carries no mark, no wordmark and no line, so a share renders as an unattributed photograph. | Correct the declared dimensions, and ship a dedicated `opengraph-image` (1200 × 630) composing the headland frame with the wordmark and "The sea is not in a hurry." — the site's one memorable line should be on its one shareable surface. Put the two-wave mark somewhere other than the favicon while you are there. | visual-asset-director |
| ~~R3-09~~ | — | payload | **WITHDRAWN — measured and clean.** 1336 KB / 28 requests at 1440 and 558 KB / 28 at 390 after a full scroll pass; down 24 % from round 2 despite four new images, with zero console errors at both widths. Round 2's trajectory warning was heeded. No action. | — | — |
| **R2-01b** | MINOR | `DayField.tsx` | Carried from round 2 and now more expensive: after the TurnBand refactor, a fixed full-viewport two-layer stack plus a `useScroll` subscription exists **solely** to deliver `#e9e4da → #f1eee6` — a ~3 % lightness step nobody can perceive. | Decide, and record the decision: either give the dawn→day breath a perceptible range (warm the dawn end, or move the first turn into a TurnBand like the other two so all three turns share one mechanism), or delete `DayField` and let the light chapters use a static field. A component that costs a scroll subscription must earn it. | design-systemist + motion-choreographer |
| **R2-05** | POLISH | `page.tsx:52` | No skip link on a ~10 900 px single-page document. Open since round 1. | `<a href="#idea" class="sr-only focus:not-sr-only …">Skip to content</a>` as the first focusable element in `<body>`. | frontend-artisan |
| **R1-23** | POLISH | `globals.css` | No `::-webkit-calendar-picker-indicator` rule exists; the picker tab stop is an invisible focus stop on the first field of the primary flow. | Style the indicator to the field language with a visible `:focus-visible` treatment, or replace the date input with three plain segments in the site's own voice. | frontend-artisan |
| **R3-11** | POLISH | `EnquiryForm.tsx:49-51` | A repeated failed submit writes the identical summary string, so React does not touch the DOM and the live region stays silent. The user who missed the first announcement gets nothing on the second attempt. | Clear the summary to `""` before setting it (double `setState` in the same handler is coalesced — use a `flushSync` or append an attempt counter to a `key`), or carry the attempt number in the node's `key`. | frontend-artisan |
| **R3-12** | POLISH | `page.tsx:228-233, 287-292` | Nothing crosses either chapter boundary (§8 visual continuity). The turns are now beautiful empty bands, but they are still empty. | Carry one element across each turn: a hairline horizon that persists, or a single held line of type that enters at the top of the band and leaves at the bottom. This is also the cheapest available answer to the §20 "vocabulary underneath is conventional" objection. | motion-choreographer + design-systemist |
| **R3-13** | POLISH | `EnquiryForm.tsx:63` | The invalid field's `border-kokum-light` (`#ecacaa`) against the default `border-bone/60` is a weak non-text differentiator — two pale hairlines. | Thicken the invalid border to 2 px, or add a short leading rule / mark, so the error state has a non-colour affordance as well as a non-decorative colour. | design-systemist |
| **R3-14** | POLISH | `page.tsx:363-365` vs `page.tsx:110` | Claim consistency: the page says "An hour south of the airport" in the place chapter and "Dabolim airport is an hour north" in the house notes. Dabolim to the Canacona/Cabo de Rama area is realistically 60–70 km and closer to ninety minutes. Authored brand fiction is permitted; a checkable travel time that a guest will discover to be wrong on arrival day is a different category. | Move both to "ninety minutes" (or "an hour and a half"), which is also the more susegad answer. | story-copywriter |
| **R1-04C** | MINOR | assets · motion | `<video>` 0. With `motion_appetite: cinematic-restrained` and a thesis of "the first hour of the holiday", one held ambient loop would carry "slow" further than any gradient. Carried from round 1. | One short silent `poster`-backed loop as the place environment; reduced-motion serves the still. Budget it against the measured 1336 KB / 558 KB — do not simply add. **Only after R3-01 and R1-18 land.** | visual-asset-director + motion-choreographer |

**Dispatch:** motion-choreographer + design-systemist (**R3-01 — start first; it is the only MAJOR with a numeric target**) · frontend-artisan + design-systemist (**R1-18 — the second MAJOR, three rounds open**) · frontend-artisan (R3-03, R3-04, R2-05, R1-23, R3-11) · design-systemist (R3-02, R3-13, R2-01b) · visual-asset-director (R3-05, R3-07, R3-08) · frontend-artisan + design-systemist (R3-06, only if the two MAJORs land early) · story-copywriter (R3-14).

**What must not be "fixed" in round 4.**
- The `TurnBand` **mechanism** — a translating gradient child inside an `overflow-hidden` band is the right architecture and R3-01 is a two-number change to it, not a rewrite. Do not go back to crossfading fills.
- The `Reveal` architecture — CSS hidden state gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, JS opting *into* animation, now also polymorphic. This is why the no-JS and reduced-motion tiers both pass.
- The form's ARIA wiring, status region and focus management, which are now correct on every point measurable from the served markup.
- The copy register and the three new house-note lines. 0 em-dashes, 0 slop, 0 fabricated proof, and "June to September is the green season, and our favourite" is the best sentence added to this site in three rounds. Fix only the travel time (R3-14).
- The motion temperament — one easing, one entrance grammar, no idle motion, compositor-only.
- The mobile arrival crop, the mobile villa rhythm, and the three evidence frames — the best work of this round.
- The grade, framing discipline and no-people rule across all 13 images.

**Round 4 preconditions:** (1) verify every finding above as fixed / regressed / open before scoring; (2) **capture protocol — complete a full scroll pass before the desktop full-page shot** (this round's `desktop-full.png` was invalid below y ≈ 8700 because the `Reveal` observers had not fired); (3) re-run the R3-01 seam probe — drive to `p = 0.30 / 0.45 / 0.60 / 0.75` at 1440 and 390, sample the band's top-edge pixel against the section above, and require 0 % at all eight samples (the harness script and this round's baseline numbers are in §8); (4) re-run the throttled LCP trace; (5) a fresh critic — no agent validates its own fix (§16).

**Round 4 is the last scored round** (quality-gate §4, max 4). If it is not a PASS, the site ships with this scorecard attached and the gap stated honestly.

---

## 7. §21 polish sweep — not yet applicable

§21's definition-of-done list is not run as a sweep until the round returns PASS. For the record, against its fourteen clauses the site currently satisfies 1, 2, 3, 4, 6, 8, 10, 11, 12 and 14; it does not yet satisfy 5 (motion feels intentional and physical — R3-01), 7 (desktop and mobile independently polished — R3-05, R3-06, R1-18), or 13 (critics can no longer identify a major weakness — two MAJORs stand). Clause 9 (performance under realistic conditions) moved from unmet to met this round on the measured payload reduction.

## 8. Capture index

`_workspace/10_gauntlet/round-3-captures/` — all nine read as images.

| File | What it establishes |
|---|---|
| `mobile-hero.png` | **R1-05 fixed** — portrait canoe frame, horizon low, boat above the headline. The round's best addition |
| `desktop-hero.png` | Composed, but the least material frame in the set (R3-05) |
| `landscape-phone-hero.png` (844×390) | R1-01 stays fixed — headline clear of the header, CTA above the fold, short-viewport type scale holding |
| `turn-dusk.png` | **The round's key frame** — a true gradient turn (R2-01 answered) *and* a measured Δ44 top-edge seam at y=406 (R3-01) |
| `turn-night.png` | Seamless — because this frame sits inside the ~5 % window where both band edges are solid; also shows the Δ68 nav rectangle at y=64 (R3-02) |
| `table-nav-dark.png` | **R1-04 substantially answered** — dark nav over the dark chapter; the site's best single composition, carrying a Δ68 header rectangle |
| `mobile-full.png` | Valid end-to-end. R1-06 fixed (villa rhythm), R1-09 fixed (house notes), R1-17 fixed (dark date field) |
| `tablet-full.png` | No horizontal scroll, layout holds at 768 |
| `desktop-full.png` | Valid to y ≈ 8700; **invalid below** (Reveal observers had not fired — capture artifact, see §0) |

**Judge's own live probe** — `round-3-captures/seam-probe/`, generated against the running build at `:3777`:

| File | Scroll position | Band top-edge step |
|---|---|---|
| `d-p03.png` | 1440, `p = 0.30`, band top y=538 | **0 %** — inside the ~5 % window where both edges are solid |
| `d-p045.png` | 1440, `p = 0.45`, band top y=357 | **18.0 %** |
| `d-p06.png` | 1440, `p = 0.60`, band top y=176 | **51.6 %** — `rgb(241,238,230)` → `rgb(141,150,140)`. **The round's decisive frame** |
| `m-p06.png` | 390, `p = 0.60`, band top y=226 | **51.8 %** |
| `m-p075.png` | 390, `p = 0.75`, band top y=72 | **85.0 %** — eight pixels below the header |
| `seam-probe.js` | — | The Playwright harness. Re-run it in round 4; the acceptance bar is 0 % at all eight samples |

Pixel measurements on the supplied captures were taken at the 85 % width column, 2 px stride, Δ > 6 threshold. The geometric model derived from `TurnBand.tsx` was cross-checked against the supplied `turn-dusk.png` (agreeing to 0.4 %) and then confirmed directly by the live probe above.
