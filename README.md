# HWki

Unofficial fan wiki for **Horizon Walker** — vanguards, builds, weapons, traits, stigmas, gifts, and redeem codes.

Built with **Next.js** and exported as a **static site**, so it can be hosted for free (GitHub Pages, Cloudflare Pages, etc.).

> Fan project. Not affiliated with the game’s developer or publisher. Game names, art, and text belong to their owners.

---

## Features

### Vanguards
- Searchable list with filters: rarity, cost, base ATK, damage type
- Sort by name, cost, or rarity (click again to reverse)
- Toggle for Mercenary (B) units
- Per-character pages with tabs:

| Tab | What it shows |
|-----|----------------|
| **Build** | Preset builds (weapon, 4 stigmas, general traits, Might Skills). **Custom** build editor + **Share link** (URL carries the full loadout) |
| **Profile** | Facts, story, exclusive weapon, liked gifts, unique traits |
| **Skills** | Level selector, colored damage types, Demi-God Ascension toggle |
| **Stats** | Pure stats and per-build stats, grade (B → EX6) & level (1–60), radar chart, Combat mode |
| **Skin** | Viewer with zoom, censored variants, unlock notes |

### Other pages
- **Weapons**, **Traits**, **Stigma**, **Gifts** — search and filters
- **Redeem codes** — expiry-aware, tap to copy (also on Home)
- **Home** — banner carousel from every `.webp` in `public/banners/`

---

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · shadcn/ui · lucide-react

Static export (`output: "export"`). Production uses `basePath: "/HWki"` for GitHub Pages.

---

## Getting started

**Node.js 20.9+** required.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site → out/
```

| Script | What it does |
|--------|----------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production static export into `out/` |
| `npm run start` | Not used for static export — serve `out/` with any static host |

---

## Project structure

```
src/
  app/                 Routes (home, characters, weapons, traits, stigma, gifts, codes)
  components/          Tabs, cards, filter panel, carousel, custom-build context
  data/                All wiki data (see below)
  lib/
    calc-stats.ts      Stat calculator
    build-share.ts     Encode/decode custom builds for share URLs
    stat-labels.ts     Shared stat display names
    asset.ts           Prefixes image paths with basePath
public/                Images (characters, icons, stigmas, banners, …)
```

### Data (`src/data`)

| File | Contents |
|------|----------|
| `types.ts` | Shared types and constants (grades, stat keys, stigma ranges) |
| `characters.ts` | List entries: name, rarity, cost, title, images |
| `details/<id>.ts` | Full unit data: basic stats, grade gains, traits, skills, builds, skins, profile, gifts, Demi-God |
| `details/index.ts` | Maps each id → details module |
| `traits.ts` | All traits (unique + general) |
| `weapons.ts` | All weapons |
| `stigmas.ts` | Stigma sets (SS and EX are separate entries) |
| `gifts.ts` | Gift items and grades |
| `might.ts` / might skills | Shared Might Skill list |
| `codes.ts` | Redeem codes |

### Image paths

Missing files show a letter placeholder instead of a broken icon.

| Asset | Typical path |
|-------|----------------|
| Portrait / full body | `/characters/<id>/<id>-portrait.webp`, `…-full.webp` |
| Skins | `/characters/<id>/<id>-s1.webp` (+ `c` / `p` variants) |
| Rarity icons | `/icons/rarity/ex.webp`, `ss.webp`, `s.webp`, `a.webp`, `b.webp` |
| Stat icons | `/icons/stats/<stat>.webp` (e.g. `meleeAtk.webp`) |
| Stigma pieces | `/stigmas/<set-id>-<slot>.webp` (`top`, `left`, `right`, `bottom`) |
| Weapons / skills / traits | `icon` field in the matching data file |
| Gifts | `/icons/gifts/<gift-id>.webp` |
| Might Skills | `/icons/might/<id>.webp` |
| Banners | `/banners/*.webp` |

Use the `asset()` helper so paths respect `basePath` in production.

---

## Custom builds & sharing

1. Open a character → **Build** → **+ Customize**
2. Change weapon, stigmas, traits, Might Skills
3. Click **Share link** — copies a URL like:

```
https://<host>/HWki/characters/fammene/?b=…
```

Anyone opening that link gets the same custom loadout on the Build tab.  
The build is encoded in the query string (no server). Older shared links still decode.

---

## How stats are calculated

`src/lib/calc-stats.ts` was derived from in-game screenshots; some units may be slightly off.

- **ATK / Evade / Accuracy**: basic stat × level multiplier (1 at Lv 1 → 12.8 at Lv 60)
- **Max HP**: Vitality × level multiplier (5 at Lv 1 → 64 at Lv 60)
- Percent bonuses are summed, then applied once
- Weapon ATK is scaled by (basic stat ÷ 10) before percents
- Crit Rate / Crit DMG add onto base 10 / 150
- **Pure Stats**: no weapon, no general traits; unique traits and max affection still count
- **Build stats**: adds that build’s weapon, stigmas, and general traits
- **Combat mode**: also includes battle-only effects and stigma set bonuses

---

## Deploying

Static export only — no Node server at runtime.

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Output directory | `out` |
| Node version | `20` or newer |

### GitHub Pages

`next.config.ts` sets `basePath` / `assetPrefix` style base to `/HWki` in production.  
Publish the `out/` folder to the `gh-pages` branch (or Actions) so the site lives at:

`https://<user>.github.io/HWki/`

For a custom domain or root deploy, set the production base to `""` in `next.config.ts`.

---

## Work in progress

- Missing icons
- Effect page
- More stigma / trait / Demi-God effects in the calculator
- Mobile UI polish

---

## License & disclaimer

HWki is an unofficial, fan-made wiki for Horizon Walker. It is not affiliated with, endorsed by, or sponsored by the game’s developers or publishers.

The [MIT License](LICENSE) applies to **original code in this repository only**.

All Horizon Walker–related intellectual property — including names, characters, artwork, icons, audio, text, and in-game data — remains the property of their respective owners and is **not** covered by that license.

Materials are used for informational and fan-reference purposes. Rights holders with concerns can contact the repository owner.
