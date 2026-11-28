# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nycthyraxo-oss/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nycthyraxo-oss/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Black Friday Deal Finder 2026.** A fully offline deal finder with 59 real Black Friday deals the agent found and checked itself on 28 Nov 2026 across Walmart, Target, Best Buy, Amazon and Newegg — each with its store link, sale price, usual price, discount, a signal (STRONG / GOOD / ROUTINE with evidence) and its check time and source. Search and filter by category, store and discount; sort by discount, savings or price; desktop and phone layouts.

Every deal was verified on the store's own page (Amazon prices via Slickdeals posts, with each Amazon link confirmed to resolve to its product page — the site says so on the card). Nothing is invented: no deal without a checked price, and no "new low" without price-history evidence.

## Run it

```sh
node serve.ts
# open http://localhost:8080 — or just open app/index.html directly
```

Build the submission dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Structure

- `app/index.html` — masthead, summary bar, search + filters + sort, deal grid
- `app/style.css` — own CSS, dark masthead + red accent, responsive 3 → 1 columns
- `app/data.js` — all 59 deals, verified prices and store links
- `app/views.js` — card rendering, summary stats, escaping
- `app/main.js` — state, chips, filters, sort, deep-linkable URLs (?q=&cat=&store=&min=&sort=)
- `main.ts` — copies `app/` + `screenshots/` and writes `dossier.json` via the vendored make.fun library
- `vendor/makefun-frontend.ts` — vendored scorer library, unchanged from the kit

No network requests, no CDN, no external fonts or images. Vanilla JS only, so first load stays small.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
