/* Sheno FC — Add to Home Screen (PWA) Helper */
(() => {
  let deferredPrompt = null;
  const isStandalone = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  // Register Service Worker when served over http/https (skip file:// or sandboxed srcdoc)
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !location.host.includes('googleusercontent')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // Inject crisp "Add to Home Screen" button in footer
  const ensureButton = () => {
    const links = document.querySelector('.footer-links');
    if (!links || document.getElementById('install-btn') || isStandalone()) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'install-btn';
    b.className = 'btn alt';
    b.style.minHeight = '36px';
    b.style.padding = '6px 12px';
    b.style.fontSize = '14px';
    b.textContent = '+ Add to Home Screen';
    b.onclick = handleInstallClick;
    links.prepend(b);
  };

  window.addEventListener('beforeinstallprompt', ev => {
    ev.preventDefault();
    deferredPrompt = ev;
    ensureButton();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    document.getElementById('install-btn')?.remove();
    closeModal();
  });

  function closeModal() {
    document.getElementById('install-modal')?.remove();
  }

  function showGuideModal() {
    closeModal();
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const m = document.createElement('div');
    m.id = 'install-modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.78);display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML = `
      <div class="panel" role="dialog" aria-modal="true" aria-label="Add Sheno FC to Home Screen" style="max-width:420px;width:100%;margin:0;border:2px solid var(--blue);background:var(--bg);padding:20px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <img src="img/badge.jpg" alt="Sheno FC" style="width:48px;height:48px;border-radius:50%;object-fit:cover;background:#fff;border:2px solid var(--blue);">
          <div>
            <h3 style="margin:0;">Add Sheno FC</h3>
            <small style="color:var(--mute);">Open full-screen like an app</small>
          </div>
        </div>
        ${isIOS
          ? `<ol style="padding-left:20px;margin:10px 0;">
              <li>Open <b>Sheno FC</b> in <b>Safari</b> (if viewing inside an app, tap the browser/share icon first).</li>
              <li>Tap the <b>Share</b> button at the bottom of Safari.</li>
              <li>Scroll down and tap <b>Add to Home Screen</b>, then tap <b>Add</b>.</li>
            </ol>`
          : `<ol style="padding-left:20px;margin:10px 0;">
              <li><b>Android (Chrome):</b> Tap the <b>⋮ menu</b> in the top-right, then tap <b>Add to Home screen</b> or <b>Install app</b>.</li>
              <li><b>iPhone / iPad (Safari):</b> Tap <b>Share</b>, then <b>Add to Home Screen</b>.</li>
              <li><b>Desktop (Chrome / Edge):</b> Click the install icon in the address bar.</li>
            </ol>`}
        <p style="font-size:13px;color:var(--mute);margin:10px 0 14px;">Tip: For the smoothest full-screen Home Screen install with offline caching, host the project on HTTPS (e.g. GitHub Pages, Vercel, or Netlify).</p>
        <div class="bar" style="margin:0;justify-content:flex-end;">
          <button type="button" id="install-close">Got it</button>
        </div>
      </div>`;
    m.addEventListener('click', ev => { if (ev.target === m) closeModal(); });
    document.body.appendChild(m);
    document.getElementById('install-close').onclick = closeModal;
  }

  async function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch {}
      deferredPrompt = null;
      return;
    }
    showGuideModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureButton);
  } else {
    ensureButton();
  }
})();
