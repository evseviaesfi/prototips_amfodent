(function () {
  var KEY = 'modern-cookie-choice', COUNTER = 114922905;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadMetrika() {
    if (window.ym && window.ym.l) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(COUNTER, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  }
  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function open() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'cookie-bar';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Уведомление о cookie');
    box.innerHTML = '<p>Мы используем файлы cookie, чтобы сайт работал корректно и становился удобнее. Продолжая пользоваться сайтом, вы соглашаетесь с <a href="privacy.html">Политикой конфиденциальности</a>.</p>' +
      '<div class="cookie-actions"><button type="button" class="btn btn-volt" data-c="all">Принять</button>' +
      '<button type="button" class="btn cookie-min" data-c="min">Только необходимые</button></div>';
    box.addEventListener('click', function (ev) {
      var c = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-c');
      if (!c) return;
      set(c); if (c === 'all') loadMetrika(); close();
    });
    document.body.appendChild(box);
  }
  var v = get();
  if (v === 'all') loadMetrika(); else if (!v) open();
  var s = document.getElementById('cookieSettings');
  if (s) s.addEventListener('click', open);
})();
