// pc71 : bannière « Installer l'application »
(function () {
  try { if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return; } catch (e) {}
  var ev = null, bar = null;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function vu() {
    try { var t = parseInt(localStorage.getItem('pf_inst') || '0', 10); return t && Date.now() - t < 7 * 864e5; } catch (e) { return false; }
  }
  function cacher(mem) {
    if (bar) { bar.remove(); bar = null; }
    if (mem) { try { localStorage.setItem('pf_inst', String(Date.now())); } catch (e) {} }
  }
  function montrer() {
    if (bar || !ev || vu()) return;
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99999;background:#0B8BF3;color:#fff;border-radius:16px;padding:10px 12px;display:flex;align-items:center;gap:10px;font:600 14px sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3)';
    bar.innerHTML = '<img src="/poulailler-web/icon-192.png" width="36" height="36" style="border-radius:8px"><span style="flex:1">Installer Mon Poulailler sur ton téléphone</span><button id="pf-oui" style="background:#fff;color:#004D9F;border:0;border-radius:12px;padding:8px 14px;font:700 14px sans-serif">Installer</button><button id="pf-non" style="background:transparent;color:#fff;border:0;font:700 18px sans-serif;padding:4px 6px">✕</button>';
    document.body.appendChild(bar);
    document.getElementById('pf-oui').onclick = function () {
      var e = ev; ev = null; cacher(false);
      try { e.prompt(); } catch (x) {}
    };
    document.getElementById('pf-non').onclick = function () { cacher(true); };
  }
  function montrerIos() {
    if (bar || vu()) return;
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99999;background:#0B8BF3;color:#fff;border-radius:16px;padding:10px 12px;display:flex;align-items:center;gap:10px;font:600 14px sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3)';
    bar.innerHTML = '<img src="/poulailler-web/icon-192.png" width="36" height="36" style="border-radius:8px"><span style="flex:1">Installer Mon Poulailler : touche Partager (carré avec une flèche), puis « Sur l\u2019écran d\u2019accueil »</span><button id="pf-non" style="background:transparent;color:#fff;border:0;font:700 18px sans-serif;padding:4px 6px">✕</button>';
    document.body.appendChild(bar);
    document.getElementById('pf-non').onclick = function () { cacher(true); };
  }
  if (ios) { setTimeout(montrerIos, 3000); return; }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); ev = e;
    setTimeout(montrer, 3000);
  });
  window.addEventListener('appinstalled', function () { ev = null; cacher(false); });
})();

// tirer1 : tirer vers le bas pour recharger
(function () {
  var x = 0, y = 0, ok = false, pret = false, b = null; /* tirer2 */
  var test = location.search.indexOf('test=1') >= 0, raison = '', max = 0, t = null;
  function dire(m) {
    if (!test || !document.body) return;
    if (!t) { t = document.createElement('div'); t.style.cssText = 'position:fixed;bottom:110px;left:8px;right:8px;z-index:99999;background:#000;color:#fff;padding:10px;font:14px sans-serif;pointer-events:none'; document.body.appendChild(t); }
    t.textContent = m;
  }
  setTimeout(function () { dire('TEST : le code a démarré'); }, 1000);
  function enHaut(e) {
    for (; e && e !== document; e = e.parentNode) {
      if (e.scrollTop > 0) { raison = 'pas en haut (' + Math.round(e.scrollTop) + ')'; return false; }
      if (e.getAttribute && e.getAttribute('aria-modal') === 'true') { raison = 'fenêtre'; return false; }
      if (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') { raison = 'champ'; return false; }
    }
    return true;
  }
  function fin() { ok = false; pret = false; if (b) { b.remove(); b = null; } }
  document.addEventListener('touchstart', function (e) {
    fin();
    if (e.touches.length !== 1) return;
    x = e.touches[0].clientX; y = e.touches[0].clientY; raison = ''; max = 0; ok = enHaut(e.target);
  }, { passive: true, capture: true });
  document.addEventListener('touchmove', function (e) {
    max = Math.max(max, Math.round(e.touches[0].clientY - y));
    if (!ok) return;
    var dy = e.touches[0].clientY - y, dx = Math.abs(e.touches[0].clientX - x);
    if (dy < 40 || dx > dy / 2) { if (b) { b.remove(); b = null; } pret = false; return; }
    if (!b) {
      b = document.createElement('div');
      b.style.cssText = 'position:fixed;top:0;left:50%;margin-left:-22px;width:44px;height:44px;border-radius:22px;background:#fff;box-shadow:0 3px 12px rgba(0,0,0,.3);z-index:99999;display:flex;align-items:center;justify-content:center'; /* tirer3 */
      b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#004D9F" stroke-width="3" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2"/></svg>';
      document.body.appendChild(b);
    }
    pret = dy > 140;
    b.style.transform = 'translateY(' + Math.min(dy / 2, 90) + 'px)';
    b.firstChild.style.transform = 'rotate(' + dy * 2 + 'deg)';
    b.firstChild.style.opacity = pret ? '1' : '.4';
  }, { passive: true, capture: true });
  document.addEventListener('touchend', function () {
    if (ok && max > 140 && navigator.onLine) { /* tirer5 */
      if (!b) {
        b = document.createElement('div');
        b.style.cssText = 'position:fixed;top:90px;left:50%;margin-left:-22px;width:44px;height:44px;border-radius:22px;background:#fff;box-shadow:0 3px 12px rgba(0,0,0,.3);z-index:99999;display:flex;align-items:center;justify-content:center';
        b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#004D9F" stroke-width="3" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2"/></svg>';
        document.body.appendChild(b);
      }
      b.firstChild.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 700, iterations: Infinity }); setTimeout(function () { location.reload(); }, 300); return; }
    fin();
  }, true);
  document.addEventListener('touchcancel', function () { dire('TEST : geste coupé, descente ' + max); fin(); }, true);
  document.addEventListener('touchend', function () { dire('TEST : descente ' + max + ', ' + (raison || 'accepté')); }, true);
})();
