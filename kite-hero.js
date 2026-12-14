/* Kite banner: the line under the headline that writes itself in, word by word. */
(function () {
  var el = document.querySelector('.kite-hero-line');
  if (!el) return;
  var lines = [
    { t: 'A feminist journal building cultural intelligence.', k: 'cultural intelligence.' },
    { t: 'Stories from the margins, told loud.', k: 'loud.' },
    { t: 'हर छोटी आज़ादी एक बगावत है।', k: 'बगावत', lang: 'hi' }
  ];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function build(L) {
    var key = L.k, i = L.t.indexOf(key), n = 0;
    function words(s) {
      return s.split(' ').filter(Boolean).map(function (w) {
        return '<span class="kh-w" style="--i:' + (n++) + '">' + esc(w) + '</span>';
      }).join(' ');
    }
    var before = L.t.slice(0, i), after = L.t.slice(i + key.length);
    var html = words(before) + (before ? ' ' : '') +
      '<span class="kh-key">' + words(key) + '</span>' +
      (after.trim() ? ' ' + words(after) : '') +
      '<span class="kh-caret"></span>';
    el.className = 'kite-hero-line';
    el.setAttribute('lang', L.lang || 'en');
    el.innerHTML = html;
    return n;
  }

  if (reduce) { build(lines[0]); el.classList.add('is-in', 'is-marked', 'is-still'); return; }

  var idx = 0;
  function play() {
    var n = build(lines[idx]);
    void el.offsetWidth;
    el.classList.add('is-in');
    var shown = 700 + n * 110;
    setTimeout(function () { el.classList.add('is-marked'); }, shown);
    setTimeout(function () { el.classList.add('is-out'); }, shown + 3400);
    setTimeout(function () { idx = (idx + 1) % lines.length; play(); }, shown + 4000);
  }
  setTimeout(play, 600);
})();

/* Kite banner: keep the right video when the screen turns (phone portrait vs landscape/desktop). */
(function () {
  var v = document.querySelector('.kite-hero-art');
  if (!v || !window.matchMedia) return;
  var mq = window.matchMedia('(max-width: 620px)');
  var files = { phone: 'assets/kite-banner/kite-banner-phone.mp4?v=2', wide: 'assets/kite-banner/kite-banner-desktop.mp4?v=2' };
  function pick() {
    var want = mq.matches ? files.phone : files.wide;
    var now = v.currentSrc || v.getAttribute('src') || '';
    if (now.indexOf(want.split('?')[0]) > -1) return;
    v.src = want;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  pick();
  if (mq.addEventListener) mq.addEventListener('change', pick); else if (mq.addListener) mq.addListener(pick);
})();
