# Round 1 Scorecard — Slow Waves

**Judge:** critic-gauntlet (fresh, no authorship stake)
**Date:** 2026-08-16 · **Round:** 1 of max 4 · **Movement:** n/a (first scored round)
**Governing docs:** constitution §14–§21, quality-gate §2/§2B/§3
**Verdict: ITERATE** — 66/100 on the quality-gate rubric; 10 of 12 constitution dimensions below floor; 2 critic-issued BLOCKERs.

---

## 0. Capture protocol failure (read this before anything else)

The supplied captures in `round-1-captures/` are **not usable as primary evidence for anything below the fold.** `desktop-full.png`, `tablet-full.png` and `mobile-full.png` show the page as ~80% empty fields with only the hero, one image and the footer rendered.

Cause, verified: every content block is wrapped in `Reveal` (`site/src/components/Reveal.tsx`), which ships `initial={{opacity:0, y:14}}`. The served HTML confirms it — `curl http://localhost:3777/` returns `<div style="opacity:0;transform:translateY(14px)">` around every block. A full-page screenshot taken without a scroll pass never fires the IntersectionObserver, so nothing reveals and no lazy image loads. Scoring the site from those files would have produced a catastrophically wrong verdict.

**I re-rendered the site myself** (Playwright, Chromium, `localhost:3777`, slow scroll pass to trigger every reveal, then six viewport samples per breakpoint) and judged from that. All screenshot claims below cite my re-render unless they name a supplied file. Round 2's capture step must scroll before it shoots.

Secondary consequence, and this one is a real defect not an artifact: see finding **R1-03**.

---

## 1. Instrument table

| Instrument | Value | Threshold | Status |
|---|---|---|---|
| LCP (clean lab, 1440×900) | **1656 ms** (element: `H1.font-display`) | ≤ 2500 ms | PASS — confirms frozen 1676 ms |
| LCP (Slow-4G 1.6 Mbps/150 ms + 4× CPU) | **3668 ms** | ≤ 2500 ms | **FAIL (+47%)** |
| FCP clean / throttled | 168 ms / 676 ms | — | FCP→LCP gap is 1.49 s clean, 2.99 s throttled — pure JS delay |
| CLS | **0.0001** | ≤ 0.1 | PASS — confirms frozen 0.0000 |
| Transfer / requests | 693 KB / 16 | — | PASS (7 source JPEGs = 3.2 MB on disk, next/image transcodes) |
| Console errors / warnings | 0 / 0 | 0 | PASS |
| Page errors under hostile input (8× wheel-slam, 12× anchor spam, back-nav, 2× resize) | 0 | 0 | PASS |
| Horizontal scroll @ 320 / 390 / 768 / 844 / 1440 / 1920 / 2560 | none | none | PASS (extended beyond the frozen set) |
| Em-dash count, rendered text | 0 | 0 | PASS |
| En-dash count, rendered text | 0 | — | PASS |
| Banned-slop word hits (20-term list) | 0 | 0 | PASS |
| Heading order | h1 → h2×5 → h3×3, no skips | valid | PASS |
| Labelled landmarks | 7 `<section aria-label>` | — | PASS |
| Images: lazy / priority | 6 lazy / 1 priority | — | PASS |
| Alt text | 7/7, descriptive, non-redundant | 100% | PASS |
| **Property-establishing frames** (aerial, site-in-landscape, villa exterior, dining room, resort shoreline, second interior per villa) | **0 of 7 images** | ≥1 per category for a hospitality property | **FAIL** |
| `<video>` / `<picture>` / gallery elements | 0 / 0 / 0 | — | **FAIL** — no ambient loop, no gallery, no art-directed sources |
| Facts asserted with no visual evidence | outdoor shower, garden court, deep verandah, pantry kitchen, private pool (×1 partial), twelve-seat kitchen | 0 | **FAIL** |
| Invalid HTML nesting | **`<ul>` > `<div>` > `<li>` ×5** | 0 | **FAIL** |
| Non-text contrast, form input borders (`border-bone/30` on `--night`) | **2.41:1** | ≥ 3:1 | **FAIL** |
| Text contrast, villa facts (`text-ink/55` on `--day`) | **3.46:1** | ≥ 4.5:1 | **FAIL** |
| Text contrast, body on dark (`text-bone/70` on `--night`) | 6.78:1 | ≥ 4.5:1 | PASS |
| Focus ring, dark sections (amber on `--night`) | 5.87:1 | ≥ 3:1 | PASS |
| Focus ring, light sections (kokum on `--day`) | 7.19:1 | ≥ 3:1 | PASS (but see R1-13 — it fades in) |
| Keyboard: trap / lost focus / focus off-screen | none / none / none | none | PASS (verified 24 tab stops, focus scrolls into view after smooth-scroll settles) |
| Reduced-motion render (`prefers-reduced-motion: reduce`) | content renders, day-journey intact, hover exhale off, smooth-scroll off | complete | PASS |
| No-JS render | **hero H1, subtext, CTA and all body content invisible** | usable | **FAIL** |
| ui-craft `score_ui` / `check_anti_slop` / `tokens_lint` / `check_fold` | unavailable to this judge | — | **INSTRUMENTS-PARTIAL** — token/slop dimensions scored from panel reasoning + manual audit, not from instrument numbers |

---

## 2. Jury perspectives — the strongest case AGAINST

### Creative Director
"There is one good idea here and it is real: the page has a time of day. I will grant that. Now look at what is on screen 100% of the time — a bone-coloured bar (`--dawn #E9E4DA`) pinned to the top of a page that spends two-thirds of its length in deep palm green. My re-render at scroll 0.74 shows a pale band sitting across the night verandah image and again across the enquiry form. The direction doc says *'the page owns its light'* and *'no `prefers-color-scheme` flip, the day journey IS the theme system'* — and then the one persistent element opted out of the journey. That is not a detail. It is the frame around every dark chapter, and it announces that the day-clock is a background trick rather than a system.

Second, and this is the one that would actually end the discussion in a jury room: **the site never shows the property.** I enumerated all seven images. A sea horizon. A public lane that is not on the property. One verandah. One bed. One small pool. A close-up of bread. One verandah at night. There is no aerial, no site-in-its-landscape establishing frame, no exterior of a single villa, no dining room for the twelve seats it promises, no shoreline belonging to the resort, no second interior for any villa, and no video of any kind. I am being asked to enquire about a nine-villa property I have never seen. 'Restraint' is a defensible art direction for *how* you show a place; it is not a defence for not showing it. Aman and Tandjung Sari — the benchmarks in `02_references` — both open with the property in its landscape and both carry a full gallery; the restraint principle the reference matrix extracted was 'photography is environment, few and huge', not 'photography is fragments'. Six of the seven frames are detail crops. The set has no establishing shot, which in film terms is exactly the error: we are in close-up for the entire picture and the audience never learns where they are.

Worse, the copy asserts things the imagery never evidences: outdoor shower, garden court, deep verandah, pantry kitchen, a twelve-seat kitchen. Those are the specific details that convert a design-literate guest, and every one of them is a claim in 13px sans with nothing behind it.

Third: the arrival. Open `mobile-hero.png` and tell me what the photograph is of. It is haze. `hero-sea.jpg` is a 16:9 sea-and-cloud frame `object-cover`'d into a 390×844 portrait, so the crop lands entirely in featureless sky. The single most important art-directed moment on the site — the first hour of the holiday, per the experience thesis — has no subject on the viewport where most of this audience lives. And on desktop the hero is still the weakest image in an otherwise excellent set."

### Award Jury
"Run the screenshot test properly and it fails. Of six random viewport frames I sampled at 1440: `vp3` is 81% empty gradient with an orphaned 'ENQUIRE FOR DATES' link floating at x=843 with no alignment relationship to anything on the page; `vp4` opens with 390px of empty dusk field crossed by that pale nav band; `vp1` opens with 200px of unresolved bone before the lane image. Three of six frames are not composed. The cause is the same twice over: two identical `h-[40vh]` gradient dividers (`page.tsx:210` and `page.tsx:253`) plus `pb-44`, producing ~730px of nothing, rendered the same way both times. The day turning from afternoon to dusk and from dusk to night are different events and they are given identical, arbitrary durations.

And the content. 373 words. I am asked to enquire about a 3–5 night stay and I cannot learn what it costs, in what register, how to get there beyond 'an hour south of the airport', how many bedrooms any villa has, or whether there is availability. 'Rates on enquiry' is a legitimate luxury answer; *silence* is not the same thing as restraint. The writing that exists is excellent — 'A book, face-down since Tuesday' is the best line on any hospitality site I have read this year — but excellence in 373 words does not clear the content axis when the site's whole purpose is a transaction."

### Motion Director
"I read the code, because screenshots cannot witness this. The temperament is genuinely singular and I will defend it: one easing (`cubic-bezier(0.25,0.8,0.4,1)`), durations 700/900/1200, opacity-and-rise only, no lateral entrance anywhere, no bounce, no idle loops, no shimmer, hover exhale at 1.03/900ms behind a `(hover:hover)` guard, reduced-motion tiered and *verified rendering content*. Compositor-only properties throughout. That is disciplined work and most sites fail it.

Now the disqualifying part. `03B_experience-director_experience.md` specifies the signature moment: *'The day turns as you scroll… the page's background is one continuous scroll-linked gradient journey… hero horizon line and sun-glow position shift with scroll progress for the first two viewports… This is what visitors remember.'* **It was not built.** What shipped is two static CSS `bg-gradient-to-b` divider divs and per-section flat fields — which 03B itself defines as the *Tier C mobile/low-power fallback*. The fallback shipped as the product. The only scroll-linked motion on the page is in `Hero.tsx`: a 1.06 image scale, a radial-glow opacity ramp 0→0.35, and a 60px text drift. Constitution §9: 'Every project receives one memorable signature interaction. One.' This project received zero. Ask five critics what interaction they remember and they will describe a colour sequence, which is design, not motion.

Third, a defect: `Hero.tsx:64-70` sets `initial={{opacity:0,y:18}}`, `animate={{opacity:1,y:0}}` and `style={{y: drift}}` on the same element. A MotionValue bound in `style` takes precedence over `animate` for that axis, so the specced 18px hero rise never runs — the entrance is opacity-only. The one macro entrance on the page is half-built and nobody noticed because the fade covers for it."

### Creative Developer
"The LCP element is the `<h1>`, and the `<h1>` ships to the browser at `opacity:0`. Confirmed in the served HTML: `<div style="opacity:0;transform:translateY(18px)">`. So the site's message is painted only after React hydrates, motion/react boots, a 200ms delay elapses and a 1200ms animation runs. Clean lab that costs you 1.49s between FCP (168ms) and LCP (1656ms) — a second and a half of a beautiful photograph with no words on it. Throttle to Slow-4G and 4× CPU, which is a Mumbai commuter on a mid-range Android, and **LCP is 3668ms**. The frozen 1676ms is true and it is also the best case you will ever see. Constitution §21.9 says 'performance remains excellent under realistic conditions.' It does not.

Same root cause, worse symptom: with JavaScript disabled the page renders the nav and a photograph and **nothing else** — no headline, no subtext, no CTA, no villas, no form. I have the screenshot. That is not a hypothetical user; that is any hydration failure, any blocked chunk on a flaky connection, any non-rendering scraper.

Also: `page.tsx:279` wraps each `<li>` in a `Reveal`, which emits a `<div>` — so the served markup is `<ul><div><li>…</li></div>…</ul>`. Invalid, and the days list is not a list to assistive tech. And `Hero.tsx:71` carries `font-400`, which is not a Tailwind utility and does nothing. Small, but it is the kind of thing that says nobody read the compiled output."

### Accessibility Critic
"The floor work is done and I will say so: 7 labelled landmarks, clean heading order, real alt text on all 7 images, every input has a bound `<label>`, focus-visible outlines defined per field including an `.on-dark` amber variant at 5.87:1, no keyboard trap across 24 tab stops, focus scrolls into view, reduced motion honoured *and actually rendering content* (I checked, because a `Reveal` component is exactly where that breaks).

Now the enquiry form, which is the entire business purpose of this page. I submitted it empty. Five `role="alert"` nodes fire simultaneously with the identical string 'We need this one.' — a screen reader user hears the same sentence five times with no field association, because **no input carries `aria-invalid`, `aria-describedby` or `required`** (measured: all six are `null`). Focus stays on the submit button; nothing moves the user to the first error. Then I filled it correctly and submitted: the success message is injected into the DOM *inside* a freshly-created `aria-live="polite"` region, and a live region that does not exist before its content changes is commonly never announced — and focus dropped to `<body>` when the form was removed. So a screen reader user can complete the primary conversion flow and receive no confirmation that anything happened.

Contrast: the input bottom borders that are the *only* affordance identifying those fields are `border-bone/30` = **2.41:1** against `--night`, under the 3:1 non-text floor. The villa facts line is `text-ink/55` = **3.46:1**, under the 4.5:1 text floor. Both are on the two most important sections of the page. No skip link. The `<input type="date">` costs four tab stops, one of which (the native picker indicator) has `outline: none`. And `color-scheme` is never declared, so the date picker panel and number spinners open light-chrome inside a dark form."

### Hostile User
"I rotated my phone. At 844×390 the `<h1>` measures `top: 0` under a 64px fixed header — 'The sea is not' prints straight through the 'Slow Waves' wordmark and both become unreadable. I have the screenshot. Every phone in landscape and every short desktop window does this.

I scrolled fast. Between the villas and dinner there is most of a viewport of nothing, twice. I get that slow is the product, but slow is a *pace*, not an *absence*; nothing is happening in those 730 pixels, so I flick past them and the deceleration you designed never lands.

On my phone the nav is a wordmark and one button. There is no way to reach Villas, Table or Days except scrolling the whole page or finding the footer. The desktop villa triptych — your stated emotional peak — becomes image, name, line, facts, repeat: a vertical inventory list. The peak is flattest on the device most of your audience will use.

And I still do not know what this place looks like. I am spending real money on a villa for four nights. Every resort site I have ever used shows me the property from above, the grounds, the room I would actually sleep in from more than one angle, the pool, where dinner happens. This one showed me a road, a loaf of bread and three fragments. I clicked looking for a gallery. There is no gallery. There is no video. I would open a competitor's site in a second tab to find out what the property is, and I would book from that tab.

And when I got the form wrong, the error text was amber — the same amber as the menu poem and the section labels. It read as decoration. Nothing told me I had a problem."

---

## 3. Constitution §16 — scored 0–10 with floors

| Dimension | Floor | Score | Floor | Decisive evidence |
|---|---:|---:|:--:|---|
| Art direction | 8.5 | **7.5** | FAIL | Fixed `bg-dawn` nav band over every dark chapter (`Nav.tsx:18`); mobile hero crop is featureless haze |
| Composition | 8.5 | **7.0** | FAIL | 3 of 6 sampled viewports uncomposed; ~730px identical dead gradient ×2; orphaned villas CTA |
| Typography | 8.5 | **8.5** | PASS | Cormorant at 112px is architectural; italic "hurry." lands; two registers held; measure controlled; `font-400` dead class + arbitrary rag on the Table h2 cost the half-point |
| Imagery | 8.5 | **6.0** | FAIL | **0 of 7 frames show the property** — no aerial, no site-in-landscape, no villa exterior, no dining room, no gallery, no video; 6 of 7 are detail crops with no establishing shot. Grade coherence is good and buys back nothing here. Hero is the weakest frame and carries the arrival; mark is favicon-only; OG card is a blank pale photo |
| UX | 8.5 | **6.0** | FAIL | Cannot see the property before being asked to enquire; no gallery affordance; 373 words with no rates register, no getting-here, no villa detail; facts asserted with no visual evidence; mobile loses all in-page nav; error state reads as decoration |
| Motion | 8.5 | **6.5** | FAIL | Specced signature moment not built (Tier C fallback shipped as product); hero `style.y`/`animate.y` conflict kills the entrance rise. Temperament discipline is the only thing holding this above 6 |
| Originality | 8.0 | **7.5** | FAIL | Day-clock survives the §20 swap; the layout vocabulary underneath it does not — full-bleed/text-block ×4, offset triptych, dark form is stock quiet-luxury |
| Narrative | 8.0 | **8.5** | PASS | Chapters map to hours without explaining themselves; copy is specific and voiced; 0 em-dashes, 0 slop words, 0 fabricated proof, all verified in rendered text |
| Responsive design | 8.5 | **5.5** | FAIL | H1/nav collision at 844×390 (measured `top:0`); mobile villas are stacked desktop columns (§12 explicit violation); no art-directed mobile crop |
| Performance | 8.5 | **7.5** | FAIL | Clean numbers are excellent; JS-gated LCP element gives 3668 ms throttled and a blank page without JS |
| Accessibility | 8.0 | **6.0** | FAIL | Form has no `aria-invalid`/`aria-describedby`/`required`, no focus management on error or success; 2.41:1 input borders; 3.46:1 villa facts; `<ul>`>`<div>`>`<li>`; no skip link |
| Implementation polish | 8.5 | **7.0** | FAIL | Invalid list nesting; dead `font-400`; no `color-scheme`; no robots/sitemap/OG image/theme-color; `transition-colors` animates `outline-color` |

**Dimensions clearing floor: 2 of 12.** Constitution §16: average cannot rescue this.

### Parallel quality-gate 100-point rubric
| Axis | Pts | Score |
|---|---:|---:|
| Direction, creativity & innovation | 20 | 12.5 |
| Typography & layout craft | 15 | 11.0 |
| Copy & content | 15 | 10.5 |
| Motion & interaction | 15 | 9.0 |
| Imagery & brand | 10 | 5.5 |
| System integrity | 10 | 8.5 |
| Performance & semantics | 10 | 6.5 |
| A11y & robustness | 5 | 2.5 |
| **Total** | **100** | **66.0** |

---

## 4. The four tests (§17–§20)

**§17 Memory test — PASS (with one hole).** After three minutes I remember: (1) "The sea is not in a hurry." — brand-specific, unborrowable; (2) the page got dark as the day ended, and dinner arrived at dusk; (3) the laterite lane through the palms; (4) "A book, face-down since Tuesday." None of that is "smooth scrolling / nice typography / animations". This is the site's real achievement and it should be defended in round 2. **The hole:** §17 asks for "a specific interaction or scene". I have four scenes and zero interactions, because the signature moment was not built.

**§18 Screenshot test — FAIL.** Six random 1440×900 frames from the re-render: `vp0` composed; `vp1` marginal (200px unresolved bone above the lane image); `vp2` composed; `vp3` **fail** (81% empty gradient, orphaned CTA); `vp4` **fail** (390px empty dusk + pale nav band across it); `vp5` marginal (clipped line, empty right half). Two hard failures and two marginals out of six, from two repeated structural causes.

**§19 No-motion test — PASS.** Verified under `prefers-reduced-motion: reduce`, not assumed: content renders (screenshot of the Jackfruit block fully visible), the dawn→day→dusk→night journey survives intact because it is carried by colour rather than animation, `.exhale` hover is media-query-gated off, `scroll-behavior` reverts to `auto`. This is the cleanest thing in the build and it is exactly what 03B promised. **Note the distinction:** this passes; the *no-JavaScript* case (R1-03) fails badly, and they are different tests.

**§20 Originality test — MARGINAL FAIL.** Swap the logo, copy and imagery. What survives that would not survive on a competitor: the day-clock structure — real, structural, and not a thing I can name another resort site doing. What survives that *is* every competitor: full-bleed-image-then-left-aligned-text-block used four times, an offset image triptych, tracked uppercase micro-labels, a bottom-border form on a dark field, a serif wordmark as the entire identity. The concept clears §20; the composition vocabulary underneath it does not, and with no signature interaction there is nothing else holding the difference.

---

## 5. Ranked fix list

| # | Sev | File / section | Defect (evidence) | Fix direction | Owner |
|---|---|---|---|---|---|
| R1-01 | **BLOCKER** | `Hero.tsx:35` + `Nav.tsx:15` · hero | At 844×390 the `<h1>` measures `top: 0` beneath the 64px fixed header; "The sea is not" overprints the "Slow Waves" wordmark and both are illegible. Reproduces on any phone in landscape and any short desktop window. | Guard the hero content block against the header: `pt-24` on the inner container, or `min-h-[max(100dvh,32rem)]` plus `justify-end` with a top safe zone. Re-verify at 844×390, 1024×420 and 1440×400. | frontend-artisan |
| R1-02 | MAJOR | `03B` §Signature vs `page.tsx:210,253` | The specced signature moment ("the day turns as you scroll", continuous scroll-linked colour field + hero horizon/sun-glow shift) was not built. Two static `bg-gradient-to-b` dividers shipped — which 03B defines as the *Tier C* fallback. Site has zero signature interaction (§9, §17). | Build the Tier A version: one fixed colour-field layer, opacity-crossfaded gradient stops driven by `useScroll` motion values (compositor-cheap, as specced); keep the current static fields as the Tier C / reduced-motion path. One macro effect, nothing else scroll-links. | motion-choreographer |
| R1-03 | MAJOR | `Hero.tsx:64-70`, `Reveal.tsx:25` | LCP element (`<h1>`) ships at `opacity:0` in SSR HTML. Clean FCP 168ms → LCP 1656ms (1.49s of JS gap); **throttled LCP 3668ms, +47% over budget**. With JS disabled the page renders nav + photograph and nothing else. | Render the hero H1/subtext/CTA visible in HTML and animate entrance via CSS (`@starting-style` or a keyframe on a hydration class), so first paint carries the message. For `Reveal`, ship visible-by-default with a `<noscript>`/no-JS-safe fallback and let JS opt *into* the hidden start state. | frontend-artisan |
| R1-04 | MAJOR | `Nav.tsx:18` | Nav field is hard-coded `bg-dawn` (`#E9E4DA`), so a bone bar sits across every dusk and night chapter — visible in re-render `vp4` and `vp5` and in the reduced-motion capture. The one element that opted out of the day journey, on screen 100% of the time. | Drive the nav field from the same day-clock the page uses: chapter-aware token (dawn → day → dusk → night) with the link/wordmark colour flipping to `--bone-text` on dark, crossfaded at the same thresholds as the section fields. Add the token to DESIGN.md so it is not improvised in the component. | design-systemist → frontend-artisan |
| R1-04A | **BLOCKER** | `public/images/*` (all 7) · whole site | **The site never shows the property.** Enumerated: sea horizon, a public lane, one verandah, one bed, one small pool, a bread close-up, one night verandah. Zero aerial/drone frames, zero site-in-landscape establishing shot, zero villa exteriors, zero dining room for the promised twelve seats, zero resort shoreline, zero second interior per villa, zero gallery, zero video (`<video>`: 0, `<picture>`: 0, gallery elements: 0). Six of seven frames are detail crops with no establishing shot. A guest is asked to enquire about a nine-villa property they have never seen. Restraint governs *how* a place is shown, not *whether* it is. | Extend the set with the establishing tier, in the same monsoon-soft grade, same no-people rule, same lens language: (1) one high/aerial frame of the property in its coconut grove with the shoreline — the shot that answers "where am I"; (2) one villa exterior in the grove; (3) the twelve-seat kitchen/dining room; (4) the resort's own beach or waterline edge; (5) a second interior per villa (the outdoor shower, the garden court, the pantry kitchen — the facts the copy already asserts). Place the aerial as the Place chapter's environment so it reads as art direction rather than a bolted-on gallery. Extend the manifest and run the §6 set review before build. | visual-asset-director |
| R1-04B | MAJOR | villas / place · no gallery or detail affordance | Villa facts assert outdoor shower, garden court, deep verandah, pantry kitchen and a twelve-seat kitchen; not one is evidenced by an image. There is no gallery, lightbox or per-villa detail path anywhere on the site — the single most-used affordance on any luxury hospitality site is absent, so a guest who wants to see more has nowhere to go and leaves. | Add a per-villa detail path in the site's own language: a quiet 3–4 frame set per villa revealed in place (not a carousel, not a lightbox chrome — surfacing at tidal speed, consistent with the interaction grammar), or three chapter-scale full-bleed frames per villa. Every asserted fact should have one frame behind it. Keyboard-operable, reduced-motion safe. | frontend-artisan + visual-asset-director |
| R1-04C | MINOR | assets · motion | `motion_appetite: cinematic-restrained` and an experience thesis of "the first hour of the holiday", yet there is no moving image anywhere. A single held ambient loop (palms moving, water at the shoreline, lantern light) would carry "slow" further than any gradient, and is the one place video is genuinely on-brief rather than decorative. | One short, silent, `poster`-backed loop as the Place or Arrival environment. Autoplay muted, `prefers-reduced-motion` serves the still poster, budget it inside the current 693 KB envelope or lazy-mount below the fold. | visual-asset-director + motion-choreographer |
| R1-05 | MAJOR | `public/images/hero-sea.jpg` · hero, mobile | `object-cover` of a landscape sea frame into 390×844 lands entirely in featureless sky; `mobile-hero.png` shows ~430px of blank haze above the headline. The arrival — the experience thesis's most important moment — has no subject on the dominant viewport. | Art-direct a portrait crop: either a second generated frame at 4:5/9:16 with the horizon placed in the lower third, or `object-position` plus a tighter source. Same grade, same set. §10: mobile is independently art-directed, not a compressed desktop. | visual-asset-director → frontend-artisan |
| R1-06 | MAJOR | `page.tsx:122-205` · villas, mobile | Desktop offset triptych collapses to image/name/line/facts × 3 stacked — the exact "merely stack desktop columns" §12 forbids. The stated emotional PEAK is the flattest section on the device most of this audience uses. | Recompose the peak for touch: full-bleed portrait per villa with the name set over the image and the facts as a single hairline row, or a deliberate scale rhythm (one large, two intimate). Preserve the idea (three named characters, asymmetric attention), not the desktop implementation. | frontend-artisan |
| R1-07 | MAJOR | `EnquiryForm.tsx:61-115` | Measured: all 6 inputs have `aria-invalid: null`, `aria-describedby: null`, `required: false`. Empty submit fires 5 identical unassociated `role="alert"`s; focus stays on the submit button. On success the message is injected *with* its `aria-live` region (likely never announced) and focus drops to `<body>`. Primary conversion flow. | Bind each error with `aria-describedby` + `aria-invalid="true"`; add `required`/`aria-required`; move focus to the first invalid field on failed submit; mount the live region on first render and write into it; move focus to the success heading when the form is replaced. | frontend-artisan |
| R1-08 | MAJOR | `05_design-system` palette · `EnquiryForm.tsx:55`, `page.tsx:141,165,189` | `border-bone/30` on `--night` = **2.41:1** (floor 3:1) — the only affordance identifying the enquiry fields. `text-ink/55` on `--day` = **3.46:1** (floor 4.5:1) on the villa facts line. | Raise input borders to `bone/45` or higher (≥3:1) and villa facts to `ink/70` (≥4.5:1). Add both as named semantic tokens so the opacity values stop being improvised at call sites. | design-systemist |
| R1-09 | MAJOR | `06_copydeck` · villas / place / footer | 373 rendered words. A guest deciding a 3–5 night stay cannot learn the price register, how to get there beyond "an hour south of the airport", bedroom counts, or season/availability. The site asks for a transaction it has not equipped the reader to make. | Add, in register, without breaking restraint: a rates line ("Rates from … on enquiry, all meals included" or equivalent authored placeholder), a two-line getting-here, a bedroom/occupancy fact per villa, and one honest season line. Keep it under 120 added words. No third-party proof. | story-copywriter |
| R1-10 | MAJOR | `page.tsx:210,253` | Two identical `h-[40vh]` gradient dividers; with `pb-44` above, ~730px of empty field before the Table (re-render `vp3`: 81% of the frame is nothing). Afternoon→dusk and dusk→night are different events given identical arbitrary durations. | Differentiate the two turns and shorten the first: dusk falls quickly, night settles slowly. Carry something across each boundary (a hairline horizon, a held line of type, an image edge) so the transition answers "why does this appear now?" per §8, instead of being blank runway. | frontend-artisan + design-systemist |
| R1-11 | MAJOR | `page.tsx:277-285` · days | Served HTML is `<ul><div style="opacity:0"><li>…</li></div>…</ul>` ×5. Invalid nesting; the days list is not exposed as a list to assistive tech. | Make `Reveal` polymorphic (`as="li"`) or animate the `<li>` directly with `motion.li`. Same fix pattern anywhere else `Reveal` wraps a structurally-constrained child. | frontend-artisan |
| R1-12 | MINOR | `Hero.tsx:64-70` | `animate={{y:0}}` from `initial y:18` on the same element that binds `style={{y: drift}}`; the MotionValue wins, so the specced 18px hero rise never runs. The one macro entrance is opacity-only. | Split the concerns: outer wrapper carries the scroll `drift`, inner wrapper carries the entrance `y`. | motion-choreographer |
| R1-13 | MINOR | `Hero.tsx:82`, `Nav.tsx:43`, `EnquiryForm.tsx:111` | Tailwind v4 `transition-colors` includes `outline-color`, so the CTA focus ring animates from `rgb(237,233,221)` (bone, ~1.05:1 on `--day`) to kokum over 700ms. Measured: t0 bone, t80 `rgb(209,179,175)`, t300 `rgb(154,77,86)`, t900 kokum. A keyboard user moving at normal speed never sees a settled ring. | Narrow the transition to `background-color` only (`transition-[background-color]`). Focus indicators must not animate. | frontend-artisan |
| R1-14 | MINOR | `EnquiryForm.tsx:58` vs `05_design-system` §States | Error text is `--amber`, the same colour as the menu poem and section labels, so errors read as decoration. DESIGN.md specced kokum; kokum on `--night` is 1.78:1, so the deviation was forced. | Add a `--kokum-light` token that clears 4.5:1 on `--night` and use it for error text only, keeping the single interactive-intent rule intact. | design-systemist |
| R1-15 | MINOR | `page.tsx:195-204` | Villas "Enquire for dates" link floats at x=843 with `md:self-end`, alignment-unrelated to any column; reads as an orphan in re-render `vp3`. | Anchor it to the Jackfruit block's column or set it as a full-width chapter-closing rule. | frontend-artisan |
| R1-16 | MINOR | `page.tsx:47-75` · idea | The manifesto — the site's thesis — is the only chapter with no heading, so it is absent from the document outline and skipped by heading navigation. | Add a visually-hidden `<h2>` ("Susegad" or equivalent) to the section. | frontend-artisan |
| R1-17 | MINOR | `globals.css` / `layout.tsx` | `color-scheme` never declared; the native date picker panel and number spinners render light-chrome inside the dark enquiry form. The `dd/mm/yyyy` placeholder and native calendar glyph are the only undesigned pixels on the page. | Set `color-scheme: dark` on the `.on-dark` scope (or the form), and style/hide the picker indicator consistently with the field language. | frontend-artisan |
| R1-18 | MINOR | `Nav.tsx:32-40` | Below 640px the Villas/Table/Days links are `hidden` with no replacement; in-page navigation on mobile is scroll-only until the footer. | Either a chapter marker rail or a single quiet in-page index; §12 asks for a different interaction, not a removed one. | frontend-artisan |
| R1-19 | MINOR | `app/icon.svg`, `layout.tsx:29` | The two-wave mark appears only as a favicon; the site's visible identity is a serif wordmark set in the body display face. OG card reuses `hero-sea.jpg`, which in a feed is a near-white rectangle with no name on it. | Use the mark in the nav or as a chapter marker; produce a dedicated `opengraph-image` carrying the mark, wordmark and the hero line. | visual-asset-director |
| R1-20 | POLISH | `Hero.tsx:71` | `font-400` is not a Tailwind utility; the class compiles to nothing. | `font-normal`, or delete. | frontend-artisan |
| R1-21 | POLISH | `app/` | No `robots.txt`, no `sitemap.xml`, no `theme-color` (mobile browser chrome stays default through a page that runs pale to near-black), no `LodgingBusiness` JSON-LD despite a real address in the footer. | Add all four; JSON-LD is a free win on the semantics axis. | frontend-artisan |
| R1-22 | POLISH | `Nav.tsx:41-46` | Nav "Enquire" pill measures 40px tall (`py-2.5` + 13px label), under the 44px touch target guideline. | `py-3` on the mobile breakpoint. | frontend-artisan |
| R1-23 | POLISH | `EnquiryForm.tsx:67` | `<input type="date">` consumes 4 tab stops; the native picker-indicator stop has `outline: none`. | Style `::-webkit-calendar-picker-indicator` and give it a visible focus treatment, or replace the date field with three plain segments in the site's own language. | frontend-artisan |

---

## 6. Verdict and routing

**ITERATE.** Not `BLOCKED`: the site builds, renders, and clears every quality-gate non-negotiable — no fabricated third-party proof (verified: all facts are authored brand fiction, consistently, exactly as the input contract permits), no broken keyboard path (verified across 24 tab stops), no horizontal scroll at any of seven widths, zero console errors, no lorem or placeholder assets. R1-01 and R1-04A are critic-issued §16 BLOCKERs, which means neither may survive to shipment — they do not put the round in `BLOCKED` state, they go to the top of the list.

Not `STRUCTURAL`: the concept is sound and the memory test passes on its strength. Ten of the twelve floor failures are executional — a missing establishing asset tier, an unbuilt signature moment, a nav that ignores the system it lives in, an uncropped mobile hero, a form missing its ARIA, two dead gradients. Those are round-2 work, not direction work. The one finding that touches direction is §20's marginal fail on layout vocabulary, and the answer to that is the same fix as R1-02: build the signature moment and the composition stops carrying the whole burden of originality.

**On R1-04A specifically, because it is the round's most important finding and the one I initially under-scored.** The failure mode is worth naming for the harness, not just for this build: an art direction that correctly rejects the cliché ("no turquoise pools, no drone-shot infinity edges, no sunbeds") was allowed to silently become a rejection of the *category* ("no aerials, no exteriors, no property"). Those are not the same instruction. `05_design-system` §Image language specifies subjects as "place and material (sea, laterite, palm shadow, linen, ceramic, poee bread)" — every one of those is a texture or a detail, and the spec never required a single frame that establishes the property. The build executed that spec faithfully. So the defect originates upstream of the build: an asset brief that listed a grade and a mood but no shot list. Round 2's asset pass must produce a shot list with an establishing tier before any prompt is written, and the §6 set review must check coverage, not only consistency. Being creative is not a licence to omit what every guest opens the page to find.

**What must not be "fixed" in round 2:** the copy register (0 em-dashes, 0 slop words, verified), the motion temperament (one easing, one entrance grammar, no idle motion), the reduced-motion tier (§19 pass, genuinely well built), the restraint of the palette, and the grade, framing discipline and no-people rule of the six non-hero images. Those are the work's actual quality. R1-04A adds frames to that set; it does not license a different look, a stock aesthetic, or the turquoise-pool/sunbed clichés the brief bans. Findings R1-09 and R1-10 in particular must be executed *inside* the restraint, not by adding volume.

**Dispatch:** visual-asset-director (R1-04A **blocker, longest lead time — start first**, R1-04B, R1-04C, R1-05, R1-19) · frontend-artisan (14 findings, R1-01 first) · motion-choreographer (R1-02, R1-04C, R1-12) · design-systemist (R1-04, R1-08, R1-10, R1-14) · story-copywriter (R1-09).

**Round 2 preconditions:** (1) captures must scroll before shooting — see §0; (2) verify every finding above as fixed / regressed / open before scoring; (3) re-run the throttled LCP trace, not only the clean one; (4) a fresh panel — no critic validates its own fix.

**Artifact gaps — now scored, having found their consequence.** No brand-director artifact and no visual-asset-director manifest exist in `_workspace/`; there is no shot list and the constitution §6 set review was never run. I initially logged this as a process note costing no points. That was wrong, and R1-04A is why: the missing artifact is exactly where an establishing-shot tier would have been specified, and its absence is visible on the rendered page as a resort site with no resort in it. The mark's absence from the site (R1-19) is the same gap showing up in the identity layer. Round 2 must produce both artifacts before assets are generated, and the §6 review must gate on coverage as well as consistency.
