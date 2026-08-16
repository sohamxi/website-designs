# 05 — DESIGN.md (design-systemist)

Direction: "The Day, Slowly" (04). Everything below is binding on build. Values not listed here may not be invented inline.

## Foundation

### Typography
- **Display serif: Cormorant Garamond** (Google Fonts, weights 400/500 + italic). Justification: genuinely luxury/editorial brief; tall elegant proportions read architectural at scale; from tasteskill's approved rotation (Fraunces banned). Used ONLY ≥ `text-4xl`.
- **Utility sans: Albert Sans** (Google Fonts, 300/400/500). All body, labels, UI. Never Inter.
- Emphasis within display lines: *Cormorant italic, same family* (never a foreign face). Italic descender words get `leading-[1.1]` + `pb-1`.
- **Scale:** display-xl `clamp(3.5rem, 8vw, 7.5rem)` / display `clamp(2.5rem, 5vw, 4.5rem)` / title `clamp(1.5rem, 2.5vw, 2rem)` (serif 400, tracking-normal) · body `1.0625rem` sans 300 `leading-[1.8]` `max-w-[34rem]` · label `0.8125rem` sans 400 `tracking-[0.14em]` uppercase (RATIONED: eyebrow rule, max 1 per 3 sections) · small `0.875rem`.
- Line-breaking in display: hand-set with `<br/>`s that follow speech rhythm, max 2 lines (hero) / 3 lines (interior).

### Palette — the day's light (semantic tokens; Forest family, concept-derived)
| Token | Hex | Role |
|---|---|---|
| `--dawn` | `#E9E4DA` | arrival field (pale, cool-grey-warm; NOT cream #f5f1ea family) |
| `--day` | `#F1EEE6` | morning/bone field |
| `--dusk` | `#2E4438` | evening field (deep sage-palm green) |
| `--night` | `#182B23` | night field (deep palm, near-black green) |
| `--ink` | `#20241F` | text on light fields (green-black, not espresso) |
| `--bone-text` | `#EDE9DD` | text on dark fields |
| `--kokum` | `#8A2E3B` | THE accent. Interactive intent only: links, CTA, focus. Exactly this one intent. |
| `--amber` | `#C99A5B` | evening typographic warmth (labels/rules in dusk+night chapters only; never a button) |
- Placements of kokum (exhaustive): nav "Enquire" pill, hero CTA, link underlines, form focus rings, submit button. Nothing else.
- Theme: **single deliberate theme** (the day journey IS the theme system). No `prefers-color-scheme` flip — the page owns its light. Documented single-theme decision per harness rules.

### Spacing, grid, media
- Section rhythm: `py-28 md:py-40`; chapter transitions get `py-0` full-bleed fields. Content grid: 12-col, `max-w-[1400px]`, gutters `px-6 md:px-12`.
- Radii: **0** everywhere except the two pill CTAs (`rounded-full`) — documented two-shape rule: surfaces sharp, actions pill.
- Elevation: none. No shadows; depth comes from color fields and image overlap.
- Media ratios: hero full-viewport; environments 16:9 full-bleed; villa portraits 4:5; table imagery 3:2.

## Composition grammar
- One idea per viewport. Text blocks sit asymmetric: alternating `col-start-2/span-5` and `col-start-7/span-5`; never centered except the hero's single line and the manifesto.
- Intentional grid break: villa portraits overlap the field boundary above them by `-mt-16 md:-mt-24` (the afternoon leaking into morning).
- Max text width 34rem. Whitespace philosophy: emptiness is the luxury cue; when in doubt, remove.
- Zigzag cap respected: villas use offset-triptych, table uses centered menu-poem, days uses single-column list — four+ distinct layout families across the page.

## Image language (binding on asset generation)
Behavior: **environment**. Grade: monsoon-soft, low-contrast, slightly desaturated warm-green; morning scenes cool, evening scenes amber. Grain: fine 35mm. Light: always natural, directional, soft (no HDR, no golden-hour saturation cliché). Framing: horizon low or absent; generous negative space upper third (text room). Subjects: place and material (sea, laterite, palm shadow, linen, ceramic, poee bread), **no people, no faces, no hands**. Depth: shallow only for table close-ups. Exclusions: turquoise pools, cocktails, sunbeds, drone-shot infinity edges, any text in image.

## Motion grammar (implements 03B; choreographer's contract)
- Temperament: **tidal**. Durations: standard 700ms, hero/macro 1200ms, hover 600–900ms. Easing: `cubic-bezier(0.25, 0.8, 0.4, 1)` only. Distance: reveals rise 12–16px. Parallax: ≤8%, hero glow only.
- Entrances: surface (opacity + rise). Exits: none (things remain). Scroll-link: the light journey + hero glow only. Hover: image exhale 1.02–1.03 / underline swell. Cursor: default (no custom cursors).
- Reduced motion: per-section static fields preserve the day journey; all surfacing instant; zero scroll-linking.

## Interaction grammar
Buttons: pill, kokum fill, bone text, slow fill-darken on hover (700ms); `active:scale-[0.99]`. Links: kokum underline swell. Inputs: bare bottom-border on field color, kokum focus border + soft amber label float; generous `py-4`. Nav: thin bar, transparent over hero, gains field color on scroll; items: Villas · Table · Days · Enquire(pill). All interactive elements share the same physics (rule set above); focus-visible: 2px kokum outline, offset 3px, always on.

## States
Form: inline validation below fields (sans small, kokum text), success = the form is replaced by a hand-set serif thank-you line; loading = button label fades to "Sending…" (no spinners). Empty/error states authored in copy deck. 404: night field, one serif line, link home.
