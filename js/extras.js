/* Sheno FC — Timeline, Session Builder, Shot Planner, Media Vault, Tactics Board, Almanac & Home Snapshot */
(() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const ST = window.SHENO_STORAGE;
  const { app, $, esc, pic, liveKits, allKits } = S;

  const N = ST.getSN();
  const keep = () => ST.saveSN(N);
  const P3 = ['Kik', 'Mood', 'Fir'];
  const day = (d = new Date()) => d.toLocaleDateString('en-CA');
  const h = () => S.getRoute();
  const o = (list, sel) => list.map(v => `<option ${v === sel ? 'selected' : ''}>${esc(v)}</option>`).join('');
  const btn = (a, t, on) => `<button type="button" data-n="${a}" aria-pressed="${!!on}">${t}</button>`;
  const mediaEl = s =>
    /\.mp4$/.test(s)
      ? `<video class="skimg" muted loop playsinline controls preload="none" poster="${s.replace('.mp4', '.jpg')}" src="${s}"></video>`
      : `<img class="skimg" loading="lazy" src="${s}" alt="">`;
  const redraw = () => {
    const y = scrollY;
    S.render(true);
    scrollTo(0, y);
  };

  const markActivity = (k, on = true) => {
    const d = day();
    const set = new Set(N.log[d] || []);
    on ? set.add(k) : set.delete(k);
    N.log[d] = [...set];
    keep();
  };
  window.SHENO_MARK_ACTIVITY = markActivity;

  const topTrainer = () => {
    const c = { Kik: 0, Mood: 0, Fir: 0 };
    const from = day(new Date(Date.now() - 6 * 864e5));
    Object.entries(N.log).forEach(([d, list]) => {
      if (d >= from) {
        list.forEach(k => {
          const p = k.split(':')[1];
          if (k[0] === 'd' && c[p] !== undefined) c[p]++;
        });
      }
    });
    const m = Math.max(...Object.values(c));
    return m
      ? P3.filter(p => c[p] === m).join(' and ') + `, ${m} drills this week`
      : 'No drills ticked this week';
  };

  /* Head-to-head timeline (dates derived from TikTok video IDs) */
  const vdate = id => day(new Date(Number(BigInt(id) >> 32n) * 1000));
  let tp = 'All';
  S.pages.timeline = () => {
    const items = [
      ...D.viralVideos.map(([p, t, v, , id]) => ({
        p,
        d: vdate(id),
        t: `${t}: ${v.toLocaleString()} views`,
        u: 'https://www.tiktok.com/@kik_mood75/video/' + id
      })),
      ...N.miles.map((m, i) => ({ ...m, i }))
    ]
      .filter(x => tp === 'All' || x.p.includes(tp))
      .sort((a, b) => a.d.localeCompare(b.d));

    return `
      <h2>Head-to-head timeline</h2>
      <div class="bar">${['All', ...P3].map(p => btn('tp:' + p, p, p === tp)).join('')}</div>
      ${items.map(x => `
        <div class="row">
          <span><small>${esc(x.d)}, ${esc(x.p)}</small><br>${x.u ? `<a href="${x.u}" target="_blank" rel="noopener"><u>${esc(x.t)}</u></a>` : esc(x.t)}</span>
          ${x.i >= 0 ? btn('delm:' + x.i, 'Remove') : ''}
        </div>`).join('') || '<p>Nothing yet. Add a milestone below.</p>'}
      <form id="mf">
        <h3>Add a milestone</h3>
        <label>Player<select name="p">${o(P3)}</select></label>
        <label>Date<input type="date" name="d" required value="${day()}"></label>
        <label>What happened<input name="t" required placeholder="e.g. Hat-trick in sunset session"></label>
        <button>Add milestone</button>
      </form>`;
  };

  /* Session builder */
  S.pages.builder = () => `
    <h2>Session builder</h2>
    <form id="bf">
      ${Object.entries(D.plan).map(([p, list]) => `
        <div class="panel">
          <h3>${p}</h3>
          ${list.map(([t]) => `<label class="drill"><input type="checkbox" name="x" value="${p}: ${t}"><span>${t}</span></label>`).join('')}
        </div>`).join('')}
      <label>Playlist name<input name="n" required placeholder="e.g. Friday Speed Session"></label>
      <label>Total minutes<input type="number" name="m" min="5" max="180" value="30" required></label>
      <button>Save playlist</button>
      <p id="bmsg" role="status"></p>
    </form>
    <h3>Saved playlists</h3>
    ${N.lists.map((s, i) => `
      <div class="panel">
        <h3>${esc(s.n)}, ${s.m} min</h3>
        ${s.x.map(t => `
          <label class="drill">
            <input type="checkbox" data-ld="${esc(t)}" ${(N.log[day()] || []).includes('d:' + t.replace(': ', ':')) ? 'checked' : ''}>
            <span>${esc(t)}<br><small>about ${Math.round((s.m / s.x.length) * 10) / 10} min</small></span>
          </label>`).join('')}
        ${btn('dell:' + i, 'Delete')}
      </div>`).join('') || '<p>None yet.</p>'}`;

  /* Shot planner */
  S.pages.planner = () => {
    const savedIdeas = ST.getSX().ideas || [];
    return `
      <h2>Shot list and filming planner</h2>
      <form id="sf">
        <label>Saved idea from Ideas Lab<select name="s"><option value="">Write my own</option>${o(savedIdeas)}</select></label>
        <label>Or your own idea<input name="t" placeholder="Describe the clip"></label>
        <div class="bar">
          ${['60fps', 'Wide', 'Behind goal'].map(a => `<label class="drill"><input type="checkbox" name="a" value="${a}"><span>${a}</span></label>`).join('')}
        </div>
        <label>Props<input name="p" placeholder="Cones, balls, tripod"></label>
        <label>Kit<select name="k">${o(liveKits().map(k => k.name))}</select></label>
        <button>Add to shot list</button>
        <p id="smsg" role="status"></p>
      </form>
      ${N.shots.map((s, i) => `
        <div class="panel">
          <h3>${esc(s.t)}</h3>
          <p>Kit: ${esc(s.k)}</p>
          ${[...s.a, ...(s.p ? s.p.split(',').map(x => x.trim()).filter(Boolean) : [])]
            .map(x => `<label class="drill"><input type="checkbox" data-sh="${i}" value="${esc(x)}" ${s.c.includes(x) ? 'checked' : ''}><span>${esc(x)}</span></label>`)
            .join('')}
          ${btn('dels:' + i, 'Delete')}
        </div>`).join('')}`;
  };

  /* Media Vault (fixed Fir asset paths — zero broken images!) */
  const vaultFilter = { p: 'All', m: 'All', a: 'All' };
  const angles = ['Untagged', '60fps', 'Wide', 'Behind goal', 'Close up'];
  const vaultItem = ([src, p, m, t]) => `
    <div class="panel">
      ${mediaEl(src)}
      <p><b>${p}</b> · ${m} · ${t}</p>
      <label>Camera angle<select data-ang="${src}">${o(angles, N.angles[src] || angles[0])}</select></label>
      <div class="bar">${btn('clip:' + src, N.clips.includes(src) ? '♥ In collection' : '+ Add to collection', N.clips.includes(src))}</div>
    </div>`;

  S.pages.vault = () => {
    const F = D.vaultAssets;
    const filtered = F.filter(
      ([src, p, m]) =>
        (vaultFilter.p === 'All' || vaultFilter.p === p) &&
        (vaultFilter.m === 'All' || vaultFilter.m === m) &&
        (vaultFilter.a === 'All' || (N.angles[src] || angles[0]) === vaultFilter.a)
    );
    return `
      <h2>Media Vault</h2>
      <div class="bar">
        ${[['p', 'Player', P3], ['m', 'Move', [...new Set(F.map(x => x[2]))]], ['a', 'Angle', angles]]
          .map(([k, n, v]) => `<label>${n}<select data-flt="${k}">${o(['All', ...v], vaultFilter[k])}</select></label>`)
          .join('')}
      </div>
      <details class="panel">
        <summary><b>Clip Collection (${N.clips.length})</b></summary>
        <div class="grid" style="margin-top:10px">
          ${F.filter(x => N.clips.includes(x[0])).map(x => `<div>${mediaEl(x[0])}</div>`).join('') || '<p>Empty. Add clips or stills below.</p>'}
        </div>
      </details>
      <div class="grid">${filtered.map(vaultItem).join('') || '<p>No matches. Change a filter.</p>'}</div>`;
  };

  /* Tactics board */
  const boardStart = () => ({ m: { Kik: [20, 60], Fir: [50, 35], Mood: [50, 135] }, a: [] });
  let arrowMode = false, dragToken = null, arrowFrom = null;
  const getBoard = () => N.boards[N.board] || (N.boards[N.board] = boardStart());
  const boardSvg = () => {
    const b = getBoard();
    return `<svg id="pitch" viewBox="0 0 100 150" style="width:100%;max-width:480px;background:#06352f;touch-action:none;display:block;border-radius:4px;border:2px solid #2b5359">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L10 5L0 10Z" fill="#fff"/>
        </marker>
      </defs>
      <g fill="none" stroke="#fff8" stroke-width=".7">
        <path d="M4 4H96V146H4ZM4 75H96M25 4V26H75V4M25 146V124H75V146"/>
        <circle cx="50" cy="75" r="13"/>
      </g>
      ${b.a.map(([x, y, X, Y]) => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#fff" stroke-width="1.4" marker-end="url(#ah)"/>`).join('')}
      ${Object.entries(b.m).map(([n, [x, y]]) => `
        <g data-mk="${n}" transform="translate(${x} ${y})" style="cursor:grab">
          <circle r="7.5" fill="#1677ff" stroke="#fff" stroke-width="1.2"/>
          <text text-anchor="middle" y="2.6" font-size="7" font-weight="700" fill="#fff">${D.P[n][0]}</text>
          <text text-anchor="middle" y="13.5" font-size="5" fill="#fff">${n}</text>
        </g>`).join('')}
    </svg>`;
  };

  S.pages.tactics = () => `
    <h2>Tactics board</h2>
    <div class="bar">${['1v1', 'Counter', 'Keeper pass'].map(n => btn('bd:' + n, n, n === N.board)).join('')}</div>
    <div class="bar">
      ${btn('arr', arrowMode ? 'Arrow mode ON' : 'Move mode ON', arrowMode)}
      ${btn('undo', 'Undo arrow')}
      ${btn('clr', 'Clear board')}
    </div>
    ${boardSvg()}
    <p><small>Drag players, or turn on arrow mode and drag to draw passing/run lines. Saved automatically.</small></p>`;

  const svgPoint = ev => {
    const svg = $('pitch');
    const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return [Math.max(5, Math.min(95, pt.x)), Math.max(5, Math.min(145, pt.y))];
  };
  const paintBoard = () => { if ($('pitch')) $('pitch').outerHTML = boardSvg(); };

  app.addEventListener('pointerdown', ev => {
    if (!ev.target.closest('#pitch')) return;
    if (arrowMode) arrowFrom = svgPoint(ev);
    else dragToken = ev.target.closest('[data-mk]')?.dataset.mk || null;
    ev.preventDefault();
  });
  addEventListener('pointermove', ev => {
    if (dragToken && $('pitch')) {
      getBoard().m[dragToken] = svgPoint(ev);
      paintBoard();
    }
  });
  addEventListener('pointerup', ev => {
    if (arrowFrom && $('pitch')) {
      const to = svgPoint(ev);
      if (Math.hypot(to[0] - arrowFrom[0], to[1] - arrowFrom[1]) > 4) {
        getBoard().a.push([...arrowFrom, ...to]);
        paintBoard();
      }
    }
    if (arrowFrom || dragToken) keep();
    arrowFrom = dragToken = null;
  });
  addEventListener('pointercancel', () => { arrowFrom = dragToken = null; });

  /* Club Almanac */
  S.pages.almanac = () => {
    const editBlock = (k, t) => `
      <div class="panel">
        <h3>${t}</h3>
        <p style="white-space:pre-wrap">${esc(N[k]) || 'Nothing added yet.'}</p>
        ${S.state.owner ? `<textarea id="t-${k}" rows="4" style="width:100%">${esc(N[k])}</textarea><div class="bar" style="margin-top:8px">${btn('txt:' + k, 'Save')}</div><p><small>Saved locally on this device for preview.</small></p>` : ''}
      </div>`;
    return `
      <h2>Club Almanac</h2>
      ${editBlock('news', 'Announcements')}
      ${editBlock('rules', 'Club rules')}
      <div class="panel">
        <h3>Crest</h3>
        <img src="img/badge.jpg" alt="Current crest" width="120" style="border-radius:50%;background:#fff">
        <p>Current crest: K and M, a wing and a glove. No earlier versions on record.</p>
      </div>
      <h3>Viral video records</h3>
      ${D.viralVideos.map(([, t, v, , id]) => `
        <div class="row">
          <span>${esc(t)}<br><small>Posted ${vdate(id)}, counted 2026-12-27</small></span>
          <b>${v.toLocaleString()}</b>
        </div>`).join('')}
      <h3>Kit release notes</h3>
      ${liveKits().map(k => `<div class="row"><span><b>${esc(k.name)}</b> (${esc(k.player)} #${k.number})<br><small>${esc(k.desc)}</small></span></div>`).join('')}`;
  };

  /* Monthly activity calendar */
  let monthOffset = 0;
  const calendarHtml = () => {
    const now = new Date();
    const m = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const len = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    let streak = 0;
    const cursor = new Date();
    if (!N.log[day(cursor)]?.length) cursor.setDate(cursor.getDate() - 1);
    while (N.log[day(cursor)]?.length) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    const badge = streak >= 14 ? 'Gold' : streak >= 7 ? 'Silver' : streak >= 3 ? 'Bronze' : 'Not yet earned (3 days)';
    return `
      <div class="panel">
        <h3>Monthly activity log</h3>
        <p><b>${streak} day streak</b> · Badge: ${badge}</p>
        <div class="bar">
          ${btn('mo:-1', '← Prev')}
          <b>${m.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</b>
          ${btn('mo:1', 'Next →')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">
          ${Array.from({ length: len }, (_, i) => {
            const on = N.log[day(new Date(m.getFullYear(), m.getMonth(), i + 1))]?.length;
            return `<span style="padding:7px 0;border:1px solid #2b5359;border-radius:3px;${on ? 'background:var(--blue);font-weight:700' : ''}" ${on ? 'aria-label="active day"' : ''}>${i + 1}</span>`;
          }).join('')}
        </div>
      </div>`;
  };

  /* After-render enhancements (Home Snapshot, Career Calendar, Kit Color Pairing) */
  let showPair = false;
  S.onAfterRender(route => {
    // Home: insert Next Session Snapshot AFTER hero (keeping Mood Save hero intact!)
    if (route === 'home') {
      const hero = app.querySelector('.save');
      if (hero) {
        const idx = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
        const allDrills = Object.entries(D.plan).flatMap(([n, list]) => list.map(x => [n, x]));
        const [dn, dr] = allDrills[idx % allDrills.length];
        const lk = liveKits();
        const kotd = lk[idx % lk.length];
        const clip = D.reel[idx % D.reel.length];
        hero.insertAdjacentHTML(
          'afterend',
          `<h2>Next session snapshot</h2>
          <div class="stats" style="margin-bottom:26px">
            ${kotd ? `<a class="panel" href="#kit-${esc(kotd.id)}"><h3>Kit of the day</h3>${pic(kotd, 'front')}<p><b>${esc(kotd.name)}</b> (${esc(kotd.player)})</p></a>` : ''}
            <div class="panel"><h3>Highlight clip</h3>${mediaEl(`img/c-${clip[0]}.mp4`)}<p>${esc(clip[1])}</p></div>
            <a class="panel" href="#training"><h3>Quick drill</h3><p><b>${esc(dr[0])}</b> (${dn})<br>${esc(dr[1])}</p></a>
            <a class="panel" href="#career"><h3>Top trainer</h3><p>${esc(topTrainer())}</p></a>
          </div>`
        );
      }
    }

    // Career: append monthly activity calendar
    if (route === 'career') {
      app.insertAdjacentHTML('beforeend', calendarHtml());
    }

    // Kit detail: append color pairing & hex copy helper
    if (route.startsWith('kit-')) {
      const kit = allKits().find(x => 'kit-' + x.id === route);
      if (!kit) return;
      const matches = kit.colors.toLowerCase().match(new RegExp(Object.keys(D.hex).join('|'), 'g')) || ['black', 'blue'];
      const swatches = [...new Set(matches)];
      app.insertAdjacentHTML(
        'beforeend',
        `<div class="bar" style="margin-top:16px">${btn('pair', 'Kit matchup and outfit pairing', showPair)}</div>
        ${showPair ? `
          <div class="panel">
            <p>Shorts: <b>${swatches[1] || 'black'}</b>. Socks: <b>${swatches[0]}</b> with <b>${swatches.at(-1)}</b> trim.</p>
            ${swatches.map(name => `
              <div class="row">
                <i style="width:32px;height:32px;background:${D.hex[name]};border:1px solid #fff;border-radius:3px;flex-shrink:0"></i>
                <span>${name} <code>${D.hex[name]}</code></span>
                ${btn('copy:' + D.hex[name], 'Copy')}
              </div>`).join('')}
            <p id="cmsg" role="status"><small>Color codes are close estimates.</small></p>
          </div>` : ''}`
      );
    }
  });

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-n]');
    if (!b) return;
    const idx = b.dataset.n.indexOf(':');
    const a = idx < 0 ? b.dataset.n : b.dataset.n.slice(0, idx);
    const v = idx < 0 ? '' : b.dataset.n.slice(idx + 1);

    if (a === 'copy') {
      (navigator.clipboard?.writeText(v) ?? Promise.reject()).then(
        () => { if ($('cmsg')) $('cmsg').textContent = 'Copied ' + v; },
        () => { if ($('cmsg')) $('cmsg').textContent = 'Copy this code: ' + v; }
      );
      return;
    }
    if (a === 'tp') tp = v;
    if (a === 'delm') N.miles.splice(+v, 1);
    if (a === 'dell') N.lists.splice(+v, 1);
    if (a === 'dels') N.shots.splice(+v, 1);
    if (a === 'clip') N.clips = N.clips.includes(v) ? N.clips.filter(x => x !== v) : [...N.clips, v];
    if (a === 'bd') N.board = v;
    if (a === 'arr') arrowMode = !arrowMode;
    if (a === 'undo') getBoard().a.pop();
    if (a === 'clr') N.boards[N.board] = boardStart();
    if (a === 'txt' && S.state.owner && $('t-' + v)) N[v] = $('t-' + v).value;
    if (a === 'mo') monthOffset += +v;
    if (a === 'pair') showPair = !showPair;

    keep();
    redraw();
  });

  app.addEventListener('change', ev => {
    const t = ev.target, d = t.dataset;
    if (d.d) markActivity('d:' + d.d, t.checked);
    if (d.ld) {
      const k = d.ld.replace(': ', ':');
      markActivity('d:' + k, t.checked);
      S.state.done = S.state.done.filter(x => x !== k);
      if (t.checked) S.state.done.push(k);
      ST.safeSet('done', S.state.done);
    }
    if (d.sh !== undefined && N.shots[d.sh]) {
      const s = N.shots[d.sh];
      s.c = t.checked ? [...s.c, t.value] : s.c.filter(x => x !== t.value);
      keep();
    }
    if (d.ang) { N.angles[d.ang] = t.value; keep(); redraw(); }
    if (d.flt) { vaultFilter[d.flt] = t.value; redraw(); }
  });

  app.addEventListener('submit', ev => {
    const F = ev.target, id = F.id;
    if (!['mf', 'bf', 'sf'].includes(id)) return;
    ev.preventDefault();
    const d = new FormData(F);
    const g = k => String(d.get(k) || '').trim();
    if (id === 'mf') N.miles.push({ p: g('p'), d: g('d'), t: g('t') });
    if (id === 'bf') {
      const x = d.getAll('x');
      if (!x.length) {
        if ($('bmsg')) $('bmsg').textContent = 'Pick at least one drill.';
        return;
      }
      N.lists.push({ n: g('n'), m: +g('m'), x });
    }
    if (id === 'sf') {
      const t = g('t') || g('s');
      if (!t) {
        if ($('smsg')) $('smsg').textContent = 'Choose or write an idea first.';
        return;
      }
      N.shots.push({ t, a: d.getAll('a'), p: g('p'), k: g('k'), c: [] });
    }
    keep();
    redraw();
  });

  /* Background theme switcher including Auto Matchday Mode */
  const bgSel = $('bg');
  const applyTheme = () => {
    const hour = new Date().getHours();
    document.body.dataset.bg =
      bgSel.value === 'auto'
        ? (hour < 5 ? 'neon' : hour < 11 ? 'ice' : hour < 16 ? 'gold' : hour < 20 ? 'sunset' : 'flood')
        : bgSel.value;
  };
  try {
    bgSel.value = localStorage.getItem('bg') || 'pitch';
  } catch {}
  bgSel.addEventListener('change', () => {
    try { localStorage.setItem('bg', bgSel.value); } catch {}
    applyTheme();
  });
  applyTheme();
  setInterval(applyTheme, 6e4);
})();
