/* ════════════════════════════════════════════════════════════
   Mr Hostly — cookiebanner + Google Analytics (GA4)
   Google Analytics wordt pas geladen NADAT de bezoeker op
   "Accepteren" klikt. Weigeren is net zo makkelijk als accepteren.
   De keuze wordt bewaard in localStorage (sleutel: mh-consent).
   Elke knop of link met [data-cookie-settings] opent de banner opnieuw.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var GA_ID = 'G-RE46EGZ878';
  var KEY = 'mh-consent';          // waarde: 'granted' of 'denied'
  var gaLoaded = false;

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* privévenster: dan vragen we volgende keer opnieuw */ }
  }

  function loadAnalytics() {
    if (gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Verwijdert de Google Analytics-cookies (_ga, _ga_XXXX) na intrekken van toestemming.
  function removeAnalyticsCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  /* ── Stijl (zelfstandig, zodat het op elke pagina werkt) ── */
  var css =
    '.mh-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:520px;margin:0 auto;' +
    'background:#0F2044;color:#fff;border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:20px 22px;' +
    'box-shadow:0 18px 50px rgba(10,23,48,.35);font-family:"Plus Jakarta Sans",system-ui,sans-serif;' +
    'font-size:14px;line-height:1.55;transform:translateY(12px);opacity:0;transition:transform .3s ease,opacity .3s ease}' +
    '.mh-cookie.is-open{transform:none;opacity:1}' +
    '.mh-cookie h2{font-size:16px;font-weight:700;margin:0 0 6px;color:#fff}' +
    '.mh-cookie p{margin:0 0 16px;color:rgba(255,255,255,.78)}' +
    '.mh-cookie a{color:#E8953A;text-decoration:underline}' +
    '.mh-cookie__btns{display:flex;gap:10px;flex-wrap:wrap}' +
    '.mh-cookie__btns button{flex:1 1 140px;font:inherit;font-weight:700;font-size:14px;padding:11px 16px;' +
    'border-radius:999px;cursor:pointer;border:1.5px solid #E8953A;transition:background .2s,color .2s}' +
    '.mh-cookie__no{background:transparent;color:#fff}' +
    '.mh-cookie__no:hover{background:rgba(232,149,58,.15)}' +
    '.mh-cookie__yes{background:#E8953A;color:#0A1730}' +
    '.mh-cookie__yes:hover{background:#C87A1E;border-color:#C87A1E}' +
    '.mh-cookie button:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.footer-link-btn{background:none;border:0;padding:0;font:inherit;font-size:14px;color:rgba(255,255,255,.7);' +
    'cursor:pointer;text-align:left;transition:color .2s}' +
    '.footer-link-btn:hover{color:#fff}' +
    '.footer-link-btn:focus-visible{outline:2px solid #E8953A;outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.mh-cookie{transition:none}}';

  var banner = null;

  function closeBanner() {
    if (!banner) return;
    var b = banner;
    banner = null;
    b.classList.remove('is-open');
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 300);
  }

  function choose(value) {
    var previous = readChoice();
    saveChoice(value);
    closeBanner();
    if (value === 'granted') {
      loadAnalytics();
    } else {
      removeAnalyticsCookies();
      // Was Analytics al actief op deze pagina? Herladen zodat het echt stopt.
      if (previous === 'granted' && gaLoaded) location.reload();
    }
  }

  function openBanner() {
    if (banner) return;
    if (!document.getElementById('mh-cookie-css')) {
      var st = document.createElement('style');
      st.id = 'mh-cookie-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    banner = document.createElement('div');
    banner.className = 'mh-cookie';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'mh-cookie-title');
    banner.innerHTML =
      '<h2 id="mh-cookie-title">Mogen we meten hoe de site gebruikt wordt?</h2>' +
      '<p>Met Google Analytics zien we hoeveel bezoekers we hebben en welke pagina\'s ze lezen. ' +
      'Daarvoor plaatsen we cookies, maar alleen als je dat goedvindt. ' +
      '<a href="/privacy">Meer in onze privacyverklaring</a>.</p>' +
      '<div class="mh-cookie__btns">' +
      '<button type="button" class="mh-cookie__no">Weigeren</button>' +
      '<button type="button" class="mh-cookie__yes">Accepteren</button>' +
      '</div>';
    banner.querySelector('.mh-cookie__no').addEventListener('click', function () { choose('denied'); });
    banner.querySelector('.mh-cookie__yes').addEventListener('click', function () { choose('granted'); });
    document.body.appendChild(banner);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (banner) banner.classList.add('is-open'); }); });
  }

  function init() {
    var choice = readChoice();
    if (choice === 'granted') loadAnalytics();
    else if (choice !== 'denied') openBanner();

    // Ook de banner-stijl laden voor de footerknop als de banner niet getoond wordt
    if (!document.getElementById('mh-cookie-css')) {
      var st = document.createElement('style');
      st.id = 'mh-cookie-css';
      st.textContent = css;
      document.head.appendChild(st);
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cookie-settings]') : null;
      if (t) { e.preventDefault(); openBanner(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
