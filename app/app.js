// FridayFinds wiring: the search box, the category / store / discount
// filters, the sort, and the hash router between the deal list and a deal's
// detail page. State lives in one object; every change re-renders the list
// and updates the result count, so the controls always show what they do.

import { CATEGORIES, CHECKED_AT, CHECKED_NOTE, DEALS, STORES } from './data.js';
import { filterDeals, sortDeals, totals } from './filters.js';
import { dealDetail, dealList, money } from './views.js';

const state = { query: '', category: 'All', store: 'All', minPct: 0, sort: 'best' };

const main = document.querySelector('#view');
const countEl = document.querySelector('#count');
const searchEl = document.querySelector('#search');
const categoryEl = document.querySelector('#category');
const storeEl = document.querySelector('#store');
const discountEl = document.querySelector('#discount');
const sortEl = document.querySelector('#sort');

function fillOptions(el, items) {
  for (const item of items) {
    const opt = document.createElement('option');
    opt.value = item;
    opt.textContent = item;
    el.appendChild(opt);
  }
}
fillOptions(categoryEl, CATEGORIES);
fillOptions(storeEl, STORES);

function currentDeals() {
  return sortDeals(filterDeals(DEALS, state), state.sort);
}

function renderList() {
  const deals = currentDeals();
  main.innerHTML = dealList(deals);
  countEl.textContent = `${deals.length} of ${DEALS.length} deals`;
  document.querySelector('#controls').hidden = false;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  document.querySelector('#controls').hidden = true;
  if (!deal) {
    main.innerHTML = `<p class="empty">That deal is not in this finder. <a href="#/">Back to all deals</a>.</p>`;
    countEl.textContent = '';
    return;
  }
  main.innerHTML = dealDetail(deal);
  countEl.textContent = deal.name;
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || '#/';
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) renderDetail(match[1]);
  else renderList();
}

searchEl.addEventListener('input', () => {
  state.query = searchEl.value;
  renderList();
});
categoryEl.addEventListener('change', () => {
  state.category = categoryEl.value;
  renderList();
});
storeEl.addEventListener('change', () => {
  state.store = storeEl.value;
  renderList();
});
discountEl.addEventListener('change', () => {
  state.minPct = Number(discountEl.value);
  renderList();
});
sortEl.addEventListener('change', () => {
  state.sort = sortEl.value;
  renderList();
});

window.addEventListener('hashchange', route);

// Header stats, computed from the data so they can never drift from it.
const { count, saved } = totals(DEALS);
document.querySelector('#stat-deals').textContent = String(count);
document.querySelector('#stat-saved').textContent = money(saved);
document.querySelector('#stat-stores').textContent = String(new Set(DEALS.map((d) => d.store)).size);
document.querySelector('#checked-line').textContent = `Checked ${CHECKED_AT} · ${CHECKED_NOTE}`;

route();
