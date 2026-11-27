# FridayFinds — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zeetasw1-bit/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zeetasw1-bit/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder with 35 real deals, each found and checked by an AI agent on Friday 27 November 2026. Every deal shows its product, store, store link, sale price, usual price, discount and check time — plus an honest verdict on whether it is really a deal (NEW LOW, STRONG DEAL, SOLID DEAL or ROUTINE SALE), with the evidence for the verdict and, where the same product is cheaper elsewhere, a cross-store price comparison.

Search and filters by category, store and minimum discount all work; sorting puts the best verdicts first, or the biggest percentage off, the biggest dollar saving, or the lowest price. Each deal has its own detail page with the price maths, the evidence and the comparison table. The site is static files only — no network requests, no build step — and it works on a desktop and on a phone.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or hand it in the way the grader does:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the deals were checked

Each deal's price was read on 27 Nov 2026 from the source named on its card (Black Friday Deals Diary, Tom's Guide, Yahoo Shopping, Popular Science, GamesRadar, DealNews, Nintendo, The Verge, or a Best Buy release), and the check time is stamped on every card. Store links open the store's own search for the exact product, so the live price can be confirmed before buying. Prices move during Black Friday — the site says so on every page.

---

<sub>Entered on [make.fun](https://make.fun/?ref=69vgdk1m&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
