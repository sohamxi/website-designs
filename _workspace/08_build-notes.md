# 08 — Build Notes (frontend-artisan)

**Stack:** Next.js 16.3.1 (App Router, Turbopack) + Tailwind v4 (@theme tokens) + motion/react 13. Production build passes clean; all routes static.

**Registry usage:** none — every visible element is custom (constitution §7 / creative-technologist mandate). No component library aesthetic present. The only primitives are native HTML form controls, styled to the system.

**Token compliance:** all colors from the 9-token day palette in globals.css @theme; both display sizes and body sizes use DESIGN.md clamps; no inline hex values in components (verified by authorship; tokens_lint unavailable this round).

**Deliberate decisions:**
- Day-journey implemented as solid per-chapter fields + 40vh CSS gradient transition bands (not JS-crossfaded backgrounds): guarantees text/field contrast alignment at every viewport, survives reduced motion by construction, zero scroll-handler cost. The scroll-linked motion budget went to the hero (scale 1→1.06, warmth glow 0→0.35, headline drift) — the one macro effect.
- Single deliberate theme (the day IS the theme); documented single-theme decision per DESIGN.md.
- Nav stays dawn-colored over all fields: it is the "sky" of the page; 64px, one line, no mobile menu (three anchors hidden <sm, Enquire pill always present; full nav repeated in footer).
- Images: hero `priority`, all others default lazy; full page 693KB transfer.

**Known debts:**
- Enquiry form completes locally; submission endpoint NEEDS-CLIENT-INPUT (comment in EnquiryForm.tsx).
- ui-craft MCP instruments not run this round (unavailable in critic context); perf/console/layout instruments run by orchestrator instead.
- `place-lane.jpg` at 921KB is the heaviest asset; candidate for further compression if a perf finding demands it.

**Verified:** production build + start, LCP 1676ms (lab), CLS 0, zero console messages, no horizontal scroll at 390/768/1440.

## Round-1 fix batch (applied)
- R1-01 (BLOCKER): hero content `pt-24` + `[@media(max-height:560px)]` compact scale — landscape-phone verified clear.
- R1-02 (MAJOR): DayField.tsx built — the specced scroll-linked light journey (fixed opacity-crossfading color layers, windows measured from live DOM positions of #idea/#t-dusk/#t-night); idea + spacers became transparent windows; `motion-reduce:` static fields preserve Tier C.
- R1-03 (MAJOR): hero text visible at first paint (LCP element no longer hydration-gated); Reveal.tsx rewritten to CSS + IntersectionObserver, hidden state gated by `(prefers-reduced-motion: no-preference) and (scripting: enabled)` — no-JS renders full content.
- R1-04A (BLOCKER): 3 establishing-tier images integrated (place headland full-bleed + lane offset; villa exterior wide; dining room + poee pairing).
- R1-07/08 (MAJOR): form aria-invalid/aria-describedby/required, focus-to-first-error, persistent live region; contrast bumps (inputs bone/60, villa facts ink/70, footer bone/70).
- place-lane.jpg recompressed 921KB → 546KB.
- Ops note: `pkill -f "next start"` does not kill the Next server (name mismatch) — kill by port (`lsof -ti:3777 | xargs kill`) or stale HTML gets served and captures lie.
- Open: next/image preload warning (w=1080 variant reported unused at some viewports) — cosmetic, judged in round 2 (did not reproduce there).

## Round-2 fix batch (applied, round 3)
- R2-01: global crossfade layers replaced with TurnBand (300%-tall gradient child translating inside overflow-hidden band; edges are solid field colors by construction). DayField reduced to the dawn→day breath behind #idea. First TurnBand-less gradient-layer attempt reviewed and rejected in-house before the critic saw it (hard edges remained).
- R2-01c: hero glow translates with scroll (y 40→-50) + opacity.
- R1-04/R2-03: chapter-aware Nav (dawn → transparent-over-hero → night past dusk turn); SSR default solid dawn = no-JS legible.
- R1-13: transition-[background-color]/[border-color]/[color] everywhere — focus rings no longer animate in.
- R2-02: dedicated status live region + count summary; success line receives focus.
- R1-11 (Reveal as="li"), R1-05 (<picture> portrait hero, canoe cropped above headline via PIL), R1-06 (mobile scale rhythm), R1-04B (3 evidence frames), R1-09 (house notes), R1-14 (kokum-light errors + invalid borders), R1-15/22 (44px targets), R1-16/17 (sr-only h2, color-scheme), R1-10 (differentiated turn durations), R1-19/21 (OG=headland, robots, sitemap, themeColor, JSON-LD).
- Ops: sips crop with offset unreliable on this host; PIL used for art-direction crops.

## Round-3 fix batch (applied, round 4)
- R3-01: TurnBand bands ≥100vh (dusk 100vh, night 112vh) + ramp stops 33.3%/66.7% — seam structurally impossible (visible band edge always samples a solid third; proof in component comment). Verified 0-seam at previously-worst probe positions d-p06 and m-p075 with the critic's own harness before round 4 convened.
- R1-18: in-page nav at every width; tide-mark SVG replaces wordmark below `sm` so the line never wraps.
- R3 nav minors: thresholds moved to refs (stale-closure), dusk field state added (4 chapters/4 fields, flip at 35% through each turn), 250ms utility transitions (legibility outranks tidal grammar on the nav).
- hero-sea-portrait re-derived at source resolution (1400×1129); OG dims corrected (1680×937).
- Ops: Playwright MCP browser can hold a stale profile lock across session restarts — headless capture script (round-4-captures pattern) is the reliable path; caffeinate required for long jury runs on this host.
