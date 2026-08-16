# 03B — Experience Architecture (experience-director)

## Experience thesis
The visitor's breathing slows; the site is the first hour of the holiday, compressed into one scrolled day.

## Emotional curve (peak marked)
hush (arrival) → recognition (the idea) → groundedness (the place) → **longing (the villas — PEAK)** → warmth (the table) → surrender (the days) → resolve (the ask). Intensity rises to the villas, then deliberately *softens* — the resolution is an exhale, not a crescendo. Conversion happens in the exhale.

## Scroll topology
Conventional vertical flow with **editorial pacing and one continuous light transformation**: the page background moves through the day's light (dawn-pale → bone-bright → dusk-amber-on-green → night-deep-green) as a slow, scroll-linked color-field journey. No pinned hijacks, no horizontal passages — interruption is the enemy of slow. Cost: needs careful contrast management across four background states; mobile identical topology (vertical is native there).

## Scene choreography
| Scene | Enter | Dwell | Exit |
|---|---|---|---|
| Arrival | site fades up from pale dawn; sea image breathes | headline surfaces at breath-speed | light warms as first scroll begins |
| The Idea | color-field brightens to bone; text enters after field settles | manifesto lines surface one breath apart | hairline horizon travels down |
| The Place | full-bleed image becomes the environment | copy floats on shadow band | image cross-dissolves toward interiors |
| The Villas (PEAK) | three villa portraits enter offset, asymmetric | hover: image exhales (scale 1.03, 900ms) | dusk begins: background deepens |
| The Table | palette turns dusk: deep green field, amber type accents | menu-poem lines surface | candle-dark deepens |
| The Days | night field; a slow list of un-plans | longest dwell on page | quiet |
| The Ask | form on night field, lantern-warm inputs | — | footer: the tide line returns |

## Signature moment (spec, trigger, budget)
**"The day turns as you scroll."** The page's background is one continuous scroll-linked gradient journey through the day's light; the hero horizon line and sun-glow position shift subtly with scroll progress for the first two viewports. Trigger: scroll position (useScroll → transform on a fixed color-field layer + hero elements). Implementation: single fixed background layer animating `background-color`/gradient stops via motion values (compositor-cheap: opacity-crossfaded gradient layers, not repainted gradients); hero sun = transform-translated radial glow. Budget: the page's one macro effect; nothing else scroll-links except gentle reveals. This is what visitors remember: *the website had a time of day.*

## Interaction grammar (5 rules — the site's physics)
1. **Nothing snaps.** Every transition ≥ 500ms; standard 700ms; easing `cubic-bezier(0.25, 0.8, 0.4, 1)` (a wave arriving: fast start, long soft finish). No bounce, no overshoot, ever.
2. **Things surface, they don't slide.** Reveals are opacity + 12–16px rise, like something floating up through water. No lateral entrances.
3. **Hover is an exhale.** Images scale 1.02–1.03 over 900ms; links get a slow underline swell (left→right, 600ms). Nothing glows.
4. **The page never moves the user.** No scroll-hijack, no auto-advance, no parallax deeper than 8%. The visitor sets the pace; the site follows.
5. **Stillness is a state.** Whatever is not entering is fully still. No idle loops, no shimmer, no floating decorations.

## Technical ambitions & tiers
- Scroll-linked color-field + hero glow: motion values on transform/opacity layers (Tier A/B identical; cheap).
- No WebGL/canvas — the concept doesn't need it; restraint is the flex here.
- Tier C (mobile/low-power): color-field becomes per-section static backgrounds with soft crossfade thresholds; hero glow static. Identical art direction.
- **Reduced-motion narrative:** the day's light still changes (per-section static backgrounds preserve the dawn→night journey); all surfacing becomes instant opacity; hover scale off. The story survives with zero motion (constitution §19), because the light journey is carried by color, not by animation.
