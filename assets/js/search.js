/* Beleza que Vale — busca local (indice /index.json gerado no build). */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var form = document.getElementById('search-form');
    var input = document.getElementById('search-input');
    var results = document.getElementById('search-results');
    if (!form || !input || !results) return;

    var index = null;
    var loaded = false;

    function loadIndex(cb) {
      if (loaded) { cb(); return; }
      fetch('/index.json')
        .then(function (r) { return r.json(); })
        .then(function (data) { index = data; loaded = true; cb(); })
        .catch(function () {
          results.innerHTML = '<p>Não foi possível carregar a busca agora. Tente de novo.</p>';
        });
    }

    function norm(s) {
      return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function search(q) {
      var query = norm(q.trim());
      if (!query) {
        results.innerHTML = '';
        return;
      }
      var words = query.split(/\s+/);
      var hits = index.filter(function (p) {
        var hay = norm([p.title, p.description, p.content, (p.tags || []).join(' '), (p.categories || []).join(' ')].join(' '));
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      if (!hits.length) {
        results.innerHTML = '<p>Nenhum resultado para “' + escapeHtml(q.trim()) + '”.</p>';
        return;
      }
      results.innerHTML = hits.map(function (p) {
        return '<article class="search-result"><h2><a href="' + escapeHtml(p.url) + '">' + escapeHtml(p.title) + '</a></h2><p>' + escapeHtml(p.description || '') + '</p></article>';
      }).join('');
    }

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      loadIndex(function () { search(input.value); });
    });
    input.addEventListener('input', function () {
      loadIndex(function () { search(input.value); });
    });

    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    if (q) {
      input.value = q;
      loadIndex(function () { search(q); });
    }
  });
})();
