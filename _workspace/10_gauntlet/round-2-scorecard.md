# Round 2 Scorecard — Slow Waves

**Judge:** critic-gauntlet (fresh; did not build the site, did not run round 1, did not author any round-1 fix — constitution §16)
**Date:** 2026-08-16 · **Round:** 2 of max 4
**Governing docs:** constitution §14–§21, quality-gate §2/§2B/§3
**Verdict: ITERATE** — 75/100 (was 66). Movement **+9.0**. 4 of 12 constitution floors cleared (was 2). **Both round-1 BLOCKERs are cleared.** Zero regressions. Zero quality-gate non-negotiables standing.

---

## 0. Evidence protocol

Round 1's scorecard opened with a capture-protocol failure. That is fixed: the supplied `round-2-captures/` were taken after a full scroll pass and are usable. I nevertheless re-rendered everything myself, because two of this round's most important claims (the throttled LCP, and whether the newly-built signature moment actually *looks* like anything) cannot be settled from a full-page PNG — `position: fixed` layers do not composite correctly in a `fullPage` screenshot, and the DayField is a fixed layer.

My instrument runs: Chromium 1234 via Playwright, against the production server on `:3777` (verified `next-server v16.3.1`, `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` — a real build, not `next dev`). Full scroll pass before every capture. Frames referenced below as `[D]`, `[P]`, `[m6]` etc. are my own viewport captures, listed in §7.

The orchestrator's frozen numbers reproduce, with one exception noted in §1: **the "1 known warning" did not reproduce.** Console is clean at 1440, 1920, 768 and 390 across four full loads. I am recording console as 0/0 rather than 0/1.

---

## 1. Instrument table

| Instrument | Round 1 | Round 2 | Threshold | Status |
|---|---|---|---|---|
| LCP, clean 1440×900 | 1656 ms | **248 ms** (element: `H1.font-display`) | ≤ 2500 | PASS |
| LCP, clean 390×844 | — | **168 ms** (H1) | ≤ 2500 | PASS |
| **LCP, throttled** (1.6 Mbps / 150 ms RTT / 4× CPU) 1440 | **3668 ms** | **680 ms** | ≤ 2500 | **PASS — −82%** |
| LCP, throttled 390 | — | **668 ms** | ≤ 2500 | PASS |
| FCP → LCP gap (throttled) | 2990 ms | **0 ms** (FCP = LCP; H1 paints with first paint) | — | PASS |
| CLS clean / throttled | 0.0001 | **0 / 0.0001** | ≤ 0.1 | PASS |
| TBT clean / throttled | — | **6 ms / 123 ms** | ≤ 200 | PASS |
| Console errors / warnings (1440, 1920, 768, 390) | 0 / 0 | **0 / 0** | 0 | PASS |
| Page errors under hostile input (20× wheel-slam both directions, 8× anchor spam, back/forward, 3× orientation change) | 0 | **0** | 0 | PASS |
| Horizontal scroll @ 320/360/390/414/768/844/1024/1280/1440/1920/2560 | none | **none (11 widths)** | none | PASS |
| **H1 top vs 64 px fixed header, scroll 0** — 844×390 / 1024×420 / 1280×400 / 320×720 | **0 px (collision)** | **97 / 127 / 107 / 320 px** | ≥ 64 | **PASS — R1-01 cleared** |
| Hero CTA above fold, all 9 viewports | — | yes | yes | PASS |
| Transfer after full scroll | 693 KB / 16 req | **1748 KB / 25 req** | — | ATTENTION (+152%) |
| Largest single asset | — | `resort-headland.jpg` **373 KB** @ w=1920 q75 | — | ATTENTION |
| Script payload (uncompressed) | — | **~576 KB** across 5 chunks | — | ATTENTION |
| `hero-sea.jpg` @ w=1920 transcode | — | **17 KB** | — | **See R1-05** |
| Images / with alt / descriptive | 7 / 7 / 7 | **10 / 10 / 10** | 100% | PASS |
| **Property-establishing frames** | **0 of 7** | **3 of 10** (resort-headland, villa-exterior, table-room) | ≥ 1 per category | **PASS — R1-04A cleared** |
| `<video>` / `<picture>` / gallery elements | 0 / 0 / 0 | **0 / 0 / 0** | — | OPEN (R1-04C, R1-04B) |
| Invalid HTML nesting | `<ul>`>`<div>`>`<li>` ×5 | **`<ul>`>`<div class="reveal">`×5 — unchanged** | 0 | **FAIL** |
| Contrast: input bottom border on `--night` | 2.41:1 | **5.37:1** | ≥ 3 | **PASS** |
| Contrast: villa facts on `--day` | 3.46:1 | **5.49:1** | ≥ 4.5 | **PASS** |
| Contrast: all 15 measured text/non-text pairs (pixel-resolved) | 2 fails | **15 / 15 pass** | — | **PASS** |
| **Focus ring, hero CTA, at t=0 after focus** | (not measured) | **1.21:1** → 2.14:1 @80 ms → 3.94:1 @200 ms → 6.54:1 @400 ms | ≥ 3 immediately | **FAIL** |
| Keyboard: stops / trap / focus off-screen after settle | 24 / none / none | **22 / none / none** | none | PASS |
| Tab stop with `outline-style: none` | 1 (date picker) | **1 (date picker, stop 10)** | 0 | FAIL |
| Form: `required` / `aria-invalid` / `aria-describedby` bound | 0 / 6 | **5 / 5 / 5 on error** | all | **PASS** |
| Form: focus → first invalid field | no | **yes (`arrival`)** | yes | **PASS** |
| Form: live region mounted before content | no | **yes** | yes | **PASS** |
| Form: focus after success | dropped to `<body>` | **still drops to `<body>`** | managed | FAIL |
| No-JS render | hero + body invisible | **369 words, all `.reveal` at opacity 1, form present** | usable | **PASS** |
| Reduced-motion render | complete | **complete** — windows carry `linear-gradient(in oklab, …)`, reveals opacity 1, `scroll-behavior: auto`, DayField inert at dawn | complete | PASS |
| DayField crossfade continuity (scrollY → layer opacity) | n/a — not built | **dawn→day 450–1160 · day→dusk 4880–5680 · dusk→night 6300–7130**, monotonic, opacity-only | continuous | **BUILT** |
| Composited field colour at day→dusk midpoint | n/a | **rgb(133,145,134)** — not in `@theme` | tokens only | **FAIL** |
| Rendered word count | 373 | **369** | — | OPEN (R1-09) |
| Em-dash / en-dash / 20-term slop list | 0 / 0 / 0 | **0 / 0 / 0** | 0 | PASS |
| Heading order | h1→h2×5→h3×3 | **h1→h2×2→h3×3→h2×3**, no skips; `#idea` still has none | valid | PASS (R1-16 open) |
| `robots.txt` / `sitemap.xml` / `opengraph-image` / 404 route | all absent | **404 / 404 / 404 / present** | present | OPEN (R1-21, R1-19) |
| `theme-color` / JSON-LD / `color-scheme` in served HTML | 0 / 0 / 0 | **0 / 0 / 0** | present | OPEN |
| Touch targets under 44 px (mobile) | 1 | **8** — worst: villas "Enquire for dates" at **17 px** | 0 | FAIL |
| ui-craft `score_ui` / `check_anti_slop` / `tokens_lint` / `check_fold` | unavailable | **unavailable** | — | **INSTRUMENTS-PARTIAL** — token, slop and fold dimensions scored from manual audit + panel reasoning, not from instrument numbers. Flagged, not fabricated. |

---

## 2. Round-1 finding verification (§ quality-gate 4: "Round N+1 begins by verifying every round-N finding")

**7 FIXED · 3 PARTIAL · 14 OPEN · 0 REGRESSED.** Both BLOCKERs cleared.

| # | R1 sev | Status | Verification evidence |
|---|---|---|---|
| **R1-01** H1/nav collision at 844×390 | BLOCKER | **FIXED** | Measured at scroll 0 across 9 viewports: 844×390 → h1.top **97 px**; 1024×420 → 127; 1280×400 → 107; 320×720 → 320; 390×844 → 444. All clear the 64 px header; CTA above the fold at every width. The `[@media(max-height:560px)]` type scale is a genuine compositional adaptation, not a patch — `landscape-phone-hero.png` shows a properly composed short-viewport hero, not a squeezed one. |
| **R1-02** signature moment not built | MAJOR | **PARTIAL** | `DayField.tsx` exists and works: I sampled layer opacity at 56 scroll positions and the crossfade is continuous, monotonic and opacity-only, with windows measured from real DOM positions. **But three deviations remain — see R2-01.** 03B specifies "opacity-crossfaded **gradient** layers"; the build crossfades flat `bg-*` fills. 03B also specifies "hero horizon line and sun-glow **position** shift with scroll" — `Hero.tsx` ramps the glow's *opacity* 0→0.35 with no translate; that half is still unbuilt. |
| **R1-03** LCP JS-gated; blank without JS | MAJOR | **FIXED** | Throttled LCP **680 ms** (was 3668). FCP = LCP: the H1 is now the first paint, not a post-hydration paint. Served HTML contains five `opacity:0` inline styles and I checked every one — all are `aria-hidden` decorative layers (nav field, three DayField layers, hero warmth). No content ships hidden. No-JS: 369 words, all villas, all day-list items, the full form; every `.reveal` computes opacity 1. The CSS gate `(prefers-reduced-motion: no-preference) and (scripting: enabled)` is the right mechanism and it works. |
| **R1-04** nav `bg-dawn` over every dark chapter | MAJOR | **OPEN** | `Nav.tsx:18` unchanged. Visible in `[E]`, `[F]`, `[K]`, `[M]`: a bone bar across the dusk table, across the night verandah, across the enquiry form. |
| **R1-04A** the site never shows the property | **BLOCKER** | **FIXED** | 10 images (was 7). `resort-headland` is a real establishing frame — villa rooflines scattered through the grove above the cove, eye-level from the headland; it answers "where am I" on first sight. `villa-exterior` grounds the architecture claims; `table-room` makes the twelve seats visible. Manifest re-run with a §6 set review and a coverage note. All three are in-grade with the original seven. This was round 1's most important finding and it was answered properly. |
| **R1-04B** facts asserted with no visual evidence; no gallery | MAJOR | **PARTIAL → OPEN** | "Deep verandah" and "twelve seats" are now evidenced. Still unevidenced: outdoor shower, garden court, pantry kitchen. Still one frame per villa, no second interior, no gallery, no lightbox, no detail path. `<picture>` 0. |
| **R1-04C** no moving image | MINOR | **OPEN** | `<video>` count 0. |
| **R1-05** mobile hero crop is featureless haze | MAJOR | **OPEN** | `hero-sea.jpg` unchanged; no `object-position`, no portrait source. Instrument corroboration that R1 did not have: the w=1920 transcode is **17 KB** — six times smaller than the next-smallest image on the page — because the frame is very nearly featureless. |
| **R1-06** mobile villas = stacked desktop columns | MAJOR | **OPEN** | `[m4]`, `[m6]`: image / name / line / facts × 3, vertical, with the new `villa-exterior` stacked on top. No touch recomposition. §12 violation intact. |
| **R1-07** form ARIA, focus and announcement | MAJOR | **MOSTLY FIXED** | Verified live: `required` + `aria-required` on 5 fields, `aria-invalid="true"` + `aria-describedby="{field}-error"` bound on failure, focus moves to `arrival` (the first invalid), live region mounted from first render and correctly announces "Received. We will write back within a day." **Two residuals — see R2-02:** focus drops to `BODY` when the form is replaced; and the live region wraps the *whole form*, so an empty submit injects five identical strings into it *and* moves focus, producing a duplicated, five-times-repeated announcement. |
| **R1-08** contrast floors | MAJOR | **FIXED** | Pixel-resolved (computed values are `oklab()` and must be rasterised to measure honestly): input border **5.37:1** (was 2.41), villa facts **5.49:1** (was 3.46). 15 of 15 measured pairs pass. |
| **R1-09** 373 words; no rates, no getting-here | MAJOR | **OPEN** | 369 rendered words — four fewer than round 1. Nothing was added. |
| **R1-10** two identical 40vh dead dividers | MAJOR | **PARTIAL** | Both still `h-[40vh]`, identical duration, nothing crosses either boundary. They now carry the colour turn, which supplies a *reason* for the space on desktop. On mobile `[m6]` the villas→dusk gap is still a near-full viewport of empty cream containing one 17 px link. |
| **R1-11** `<ul>` > `<div>` > `<li>` | MAJOR | **OPEN** | Measured in the live DOM: 5 × `DIV.reveal` as direct children of `<ul>`. `page.tsx:329-335` unchanged. The days list — the site's best-written passage — is still not a list to assistive tech. |
| **R1-12** hero `style.y` / `animate.y` conflict | MINOR | **FIXED** | `Hero.tsx` carries no `animate` prop; scroll drift only, starting at identity. |
| **R1-13** `transition-colors` animates `outline-color` | MINOR | **OPEN — I am escalating this to MAJOR** | Computed `transitionProperty` on the hero CTA, all six inputs and the submit button still includes `outline-color`. Measured ring colour on the hero CTA after focus: **t=0 rgb(222,205,197) = 1.21:1** against the hero scrim — invisible; 2.14:1 at 80 ms; crosses the 3:1 floor only at ~200 ms; settles at 400 ms. A keyboard user moving at a normal 150–250 ms per stop never sees a compliant focus indicator on the primary CTA path. Round 1 called this a MINOR on the strength of a colour trace; with the contrast numbers attached it is a WCAG 2.4.11 / 1.4.11 exposure on the conversion path. |
| **R1-14** error text is the decorative amber | MINOR | **OPEN** | `errorClass` still `text-amber`. `[M]` shows five amber captions that read as annotation, not alarm. Contrast is fine; semantics are not. |
| **R1-15** orphaned villas CTA | MINOR | **OPEN** | `md:col-start-8 md:col-span-5 md:self-end` unchanged. On mobile it is a 17 px-tall link alone in a viewport of empty field `[m6]`. |
| **R1-16** thesis section has no heading | MINOR | **OPEN** | Heading list confirms: no heading between `H1` and "The quiet coast." |
| **R1-17** `color-scheme` undeclared | MINOR | **OPEN** | Computed `color-scheme: normal`; zero occurrences in served HTML; the light native calendar glyph is visible in `[M]`. |
| **R1-18** no mobile in-page nav | MINOR | **OPEN** | `hidden … sm:inline` unchanged. |
| **R1-19** mark unused; OG is a blank photo | MINOR | **OPEN** | `/opengraph-image` → 404. `layout.tsx:29` still points OG at `hero-sea.jpg` — which, at 17 KB, is precisely the near-white rectangle round 1 described. Mark still favicon-only. |
| **R1-20** dead `font-400` class | POLISH | **FIXED** | Now `font-normal`. |
| **R1-21** robots / sitemap / theme-color / JSON-LD | POLISH | **OPEN** (partial credit) | `robots.txt` 404, `sitemap.xml` 404, 0 `theme-color`, 0 `application/ld+json`. A `not-found.tsx` was added, which was not asked for and is welcome. |
| **R1-22** nav pill under 44 px | POLISH | **OPEN** | Measured 40 px. |
| **R1-23** date-picker tab stop has no focus ring | POLISH | **OPEN** | Tab stop 10: `outline: 3px none`. |

---

## 3. Jury perspectives (constitution §14) — the strongest case against shortlisting

### Creative Director
"I will start by granting what round 1 refused to grant, because it has been earned. **The site now shows the property.** `resort-headland` is not a bolted-on gallery shot — it sits as the Place chapter's environment, eye-level from the headland, rooflines half-hidden in the grove, and it does the one job the entire round-1 set failed to do: it tells me where I am without breaking the restraint. `villa-exterior` and `table-room` are in the same grade and the same light logic. Ten frames now read as one commissioned campaign. That was the round's blocker and it is closed.

Now the objection, and it is the same objection round 1 made, one round later and with less excuse. **The nav has still opted out of the day.** Look at `[K]` — the night verandah, "What a day holds here.", the tide chart line — that frame is award-caliber. There is exactly one thing wrong with it, and it is a bone-coloured bar pinned across the top. The direction doc says *'the page owns its light'* and *'the day journey IS the theme system'*. You have now spent a whole round building the machinery that makes that sentence true, and the single element on screen 100% of the time still refuses to join it. It is not a small thing: it is the frame around every dark chapter, and it is now more conspicuous than it was in round 1, because the page around it turns and it does not.

Second: you built the day-clock and then rendered it in a colour that is not in your palette. At the day→dusk turn the field paints **rgb(133,145,134)** — a dead sage grey, nowhere in `@theme`, occupying a 360 px full-width band `[D]`. Your palette is beautiful and disciplined and there is now a viewport-wide slab of a colour nobody chose. That is what the crossfade of two flat fills produces. Your own reduced-motion fallback `[P]` does not have this problem, because it uses a gradient. You had the answer and you shipped past it.

Third, unchanged and now the weakest link in a strong set: **the arrival frame is the worst photograph on the site.** It compresses to 17 KB at 1920 px wide. That is a measurement, not an opinion — there is almost nothing in it. Every other image in this set has material, depth and a subject. The first thing a visitor sees has haze."

### Award Jury
"Movement is real: +9 points, both blockers cleared, no regressions. I would not have said that about round 1's site. I still would not shortlist this one, for three reasons.

**The content axis has not moved at all.** 369 words — four *fewer* than round 1. I am asked to enquire about a 3–5 night stay and I still cannot learn the price register, how to get there beyond 'an hour south of the airport', or when the season is. Round 1 named this and nothing was written. 'Rates on enquiry' is a legitimate luxury answer and it takes eleven words; the site does not contain those eleven words. What *is* written is still the best hospitality copy I have read this year — 'A book, face-down since Tuesday.', 'the loudest thing all afternoon is the crows arguing in the palms' — which makes the omission harder to forgive, not easier.

**The screenshot test now splits.** Five random 1440 frames all pass — `[H]`, `[I]`, `[J]`, `[K]`, `[L]` are composed, and `[K]` is genuinely excellent. That is a large improvement on round 1's two hard fails and two marginals. But the two frames the design is *supposed* to be proudest of — the day→dusk turn `[D]` and its mobile equivalent `[m6]` — are the two that fail. `[D]` is three hard-edged horizontal bands of three different colours, one of them off-palette. `[m6]` is 85% empty cream with a single 17 px link floating in it. A jury does not sample randomly; it looks at the moment you tell it to look at.

**And the mobile peak is still the desktop peak, stacked.** Round 1 called this a §12 violation by name. Nothing changed. The villas are your stated emotional peak and on the device most of this audience will use, they are an inventory list."

### Motion Director
"I read `DayField.tsx`, `Hero.tsx` and `Reveal.tsx`, and I instrumented the field rather than trusting the code, because a crossfade that is correct in code can still be wrong on screen — and that is exactly what happened here.

**What was built, and built well.** The signature exists. I sampled the four layers at 56 scroll positions: dawn base at 1, then day 0→1 across scrollY 450–1160, dusk 4880–5680, night 6300–7130. Monotonic, opacity-only, on a single fixed stack, with windows measured from the real document positions of `#idea`, `#t-dusk` and `#t-night` rather than hardcoded — which is why it survives my resize test. That is compositor-clean and it is the correct architecture. TBT 123 ms under 4× CPU throttle with all of it running. The temperament survives intact: one easing, 700/900/1200, opacity-and-rise only, no lateral entrance, no bounce, no idle loop, no shimmer, hover exhale behind `(hover:hover)`. Round 1's hero entrance conflict is gone. Nobody should touch any of that.

**Now the disqualifying part, and it is not the one round 1 predicted.** 03B specifies the mechanism precisely: *'opacity-crossfaded **gradient** layers, not repainted gradients'*. The build crossfades four **flat** fills — `bg-dawn`, `bg-day`, `bg-dusk`, `bg-night`. Crossfading two flat fills produces a flat fill. So the 'turn' does not read as light moving through the page; it reads as a rectangle changing colour. And because the window is bounded above and below by opaque sections that do *not* participate, you get `[D]`: cream section, hard edge, uniform grey-green slab, hard edge, dusk section.

Set `[D]` beside `[P]`, which is the same scroll position under `prefers-reduced-motion: reduce`. `[P]` is a soft 360 px gradient from cream to dusk green. It is beautiful. It is what the spec described. **The Tier C fallback is better than the Tier A product.** Constitution §19 exists to say motion must multiply excellent design and never rescue mediocre design; this is the inversion — the static design is excellent and the motion currently subtracts from it. That is the single most important finding of this round.

Two smaller ones. The dawn→day third of the journey is imperceptible: `#E9E4DA` → `#F1EEE6` is roughly a 3% lightness step, so a third of your signature does nothing a viewer can see `[B]`. And the spec's other half — *'the hero horizon line and sun-glow **position** shift with scroll progress'* — is still unbuilt; `Hero.tsx` ramps the glow's opacity and never translates it.

The good news is that the diagnosis is a one-property fix, not a rebuild. The machinery is right. The fill type is wrong."

### Creative Developer
"Round 1's central technical objection is dead, and I want to be unambiguous about it because it was severe. The LCP element is the `<h1>`, it paints with first contentful paint, and **throttled LCP is 680 ms against 3668 ms last round** — an 82% reduction on a Mumbai-commuter profile. FCP and LCP are now the same event. CLS 0.0001. TBT 123 ms throttled, 6 ms clean. With JavaScript disabled the page renders 369 words, every villa, the whole form. The `Reveal` rewrite — CSS hidden state gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, JS opting *into* the animation rather than out of it — is the correct pattern and it is correctly implemented. That is real engineering and it should be said plainly.

Three things I will still argue.

**The days list is still `<ul><div><li>`.** Round 1 measured it, named the fix (`as="li"` or `motion.li`), and it was not done. I measured it again in the live DOM: five `DIV.reveal` as direct children of `<ul>`. It is invalid HTML and the days list is not a list to a screen reader.

**Payload is up 152%** — 1748 KB across 25 requests, from 693 KB / 16. Most of that is the three new images and I accept the trade, but `resort-headland` alone is **373 KB** at w=1920 q75, which is a quarter of the page, and there is ~576 KB of uncompressed JavaScript on a page whose only client behaviour is one scroll listener, one IntersectionObserver and a form. Nothing breaches a Core Web Vital, so this is a MINOR, but it is the kind of number that stops being a MINOR at the next feature.

**And the no-JS case has a new hole that the round-1 fix opened.** With the body now rendering, you can see that the nav's background is driven purely by a motion value whose SSR value is `opacity: 0`, and there is no non-JS default. So without JS the nav has no field at all: over the night sections the ink wordmark and the ink/80 links are simply **invisible** — `[U]` shows the enquiry page with nothing in the header but the kokum pill. The site's identity disappears over 40% of its own length. Fixing R1-04 properly fixes this too."

### Accessibility Critic
"The form was the worst thing on this site and it is now largely correct, so let me be specific about what was actually delivered, because I checked all of it live rather than reading the props. Five fields carry `required` and `aria-required`. On a failed submit each invalid field gains `aria-invalid="true"` and `aria-describedby` pointing at its own error node. Focus moves to `arrival`, the first invalid field. The polite live region is mounted from first render and it does announce the success line. Contrast is fixed across the board — I rasterised the `oklab()` values rather than trusting them, and 15 of 15 pairs pass, including the input borders that were 2.41:1 and are now 5.37:1. Keyboard: 22 stops, no trap, and every stop scrolls into view once the smooth-scroll settles. That is a serious round of work.

Four things block me.

**The focus indicator on the primary CTA path is non-compliant for the first ~200 ms of every focus.** `transition-colors` in Tailwind v4 includes `outline-color`, and it is still on the hero CTA, all six inputs and the submit button. I traced the hero CTA: t=0 the ring is `rgb(222,205,197)` — **1.21:1** against the hero scrim, which is to say invisible — 2.14:1 at 80 ms, and it does not clear the 3:1 non-text floor until roughly 200 ms. Tab at any normal speed and you never see a valid focus indicator. Round 1 flagged the mechanism and it was not fixed; with the contrast numbers attached this is no longer a polish item.

**Focus is lost on the one action this site exists for.** Submit successfully and the form is replaced; `document.activeElement` becomes `BODY`. The announcement fires, so the user is told it worked — and then their next Tab starts again from the top of the document. Round 1 asked for focus to move to the success line. It did not happen.

**The live region wraps the entire form.** That is why the success announcement works, and it is also why the *error* announcement is now noisier than before: five identical "We need this one." strings are injected into a live region at the same moment focus moves to `arrival`, so the user hears the focused field's own announcement plus four orphan repeats of a sentence with no field attached. The right shape is a small dedicated status node carrying a summary — 'Five fields need an answer' — with the per-field text left to `aria-describedby`, which is already wired.

**And the days list is not a list.** Five `<div>`s between `<ul>` and `<li>`. Assistive tech gets no item count and no list navigation on the site's best passage.

Beyond those: still no skip link on a 9951 px page; `color-scheme` still undeclared so the native date panel opens light-chrome inside a dark form; the date input's picker-indicator stop still has `outline: none`; error text is still the same amber as the menu poem, so the error state is colour-coded as decoration; and eight interactive targets are under 44 px on mobile, the worst being the villas' only CTA at **17 px tall**."

### Hostile User
"I rotated my phone and the headline did not crash into the logo. That was the thing that made me close the tab last time, and it is fixed — properly fixed, with a type scale for short viewports rather than a shove.

I can also finally see the place. There is a shot of the rooftops in the palms above the beach, there is a villa from outside, there is the actual dining room with the long table and the candles. That is what I came for and last time it was not there.

I still cannot find out what it costs. Not a range, not a 'from', not 'all meals included'. I am supposed to type my dates into a form and wait a day to learn whether this is a ₹15,000 night or a ₹95,000 night. I will not do that; I will open a competitor in another tab.

I scrolled fast and the page went grey. Between the villas and dinner there is a band of a colour I would describe as 'unloaded' — a flat grey-green that looks like an image failed to load, sitting between two nice colours `[D]`. On my phone that same gap is most of a screen of empty cream with one tiny 'ENQUIRE FOR DATES' floating in it `[m6]`, and the link is so short vertically that I missed it with my thumb twice.

On my phone there is still no way to jump to Villas or Table or Days. There is a logo and a button. And the villas — the part you clearly care most about — are just picture, name, sentence, picture, name, sentence.

I filled the form in wrong on purpose. It put my cursor in the first bad field, which is right, and then wrote 'We need this one.' five times in the same soft gold as the menu poem. Nothing about that says *problem*. I filled it in properly and it said 'Received.' and my keyboard went back to the top of the page."

---

## 4. Constitution §16 — scored 0–10 with floors

| Dimension | Floor | R1 | **R2** | Δ | Floor | Decisive evidence |
|---|---:|---:|---:|---:|:--:|---|
| Art direction | 8.5 | 7.5 | **8.0** | +0.5 | FAIL | Establishing tier landed and is in-grade; against it, the `bg-dawn` nav band over every dark chapter (R1-04, unfixed) and a new off-palette rgb(133,145,134) field at the dusk turn |
| Composition | 8.5 | 7.0 | **7.5** | +0.5 | FAIL | 5 of 5 random 1440 frames composed (was 2 of 6 failing); but `[D]` is a three-band frame and `[m6]` is 85% empty with an orphan link |
| Typography | 8.5 | 8.5 | **8.7** | +0.2 | **PASS** | Unchanged excellence, plus a real short-viewport type scale (`max-height:560px` → `text-5xl`) verified at 844×390 and 1280×400; dead `font-400` removed |
| Imagery | 8.5 | 6.0 | **8.0** | **+2.0** | FAIL | 3 establishing frames, §6 set review re-run, 10/10 alt, one coherent grade. Held under floor by: the 17 KB hero carrying the arrival, no second interior per villa, three asserted facts still unevidenced, no gallery, no moving image, OG still the weak hero |
| UX | 8.5 | 6.0 | **7.5** | +1.5 | FAIL | The property is now visible before the ask, and the form works. Still: 369 words with no rates register or getting-here, no gallery affordance, no mobile in-page nav, 17 px CTA target, errors colour-coded as decoration |
| Motion | 8.5 | 6.5 | **7.5** | +1.0 | FAIL | Signature built, compositor-clean, temperament intact, hero conflict fixed. Held down by the §19 inversion (R2-01): the motion-on rendering of the signature is worse than its own reduced-motion fallback; spec's gradient-layer requirement not honoured; sun-glow position shift still unbuilt; focus ring animates |
| Originality | 8.0 | 7.5 | **8.0** | +0.5 | **PASS** | The day-clock is now a mechanism rather than a description and survives the §20 swap; I still cannot name another hospitality site that does it. **Thinnest pass on this card** — the layout vocabulary underneath is unchanged, and the turn currently renders as a grey band, which weakens the one thing carrying the difference |
| Narrative | 8.0 | 8.5 | **8.6** | +0.1 | **PASS** | Chapters now have a visible turn between them; 0 em-dash, 0 slop, 0 fabricated proof, all re-verified in rendered text. Costs a fraction for the thesis section still being absent from the outline |
| Responsive design | 8.5 | 5.5 | **7.5** | **+2.0** | FAIL | R1-01 cleared at 9 viewports; zero horizontal scroll at 11 widths; short-viewport type scale is genuine compositional thinking. Still: villas peak stacked (§12 by name), no mobile in-page nav, 8 sub-44 px targets, mobile dusk gap |
| Performance | 8.5 | 7.5 | **8.8** | **+1.3** | **PASS** | Throttled LCP 680 ms, CLS 0.0001, TBT 123 ms throttled, console clean at 4 viewports, full no-JS render. Docked for 1748 KB / 373 KB single asset / ~576 KB JS |
| Accessibility | 8.0 | 6.0 | **7.5** | +1.5 | FAIL | 15/15 contrast, form ARIA bound, focus-to-first-error, live region mounted, 22 clean keyboard stops. Held under floor by: focus ring below 3:1 for ~200 ms on the CTA path, focus lost to `<body>` on success, `<ul><div><li>` ×5, `outline:none` tab stop, no skip link, no `color-scheme` |
| Implementation polish | 8.5 | 7.0 | **7.5** | +0.5 | FAIL | `font-400` gone, 404 route added, contrast raised at source. Open: invalid list nesting, `outline-color` in `transition-colors`, no `color-scheme`, no robots/sitemap/theme-color/JSON-LD/OG image, an off-palette composited field colour |

**Floors cleared: 4 of 12** (was 2 of 12). §16: the average cannot rescue this.
**Mean: 7.93** (was 7.04).

### Parallel quality-gate 100-point rubric

| Axis | Pts | R1 | **R2** | Δ | Note |
|---|---:|---:|---:|---:|---|
| Direction, creativity & innovation | 20 | 12.5 | **15.0** | +2.5 | Signature built; property visible; arc has a visible turn. Docked for the turn's rendering |
| Typography & layout craft | 15 | 11.0 | **11.5** | +0.5 | Short-viewport scale; mobile dead runway persists |
| Copy & content | 15 | 10.5 | **10.5** | 0.0 | Unmoved — 369 words, no rates, no getting-here. Register still excellent |
| Motion & interaction | 15 | 9.0 | **11.0** | +2.0 | Exists and is architecturally right; §19 inversion caps it |
| Imagery & brand | 10 | 5.5 | **7.5** | +2.0 | Establishing tier + set review; hero, OG, mark, gallery still open |
| System integrity | 10 | 8.5 | **8.0** | −0.5 | Contrast raised at source (good), but the composited field paints a non-token colour and opacities are still improvised at call sites |
| Performance & semantics | 10 | 6.5 | **8.0** | +1.5 | CWV all green under throttle; invalid nesting, no JSON-LD/sitemap/robots, payload ×2.5 |
| A11y & robustness | 5 | 2.5 | **3.5** | +1.0 | Large real gains; focus-ring and focus-loss defects hold it back |
| **Total** | **100** | **66.0** | **75.0** | **+9.0** | |

---

## 5. The four tests (§17–§20)

**§17 Memory test — PASS, and the round-1 hole is closed.** After three minutes I remember: (1) *"The sea is not in a hurry."*; (2) **the light of the page turned as I scrolled** — this is now an interaction I performed, not a colour sequence I observed, which is exactly what round 1 said was missing; (3) the rooftops half-hidden in the coconut grove above the cove — the frame that did not exist last round; (4) *"A book, face-down since Tuesday."*; (5) the long candlelit table set for twelve. None of that is "smooth scrolling / nice typography / animations". **The caveat that matters:** part of what I remember about (2) is *a grey band appearing between two sections*. The memory is now present but it is not yet clean.

**§18 Screenshot test — MARGINAL FAIL** (was FAIL). Five random 1440×900 frames: `[H]` 2400 composed · `[I]` 3600 composed · `[J]` 4400 composed · `[K]` 7700 composed and genuinely excellent, spoiled only by the nav bar · `[L]` 8900 composed. That is a large, real improvement — round 1 had two hard failures and two marginals of six. It fails on the two frames that are not random: the day→dusk turn `[D]`, which is three hard-edged bands with an off-palette slab in the middle, and its mobile equivalent `[m6]`, which is ~85% empty cream with a 17 px orphan link. A jury looks hardest at the moment you point it at.

**§19 No-motion test — PASS, with an indictment attached.** Verified under `prefers-reduced-motion: reduce`, not assumed: the transition windows carry real `linear-gradient(in oklab, …)` fields, every `.reveal` computes opacity 1, `scroll-behavior` reverts to `auto`, hover exhale is media-gated off, and the DayField sits inert at dawn while the static tier carries the journey. The site is complete, legible and beautiful without motion. **And that is the problem.** `[P]` — the dusk turn with motion disabled — is a soft, correct, gradient light change. `[D]` — the same moment with motion enabled — is a flat grey slab between two hard edges. §19 requires that motion multiply excellent design and never rescue mediocre design. Here the static design is excellent and the motion currently subtracts from it. The test passes on its letter and reports a defect in its spirit: **R2-01**.

Separately, the **no-JavaScript** case (a different test, as round 1 correctly noted) now **passes on content** — 369 words, every section, the full form — and **fails on the nav**: with no JS the header field never gains its background, so the ink wordmark and links are invisible over every dark section `[U]`.

**§20 Originality test — PASS, narrowly** (was MARGINAL FAIL). Swap the logo, copy and imagery. What survives that would not survive on a competitor: a page whose light is a single continuous field that turns from dawn to night as you scroll, with the sections cut as transparent windows onto it. That is now a real mechanism in `DayField.tsx`, not a claim in a document, and I cannot name another hospitality site doing it. What survives that *is* every competitor, unchanged from round 1: full-bleed-image-then-left-aligned-text-block used four times, an offset image triptych, tracked uppercase micro-labels, a bottom-border form on a dark field, a serif wordmark as the entire identity. The concept clears §20 on the strength of the mechanism; the composition vocabulary underneath still does not, and the pass gets thinner every round the turn renders as a grey band.

---

## 6. Verdict and routing

**ITERATE.** 75/100, +9.0 movement.

**Not BLOCKED.** The site builds and renders; zero console errors at four viewports; zero horizontal scroll at eleven widths; no fabricated third-party proof (re-verified — every fact is authored brand fiction, consistently, as the input contract permits); no lorem or placeholder assets; the primary keyboard path is operable end to end. Both of round 1's critic-issued BLOCKERs — R1-01 and R1-04A — are **cleared and verified**.

**Not STRUCTURAL.** Movement is +9.0, three times the 3-point stall threshold, and it came from exactly where round 1 predicted it would: the establishing asset tier, the signature moment, and the LCP path. The concept is not the ceiling. Every one of this round's findings is executional, and R2-01 — the round's most important finding — is a *fill-type* defect in a layer stack whose architecture is already correct.

**Not PASS.** Eight of twelve constitution floors are unmet and nine MAJORs stand. Two of those MAJORs are round-1 findings that were simply not worked (R1-11 invalid list nesting, R1-09 content), and one is a round-1 MINOR that got worse under measurement (R1-13 focus ring).

**A note on where round 2's effort went, because it matters for round 3.** The work that was done was done well — the LCP fix is a proper architectural fix, not a patch; the form ARIA is correct on every point I could measure; the establishing frames are in-grade and placed as art direction rather than bolted on; the short-viewport type scale is compositional thinking, not a shove. But the round spent itself on the two blockers and the a11y floor and left fourteen findings untouched, several of which are ten-minute fixes (`as="li"`, `transition-[background-color]`, `color-scheme: dark`, `font-normal`'s siblings, a visually-hidden `<h2>`). Round 3 should clear that backlog first — it is worth roughly two floors on its own — and then spend its real effort on R2-01 and R1-04, which are the two findings standing between this site and a shortlist.

### Ranked fix list

| # | Sev | Location | Defect (evidence) | Fix direction | Owner |
|---|---|---|---|---|---|
| **R2-01** | **MAJOR** | `DayField.tsx:70-73` vs `03B` §Signature | **The signature moment renders worse with motion on than with motion off.** The four layers are flat fills (`bg-dawn/day/dusk/night`); crossfading flat fills yields a flat fill, so the day→dusk turn paints a uniform **rgb(133,145,134)** — a colour in no token — across a 360 px band bounded by two hard edges against the opaque sections above and below `[D]`. The `motion-reduce:` fallback uses `bg-gradient-to-b` and is soft, correct and beautiful `[P]`. 03B specified *"opacity-crossfaded **gradient** layers"*; flat layers shipped. §19 inversion. | Give each DayField layer the vertical gradient the spec asked for, so the composite is always a gradient rather than a flat field, and let the top and bottom of each window resolve *into* the neighbouring section colour so the edges disappear. Verify by screenshotting scroll 5050/5350/5650 and 6500/6850 against the reduced-motion renders at the same positions — the motion-on frame must be at least as good as `[P]`. | motion-choreographer + design-systemist |
| **R2-01b** | MINOR | `DayField.tsx` (dawn→day window) | The first third of the signature is imperceptible: `#E9E4DA` → `#F1EEE6` is ~3% lightness `[B]`. A third of the journey does nothing a viewer can see. | Widen the dawn end of the ramp, or accept it as a deliberate "the light has not really started yet" and move the perceptible turn earlier. Decide, and record the decision in DESIGN.md so it stops looking like an oversight. | design-systemist |
| **R2-01c** | MINOR | `Hero.tsx:26,50-54` vs `03B` §Signature | 03B's other half — *"hero horizon line and sun-glow **position** shift with scroll progress for the first two viewports"* — is unbuilt. The glow ramps opacity 0→0.35 and never translates. | Add a `useTransform`-driven `y` on the glow layer (compositor-only, ≤8% depth per interaction-grammar rule 4). | motion-choreographer |
| **R1-04** | **MAJOR** | `Nav.tsx:18` | Nav field is hard-coded `bg-dawn`; a bone bar sits across the dusk table, the night verandah and the enquiry form `[E][F][K][M]`. Carried unfixed from round 1. The one element on screen 100% of the time is the one that opted out of the day journey. Also the cause of R2-03. | Drive the nav field from the same chapter thresholds the DayField uses — dawn → day → dusk → night — with the wordmark and links flipping to bone on the dark chapters, crossfaded at the same scroll positions. Add the token to DESIGN.md rather than improvising it in the component. | design-systemist → frontend-artisan |
| **R2-02** | **MAJOR** | `EnquiryForm.tsx:46-47, 89-94` | Two residuals on the primary conversion flow. (a) On success the form is replaced and `document.activeElement` becomes `BODY` — measured; the keyboard user's next Tab restarts at the top of a 9951 px page. (b) The `aria-live` region wraps the entire form, so an empty submit injects five identical "We need this one." strings into it *while* focus moves to `arrival` — the user hears the focused field's announcement plus four unattached repeats. | (a) Give the success line `tabIndex={-1}` and focus it when `status === "sent"`. (b) Shrink the live region to a dedicated status node carrying a summary ("Five fields need an answer"); leave per-field text to the already-correct `aria-describedby`. | frontend-artisan |
| **R1-13** | **MAJOR** (escalated from MINOR) | `Hero.tsx:80`, `Nav.tsx:43`, `EnquiryForm.tsx:51,114` | Tailwind v4 `transition-colors` includes `outline-color`. Measured on the hero CTA: focus ring is **1.21:1** at t=0, 2.14:1 at 80 ms, crosses the 3:1 floor only at ~200 ms. A keyboard user at normal speed never sees a compliant focus indicator on the CTA path. | `transition-[background-color]` on all four. Focus indicators must not animate. | frontend-artisan |
| **R1-11** | **MAJOR** | `page.tsx:329-335` | Still `<ul>` > `<div class="reveal">` × 5 > `<li>`. Invalid HTML; the days list is not a list to assistive tech. Named with its fix in round 1 and not done. | Make `Reveal` polymorphic (`as="li"`) or animate the `<li>` directly. Apply the same pattern anywhere `Reveal` wraps a structurally-constrained child. | frontend-artisan |
| **R1-05** | **MAJOR** | `public/images/hero-sea.jpg` · hero | Unchanged. The arrival frame — the experience thesis's most important moment — is the weakest image in the set, and the 1920 px transcode is **17 KB**, six times smaller than the next-smallest asset, because there is almost nothing in it. On 390×844 the `object-cover` crop lands entirely in sky. | Generate a portrait 4:5 / 9:16 companion in the same grade with the horizon in the lower third and something material in frame, and art-direct the mobile crop separately (`object-position` at minimum). §10: mobile is independently art-directed. | visual-asset-director → frontend-artisan |
| **R1-06** | **MAJOR** | `page.tsx:156-225` · villas, mobile | Desktop offset triptych still collapses to image/name/line/facts × 3 `[m4]`. The stated emotional peak is the flattest section on the dominant device. §12 violation, named in round 1, unchanged. | Recompose for touch: full-bleed portrait per villa with the name set over the image and facts as a single hairline row, or a deliberate scale rhythm (one large, two intimate). Preserve the idea — three named characters, asymmetric attention — not the desktop implementation. | frontend-artisan |
| **R1-09** | **MAJOR** | `06_copydeck` · villas / place / footer | 369 rendered words, four *fewer* than round 1. A guest deciding a 3–5 night stay still cannot learn the price register, how to get there beyond "an hour south of the airport", or the season. Nothing was written. | Under 120 added words, in register: a rates line ("Rates on enquiry, all meals included" or equivalent authored placeholder), a two-line getting-here, one honest season line. Occupancy is already carried by the villa facts. No third-party proof. | story-copywriter |
| **R1-04B** | **MAJOR** | villas / place · evidence gap | "Deep verandah" and "twelve seats" are now evidenced; **outdoor shower, garden court and pantry kitchen still are not.** One frame per villa, no second interior, no gallery, no lightbox, no detail path (`<picture>` 0). | Three more frames in the existing grade — one per unevidenced fact — revealed in place at tidal speed rather than in carousel chrome. Keyboard-operable, reduced-motion safe. Every asserted fact gets one frame behind it. | visual-asset-director + frontend-artisan |
| **R2-03** | MINOR | `Nav.tsx:16-20` · no-JS | With JS disabled the nav field's `opacity` stays at its SSR value of 0, so over the night sections the ink wordmark and links are **invisible** — `[U]` shows a header containing nothing but the kokum pill. Newly visible because R1-03's fix made the rest of the page render. | Ship a non-JS default field for the header (CSS-driven, chapter-aware) and let the motion value modulate it. The R1-04 fix should subsume this — verify with JS disabled. | frontend-artisan |
| **R1-10** | MINOR (was MAJOR) | `page.tsx:242,300` · mobile | Both turns are still `h-[40vh]` with identical duration and nothing crossing either boundary. On desktop the colour turn now justifies the space; on mobile `[m6]` the villas→dusk gap is a near-full viewport of empty cream containing one 17 px link. | Differentiate the two turns (dusk falls quickly, night settles slowly) and shorten the first on small viewports. Carry one element across each boundary — a hairline horizon, a held line of type — per §8. | frontend-artisan + design-systemist |
| **R1-15** | MINOR | `page.tsx:227-236` | The villas CTA still floats at `md:self-end` with no alignment relationship to any column, and on mobile it is a **17 px-tall** target alone in an empty viewport `[m6]`. | Anchor it to the Jackfruit column or make it a full-width chapter-closing rule, and give it a ≥44 px hit area on touch. | frontend-artisan |
| **R1-14** | MINOR | `EnquiryForm.tsx:54` | Error text is `--amber`, the same colour as the menu poem and the section labels, so five errors read as annotation `[M]`. The field's own border does not change state either. | Add a `--kokum-light` token clearing 4.5:1 on `--night`, use it for error text only, and give the invalid field's bottom border the same treatment so the error has a non-text affordance. | design-systemist |
| **R1-18** | MINOR | `Nav.tsx:32-40` | Below 640 px the Villas/Table/Days links are `hidden` with no replacement; in-page navigation on mobile is scroll-only until the footer. | A chapter marker rail or one quiet in-page index. §12 asks for a *different* interaction, not a removed one. | frontend-artisan |
| **R1-16** | MINOR | `page.tsx:51-79` · idea | The thesis chapter is still the only section with no heading, so it is absent from the outline and skipped by heading navigation. | Visually-hidden `<h2>` ("Susegad"). | frontend-artisan |
| **R1-17** | MINOR | `globals.css` | `color-scheme` still `normal`; the native date panel and number spinners open light-chrome inside the dark form; the `dd/mm/yyyy` glyph in `[M]` is the only undesigned pixel set on the page. | `color-scheme: dark` on `.on-dark` (or the form), and style the picker indicator to the field language. | frontend-artisan |
| **R1-19** | MINOR | `layout.tsx:29`, `app/icon.svg` | `/opengraph-image` → 404; OG still points at `hero-sea.jpg`, which at 17 KB is a near-white rectangle with no name on it. The two-wave mark is still favicon-only. | Dedicated `opengraph-image` carrying mark, wordmark and the hero line; put the mark into the nav or use it as a chapter marker. | visual-asset-director |
| **R1-04C** | MINOR | assets · motion | `<video>` 0. With `motion_appetite: cinematic-restrained` and a thesis of "the first hour of the holiday", one held ambient loop would carry "slow" further than any gradient. | One short silent `poster`-backed loop as the Place environment; reduced-motion serves the still. Budget it against the existing 1748 KB — do not simply add. | visual-asset-director + motion-choreographer |
| **R2-04** | MINOR | payload | 1748 KB / 25 requests after full scroll, up 152% from 693 KB. `resort-headland.jpg` alone is **373 KB** at w=1920 q75 — a quarter of the page. ~576 KB of uncompressed JS for one scroll listener, one IntersectionObserver and a form. No CWV breached; this is a trajectory note. | Drop `resort-headland` to q65 and cap at 1600w (it is a soft, low-contrast frame and will not show it); confirm the motion bundle is not pulling more of `motion/react` than the four hooks in use. | frontend-artisan |
| **R1-23** | POLISH | `EnquiryForm.tsx:97` | Tab stop 10 (the native calendar picker indicator) computes `outline: 3px none` — an invisible focus stop. | Style `::-webkit-calendar-picker-indicator` with a visible focus treatment, or replace the date field with three plain segments in the site's own language. | frontend-artisan |
| **R1-22** | POLISH | `Nav.tsx:43` | Nav "Enquire" pill measures 40 px. Eight interactive targets are under 44 px on mobile. | `py-3` at the mobile breakpoint; audit the footer links and the villas CTA at the same time. | frontend-artisan |
| **R2-05** | POLISH | `page.tsx:45` | No skip link on a 9951 px single-page document. | `<a href="#idea" class="sr-only focus:not-sr-only">Skip to content</a>` as the first focusable element. | frontend-artisan |
| **R1-21** | POLISH | `app/` | `robots.txt` 404, `sitemap.xml` 404, no `theme-color` (mobile browser chrome stays default through a page that runs pale to near-black), no `LodgingBusiness` JSON-LD despite a real address in the footer. `not-found.tsx` was added — credit for that. | Add all four. JSON-LD is a free win on the semantics axis. | frontend-artisan |

**Dispatch:** frontend-artisan (13 findings — the backlog clear-out first: R1-11, R1-13, R1-16, R1-17, R1-22, R1-23, R2-05, R2-03) · motion-choreographer + design-systemist (**R2-01 — the round's headline finding, start first**) · design-systemist (R1-04, R1-14, R2-01b) · visual-asset-director (R1-05, R1-04B, R1-19, R1-04C) · story-copywriter (R1-09) · frontend-artisan (R1-06, R1-15, R1-10).

**What must not be "fixed" in round 3.** The copy register (0 em-dashes, 0 slop, re-verified in rendered text). The motion temperament — one easing, one entrance grammar, no idle motion, compositor-only — which is genuinely disciplined and which R2-01 does not threaten. The `Reveal` architecture: CSS hidden state gated behind `(prefers-reduced-motion: no-preference) and (scripting: enabled)`, JS opting *into* animation, is the correct pattern and is the reason the no-JS and reduced-motion tiers both pass. The DayField's measured-from-DOM window architecture — the defect is the fill type, not the mechanism. The form's ARIA wiring, which is now correct on every point I could measure. The grade, framing discipline and no-people rule across all ten images. And the short-viewport type scale, which is the best small piece of design thinking added this round.

**Round 3 preconditions:** (1) verify every finding above as fixed / regressed / open before scoring; (2) capture the transition frames deliberately — scroll 5050 / 5350 / 5650 / 6500 / 6850 at 1440 and the mobile equivalents — and compare each against its `prefers-reduced-motion` twin, because R2-01 is invisible in a full-page screenshot; (3) re-run the throttled LCP trace, not only the clean one; (4) a fresh critic — no agent validates its own fix (§16).

---

## 7. Capture index

Round-2 supplied captures: `_workspace/10_gauntlet/round-2-captures/` — `desktop-hero.png`, `desktop-full.png`, `tablet-full.png`, `mobile-full.png`, `landscape-phone-hero.png` (all read; `landscape-phone-hero.png` confirms R1-01 fixed).

My own re-renders, referenced by tag above, at `/private/tmp/claude-501/-Users-smac-orca-projects-smart-ai-agents/3e6f1f58-851a-456a-98e2-2f73402bedf9/scratchpad/shots/`:

| Tag | File | What it proves |
|---|---|---|
| `[B]` | `B-dawnday-1000.png` | dawn→day turn is imperceptible (R2-01b) |
| `[D]` | `D-duskturn-5350.png` | **the round's key frame** — three hard bands, off-palette rgb(133,145,134) slab (R2-01) |
| `[E]` | `E-duskturn-5650.png` | residual tonal seam at window/section boundary; cream nav over dark (R1-04) |
| `[F]` | `F-nightturn-6500.png` | dusk→night turn, the softest of the three; empty runway above it |
| `[H][I][J][K][L]` | `H-vp-2400` … `L-vp-8900.png` | §18 random-frame sample at 1440 — all composed; `[K]` is the site's best frame |
| `[P]` | `P-rm-duskturn.png` | **the comparison frame** — same scroll, reduced motion, soft correct gradient |
| `[Q]` | `Q-rm-idea.png` | reduced-motion idea window |
| `[S][T][U]` | `S-nojs-duskturn`, `T-nojs-night`, `U-nojs-form.png` | no-JS: content renders (R1-03 fixed); nav invisible over dark (R2-03) |
| `[M][N]` | `M-form-errors.png`, `N-form-success.png` | error and success states, amber error colour, native date glyph |
| `[m1]…[m9]` | `m1-hero` … `m9-form.png` | 390×844 sweep; `[m4]` stacked villas (R1-06), `[m6]` empty gap + 17 px orphan (R1-15, R1-10) |
