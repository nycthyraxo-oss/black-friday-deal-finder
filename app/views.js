// Rendering for the deal finder: totals bar, deal cards, result count.
// All values are escaped before they reach the page. Prices come from data.js.

(function () {
  'use strict';

  var money = function (n) {
    return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  var whole = function (n) {
    return '$' + Math.floor(n).toLocaleString('en-US');
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var kept = function (d) { return d.usualPrice - d.salePrice; };

  var TAG = {
    strong: ['STRONG DEAL', 'tag-strong'],
    good: ['GOOD DEAL', 'tag-good'],
    routine: ['ROUTINE', 'tag-routine']
  };

  function paintStats(list) {
    var stores = {};
    var saved = 0;
    var pct = 0;
    list.forEach(function (d) {
      stores[d.store] = true;
      saved += kept(d);
      pct += d.discountPct;
    });
    var avg = list.length ? Math.round(pct / list.length) : 0;
    document.getElementById('totals').innerHTML =
      '<span class="stat"><strong>' + list.length + '</strong>&nbsp;deals</span>' +
      '<span class="stat"><strong>' + Object.keys(stores).length + '</strong>&nbsp;stores</span>' +
      '<span class="stat">avg&nbsp;<strong>' + avg + '%</strong>&nbsp;off</span>' +
      '<span class="stat"><strong>' + whole(saved) + '</strong>&nbsp;total savings</span>' +
      '<span class="when">checked 28 Nov 2026</span>';
  }

  function card(d) {
    var tag = TAG[d.signal] || TAG.routine;
    var src = d.sourceUrl
      ? '<a href="' + esc(d.sourceUrl) + '" target="_blank" rel="noopener">' + esc(d.source) + '</a>'
      : esc(d.source);
    var note = d.note ? '<p class="fine">' + esc(d.note) + '</p>' : '';
    return '' +
      '<article class="deal">' +
        '<div class="deal-top">' +
          '<div class="maker">' +
            '<span class="maker-name">' + esc(d.brand) + '</span>' +
            '<span class="tag ' + tag[1] + '">' + tag[0] + '</span>' +
          '</div>' +
          '<h2 class="title">' + esc(d.name) + '</h2>' +
          '<p class="sub">' + esc(d.category) + ' · ' + esc(d.store) + '</p>' +
        '</div>' +
        '<div class="prices">' +
          '<div>' +
            '<div class="now">' + money(d.salePrice) + '</div>' +
            '<div class="was">usual <s>' + money(d.usualPrice) + '</s></div>' +
            '<div class="kept">' + whole(kept(d)) + ' saved</div>' +
          '</div>' +
          '<div class="cut">' + d.discountPct + '%<small>OFF</small></div>' +
        '</div>' +
        '<p class="why">' + esc(d.signalEvidence) + '</p>' +
        '<div class="deal-foot">' +
          (d.inStock ? '<span class="stock"><i></i>In stock</span>' : '<span></span>') +
          '<a class="buy" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
        '</div>' +
        '<div class="provenance">Checked 28 Nov 2026 · ' + src + '</div>' +
        note +
      '</article>';
  }

  function paintGrid(list) {
    var grid = document.getElementById('grid');
    if (!list.length) {
      grid.innerHTML = '<p class="none">No deals match these filters. Try clearing the search or lowering the discount cut.</p>';
      return;
    }
    grid.innerHTML = list.map(card).join('');
  }

  function paintCount(shown, total) {
    document.getElementById('count').textContent = 'Showing ' + shown + ' of ' + total + ' deals';
  }

  window.DealView = { paintStats: paintStats, paintGrid: paintGrid, paintCount: paintCount };
})();
