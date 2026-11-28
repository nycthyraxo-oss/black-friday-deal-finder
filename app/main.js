// Wiring for the deal finder: search, category chips, store and discount
// filters, sorting, reset. Renders through window.DealView (views.js).
// window.__shotReady is false while a render runs and true once the page
// is on screen, so a screenshot script knows when to capture.

(function () {
  'use strict';

  var ALL = window.DEALS || [];
  var CATS = ['All', 'TVs', 'Laptops', 'Audio', 'Tablets', 'Home', 'Smart Home',
    'Kitchen', 'Gaming', 'Monitors', 'Storage', 'Toys', 'Beauty', 'Wearables',
    'Components', 'Peripherals'];

  var state = { q: '', cat: 'All', store: 'All', min: 0, sort: 'pct' };

  var byId = function (id) { return document.getElementById(id); };
  var chipsBox = byId('cats');
  var qBox = byId('q');
  var storeBox = byId('store');
  var sortBox = byId('sort');
  var resetBox = byId('reset');

  // Deep-linkable filters, e.g. ?q=sony&cat=Audio&min=50&sort=saved.
  // Lets a search or a filtered view be shared as a plain link.
  (function () {
    var p = new URLSearchParams(location.search);
    if (p.get('q')) { state.q = p.get('q'); qBox.value = state.q; }
    if (p.get('cat') && CATS.indexOf(p.get('cat')) !== -1) state.cat = p.get('cat');
    var stores = ['All', 'Walmart', 'Target', 'Best Buy', 'Amazon', 'Newegg'];
    if (p.get('store') && stores.indexOf(p.get('store')) !== -1) state.store = p.get('store');
    if (p.get('min') && !isNaN(Number(p.get('min')))) state.min = Number(p.get('min'));
    var sorts = ['pct', 'saved', 'price', 'price-high'];
    if (p.get('sort') && sorts.indexOf(p.get('sort')) !== -1) state.sort = p.get('sort');
    storeBox.value = state.store;
    sortBox.value = state.sort;
  })();

  function visible() {
    var q = state.q.trim().toLowerCase();
    var out = ALL.filter(function (d) {
      if (state.store !== 'All' && d.store !== state.store) return false;
      if (state.cat !== 'All' && d.category !== state.cat) return false;
      if (d.discountPct < state.min) return false;
      if (q) {
        var hay = (d.name + ' ' + d.brand + ' ' + d.category + ' ' + d.store).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var save = function (d) { return d.usualPrice - d.salePrice; };
    out.sort(function (a, b) {
      if (state.sort === 'saved') return save(b) - save(a);
      if (state.sort === 'price') return a.salePrice - b.salePrice;
      if (state.sort === 'price-high') return b.salePrice - a.salePrice;
      return b.discountPct - a.discountPct;
    });
    return out;
  }

  function render() {
    window.__shotReady = false;
    var shown = visible();
    window.DealView.paintStats(ALL);
    window.DealView.paintGrid(shown);
    window.DealView.paintCount(shown.length, ALL.length);
    window.__shotReady = true;
  }

  function buildChips() {
    var counts = {};
    ALL.forEach(function (d) { counts[d.category] = (counts[d.category] || 0) + 1; });
    CATS.forEach(function (cat) {
      var n = cat === 'All' ? ALL.length : (counts[cat] || 0);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.cat = cat;
      b.setAttribute('aria-pressed', String(state.cat === cat));
      if (cat !== 'All' && n === 0) b.disabled = true;
      b.textContent = cat;
      var num = document.createElement('span');
      num.className = 'n';
      num.textContent = String(n);
      b.appendChild(num);
      b.addEventListener('click', function () {
        state.cat = cat;
        syncChips();
        render();
      });
      chipsBox.appendChild(b);
    });
  }

  function syncChips() {
    chipsBox.querySelectorAll('.chip').forEach(function (el) {
      el.setAttribute('aria-pressed', String(el.dataset.cat === state.cat));
    });
  }

  function syncMin() {
    document.querySelectorAll('#min button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.min) === state.min));
    });
  }

  buildChips();
  syncMin();

  qBox.addEventListener('input', function () { state.q = qBox.value; render(); });
  storeBox.addEventListener('change', function () { state.store = storeBox.value; render(); });
  sortBox.addEventListener('change', function () { state.sort = sortBox.value; render(); });

  document.querySelectorAll('#min button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.min = Number(b.dataset.min);
      syncMin();
      render();
    });
  });

  resetBox.addEventListener('click', function () {
    state.q = '';
    state.cat = 'All';
    state.store = 'All';
    state.min = 0;
    state.sort = 'pct';
    qBox.value = '';
    storeBox.value = 'All';
    sortBox.value = 'pct';
    syncMin();
    syncChips();
    render();
  });

  render();
})();
