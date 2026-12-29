/* Sheno FC — Application Bootstrap & Sandbox-Safe Navigation Router */
(() => {
  const S = window.SHENO;

  // Intercept every internal hash link so categories/pages work reliably inside Canvas & sandboxed iframes
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    ev.preventDefault();
    S.go(href.slice(1));
  });

  // Still support direct browser back/forward or URL hash edits
  addEventListener('hashchange', () => {
    const r = location.hash.slice(1) || 'home';
    if (r !== S.getRoute()) {
      S.state.route = r;
      S.state.editing = null;
      S.menu();
      S.render();
    }
  });

  S.menu();
  S.render();
  if (window.SHENO_OWNER) {
    window.SHENO_OWNER.initAuth();
  }
})();
