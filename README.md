# Sheno FC — Complete Web Application

**One club, three players:**
- **Kik** — `#9`, Attacker / winger
- **Mood** — `#1`, Goalkeeper
- **Fir** — `#7`, Center forward

This project is the complete, modular rebuild of the original Sheno FC application from the attached source archive, preserving all 84 original assets, all original routes/features/behaviours, and integrating the upgraded **Fir Number 7 five-round centre-forward finishing experience** inside **Games**.

## Quick Start (Zero Build Step)

Because all scripts are clean modular classic JS (no bundler required), you can run the app in two ways:

1. **Direct open:** Double-click `index.html` in any modern browser.
2. **Local HTTP server (recommended for best video/clipboard support):**
   ```bash
   python3 -m http.server 8000
   # Then open http://localhost:8000
   ```

## Project Structure

```
sheno-fc/
├── index.html              # Semantic shell, header, nav, subnav, main, footer
├── css/
│   ├── styles.css          # Core Sheno FC design system, 7 themes + Auto Matchday, responsive layout
│   └── fir-game.css        # Upgraded Fir #7 5-round finishing game styles
├── js/
│   ├── data.js             # Players, 16 kits, hex map, lookbook, Media Vault, drills, moves, quiz, viral records
│   ├── storage.js          # Safe localStorage wrapper, legacy key migration, versioned Fir #7 history store
│   ├── app.js              # Router, nav, Home (Mood Save hero preserved), Club, Kits, Penalty, Defend, Quiz, Train
│   ├── fir-game.js         # PHASE 3: Upgraded Fir #7 5-round deterministic finishing experience
│   ├── studio.js           # Ideas Lab, Matchmaker, Kit Builder, Sudden Death, Role Swap, Career & Trophy Room
│   ├── extras.js           # Timeline, Session Builder, Shot Planner, Media Vault, Tactics Board, Almanac, Calendar
│   ├── lookbook.js         # Locker Room / Players in Kits (Fitting Room, Kit Battle, Favorites)
│   ├── owner.js            # Owner Area & Private Fantasy (real auth boundary preserved)
│   └── init.js             # Application bootstrap
├── img/                    # All 84 exact original assets (74 JPG, 6 PNG, 4 MP4)
├── README.md
├── CONTRIBUTING.md
├── FEATURE_AUDIT.md
└── .gitignore
```

## Storage & Legacy Key Compatibility

All original `localStorage` keys are preserved so existing browser records remain intact:
- `favs`, `done`, `loved`, `bg`
- `pen`, `def`, `fir`, `quiz`, `clean`
- `sx` (Studio ideas, custom kit designs, player stats, records, challenges)
- `sn` (activity log, playlists, shot lists, milestones, vault angles/clips, tactics boards, almanac)
- `looks`, `lookvotes` (Locker Room favorites & Kit Battle votes)
- **New versioned key:** `sheno_fir7_v1` (stores completed Fir #7 matches with unique `matchId` to prevent duplicates, full 5-round breakdown, personal bests, and syncs `fir` + `sx.rec.firPoints` into **My Career** and **Trophy Room**).

## Owner Area & Private Fantasy Authorization

Neither **Owner Area** (`#owner`) nor **Private Fantasy** (`#fantasy`) has been converted to a public feature or unprotected browser flag.

1. **Inside Claude:** The original `window.claude` (`db`, `user`, `assets`, `isOwner()`) integration works automatically out of the box.
2. **Standalone Hosting (GitHub Pages / Vercel / Netlify):** Connect a real server-side authentication backend (e.g. Supabase Auth, Firebase Auth, or GitHub OAuth) by assigning `window.SHENO_AUTH_ADAPTER` before `js/init.js` runs:
   ```js
   window.SHENO_AUTH_ADAPTER = {
     async connect() {
       return {
         isOwner: true, // Verified server-side via JWT/session!
         db: yourFirestoreOrSupabaseAdapter, // Must expose .doc(path).set/delete and .collection(name).onSnapshot
         assets: yourImageUploadAdapter      // Optional: must expose .upload(file) -> { id }
       };
     }
   };
   ```

## Fixed Asset Issue from Original ZIP

In the original archive, the Media Vault referenced two nonexistent files:
- `img/fir-cream-f.jpg` (missing)
- `img/fir-fade-f.jpg` (missing)

These were replaced with the real, existing Fir kit front photos from the archive:
- `img/solar-sand-f.jpg` (Solar Sand — Fir)
- `img/electric-indigo-f.jpg` (Electric Indigo — Fir)

All 84 original files in `img/` are preserved untouched.

## Collaboration & Permissions (Owner, Marvel, Claude, Grok)

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the exact GitHub repository setup required to grant real code-contribution permissions to **Marvel (ChatGPT)**, **Claude**, and **Grok** under the Project Owner's administrative control.

> **Important:** Writing authorization in a prompt does **not** automatically configure GitHub accounts or OAuth tokens. To activate shared editing, create a private GitHub repository, push this folder, and invite/connect each tool with scoped write/PR access as outlined in `CONTRIBUTING.md`.
