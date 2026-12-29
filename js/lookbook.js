/* Sheno FC — Locker Room / Players in Kits (Fitting Room, Kit Battle, Favorites) */
(() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const ST = window.SHENO_STORAGE;
  const { app, esc } = S;

  const W = D.lookbook;
  const roleLabel = { Kik: 'Left wing', Mood: 'Goalkeeper', Fir: 'Striker' };

  let activePlayer = 'Kik';
  let idx = 0;
  let mode = 'room'; // 'room' | 'battle' | 'fav'
  let duelPair = null;
  let touchStartX = null;

  let loved = ST.safeGet('looks', []);
  let votes = ST.safeGet('lookvotes', {});

  const keyOf = look => activePlayer + ':' + look[0];
  const btn = (a, t, on) =>
    `<button type="button" data-lk="${a}" ${on === undefined ? '' : `aria-pressed="${on}"`}>${t}</button>`;

  const pickPair = () => {
    const shuffled = [...W[activePlayer]].sort(() => Math.random() - 0.5);
    duelPair = [shuffled[0], shuffled[1]];
  };

  const renderRoom = () => {
    const l = W[activePlayer][idx];
    const isFav = loved.includes(keyOf(l));
    return `
      <div class="stage" style="--glow:${l[2]}">
        <b class="bignum">${D.P[activePlayer][0]}</b>
        <img src="${l[1]}" alt="${activePlayer} wearing ${esc(l[0])}">
      </div>
      <div class="look">
        <div>
          <h3>${esc(l[0])}</h3>
          <small>${activePlayer}, ${roleLabel[activePlayer]} · look ${idx + 1} of ${W[activePlayer].length}</small>
        </div>
        ${btn('love', isFav ? '♥' : '♡', isFav)}
      </div>
      <div class="bar">
        ${btn('prev', '‹ Previous')}
        ${btn('next', 'Next ›')}
        ${btn('rand', 'Surprise me')}
      </div>
      <div class="strip">
        ${W[activePlayer].map((k, j) => `
          <button type="button" data-lk="go:${j}" aria-label="${esc(k[0])}" aria-pressed="${j === idx}">
            <img loading="lazy" src="${k[1]}" alt="">
          </button>`).join('')}
      </div>`;
  };

  const renderBattle = () => {
    if (!duelPair) pickPair();
    const top = W[activePlayer]
      .map(l => [l[0], votes[activePlayer + ':' + l[0]] || 0])
      .filter(x => x[1] > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return `
      <p>Tap the look you like more. Your votes build a top three.</p>
      <div class="two">
        ${duelPair.map((l, j) => `
          <button type="button" class="duel" data-lk="vote:${j}">
            <img src="${l[1]}" alt="${esc(l[0])}">
            <span>${esc(l[0])}</span>
          </button>`).join('')}
      </div>
      <h3>${activePlayer}'s top looks</h3>
      ${top.map(([t, v], j) => `<div class="row"><span>${['🥇', '🥈', '🥉'][j]} ${esc(t)}</span><b>${v} ${v === 1 ? 'vote' : 'votes'}</b></div>`).join('') || '<p>No votes yet.</p>'}`;
  };

  const renderFavs = () => {
    const list = W[activePlayer].filter(k => loved.includes(activePlayer + ':' + k[0]));
    return list.length
      ? `<div class="grid">${list.map(k => `<figure class="wear"><img src="${k[1]}" alt="${activePlayer} wearing ${esc(k[0])}"><figcaption>${esc(k[0])}</figcaption></figure>`).join('')}</div>`
      : '<p>No favorites yet. Tap the heart on a look in the Fitting Room.</p>';
  };

  S.pages.onplayer = () => `
    <h2>Locker room</h2>
    <div class="squadpick">
      ${Object.keys(W).map(p => `
        <button type="button" data-lk="who:${p}" aria-pressed="${p === activePlayer}">
          <img src="${W[p][0][1]}" alt="${p}">
          <b>${p} #${D.P[p][0]}</b>
          <small>${W[p].length} kits</small>
        </button>`).join('')}
    </div>
    <div class="bar">
      ${[['room', 'Fitting room'], ['battle', 'Kit battle'], ['fav', 'Favorites']]
        .map(([m, t]) => btn('mode:' + m, t, m === mode))
        .join('')}
    </div>
    ${mode === 'room' ? renderRoom() : mode === 'battle' ? renderBattle() : renderFavs()}`;

  const step = delta => {
    idx = (idx + delta + W[activePlayer].length) % W[activePlayer].length;
  };

  const redraw = () => {
    const y = scrollY;
    S.render(true);
    scrollTo(0, y);
  };

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-lk]');
    if (!b) return;
    const [a, v] = b.dataset.lk.split(':');
    if (a === 'who') { activePlayer = v; idx = 0; duelPair = null; }
    if (a === 'mode') mode = v;
    if (a === 'prev') step(-1);
    if (a === 'next') step(1);
    if (a === 'rand') step(1 + (Math.random() * (W[activePlayer].length - 1) | 0));
    if (a === 'go') idx = +v;
    if (a === 'love') {
      const k = keyOf(W[activePlayer][idx]);
      loved = loved.includes(k) ? loved.filter(x => x !== k) : [...loved, k];
      ST.safeSet('looks', loved);
    }
    if (a === 'vote') {
      const k = activePlayer + ':' + duelPair[+v][0];
      votes[k] = (votes[k] || 0) + 1;
      ST.safeSet('lookvotes', votes);
      pickPair();
    }
    redraw();
  });

  app.addEventListener('touchstart', ev => {
    touchStartX = ev.target.closest('.stage') ? ev.touches[0].clientX : null;
  }, { passive: true });

  app.addEventListener('touchend', ev => {
    if (touchStartX === null) return;
    const dx = ev.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) {
      step(dx < 0 ? 1 : -1);
      redraw();
    }
  }, { passive: true });
})();
