/* Sheno FC — Cinematic navigation, reveal choreography and reading progress */
(() => {
  const app = document.getElementById('app');
  if (!app) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.createElement('div');
  bar.id = 'sheno-progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span></span>';
  document.body.appendChild(bar);
  const fill = bar.firstElementChild;
  const label = document.createElement('div');
  label.className = 'sheno-route-label';
  label.setAttribute('aria-hidden', 'true');
  document.body.appendChild(label);
  let labelTimer = 0;
  let lastRoute = location.hash.slice(1) || 'home';
  let revealObserver = null;

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    fill.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress, { passive: true });

  const reveal = () => {
    if (revealObserver) revealObserver.disconnect();
    if (reduce || !('IntersectionObserver' in window)) return;
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sheno-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
    app.querySelectorAll('.card, .panel, .team, .stats > *, .save').forEach((el, i) => {
      if (el.classList.contains('sheno-reveal')) return;
      el.classList.add('sheno-reveal');
      el.style.transitionDelay = Math.min(i % 6, 5) * 35 + 'ms';
      revealObserver.observe(el);
    });
  };

  const enter = () => {
    const route = location.hash.slice(1) || (window.SHENO?.getRoute?.() || 'home');
    const changed = route !== lastRoute;
    lastRoute = route;
    app.classList.remove('sheno-entering');
    void app.offsetWidth;
    app.classList.add('sheno-entering');
    if (changed) {
      label.textContent = route.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      label.classList.add('on');
      clearTimeout(labelTimer);
      labelTimer = setTimeout(() => label.classList.remove('on'), 1050);
    }
    reveal();
    updateProgress();
  };

  new MutationObserver(() => requestAnimationFrame(enter)).observe(app, { childList: true, subtree: false });
  addEventListener('hashchange', () => requestAnimationFrame(enter));
  requestAnimationFrame(enter);
})();
