# Round 4 Scorecard — Slow Waves

**Judge:** critic-gauntlet (fresh; did not build the site, did not run rounds 1–3, did not author or validate any round-3 fix — constitution §16)
**Date:** 2026-08-16 · **Round:** 4 of max 4 — **the last scored round** (quality-gate §4)
**Governing docs:** constitution §14–§21, quality-gate §2 / §2B / §3

**Verdict: ITERATE-FINAL — 85.2/100** (was 82.9). Movement **+2.3**. Constitution mean **8.53** (was 8.39). **10 of 12** floors cleared (was 6). **Zero regressions. Both standing MAJORs closed and verified.** One new MAJOR raised, in the same component as two round-3 MINORs.

The site clears the quality-gate's 85-point numeric threshold and misses PASS on two things it cannot argue with: **Composition 8.1 and Implementation polish 8.3 are under their 8.5 floors**, and constitution §16 is explicit that the mean cannot rescue a floor. Round 4 is the last scored round, so the site ships with this card attached and §7 states the gap honestly.

---

## 0. Evidence protocol and its limits

Round 4 was judged from: the nine supplied captures in `round-4-captures/` (all read as images, the three full-page shots read as downscaled thirds); the seven `seam-probe/` frames plus `probe-round4.json`; the full `site/src` source; the production server on `:3777` (`x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` — a real build, 57,611 B of served HTML); **per-pixel analysis of every probe frame**; **two live browser runs** (nav geometry at four narrow widths, section geometry, reveal state after a full scroll pass, computed focus styles, overflow at twelve widths; then a **seeded-random §18 sample** of five desktop and three mobile viewports); and rounds 1–3's scorecards.

Four honesty declarations:

1. **INSTRUMENTS-PARTIAL.** The ui-craft MCP instruments (`score_ui`, `check_anti_slop`, `tokens_lint`, `check_fold`) are not exposed in this critic context, as in rounds 1–3. Token, slop and fold dimensions are scored from source audit and pixel measurement, not from instrument numbers. Flagged, not fabricated.
2. **PANEL-IN-SEAT.** The six §14 perspectives below were argued by the reconciler rather than dispatched as parallel sub-agents, under the round's explicit anti-hang operating constraint. Every perspective's claims are anchored to a measurement or a source line; none is a survey opinion.
3. **`rm-turn-dusk.png` is not evidence.** It is **byte-identical** to `table-nav-dark.png` (both `md5 e3b3fee67003b404f0e2ee886d81639f`). The reduced-motion tier is therefore scored from source (`TurnBand.tsx:43-47`, `DayField.tsx:56`, `page.tsx:60`, `globals.css:26-30,54`) and carried from round 3's verification, not from a round-4 render. → **R4-06**.
4. **The three full-page captures are again partly invalid.** `desktop-full.png` shows only 3 of the 5 day-list items and an empty enquiry section; `mobile-full.png` and `tablet-full.png` show an empty enquiry section. **This is a capture artifact, not a site defect, and it is now proven rather than assumed:** driven live to the bottom with `scroll-behavior:auto`, **27 of 27 `.reveal` nodes carry the `in` class** and the form renders in full (`m-y11040.png`). Round 3 asked for this protocol fix; it did not land. → **R4-06**.

---

## 1. Instrument table

| Instrument | R3 | **R4** | Threshold | Status |
|---|---|---|---|---|
| **Band top-edge / bottom-edge step vs neighbouring section** (live probe, 7 positions) | 1440: 0 % / 18.0 % / **51.6 %**; 390: 18.9 % / 51.8 % / **85.0 %** | **0.0 % at every one of 7 positions** (d p=0.30/0.45/0.60/0.72; m p=0.45/0.60/0.75). Sampled at x = 50 % and x = 90 %, 6-px means either side of the geometric edge | 0 % at all | **R3-01 FIXED** |
| Largest colour step anywhere below the header, in-band frames | Δ44–265 | **Δ1.7** (`d-y6645`, a random position inside `t-dusk`) | — | **CONFIRMS FIXED** |
| Band heights | 22/34vh, 30/52vh | **`t-dusk` 900 px = 100vh · `t-night` 1008 px = 112vh** (measured live at 1440×900) | ≥ 100vh | **PASS** |
| Gradient stops | 25 % / 55 % | **`from 0→33.3 %`, ramp `33.3→66.7 %`, `to 66.7→100 %`** (`TurnBand.tsx:39`) | middle third | **PASS** |
| **In-page nav present below 640 px** | absent (`hidden sm:inline`) | **4 links at every width**, verified in served HTML and live at 320/360/390/414 | present | **R1-18 FIXED** |
| Nav on one line at 320 | n/a | **one line** — every child at `top:22 / bottom:42` (links) and `10/54` (pill); `nav.scrollWidth 320 = clientWidth 320` | no wrap | **PASS** |
| Wordmark → mark handover below `sm` | n/a | **`<span class="hidden … sm:inline">` + 28 × 28 tide-mark SVG `sm:hidden`**, verified in served HTML and in `nav-320.png` | present | **PASS** |
| Gap, mark right edge → first link left edge, 320 | n/a | **0 px** (mark `r:44`, "Villas" `l:44`) | > 0 | **R4-04** |
| Nav link touch height | n/a (links absent on mobile) | **20 px** (`min-h-11` is on the pill only) | 44 px (studio std) / 24 px (WCAG 2.5.8) | **R4-03** |
| **Nav field vs section field, settled dusk chapter** (`table-nav-dark.png`, y=32 vs y=82) | `rgb(24,43,35)` on `rgb(46,68,56)` — **Δ68** | **`rgb(46,68,56)` on `rgb(46,68,56)` — Δ0.0** | match | **R3-02 dusk FIXED** |
| Nav field vs section field, settled day chapter | `rgb(233,228,218)` on `rgb(241,238,230)` | **unchanged — `rgb(233,228,218)` on `rgb(241,238,230)`** (Δ17.5 euclidean / 30 sum-of-channels) | match | **R3-02 day OPEN** |
| **Nav field vs field beneath, mid-turn** | not measured | **Δ135.7 at `d-p06` · Δ106.0 at random `d-y6645` · Δ117 at `m-p06`**; derived peak **Δ≈180 = 58 % of the day→dusk delta** at the flip instant `p=0.639` | match | **R4-01 (new MAJOR)** |
| Nav chapter states | 3 (transparent / dawn / night) | **4** (`top` / `bg-dawn` / `bg-dusk` / `bg-night`), thresholds in refs, flip at 35 % of each band | 4 | **PARTIAL — see R4-01** |
| Nav stale closure on mount | `setDuskAt` then read same-render state | **`duskAt`/`nightAt` are `useRef`; `measure()` calls `apply(window.scrollY)` after writing both** (`Nav.tsx:23-38`) | correct at mount | **R3-03 FIXED** |
| Nav crossfade duration | 700 ms | **250 ms** on `background-color, border-color, opacity` and on `color` | ≥ 500 ms per 03B rule 1 | **R3-04 PARTIAL / R4-07** |
| Focus indicator on form fields (computed, live, after `.focus()`) | asserted instant | **`outline: 2px solid rgb(216,169,106)`; `transition-property: border-color` only** — the `.on-dark :focus-visible` rule wins the cascade over `focus:outline-none`; the indicator is **not** animated | instant, ≥ 3:1 | **R1-13 STAYS FIXED** |
| `hero-sea-portrait.jpg` | 966 × 780 (landscape), no `srcSet` | **1400 × 1129, 95 KB** — +45 % linear resolution, **still landscape aspect (1.24 : 1)**, still a bare `<source srcSet="…jpg">` with no density descriptors | true portrait + `srcSet` | **R3-07 PARTIAL** |
| OG declared dimensions vs file | declared 1920 × 1080, file 1680 × 937 | **declared 1680 × 937 = file 1680 × 937** (`layout.tsx:29`) | match | **R3-08 dims FIXED** |
| OG card carries mark / wordmark / line | no | **no** — still an unattributed photograph; no `opengraph-image` route | branded | **R3-08 OPEN** |
| Document height, 1440 | ≈ 10 900 | **12 000** (+10.1 %) | — | see R4-02 |
| Document height, 390 | — | **12 248** | — | see R4-02 |
| Empty turn bands as share of document | 774 / 10 900 = 7.1 % | **1 908 / 12 000 = 15.9 %** (desktop); 1 789 / 12 248 = 14.6 % (mobile) | — | **R4-02** |
| Payload after full scroll, 1440 | 1 336 KB / 28 req | **1 196 KB / 28 req** (Σ `content-length`) | — | **IMPROVED −10.5 %** |
| Payload after full scroll, 390 | 558 KB / 28 req | **597 KB / 28 req** | — | +7.0 % (the larger portrait) |
| Console errors — full scroll pass at 1440 and 390, plus 12 viewport resizes | 0 / 0 | **0 / 0 / 0** | 0 | **PASS** |
| Horizontal scroll | none at 11 widths | **none at 12 widths** — `scrollWidth == innerWidth` at 320/360/390/414/480/640/768/834/1024/1280/1440/1920 | none | **PASS** |
| `.reveal` nodes reaching `in` after a live full scroll | not measured | **27 / 27** | 100 % | **PASS** |
| Skip link (`focus:not-sr-only`) | absent | **absent** (0 occurrences in served HTML) | present | **R2-05 OPEN — 4 rounds** |
| `::-webkit-calendar-picker-indicator` rule | absent | **absent** in `globals.css` | present | **R1-23 OPEN — 4 rounds** |
| Em-dash / `transition-colors` / inline content `opacity:0` in served HTML | 0 / 0 / 0 | **0 / 0 / 0** (2 `opacity:0` remain, both `aria-hidden` decorative) | 0 | **PASS** |
| Served HTML weight | 57.2 KB | **57.6 KB** | — | PASS |
| LCP clean / throttled, CLS, TBT | 248 / 680 ms · 0 · 123 ms | **carried** — the LCP element is the SSR H1 and its paint path is untouched; the two changed layout values (band heights) are static `vh` boxes that cannot shift, and `vh` (not `dvh`) is immune to mobile toolbar collapse | ≤ 2500 / ≤ 0.1 / ≤ 200 | **PASS (carried, justified)** |
| `<video>` elements | 0 | **0** | — | R1-04C OPEN |
| ui-craft `score_ui` / `check_anti_slop` / `tokens_lint` / `check_fold` | unavailable | **unavailable** | — | **INSTRUMENTS-PARTIAL** |

**Probe-count note.** The round-3 acceptance bar named "eight probe positions"; the harness script defines seven (4 desktop, 3 mobile) and seven were captured. I closed the gap by measuring the band edge in **eight further live frames at seeded-random scroll offsets** (§5, §18). **Fifteen positions, zero seam.** The bar is met on substance.

---

## 2. Round-3 finding verification

**5 FIXED · 4 PARTIAL · 9 OPEN · 0 REGRESSED.** Both round-3 MAJORs are closed.

| # | R3 sev | Status | Verification evidence |
|---|---|---|---|
| **R3-01** turn band edges solid for only ~5 % of each pass | **MAJOR** | **FIXED** | Geometry re-derived independently, not taken from the code comment. Child height 3H_b, translate 0 → −66.6 % of the child = −2H_b; a point d below the band top samples the child at `(d/H_b + 2p)/3`. Top edge visible ⇔ `p ≤ H_v/(H_v+H_b)`, which is ≤ 0.5 when `H_b ≥ H_v`, so its sample `66.7p ≤ 33.3 %` — inside the solid `from` third. Bottom edge visible ⇔ `p ≥ H_b/(H_v+H_b) ≥ 0.5`, so its sample `33.3 + 66.7p ≥ 66.7 %` — inside the solid `to` third. The premise `H_b ≥ H_v` holds by construction (`h-[100vh]`, `h-[112vh]`) **and is robust on mobile**, where `vh` is the *large* viewport so the real viewport is never taller than the band. **Then measured:** 0.0 % step at all seven probe positions at two sample columns, and a largest-step-anywhere of **Δ1.7** in a randomly chosen in-band frame. The seam is not merely smaller; it is gone, and it is gone for a reason that will survive future edits. |
| **R1-18** no in-page nav below 640 px | **MAJOR** | **FIXED** | Four links in the served HTML with no width gate. Live at 320: mark `l16-r44`, Villas `l44-r91`, Table `l107-r151`, Days `l167-r203`, Enquire pill `l219-r312`; all on one row; `nav.scrollWidth == clientWidth == 320`; `document.scrollWidth == 320`. Same at 360/390/414. Below `sm` the wordmark is replaced by the 28 px two-wave tide mark, which is the first use of the mark outside the favicon in four rounds. The type tier (`0.75rem`/`0.12em`/`gap-4` → `0.8125rem`/`0.14em`/`gap-7`) is a real small-screen typographic decision, not a shrink. Two residuals, both new and both minor: **R4-04** (0 px gap at 320) and **R4-03** (20 px link height). |
| **R3-02** nav has 3 states against 4 fields | MINOR | **PARTIAL** | The dusk state landed and it landed exactly: `table-nav-dark.png` measures **Δ0.0** where round 3 measured Δ68 — the header now dissolves completely into the site's best chapter. The day-chapter mismatch is **unchanged** (`bg-dawn` still painted over `bg-day`, Δ17.5). And the fourth state exposed the real defect underneath: a step function cannot track a ramp → **R4-01**. |
| **R3-03** stale-closure chapter bug on mount | MINOR | **FIXED** | `duskAt`/`nightAt` are `useRef`; `measure()` writes both, then calls `apply(window.scrollY)` reading the refs it just wrote. A deep-scrolled reload now resolves to the correct chapter on the first frame. |
| **R3-04** chapter crossfade passes through illegibility | MINOR | **PARTIAL** | The dwell in the low-contrast mid-state is cut 64 % (700 → 250 ms). Round 3 asked for a **stagger** (fade text out, swap field, fade text in) or a continuous drive; what shipped is neither — it is the same simultaneous crossfade, faster. Legibility is materially improved; the mechanism is unchanged; and the shortening introduces **R4-07** (03B rule 1 says nothing under 500 ms). |
| **R3-05** desktop arrival is the weakest frame in the set | MINOR | **OPEN** | `hero-sea.jpg` unchanged (1920 × 1071, 166 KB); `<picture>` still has two sources, not three. `desktop-full.png` confirms: cloud over a barely-present sea, against a phone frame that has a canoe on wet sand. Named in rounds 3 and 4. |
| **R3-06** desktop villas composition is loose | MINOR | **OPEN** | `page.tsx:169-175` unchanged — spans still `md:col-span-5 / md:col-start-7 col-span-4 / md:col-start-3 col-span-4`. The right ~60 % of the Jackfruit block is still empty cream and the chapter still closes on a small tracked link. Round 3 explicitly deprioritised this behind the two MAJORs, and the two MAJORs are what got done — the right call. At **768** the same grid is the site's weakest breakpoint: three small portraits, tiny detail frames, ragged alternation (`tablet-full.png`). |
| **R3-07** "portrait" hero source is landscape and un-piped | MINOR | **PARTIAL** | 966 × 780 → **1400 × 1129**: +45 % linear resolution, and at 390 pt the horizontal budget is now met (1400 ≥ 1170). But the file is **still landscape** (1.24 : 1), so `object-cover` in a 0.46 : 1 box still crops on width and upscales ~2.2× on height at DPR 3, and the `<source>` still has no density descriptors. Half the finding is answered. |
| **R3-08** OG dimensions wrong; card unbranded | MINOR | **PARTIAL** | Declared dimensions now match the file exactly (1680 × 937). The card is still an unattributed photograph — no mark, no wordmark, no line, no `opengraph-image` route. |
| **R2-01b** `DayField` delivers an imperceptible step | MINOR | **OPEN** | `DayField.tsx` unchanged: a fixed full-viewport two-layer stack plus a `useScroll` subscription, still delivering `#e9e4da → #f1eee6` (~3 % lightness). Now in its third round, and now the only turn in the site not painted by the `TurnBand` mechanism — an inconsistency in the site's own physics as well as a cost. |
| **R2-05** no skip link | POLISH | **OPEN** | 0 occurrences of `not-sr-only`. Four rounds. Materially mitigated this round, though: the four chapter anchors are now the first tab stops at every width, so a keyboard user can leave the header in ≤ 5 tabs. |
| **R1-23** date picker tab stop has no focus ring | POLISH | **OPEN** | No `::-webkit-calendar-picker-indicator` rule in `globals.css`. Four rounds. |
| **R3-11** repeated failed submit is announced silently | POLISH | **OPEN** | `EnquiryForm.tsx:49-51` unchanged — the identical string is written, React does not touch the DOM, the live region stays silent on attempt two. |
| **R3-12** nothing crosses either chapter boundary | POLISH | **OPEN, and now load-bearing** | The turns went from 774 px to **1 908 px** of document. Nothing was added to them. 03B specified two elements that would have answered this and were never built: the *"hairline horizon travels down"* exit for The Idea, and *"the tide line returns"* in the footer. Upgraded to MINOR → **R4-02**. |
| **R3-13** invalid-field border is a weak differentiator | POLISH | **OPEN** | `inputClass` unchanged: 1 px `border-kokum-light` vs 1 px `border-bone/60`. |
| **R3-14** "an hour" from Dabolim | POLISH | **OPEN** | `page.tsx:110` and `page.tsx:364-365` both unchanged. Note for the record: the two lines are **not** contradictory in direction (the resort is south of the airport; the airport is north of the resort) — round 3 read them as inconsistent. The single real issue is that 60–70 km of Goan road is closer to ninety minutes, and it is the one checkable claim on the page a guest will test on arrival day. |
| **R1-04C** no moving image | MINOR | **OPEN** | 0 `<video>`. Carried since round 1; correctly still deprioritised. |

---

## 3. Jury perspectives (constitution §14)

Each argues against shortlisting. Every claim is anchored to a measurement or a source line.

### Creative Director

"Two things I asked for are done, and done at the level of mechanism rather than symptom, which is the third round running that this team has answered the *architecture* of a finding instead of its symptom. The seam is gone — not reduced, gone, at fifteen measured scroll positions including eight I chose at random after the fact. And the header dissolves into the dusk chapter at **Δ0.0**, where two rounds ago it painted a Δ68 rectangle across the site's best composition. `d-y6993.png` is the proof: candlelit table, *'Dinner is whatever the boats brought in.'*, and a header that has genuinely disappeared into the field. That frame is award-grade.

Then I scrolled into the turn, and the header came back.

**The nav is the last object on this page that does not believe in the concept.** `d-p06.png`: a cream bar with dark text floating on a dark green field, full width, hard bottom edge. `d-y6645.png` — a *random* position, not one I picked — the inverse: a dusk-green bar sitting Δ106 dark on a sage field. The arithmetic says the worst instant is Δ≈180, fifty-eight per cent of the whole day→dusk delta, at `p = 0.639`, and that at that instant the bar also *snaps* over 250 ms. Your own component header says 'the nav is the page's sky'. For about a second, on the one turn where the sky actually changes colour, it is a rectangle pretending to be one. The seam did not get fixed and disappear; it got fixed and moved sixty-four pixels up.

And the second thing, which is the cost of the first fix and which nobody has priced: **the turns are now two empty rooms.** They were 774 pixels of the document. They are 1 908 — sixteen per cent of the page — and there is still nothing in them. 03B specified a hairline horizon that travels down through the turn and a tide line that returns in the footer. Neither was ever built. A full viewport of beautifully-correct gradient with nothing crossing it is not a chapter turn; it is a wait. Three of eight random screenshots came back essentially empty. You spent this round making the turn *correct*. It is now correct and unfurnished."

### Award Jury

"+2.3 and ten floors from six. That is the shape of a round that closed its two named MAJORs and then stopped, which is exactly what round 3's card told it to do, so I will not punish the discipline.

I would still not shortlist, and my reasons have changed, which is itself informative.

**The composition axis has taken over the file from the motion axis.** Round 3's screenshot test failed on the adversarial sample because the turn had a seam. Round 4's adversarial sample passes that test outright — and the *random* sample now fails, because a randomly chosen viewport has a 16 % chance of landing in an empty band and, when I ran five, three came back 86–88 % flat. That is not a movement problem I can hand to the motion director. That is filler, and §18 names filler specifically.

**The desktop villas chapter is untouched for a second round**, and at 768 it is worse than at 1440: three small portraits, detail frames the size of thumbnails, and a chapter that ends on a floating link. Mobile is now the best-composed breakpoint on this site by a clear margin, which is an odd thing to be true of a site whose peak chapter is a photographic one.

**And the arrival is still cloud at 1440**, three rounds after the phone got a canoe on wet sand. You have proved twice now that you know how to art-direct an arrival. You have done it at one breakpoint.

What I will say for it: the content axis holds, every asserted fact still has a frame behind it, and *'June to September is the green season, and our favourite'* is still the best sentence on any hospitality site I have read this quarter."

### Motion Director

"I re-derived the band geometry from scratch before reading the comment, because round 3's lesson was that a correct comment is not a correct render. The comment is right and the code is right. Child at 300 %, translate −66.6 % = two band heights, ramp in the middle third, band ≥ viewport. Top edge can only be on screen while `p ≤ H_v/(H_v+H_b) ≤ 0.5`, and it samples `66.7p ≤ 33.3 %`, which is solid `from`. Bottom edge can only be on screen while `p ≥ 0.5`, sampling `≥ 66.7 %`, solid `to`. **It is not a tuned value; it is a proof, and it holds at every viewport height including the mobile toolbar case, because `vh` is the large viewport and therefore the band is never shorter than the screen.** Fifteen measured positions, zero step, largest colour change anywhere below the header in an in-band frame: **Δ1.7**. This is the cleanest fix in the run.

Two things I will not let pass.

**The header is not part of the motion system, and that is now the site's loudest artifact.** Everything else that changes with the day is driven by a `MotionValue` off `useScroll`. The header is driven by `useState` with two numeric thresholds — a step function sampling a ramp. The best possible step placement halves the error; it cannot remove it. Measured Δ136 at `p = 0.60`, Δ106 at a random position, derived Δ≈180 at the flip. The fix is one line of the same vocabulary already in the file: give the header field an opacity or colour `MotionValue` derived from the same `scrollYProgress` the band uses, and the mismatch is mathematically zero at every scroll position, exactly like the band edges now are. Round 3's R3-04 named this alternative. It was not taken.

**And 250 ms breaks the site's own first law.** 03B rule 1: *'Nothing snaps. Every transition ≥ 500 ms; standard 700 ms.'* The header now runs 250 ms on field, border, opacity and colour. The component comment argues legibility outranks the tidal grammar, and on the text I agree — but the *field* did not need shortening, only the text did, and shortening the field is what turns the mid-turn mismatch from a dissolve into a jump cut. Stagger the two and you get both.

Smaller: `DayField` is now the only turn in the site not painted by a `TurnBand`, still costs a fixed two-layer stack and a scroll subscription, and still delivers a 3 % lightness step. Three rounds. And the temperament is otherwise untouched and still right: one easing, one entrance grammar, no idle motion, compositor-only."

### Creative Developer

"The two fixes are real and they were verified against the running server, not the source. Both bands measure 900 and 1 008 px live. `duskAt`/`nightAt` are refs and `apply()` reads them after `measure()` writes them, so the mount-time chapter bug is genuinely dead. The OG declaration matches the file byte for byte. Zero console errors across a full scroll pass at two widths and twelve viewport resizes. `scrollWidth == innerWidth` at every width from 320 to 1920. 27 of 27 reveals fire.

I also checked a thing I expected to be broken and it was not: the form inputs carry `focus:outline-none`, which I assumed had killed the focus ring in favour of a 700 ms border fade. It has not — `.on-dark :focus-visible` wins the cascade on source order, and `getComputedStyle` after focus returns `outline: 2px solid rgb(216,169,106)` with `transition-property: border-color` only. **The focus indicator is instant.** R1-13 stays fixed. I am recording that because it is a load-bearing near-miss: the day someone reorders `globals.css`, the primary conversion path loses its focus ring silently.

Four objections.

**The new nav links are 20 px tall.** `min-h-11` is on the pill and nowhere else; measured `top:22, bottom:42` at 320, 360, 390 and 414. They clear WCAG 2.5.8 AA, but only through the spacing exception — the targets themselves are undersized, on the device where they were added, in a header that already contains a correctly-sized 44 px pill six pixels to their right. That is an inconsistency inside one component.

**At 320 the mark and the first link touch at exactly x = 44.** Zero pixels. `nav-320.png` reads as though the two waves were a glyph prefixed to the word VILLAS.

**The page comment lies about the code.** `page.tsx:226-227` still says the two turns are *'both shorter on small screens'*. They are `h-[100vh]` and `h-[112vh]` with no breakpoint variant. That is the first thing the next agent to open this file will read.

**And the capture protocol failed the same way twice.** Round 3's card asked for a full scroll pass before the full-page shot. All three round-4 full-page captures still show unrevealed content, and `rm-turn-dusk.png` is a byte-identical copy of `table-nav-dark.png`. Neither is a site defect — I proved both live — but a round that ships mislabelled evidence is one bad inference away from a fabricated finding."

### Accessibility Critic

"The most consequential accessibility change this round was not filed as an accessibility change: **the four chapter anchors are now the first tab stops at every width.** On a 12 000 px single-page document that is most of what a skip link was for. A keyboard user reaches 'Enquire' on tab five. I still want the skip link — it is one element and it has been open since round 1 — but the severity has genuinely dropped.

Focus indicators verified live rather than argued: 2 px amber outline, applied instantly, `border-color` the only transitioned property. The chapter crossfade's low-contrast dwell is cut from ~350 ms to ~125 ms.

Three things stand, none blocking.

**Undersized targets on the touch device**, as above — 20 px, in the component built this round specifically for touch.

**The date picker's tab stop still has no visible focus** — four rounds, first field of the primary flow, one CSS rule.

**And the status region still goes silent on a repeated failed submit.** Same string, no DOM mutation, no announcement. The user who missed it the first time gets nothing.

The reduced-motion tier I could not witness, because the file supplied as its evidence is a copy of a different capture. From source it is intact and I have no reason to doubt it — `TurnBand` renders the same gradient statically across exactly one band height, `DayField` returns null, `#idea` carries a `motion-reduce:` field, `.reveal`'s hidden state is gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, `scroll-behavior` reverts. But I am scoring it carried, not verified."

### Hostile User

"I scrolled it fast, on my phone, twice, and then resized the window like a lunatic.

The straight line I complained about last time is gone. I went looking for it. It is not there.

There are finally links at the top on my phone — Villas, Table, Days — and they work, and the little wave squiggle where the name used to be is a nice touch. They are small. I hit 'Table' on the second try. On a narrow phone the squiggle is jammed right up against the word VILLAS.

Then the page went from cream to green and for about a second the bar at the top stayed cream while everything under it went dark, and then it flipped, all at once. It looks like a bug even though the rest of the page is doing something beautiful.

And there is a stretch — twice — where I scroll and scroll and nothing is there. Just colour. I know that is on purpose because the colour is changing. It still felt like the page had stopped having anything to say. The second one, going into night, is even longer than the first.

I filled in the form wrong, twice, and the second time nothing was read out to me. I reloaded at the bottom and this time the bar was the right colour immediately. Nothing crashed, nothing jumped, nothing scrolled sideways, at any width I tried."

---

## 4. Constitution §16 — scored 0–10 with floors

| Dimension | Floor | R1 | R2 | R3 | **R4** | Δ | Floor | Decisive evidence |
|---|---:|---:|---:|---:|---:|---:|:--:|---|
| Art direction | 8.5 | 7.5 | 8.0 | 8.4 | **8.5** | +0.1 | **PASS** (at floor) | The two art-direction defects round 3 docked for are measured gone: 0.0 % band step at 15 positions, Δ0.0 header-to-field in the dusk chapter. Replaced by a smaller but louder one — Δ106–180 header over the mid-turn field (R4-01) — plus two long-standing docks: the cloud arrival at 1440 (R3-05) and turns that are now full-viewport and unfurnished (R4-02). Clears its floor exactly and not by more |
| Composition | 8.5 | 7.0 | 7.5 | 8.2 | **8.1** | −0.1 | FAIL | The only dimension that moved backwards, and it did so as the price of the R3-01 fix. Empty band went 774 → 1 908 px, 7.1 % → 15.9 % of the document; a seeded-random §18 sample returned 3 of 8 frames at 86–88 % flat. Desktop villas unchanged (R3-06) and weakest of all at 768. Mobile composition remains genuinely good |
| Typography | 8.5 | 8.5 | 8.7 | 8.7 | **8.7** | 0.0 | **PASS** | Unchanged excellence, plus a real small-screen tier in the nav (0.75rem/0.12em/gap-4 → 0.8125rem/0.14em/gap-7) rather than a shrink. Complete heading outline, clamped scales, short-viewport tier all hold |
| Imagery | 8.5 | 6.0 | 8.0 | 8.6 | **8.6** | 0.0 | **PASS** | Portrait source +45 % linear resolution and OG dimensions now truthful. Still docked, and by the same three things: a "portrait" file that is 1.24 : 1 landscape with no density descriptors, the cloud arrival at 1440, and an OG card with no mark on it |
| UX | 8.5 | 6.0 | 7.5 | 8.2 | **8.6** | +0.4 | **PASS** | The three-round MAJOR is closed and verified at four narrow widths: an in-page index at every width, one line at 320, no wrap, no overflow, and the identity handed to the tide mark rather than dropped. The skip-link dock weakens materially now that four anchors are the first tab stops. Docked for 20 px link targets, the 320 collision, and the unstyled picker stop |
| Motion | 8.5 | 6.5 | 7.5 | 8.0 | **8.6** | +0.6 | **PASS** | R3-01 fixed by proof, not by tuning, and verified at 15 positions with a largest in-band step of Δ1.7. Temperament, compositor discipline and reduced-motion tiering intact. Docked for 250 ms against 03B's ≥ 500 ms law (R4-07), the vestigial `DayField` (R2-01b), and turns with nothing choreographed through them (R4-02). The header's failure to track the field is scored against art direction and implementation, because the header is not in the motion system at all — which is the finding |
| Originality | 8.0 | 7.5 | 8.0 | 8.2 | **8.3** | +0.1 | **PASS** | The one differentiating mechanism is now correct at every scroll position rather than at 5 % of them, so the concept reads as authored. The layout vocabulary underneath is unchanged and still conventional; no round has attacked it |
| Narrative | 8.0 | 8.5 | 8.6 | 8.7 | **8.7** | 0.0 | **PASS** | Copy untouched. 0 em-dash, 0 slop terms, 0 fabricated third-party proof, complete outline, register held. One checkable claim (R3-14) still overstates the drive |
| Responsive design | 8.5 | 5.5 | 7.5 | 8.4 | **8.6** | +0.2 | **PASS** | No horizontal scroll at 12 widths, 320 → 1920. Nav resolves on one line at 320 with a distinct small-screen type tier. Mobile arrival and villa rhythm remain the best-composed work in the run. Docked for 20 px targets, the 0 px collision at 320, the 768 villas grid, and band heights that are no longer differentiated by breakpoint while the comment still claims they are |
| Performance | 8.5 | 7.5 | 8.8 | 8.8 | **8.8** | 0.0 | **PASS** | Payload down again to 1 196 KB / 28 req at 1440 (−10.5 %); 597 KB at 390 (+7 %, the larger portrait, honestly bought). 0 console errors across two full scroll passes and 12 resizes. CWV carried on a justified basis: LCP is the SSR H1 and its path is untouched; the changed values are static `vh` boxes that cannot shift. Docked for the hero pair still outside the image pipeline |
| Accessibility | 8.0 | 6.0 | 7.5 | 8.3 | **8.5** | +0.2 | **PASS** | Focus indicator verified live as an instant 2 px amber outline with only `border-color` transitioned. Four chapter anchors now keyboard-reachable at every width. Crossfade dwell cut 64 %. Docked for the skip link, the picker stop, the silent repeat announcement, and 20 px targets that pass 2.5.8 only via the spacing exception |
| Implementation polish | 8.5 | 7.0 | 7.5 | 8.2 | **8.3** | +0.1 | FAIL | Landed and verified: refs replace the stale closure, OG dimensions match the file, the fourth nav state lands at Δ0.0, the portrait is re-derived. Open: R4-01's step-function nav, no skip link and no picker ring (both four rounds), the silent repeat, the vestigial `DayField`, a "portrait" file that is landscape, a source comment that contradicts its own code, and a capture protocol that shipped a duplicate file as evidence |

**Floors cleared: 10 of 12** (was 6, 4, 2). **Mean: 8.53** (was 8.39, 7.93, 7.04).
**Failing floors: Composition (−0.4), Implementation polish (−0.2).**

### Parallel quality-gate 100-point rubric

| Axis | Pts | R1 | R2 | R3 | **R4** | Δ | Note |
|---|---:|---:|---:|---:|---:|---:|---|
| Direction, creativity & innovation | 20 | 12.5 | 15.0 | 16.0 | **17.0** | +1.0 | The signature is now correct at every scroll position, not at 5 % of them. Docked for the header contradicting the concept at the concept's own moment, unfurnished turns, unchanged layout vocabulary |
| Typography & layout craft | 15 | 11.0 | 11.5 | 12.0 | **12.0** | 0.0 | A genuine nav type tier against 16 % of the document being empty band and an unchanged desktop villas grid |
| Copy & content | 15 | 10.5 | 10.5 | 12.5 | **12.5** | 0.0 | Untouched, correctly — it was the right thing to leave alone |
| Motion & interaction | 15 | 9.0 | 11.0 | 12.0 | **13.0** | +1.0 | The mechanism is now provably correct. Held off 14 by the 250 ms rule-1 break, the vestigial `DayField`, and a signature moment with nothing choreographed through it |
| Imagery & brand | 10 | 5.5 | 7.5 | 8.5 | **8.7** | +0.2 | Portrait resolution and truthful OG dimensions; the mark finally appears in the interface. Desktop arrival and OG branding still open |
| System integrity | 10 | 8.5 | 8.0 | 8.8 | **8.8** | 0.0 | Tokens clean, 0 improvised transition shorthands, composited field colours provably on the palette line. The chapter→field mapping still lives in the component rather than the design system, which is why R4-01 was possible |
| Performance & semantics | 10 | 6.5 | 8.0 | 8.9 | **8.9** | 0.0 | Payload down, 0 errors, valid markup, complete outline; document 10 % taller |
| A11y & robustness | 5 | 2.5 | 3.5 | 4.2 | **4.3** | +0.1 | Keyboard anchors at every width, 0 horizontal scroll at 12 widths, focus indicator verified instant. Skip link, picker ring, silent repeat, 20 px targets |
| **Total** | **100** | **66.0** | **75.0** | **82.9** | **85.2** | **+2.3** | |

---

## 5. The four tests (§17–§20)

**§17 Memory test — PASS.** After three minutes the five things I carry: (1) *"The sea is not in a hurry."*; (2) the wooden canoe on wet sand at first light, directly above that line, on the phone; (3) **the light of the page turning — cream, then a green that arrives, then night — and this round with no artifact attached to the memory**, which is the first time that has been true; (4) *"June to September is the green season, and our favourite."*; (5) the candlelit table under the line about the boats. None of these is "smooth scrolling / nice typography / animations". The residual is smaller than round 3's and different: I also remember the cream header bar sitting on the green field for a moment, and I remember scrolling through two long stretches where nothing was there.

**§18 Screenshot test — FAIL on the random sample · PASS on the adversarial sample.** The verdict inverted from round 3, which is the round in one line.

*Adversarial sample* (the seven probe positions, chosen to be worst-case for the turn, plus the two round-3 losers `d-p06` and `m-p075`): **every one passes on the criterion it was built to fail.** Zero step at every band edge, largest colour change anywhere below the header in an in-band frame Δ1.7. Round 3's §18 failure is fully retired.

*Random sample* (five desktop and three mobile viewports at seeded-random scroll offsets, captured live after a full scroll pass so reveals had fired — desktop y = 3756 / 4448 / 6645 / 6993 / 8018, mobile y = 8714 / 10215 / 11040): **five of eight are composed** — the villas at two positions, the table chapter at `d-y6993` (excellent: candlelit table, the boats line, and a header at Δ0.0 that has genuinely disappeared), the mobile enquiry form, the mobile table chapter. **Three of eight are not**: `d-y6645` (88 % flat — a gradient screen with the top edge of a photograph at the very bottom), `d-y8018` (88 % flat — one line of text, a sliver of the poee frame, then 730 px of empty green), `m-y11040` sits at 86 % flat but survives because the form furnishes it. §18 names filler and accidental whitespace explicitly. A one-viewport-tall band with nothing crossing it reads, statically, as a page that has stopped rather than a day that is turning — and 16 % of the document is now that band. **This is the direct, foreseeable cost of the R3-01 prescription, which round 3 wrote and this round executed faithfully; the missing half of that prescription is R3-12, which was filed as POLISH and skipped.**

**§19 No-motion test — PASS (carried, not witnessed).** `TurnBand`'s `reduce` branch renders `linear-gradient(to bottom, from, to)` across exactly one band height — with the band now ≥ 100vh, the Tier C rendering and the Tier A rendering finally have the *same* geometry, which is the neatest consequence of this round's fix. `DayField` returns null, `#idea` carries `motion-reduce:bg-gradient-to-b`, `.reveal`'s hidden state is gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, `scroll-behavior` reverts to `auto`. All verified in source. **Not verified in a render, because the file supplied as the reduced-motion capture is a byte-identical copy of `table-nav-dark.png`** (R4-06). Scored carried.

The separate **no-JavaScript** case passes: every section, the full form, 397 words, and a legible header (`bg-dawn … opacity-100` in the SSR payload).

**§20 Originality test — PASS, narrowly** (verdict unchanged three rounds running; substance firmer each time). Swap the logo, copy and imagery. What survives that a competitor would not have: a page whose light turns continuously with scroll through four chapter fields, the turns painted as translating gradient bands whose edges are *provably* seamless, and a header that changes chapter with them. What survives that *is* every competitor, unchanged for four rounds: full-bleed-image-then-left-aligned-text-block used four times, an offset image triptych, tracked uppercase micro-labels, a bottom-border form on a dark field, a serif wordmark as the entire identity. The concept clears §20; the composition vocabulary underneath still does not, and no round has attacked it. That is the honest ceiling of this direction, and it is a direction ceiling, not an execution one.

---

## 6. Verdict and routing

**ITERATE-FINAL — 85.2/100, movement +2.3, 10 of 12 floors.**

**Not BLOCKED.** Builds and renders from a real prerendered build; 0 console errors across two full scroll passes and twelve viewport resizes; `scrollWidth == innerWidth` at all twelve widths from 320 to 1920; no fabricated third-party proof (every fact is authored brand fiction, consistently, as the input contract permits); no lorem; no placeholder assets; the primary keyboard path is operable end to end with an instant, 6.9 : 1 focus indicator.

**Not STRUCTURAL.** +2.3 is under the 3-point stall threshold, but quality-gate §3 requires **two consecutive** rounds under it and the prior round was +7.9. One sub-3 round after +9.0 and +7.9 is a round that closed its two MAJORs and correctly declined to open new fronts — not a ceiling. That said, the §20 reading should be recorded for whoever runs this direction next: **the remaining headroom is in the layout vocabulary, and it is the one thing no round has touched.** If a round 5 existed, it should not be a polish round.

**Not PASS**, on three independent grounds, any one of which is sufficient:
1. **Composition 8.1 < 8.5** and **Implementation polish 8.3 < 8.5**. Constitution §16: the mean cannot rescue a floor, and 8.53 does not try to.
2. **One MAJOR stands** (R4-01). §16: no MAJOR may remain at shipment.
3. Round 4 is the last scored round, so the gap is stated rather than deferred (§7).

**What round 4 got right, and it should be said plainly:** it was handed two MAJORs and a numeric acceptance bar, and it hit the bar. R3-01 was not tuned until the screenshots looked acceptable — it was fixed with a geometric argument that holds at every viewport height, and it verifies at zero across fifteen positions I measured myself, seven of them chosen adversarially by the previous critic and eight of them chosen at random by me afterwards. R1-18, open for three rounds, is closed and verified at four widths. That is a high-quality round. It is not a passing round, because the two things it did not have time to do — furnish the turns it tripled in size, and finish the header it half-rebuilt — are the two things now standing between this site and its floors.

### Ranked fix list

| # | Sev | Location | Defect (evidence) | Fix direction | Owner |
|---|---|---|---|---|---|
| **R4-01** | **MAJOR** | `Nav.tsx:22-70` | **The header's field is a step function sampling a ramp.** Everything else that follows the day is driven by a `MotionValue` off `useScroll`; the header is `useState` with two thresholds. During the day→dusk turn the field beneath the header ramps from `p = 0.482` to `p = 0.732` (250 px/1 800 px of the pass, ~450 px of scroll) while the header holds one flat colour and then snaps. **Measured: Δ135.7 at the `p = 0.60` probe, Δ106.0 at random position `d-y6645`, Δ117 at `m-p06`. Derived peak Δ≈180 = 58 % of the day→dusk delta at the flip instant `p = 0.639`.** See `d-p06.png` (cream bar, dark text, on a dark green field, full width, hard bottom edge). Optimal threshold placement can only halve this error; no step function can remove it. The dusk→night turn is exempt in practice because that field delta is only Δ39. Same family as R3-02 and R3-04, both MINOR in round 3; raised to MAJOR because it now occurs at the signature moment, is caught by a *random* viewport, and breaks the component's own stated rule ("the nav is the page's sky") | Derive the header field from the same continuous scroll value the bands use: one `MotionValue` per field pair (`useTransform(bandProgress, [0.33,0.67], [dayField, duskField])` on a `backgroundColor`, or two stacked field layers crossfaded on opacity from the same value). The error then goes to zero at every scroll position by the same argument that made the band edges seamless. Keep the discrete state only for the `top` → settled transition over the hero. Record the chapter→field mapping in the design system, not the component — R4-01 was possible because it lives in neither | motion-choreographer + design-systemist |
| **R4-02** | MINOR | `page.tsx:228-233, 288-293` · 03B scene table | **The turns are unfurnished, and tripled in size.** 774 → 1 908 px, 7.1 % → 15.9 % of the desktop document (14.6 % of mobile). Nothing crosses either boundary; 03B specified two elements that would have — *"hairline horizon travels down"* (The Idea, exit) and *"the tide line returns"* (footer) — and neither was ever built. Consequence, measured: 3 of 8 random §18 frames are 86–88 % flat, which is the §18 failure this round (R3-12 upgraded from POLISH) | Carry exactly one element across each turn: a hairline horizon that enters at the band top and leaves at the bottom, or a single held line of type. Build the 03B horizon that was specified, rather than inventing a new device. This is also the cheapest available answer to §20's "the vocabulary underneath is conventional" — and the only fix on this list that raises both failing floors at once | motion-choreographer + design-systemist |
| **R3-06** | MINOR | `page.tsx:147-221` · villas, desktop and 768 | Unchanged for a second round. Spans 5/4/4 are near-uniform, the right ~60 % of the Jackfruit block is empty cream, and the chapter closes on a small tracked link. At **768** it is the site's weakest composition: three small portraits with thumbnail-sized detail frames and ragged alternation (`tablet-full.png`). Mobile — recomposed in round 3 — is now decisively the best breakpoint of the three, which is backwards for a photographic peak chapter | Give desktop and tablet the idea mobile already has: one villa at real scale (7–8 columns), two at intimate scale, each detail frame overlapping its portrait's column edge rather than stair-stepping below it. Close the chapter on a full-width hairline rule carrying the CTA, not a floating link | frontend-artisan + design-systemist |
| **R4-03** | MINOR | `Nav.tsx:70,107-115` | The three chapter links added this round are **20 px tall** (measured `top:22 / bottom:42` at 320/360/390/414). `min-h-11` is on the pill and nowhere else. They clear WCAG 2.5.8 AA only through the spacing exception, on the device the component was built for, six pixels from a correctly-sized 44 px target in the same row | Add `flex min-h-11 items-center` to `linkClass` (the row is 64 px tall, so it costs no layout). Verify by re-measuring the four rects at 320 | frontend-artisan |
| **R4-04** | MINOR | `Nav.tsx:82-105` | At 320 the tide mark's right edge and the first link's left edge are both at **x = 44** — zero separation. `nav-320.png`: the mark reads as a glyph prefixed to the word VILLAS | Give the link group a left margin or the anchor a right padding below `sm` (≈12 px is enough — the row has 8 px of slack at 320 and 32 px at 360). Re-verify one-line resolution at 320 after the change | frontend-artisan |
| **R3-05** | MINOR | `public/images/hero-sea.jpg` · desktop hero | Unchanged. The desktop arrival is cloud over a barely-present sea; the phone arrival is a canoe on wet sand under a low horizon. Named in rounds 3 and 4 | Extend the `<picture>` to a third source: a wide crop of the same dawn material with the canoe or the waterline in the lower third, in grade with the portrait frame. §10 — every breakpoint independently art-directed | visual-asset-director → frontend-artisan |
| **R4-07** | MINOR | `Nav.tsx:70,76,87,118` | 250 ms on field, border, opacity and colour breaks 03B interaction grammar rule 1 (*"Nothing snaps. Every transition ≥ 500 ms; standard 700 ms"*). It is the only sub-500 ms transition in the site, and it lands mid-turn, which is what makes R4-01 read as a jump cut rather than a dissolve. The component comment argues legibility outranks the tidal grammar — correct for the *text*, unnecessary for the *field* | Stagger rather than shorten: text out at 200 ms, field over 700 ms, text in at 200 ms — legibility and the site's own physics, both. Moot if R4-01 is fixed by continuous drive, which removes the transition entirely | motion-choreographer |
| **R3-07** | MINOR | `Hero.tsx:42-52`, `hero-sea-portrait.jpg` | Half-fixed. 1400 × 1129 clears the horizontal budget at 390 pt × 3 but is **still landscape (1.24 : 1)**, so `object-cover` still crops on width and upscales ~2.2× on height at DPR 3, and the `<source>` still carries no density descriptors | Re-export at true portrait (≈1200 × 1600) from the same frame and grade, and give both `<source>`s a `srcSet` with 1×/2× candidates | visual-asset-director + frontend-artisan |
| **R2-01b** | MINOR | `DayField.tsx` | Third round open, and now an inconsistency as well as a cost: a fixed full-viewport two-layer stack plus a `useScroll` subscription delivering a ~3 % lightness step, and the only turn in the site not painted by the `TurnBand` mechanism that now provably works | Move the dawn→day turn into a `TurnBand` so all three turns share one mechanism and one proof, and delete `DayField`. If the imperceptibility is intentional, record that decision in the design system and delete the component anyway | design-systemist + motion-choreographer |
| **R3-08** | MINOR | `layout.tsx:25-30` | Dimensions fixed; the card is still an unattributed photograph with no mark, wordmark or line | Ship an `opengraph-image` route (1200 × 630) composing the headland frame with the wordmark and *"The sea is not in a hurry."* The site's one memorable line belongs on its one shareable surface | visual-asset-director |
| **R2-05** | POLISH | `page.tsx:52` | No skip link on a now-12 000 px document. Open since round 1. Severity genuinely reduced this round: four chapter anchors are the first tab stops at every width | `<a href="#idea" class="sr-only focus:not-sr-only …">Skip to content</a>` as the first focusable element in `<body>` | frontend-artisan |
| **R1-23** | POLISH | `globals.css` | No `::-webkit-calendar-picker-indicator` rule. An invisible focus stop on the first field of the primary flow. Open since round 1 | Style the indicator to the field language with a visible `:focus-visible` treatment, or replace the date input with three plain segments in the site's own voice | frontend-artisan |
| **R3-11** | POLISH | `EnquiryForm.tsx:49-51` | A repeated failed submit writes the identical summary string; React does not touch the DOM; the live region stays silent on attempt two | Carry an attempt counter in the node's `key`, or clear to `""` first with `flushSync` | frontend-artisan |
| **R4-05** | POLISH | `page.tsx:226-227` | The comment says both turns are *"shorter on small screens"*. They are `h-[100vh]` and `h-[112vh]` at every width. It is the first thing the next agent to open this file will read, and it describes the exact geometry R3-01 removed | Rewrite the comment to state the current rule and why it exists (`≥ 100vh is load-bearing: it is what makes the band edges seamless — see TurnBand.tsx`). Comment drift on a load-bearing invariant is how a fixed defect comes back | frontend-artisan |
| **R4-06** | POLISH | capture protocol | `rm-turn-dusk.png` is byte-identical to `table-nav-dark.png` (`md5 e3b3fee6…`), so the round shipped no reduced-motion evidence. All three full-page captures again show unrevealed content below the days chapter — proven a capture artifact (27/27 reveals fire live), but round 3 asked for this protocol fix and it did not land | Before any full-page shot: set `scroll-behavior:auto`, step to the bottom, wait 1 200 ms (longest reveal delay 450 ms + 700 ms transition), then capture. Verify each capture's `md5` is unique before filing | whoever runs the capture pass |
| **R3-13** | POLISH | `EnquiryForm.tsx:62-63` | 1 px `border-kokum-light` against 1 px `border-bone/60` is a weak non-text differentiator | Thicken the invalid border to 2 px, or add a short leading rule, so the error state has a non-colour affordance | design-systemist |
| **R3-14** | POLISH | `page.tsx:110, 364` | "An hour" from Dabolim to Canacona. The two lines are consistent in direction (correcting round 3's reading); the issue is that 60–70 km of Goan road is closer to ninety minutes — the one checkable claim a guest tests on arrival day | Move both to "ninety minutes", which is also the more susegad answer | story-copywriter |
| **R1-04C** | MINOR | assets · motion | 0 `<video>`. Carried since round 1 | One short silent `poster`-backed ambient loop, budgeted against the measured 1 196 / 597 KB. Correctly still last on the list | visual-asset-director + motion-choreographer |

**Dispatch, in the order that lifts the two failing floors fastest:** motion-choreographer + design-systemist (**R4-01**, then **R4-02** — together they are the whole gap; R4-02 alone lifts Composition and R4-01 alone lifts Implementation polish and removes the MAJOR) · frontend-artisan + design-systemist (R3-06) · frontend-artisan (R4-03, R4-04, R4-05, R2-05, R1-23, R3-11) · visual-asset-director (R3-05, R3-07, R3-08) · motion-choreographer (R4-07, R2-01b) · design-systemist (R3-13) · story-copywriter (R3-14).

**What must not be "fixed".**
- The `TurnBand` geometry. `≥ 100vh` and the middle-third ramp are not tuned values; they are a proof, and the proof is the reason fifteen measured positions return zero. **Any change to a band height below 100vh reintroduces R3-01 immediately.** R4-05 exists so the next reader knows this.
- The `Reveal` architecture, the form's ARIA wiring and focus management, and the `:focus-visible`/`transition-property` discipline — verified live this round, all correct. Note that the focus ring survives only on cascade order over `focus:outline-none`; do not reorder `globals.css`.
- The copy register, the three house-note lines and the green-season sentence. Fix only R3-14.
- The motion temperament, the mobile arrival crop, the mobile villa rhythm, the grade and framing discipline across all 14 images.
- The nav's fourth field state and its ref-based thresholds — both correct; R4-01 is about how the field is *driven*, not about the states themselves.

---

## 7. Honest-gap statement (§21 not run — the round is not a PASS)

Per quality-gate §4, round 4 was the last scored round and the site ships with this scorecard attached. The gap is small, specific, and stated without rounding up.

**Where the site stands.** 85.2/100 on the quality-gate rubric — above the 85-point ship threshold. 8.53 mean and **10 of 12 constitution floors** on the §16 table. Zero non-negotiable blockers: it builds, renders, throws no console errors, scrolls without horizontal overflow at every width from 320 to 1920, carries no fabricated third-party proof, no lorem and no placeholder assets, and its primary keyboard path is operable end to end with an instant 6.9 : 1 focus indicator. Both MAJORs standing at the end of round 3 are closed, and both were verified against the running build rather than the source.

**What stands between it and a PASS — three items, not thirteen.**

1. **Composition, 8.1 against a floor of 8.5 (−0.4).** The R3-01 fix required the turn bands to be at least one viewport tall. They are, and the seam is provably gone; the cost is that 15.9 % of the desktop document is now empty gradient with nothing crossing it, and a seeded-random §18 sample returned three of eight frames at 86–88 % flat. **The single fix is R4-02:** carry one element through each turn — specifically the hairline horizon 03B already specified and no round has built. That one change converts the failing §18 sample and is the largest single point of leverage on this list. Second-order: R3-06, the desktop and 768 villas grid, unchanged for two rounds.

2. **Implementation polish, 8.3 against a floor of 8.5 (−0.2), and the one standing MAJOR.** Both resolve to the same component. **R4-01:** the header's field is a discrete state sampling a continuous ramp, so during the day→dusk turn it paints a Δ106–180 rectangle across the top of the screen for roughly 450 px of scroll and then snaps in 250 ms. It is the loudest artifact in the round's evidence (`d-p06.png`), it was caught by a random viewport as well as an adversarial one, and it contradicts the component's own stated rule at the exact moment the site's one idea performs. The fix is one already in the file's vocabulary — drive the field from the same `MotionValue` the bands use — after which the error is zero at every scroll position by the same argument that made the band edges seamless. Behind it sit four-round-old polish items (skip link, picker focus ring, silent repeat announcement) and a source comment that now contradicts the load-bearing invariant it sits above.

3. **The §18 screenshot test fails on the random sample**, having passed it in round 3 and failed the adversarial one. The failure did not persist; it *moved* — from motion craft to composition — and item 1 is its whole content.

**What is not the gap, and should not be re-litigated.** The signature mechanism is correct and provably so. The copy, the register and the claim honesty are done. Performance, semantics, typography, narrative, imagery, originality, responsiveness and accessibility all clear their floors, several of them comfortably. The reduced-motion and no-JavaScript tiers are intact.

**The honest ceiling, for whoever picks this up.** Even with R4-01 and R4-02 landed — which is a realistic 87–88 and twelve floors — §20 has returned the same verdict for three rounds: *the concept is original, the layout vocabulary carrying it is not.* Four full-bleed-image-then-text-block chapters, an offset triptych, tracked uppercase micro-labels, a bottom-border form on a dark field. No round has attacked that, because every round has had a MAJOR in front of it. That is a direction-level question for creative-director, not an execution-level one, and it is the difference between a site that clears its floors and a site a jury argues about.

---

## 8. Capture and measurement index

| Artifact | What it establishes |
|---|---|
| `round-4-captures/seam-probe/` (7 frames + `probe-round4.json`) | **R3-01 fixed** — 0.0 % step at every band edge, two sample columns each. `d-p06.png` and `m-p075.png`, round 3's two worst positions, are clean |
| `d-p06.png` | The round's key negative frame: **R4-01** — cream header, dark text, full-width hard edge, on a dark green field |
| `table-nav-dark.png` | **R3-02 dusk fixed** — header-to-field Δ0.0 where round 3 measured Δ68. The site's best composition, now without its rectangle |
| `mobile-hero.png` · `nav-320.png` (live) | **R1-18 fixed** — four links, one line, tide mark carrying the identity below `sm`; and **R4-04**, the 0 px collision at 320 |
| `desktop-full.png` · `mobile-full.png` · `tablet-full.png` | Valid above the days chapter; **invalid below it** (unrevealed content, R4-06). Establish R3-06 (villas voids at 1440 and 768) and the scale of R4-02 |
| `rm-turn-dusk.png` | **Not evidence** — byte-identical to `table-nav-dark.png` (R4-06) |
| Live run 1 — nav geometry at 320/360/390/414, section geometry, 27/27 reveal state, computed focus styles, overflow at 12 widths | R1-18, R4-03, R4-04, R4-02 (document and band measurements), R1-13 confirmed still fixed, 0 horizontal scroll |
| Live run 2 — seeded-random §18 sample, 5 desktop + 3 mobile, after a full scroll pass | The §18 random-sample failure, R4-01 caught at a random position (`d-y6645`), and the proof that the full-page captures' missing content is a capture artifact (`m-y11040`) |
