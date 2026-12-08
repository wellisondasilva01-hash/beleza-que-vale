/* Beleza que Vale — JS proprio, simples e robusto.
   Nada de seletor fragil: cada recurso verifica se o elemento existe
   antes de agir. O selo "Vale a pena" e estatico no HTML (sem JS).
   O menu e estatico no HTML (sem injecao via JS). */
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
    var doc = document.documentElement;

    /* ---- barra de progresso de leitura (3px no topo, só no post) ---- */
    var progress = document.getElementById('bqv-progress');
    var article = document.querySelector('article.post-article');
    function onScrollProgress() {
      if (!progress || !article) return;
      var max = doc.scrollHeight - doc.clientHeight;
      var p = max > 0 ? (doc.scrollTop || document.body.scrollTop) / max : 0;
      progress.style.width = (p * 100) + '%';
    }

    /* ---- barra fixa de oferta (só celular <=820px, após rolar 620px) ---- */
    var offerbar = document.getElementById('bqv-offerbar');
    function onScrollOffer() {
      if (!offerbar) return;
      var isMobile = window.matchMedia('(max-width: 820px)').matches;
      var scrolled = (window.scrollY || doc.scrollTop) > 620;
      offerbar.classList.toggle('visible', isMobile && scrolled);
    }

    /* ---- voltar ao topo ---- */
    var toTop = document.getElementById('to-top');
    function onScrollTop() {
      if (!toTop) return;
      toTop.classList.toggle('visible', (window.scrollY || doc.scrollTop) > 600);
    }
    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        onScrollProgress();
        onScrollOffer();
        onScrollTop();
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* ---- copiar link ---- */
    var copyBtns = document.querySelectorAll('[data-copy-link]');
    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-copy-link') || window.location.href;
        var done = function () {
          var label = btn.querySelector('.label');
          if (label) {
            var original = label.textContent;
            label.textContent = 'Link copiado!';
            setTimeout(function () { label.textContent = original; }, 2000);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
        } else {
          fallbackCopy(url);
          done();
        }
      });
    });
    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* sem clipboard */ }
      document.body.removeChild(ta);
    }
  });
})();
