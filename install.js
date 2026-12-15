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
