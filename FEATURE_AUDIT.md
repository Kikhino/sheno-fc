# Sheno FC — Feature & Asset Audit (Original ZIP vs. Rebuilt App)

## 1. Club & Visual Identity

| Item | Original ZIP | Rebuilt App | Status |
|---|---|---|---|
| Club tagline | One club, three players | One club, three players | Preserved |
| Kik #9 / Mood #1 / Fir #7 | Exact roles & numbers | Exact roles & numbers | Preserved |
| Club crest (`img/badge.jpg`) | Included | Header + Home hero + Almanac | Preserved |
| Dark teal / pitch green / electric blue | Yes | Yes | Preserved |
| Barlow & Saira Condensed fonts | Google Fonts | Google Fonts | Preserved |
| 7 backgrounds + Auto Matchday Mode | Yes | Yes | Preserved |

## 2. Navigation & Page Coverage

| Section | Page / Route | Original | Rebuilt | Notes |
|---|---|---|---|---|
| Home | `#home` | Hero + Snapshot + Kits + Explore | Hero (Mood Save restored!) + Snapshot + Kits + Explore | Fixed original script removing `.mstage` |
| Club | `#squad`, `#highlights`, `#replays`, `#career`, `#trophies`, `#about`, `#timeline` | All 7 | All 7 | Career & Trophy Room synced with Fir #7 |
| Kits | `#kits`, `#compare`, `#onplayer`, `#kit-<id>` | All 4 | All 4 | Added color hex swatches for all 16 kits |
| Games | `#game`, `#defend`, `#fir`, `#quiz`, `#sudden`, `#roles`, `#fantasy` (owner) | All 7 | All 7 | `#fir` upgraded to 5-round deterministic challenge |
| Train | `#training`, `#warmup`, `#skills`, `#daily`, `#tools`, `#builder` | All 6 | All 6 | Interactive video moment jumps preserved |
| Studio | `#studio`, `#matchmaker`, `#kitbuilder`, `#planner` | All 4 | All 4 | SVG Kit Builder & saved ideas preserved |
| Media | `#vault` | Yes (2 broken Fir paths) | Yes (all paths valid!) | Replaced missing `fir-cream-f.jpg`/`fir-fade-f.jpg` with `solar-sand-f.jpg`/`electric-indigo-f.jpg` |
| Tactics | `#tactics` | Drag + arrow SVG board | Drag + arrow SVG board | Preserved with undo, clear & auto-save |
| Almanac | `#almanac` | Yes | Yes | Announcements, rules, crest, viral records, kit notes |
| Owner | `#owner` | Claude auth gated | Claude auth gated + pluggable adapter | Never faked with local browser flag |

## 3. Fir Number 7 Upgrade Verification

- **5 distinct rounds:** First-time finish, Back-to-goal turn, Near-post run, Far-post arrival, Trivela finish.
- **Tactical decisions:** Round-specific attacking actions + Left/Centre/Right shot placement + defender/keeper clues.
- **Progressive difficulty:** Speed rises from `0.92x` to `1.90x`; green window narrows from `28%` to `15%`.
- **Deterministic engine:** Outcome strictly computed from chosen action, placement, timing accuracy, and keeper clue positioning.
- **Full-time report:** Goals, points, all 5 round rows, best finish, missed opportunities, timing grade breakdown, personal best.
- **Persistence:** Versioned `sheno_fir7_v1` store prevents duplicate match saves, preserves full round history, and syncs legacy `fir` best + `sx.rec.firPoints`.

## 4. Asset Integrity Audit

- **Total files in `img/`:** 84 (74 JPG, 6 PNG, 4 MP4) — **100% preserved untouched**.
- **Broken references fixed:** 2 (`fir-cream-f.jpg`, `fir-fade-f.jpg` → `solar-sand-f.jpg`, `electric-indigo-f.jpg`).
- **All 16 kits (`-f.jpg` and `-b.jpg`):** Present and mapped correctly.
- **All 17 player portraits (`p-kik-*`, `p-mood-*`, `p-fir-*`):** Exact lookbook mappings preserved.
- **All 6 Mood dive PNGs (`dive0.png`–`dive5.png`):** Present and used.
- **All 4 MP4 videos + 4 posters + 12 instructional frames + 8 `r2382`–`r2389` stills:** Present and used.
