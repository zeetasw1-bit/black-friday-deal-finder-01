// FridayFinds filtering, sorting and comparison logic.
// Pure functions over the deals in data.js — no DOM here, so the rules are
// easy to test and to read: how a discount is worked out, what "best" means,
// and how the same product's price at another store is compared.

import { VERDICTS } from './data.js';

// Whole-number percent off, from the two prices. Rounded down so a deal
// never claims a bigger cut than its prices support.
export function discountPct(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.floor(((deal.usual - deal.sale) / deal.usual) * 100);
}

// Dollars saved, to the cent.
export function saved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// One number for "how good is this deal": the verdict first (a new low
// beats any strong deal), then the discount, then the dollars saved.
export function dealScore(deal) {
  const rank = VERDICTS[deal.verdict].rank;
  return rank * 10000 - discountPct(deal) * 10 - Math.min(saved(deal), 999);
}

export const SORTS = {
  best: { label: 'Best verdict first', apply: (a, b) => dealScore(a) - dealScore(b) },
  pct: { label: 'Biggest % off', apply: (a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a) },
  saved: { label: 'Biggest $ saving', apply: (a, b) => saved(b) - saved(a) || discountPct(b) - discountPct(a) },
  price: { label: 'Lowest price', apply: (a, b) => a.sale - b.sale || discountPct(b) - discountPct(a) },
};

// The finder's filters: free-text search, one category, one store and a
// minimum discount. All four combine, and an empty search matches everything.
export function filterDeals(deals, { query = '', category = 'All', store = 'All', minPct = 0 } = {}) {
  const q = query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (q) {
      const hay = `${deal.name} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (category !== 'All' && deal.category !== category) return false;
    if (store !== 'All' && deal.store !== store) return false;
    if (discountPct(deal) < minPct) return false;
    return true;
  });
}

export function sortDeals(deals, sortKey = 'best') {
  const sort = SORTS[sortKey] || SORTS.best;
  return [...deals].sort(sort.apply);
}

// Same product at another store, cheapest first, for the detail view's
// comparison table. Includes the listed store so the shopper sees the
// whole picture, and flags the cheapest row.
export function comparePrices(deal) {
  const rows = [{ store: deal.store, price: deal.sale, listed: true }];
  for (const other of deal.also || []) rows.push({ store: other.store, price: other.price, listed: false });
  rows.sort((a, b) => a.price - b.price);
  const cheapest = rows[0].price;
  return rows.map((row) => ({ ...row, cheapest: row.price === cheapest }));
}

// Totals for the header stats: how many deals, how much a shopper would
// save buying one of each at the sale price instead of the usual price.
export function totals(deals) {
  const save = deals.reduce((sum, deal) => sum + saved(deal), 0);
  return { count: deals.length, saved: Math.round(save * 100) / 100 };
}
