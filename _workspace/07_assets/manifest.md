# 07 — Asset Manifest (visual-asset-director)

**Production bible (set spec, baked into every prompt):** Editorial hospitality campaign, monsoon-season coastal South Goa. Natural soft diffuse light, low contrast, slightly desaturated warm-green grade, fine 35mm film grain. No people, no faces, no hands, no text. Materials: laterite, teak, linen, terracotta, palm. Generous negative space, low/absent horizon. Exclusions: turquoise pools, cocktails, sunbeds, HDR, drone clichés.

**Model:** nano_banana_pro (served as nano_banana_2), 2K, text-to-image. Optimized to JPEG (sips, q80; full-bleeds 1920w, portraits/close-ups 1400w).

| id | section | file | ratio | job_id | verdict |
|---|---|---|---|---|---|
| hero-sea | hero | images/hero-sea.jpg | 16:9 | ec0b4774 | APPROVED — pale monsoon sea, vast upper negative space, exactly the arrival hush |
| place-lane | place | images/place-lane.jpg | 16:9 | 231d62ac | APPROVED — laterite red anchors the palette; slightly brighter than set mean, within tolerance |
| villa-seaalmond | villas | images/villa-seaalmond.jpg | 4:5 | 8aab77ae | APPROVED — terracotta/teak/palm, monsoon beach beyond; heritage register |
| villa-cashew | villas | images/villa-cashew.jpg | 4:5 | 29a65177 | APPROVED — louvre light stripes deliver the copy line literally |
| villa-jackfruit | villas | images/villa-jackfruit.jpg | 4:5 | 6a9a727a | APPROVED — laterite wall + dark green pool; dusk warmth ties to evening chapters |
| table-poee | table | images/table-poee.jpg | 3:2 | 62df7608 | APPROVED — kokum glass echoes the accent token; bread reads slightly generic-roll vs true poee (MINOR, acceptable) |
| night-verandah | days | images/night-verandah.jpg | 16:9 | 01d1b3bc | APPROVED — lantern amber on deep green is the night palette in photographic form |
| resort-headland | place | images/resort-headland.jpg | 16:9 | 07ac2966 | APPROVED (round 2, establishing tier) — rooflines in grove above the cove, eye-level from the headland, answers "where am I"; sea slightly bluer than hero (midday vs dawn light logic, in tolerance) |
| villa-exterior | villas | images/villa-exterior.jpg | 3:2 | d9e892fd | APPROVED (round 2) — laterite + whitewash + deep verandah, grounds the copy's architectural claims |
| table-room | table | images/table-room.jpg | 3:2 | d5922066 | APPROVED (round 2) — the twelve seats made visible; dusk-green + lantern amber matches night palette |

**Coverage note (round-1 BLOCKER R1-04A):** round 1 shipped a detail-only set (no establishing tier). Round 2 adds the three establishing frames above. Harness lesson recorded for calibration: shot lists need an explicit establishing tier and the §6 set review must gate on coverage as well as consistency.

**Set review (art-direction pass):** one grade across all seven; light logic consistent (soft, directional, natural); no melted geometry, no impossible reflections (jackfruit pool reflection = warm building light, plausible); no text artifacts; no people. The set reads as one commissioned campaign. APPROVED as a set.

**Brand geometry (not generated):** favicon mark = two tide lines (bone over kokum on night field), drawn as SVG in `src/app/icon.svg`. OG image = hero-sea.jpg.
