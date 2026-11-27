// FridayFinds rendering: deal cards, the deal detail page, and the small
// pieces (price line, verdict badge, comparison table) they are built from.
// Rendering only — filtering and sorting live in filters.js, the data in
// data.js. Every price shown is formatted the same way, and every discount
// is computed from the two prices, never typed in by hand.

import { CHECKED_AT, VERDICTS } from './data.js';
import { comparePrices, discountPct, saved } from './filters.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  const text = n % 1 === 0 ? '$' + n.toLocaleString('en-US') : money(n);
  return text;
}

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// A coloured tile with the deal's initials, so every card has a visual
// anchor without loading any image over the network.
export function tile(deal) {
  const words = deal.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean);
  const initials = (words[0]?.[0] || '?') + (words[1]?.[0] || '');
  return `<span class="tile" aria-hidden="true">${esc(initials.toUpperCase())}</span>`;
}

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${VERDICTS[deal.verdict].label}</span>`;
}

function alsoLine(deal) {
  if (!deal.also || deal.also.length === 0) return '';
  const parts = deal.also.map((o) => `${esc(o.store)} ${moneyShort(o.price)}`).join(' · ');
  return `<p class="also">Also: ${parts}</p>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      ${tile(deal)}
      <div class="card-head">
        <p class="card-cat">${esc(deal.category)}</p>
        <h3><a href="#/deal/${esc(deal.id)}">${esc(deal.name)}</a></h3>
      </div>
      ${verdictBadge(deal)}
    </div>
    <p class="store">${esc(deal.store)}</p>
    <p class="price"><span class="sale">${money(deal.sale)}</span>
      <s class="usual">${money(deal.usual)}</s>
      <span class="pct">−${pct}%</span></p>
    <p class="save">Save ${money(saved(deal))}</p>
    ${alsoLine(deal)}
    <p class="checked">Checked ${esc(CHECKED_AT)} · ${esc(deal.source)}, ${esc(deal.sourceDate)}</p>
    <div class="card-actions">
      <a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn btn-ghost" href="#/deal/${esc(deal.id)}">Why this verdict?</a>
    </div>
  </article>`;
}

export function dealList(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

function comparisonTable(deal) {
  const rows = comparePrices(deal);
  if (rows.length < 2) return '';
  const body = rows
    .map(
      (row) =>
        `<tr${row.cheapest ? ' class="cheapest"' : ''}><td>${esc(row.store)}</td><td>${money(row.price)}</td><td>${row.cheapest ? 'Cheapest' : ''}</td></tr>`,
    )
    .join('');
  return `<section class="compare">
    <h2>Same product, other stores</h2>
    <table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>${body}</tbody></table>
    <p class="fine">Prices as checked ${esc(CHECKED_AT)}. A store can sell out or move its price during the day.</p>
  </section>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  return `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a></p>
    <div class="detail-top">
      ${tile(deal)}
      <div>
        <p class="card-cat">${esc(deal.category)}</p>
        <h2>${esc(deal.name)}</h2>
        <p class="store">${esc(deal.store)}</p>
      </div>
      ${verdictBadge(deal)}
    </div>
    <p class="price big"><span class="sale">${money(deal.sale)}</span>
      <s class="usual">${money(deal.usual)}</s>
      <span class="pct">−${pct}%</span></p>
    <p class="save big">You save ${money(saved(deal))} — ${pct}% off the usual price of ${money(deal.usual)}.</p>
    <section class="why">
      <h2>Why this verdict?</h2>
      <p><strong>${VERDICTS[deal.verdict].label}.</strong> ${esc(deal.evidence)}</p>
      ${deal.note ? `<p>${esc(deal.note)}</p>` : ''}
    </section>
    ${comparisonTable(deal)}
    <section class="checked-box">
      <h2>How this price was checked</h2>
      <p>Checked ${esc(CHECKED_AT)} — read in ${esc(deal.source)}, reported ${esc(deal.sourceDate)}.
      The link below opens the store's own search for this exact product, so you can confirm the live price before you buy.</p>
    </section>
    <div class="card-actions">
      <a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn btn-ghost" href="#/">← Back to all deals</a>
    </div>
  </article>`;
}
