# 12 — Ship Report: Slow Waves

**Live at:** http://localhost:3777/ · source `runs/slow-waves/site/` (Next.js 16, static-exportable)
**Shipped state:** Round 4 (final scored round) verdict **ITERATE-FINAL 85.2/100**, constitution mean 8.53, **10 of 12 floors met** — plus a post-gauntlet **unscored fix pass** targeting every remaining MAJOR. Per quality-gate rules this delivery carries the scorecards and an honest gap statement rather than a relabel.

## Score trajectory
| Round | Score | Floors | Blockers/MAJORs standing |
|---|---|---|---|
| 1 | 66 | 2/12 | 2 BLOCKER, 7 MAJOR |
| 2 | 75 | 4/12 | 0 BLOCKER, 9 MAJOR |
| 3 | 82.9 | 6/12 | 0 BLOCKER, 2 MAJOR |
| 4 | 85.2 | 10/12 | 0 BLOCKER, 1 MAJOR (R4-01) |
| post-4 fix pass (unscored) | — | — | R4-01 fixed + composition items built; verified live |

## Post-round-4 fix pass (what changed after the last scored round, all verified against the running build)
- **R4-01**: nav field converted from a step function to a MotionValue color ramp driven by the same scroll as the turns (measured mid-turn: rgb 209→168→112, no snap); text still flips discretely at 65% where both fields give ≥3:1.
- **Composition floor**: the 03B-specified held line + hairline horizon now ride each turn's gradient midpoint ("The light goes early on this coast." / "The sea is louder after dark.") — the full-viewport turns are composed, not empty; verified frame captured (`round-4-captures/final-turn-dusk-line.png`).
- Focus-ring cascade fragility removed (`focus:outline-none` dropped); repeat error submits re-announce; skip link added; comment drift fixed.

## Honest gaps (known, open, stated)
1. The post-round fix pass is **unscored** — a fifth jury never saw it (loop rule: max 4 scored rounds). The evidence says the two failed floors' named causes are fixed; the number 85.2 predates those fixes.
2. **§20 originality**, three rounds running: the *concept* (a day, slowly; the light journey) is original; the sectional layout vocabulary carrying it is competent-editorial rather than novel. Raising that means re-entering direction work, not polish.
3. Small open items: date-picker indicator focus ring (WebKit-internal, not reliably stylable), no `<video>` anywhere (R1-04C MINOR), reduced-motion evidence was scored from source in round 4 (a capture mixup — the RM *behavior* itself was verified live in rounds 2–3).
4. Client-replaceable placeholders: enquiry endpoint, address/email/rates (all marked NEEDS-CLIENT-INPUT).

## What the jury said survives every attack
The copy (0 slop findings in 4 rounds), the image set (one campaign grade across 13 frames), the day-clock concept (memory test passed every round), performance (throttled LCP 680ms, CLS 0, 0 console errors), and the no-JS/reduced-motion story (complete in both).

## To deploy
`cd runs/slow-waves/site && npm run build` → static output; wire the form endpoint; replace authored placeholders. Suggested: Vercel or `next export`-compatible static host.
