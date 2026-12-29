/* Sheno FC — Owner Area & Private Fantasy (Real Auth Boundary Preserved) */
window.SHENO_OWNER = (() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const { app, $, esc, panel, allKits, state } = S;

  // Fantasy state (only active when real verified owner session + db store exist)
  let fantasyList = [];
  let curSessionId = null;
  let selectedTeamId = 1;
  let fantasyMsg = '';
  let fantasyLoaded = false;
  let confirmDeleteId = '';

  const teamActs = t => [...D.fantasyCommonActs.slice(0, 2), ...t.acts, ...D.fantasyCommonActs.slice(2)];
  const teamSum = (s, id) => s.entries.filter(x => x.t === id).reduce((a, x) => a + x.p, 0);
  const leaderText = s => {
    const vals = D.fantasyTeams.map(t => teamSum(s, t.id));
    const max = Math.max(...vals);
    const winners = D.fantasyTeams.filter((t, i) => vals[i] === max);
    return winners.length > 1
      ? 'Level: ' + winners.map(t => t.name).join(' and ')
      : winners[0].name + ' (' + winners[0].cap + ')';
  };
  const sign = p => (p > 0 ? '+' : '') + p;
  const curSession = () => fantasyList.find(s => s.id === curSessionId);
  const spots = [[50, 18], [20, 28], [80, 28], [50, 55], [50, 88]];

  const fantasyCard = (t, s) => `
    <div class="team ${s && selectedTeamId === t.id ? 'on' : ''}">
      <img src="img/${t.kit}-f.jpg" alt="${esc(t.name)} kit">
      <div>
        <h3>${esc(t.name)}</h3>
        <p>Captain: ${t.cap}, ${t.pos}</p>
        ${s ? `<div class="big">${teamSum(s, t.id)}</div><button type="button" data-f="team:${t.id}">Give points</button>` : ''}
      </div>
    </div>
    <div class="mini" aria-label="${t.cap} is at ${t.pos}">
      ${spots.map(([x, y]) => {
        const c = x === t.spot[0] && y === t.spot[1];
        return `<b class="${c ? 'cap' : ''}" style="left:${x}%;top:${y}%">${c ? t.cap + ' ©' : '?'}</b>`;
      }).join('')}
    </div>`;

  const lockedNotice = title => `
    <h2>${title}</h2>
    <div class="auth-notice">
      <h3>Owner authorization required</h3>
      <p>This area is <b>private to the club owner</b> and is intentionally not converted into a public feature or unprotected browser flag.</p>
      <p>When hosted inside Claude with <code>window.claude</code>, ownership is verified automatically via <code>claude.use('user').isOwner()</code> and synced with <code>claude.use('db')</code> and <code>claude.use('assets')</code>.</p>
      <p>For standalone hosting (e.g. GitHub Pages, Vercel, or Netlify), connect a real server-side auth adapter via <code>window.SHENO_AUTH_ADAPTER</code> (see <code>README.md</code> for setup instructions).</p>
    </div>`;

  function renderOwner() {
    if (!state.owner || !state.db) {
      app.innerHTML = lockedNotice('Owner area') +
        panel(
          'Catalogue snapshot (read-only)',
          `All <b>${allKits().length}</b> kits are visible in the public lookbook. Adding, editing, hiding/showing, and uploading kit images require verified owner access.`
        );
      return;
    }

    const k = state.editing || { name: '', player: 'Kik', number: 9, colors: '', desc: '' };
    app.innerHTML = `
      <h2>${state.editing ? 'Edit kit' : 'Add a kit'} <span class="badge-pill">Verified Owner</span></h2>
      <form id="f">
        <label>Kit name<input name="name" required value="${esc(k.name)}"></label>
        <label>Player<select name="player">${['Kik', 'Mood', 'Fir'].map(p => `<option ${p === k.player ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
        <label>Number<input name="number" type="number" min="1" max="99" required value="${esc(k.number)}"></label>
        <label>Colors<input name="colors" value="${esc(k.colors)}"></label>
        <label>Description<textarea name="desc">${esc(k.desc)}</textarea></label>
        <label>Front image<input name="front" type="file" accept="image/*"></label>
        <label>Back image<input name="back" type="file" accept="image/*"></label>
        <div class="bar">
          <button type="submit">Save kit</button>
          ${state.editing ? '<button type="button" id="cancel-edit">Cancel</button>' : ''}
        </div>
        <p id="msg" role="status"></p>
      </form>
      <h3>All kits (${allKits().length})</h3>
      ${allKits().map(x => `
        <div class="row">
          <span>${esc(x.name)} (${esc(x.player)})${x.hidden ? ' · <i>hidden</i>' : ''}</span>
          <button type="button" data-edit="${esc(x.id)}">Edit</button>
          <button type="button" data-hide="${esc(x.id)}">${x.hidden ? 'Show' : 'Hide'}</button>
        </div>`).join('')}`;

    const form = $('f');
    form.elements.player.onchange = ev => {
      form.elements.number.value = D.P[ev.target.value][0];
    };
    const cancelBtn = $('cancel-edit');
    if (cancelBtn) {
      cancelBtn.onclick = () => { state.editing = null; renderOwner(); };
    }
    form.onsubmit = async ev => {
      ev.preventDefault();
      const msg = $('msg');
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      msg.textContent = 'Saving...';
      try {
        const d = Object.fromEntries(new FormData(form));
        const next = {
          ...k,
          id: k.id || 'k' + Date.now(),
          name: d.name,
          player: d.player,
          number: +d.number,
          colors: d.colors,
          desc: d.desc,
          hidden: !!k.hidden
        };
        for (const side of ['front', 'back']) {
          if (d[side] && d[side].size) {
            if (!state.assets) throw new Error('Image uploads are unavailable in this host.');
            next[side] = (await state.assets.upload(d[side])).id;
          } else {
            next[side] = k[side] || '';
          }
        }
        await state.db.doc('kits/' + next.id).set(next);
        state.savedKits[next.id] = next;
        state.editing = null;
        renderOwner();
        if ($('msg')) $('msg').textContent = 'Kit saved.';
      } catch (err) {
        msg.textContent = 'Not saved. ' + err.message;
        submitBtn.disabled = false;
      }
    };

    app.querySelectorAll('[data-edit]').forEach(b => {
      b.onclick = () => {
        state.editing = allKits().find(x => x.id === b.dataset.edit);
        renderOwner();
        scrollTo(0, 0);
      };
    });
    app.querySelectorAll('[data-hide]').forEach(b => {
      b.onclick = async () => {
        const x = allKits().find(y => y.id === b.dataset.hide);
        const next = { ...x, hidden: !x.hidden };
        try {
          await state.db.doc('kits/' + next.id).set(next);
          state.savedKits[next.id] = next;
          renderOwner();
        } catch {
          b.textContent = 'Failed';
        }
      };
    });
  }

  // Private Fantasy route
  S.pages.fantasy = () => {
    if (!state.owner || !state.db) return lockedNotice('Fantasy (Private)');
    if (!fantasyLoaded) return '<h2>Fantasy</h2><p>Loading your private sessions...</p>';
    const s = curSession();
    const t = D.fantasyTeams[selectedTeamId - 1];

    if (s) {
      return `
        <h2>${esc(s.name)}</h2>
        <p>${s.done ? 'Full time. Winner: ' : 'Leading: '}<b>${leaderText(s)}</b></p>
        ${D.fantasyTeams.map(x => fantasyCard(x, s)).join('')}
        ${s.done ? '' : `
          <div class="panel" id="give">
            <h3>Points for ${t.name}</h3>
            <label>Note (optional)<input id="fnote" maxlength="80" placeholder="What happened"></label>
            <div class="pick">${teamActs(t).map(([a, p], i) => `<button type="button" data-f="add:${i}">${a} ${sign(p)}</button>`).join('')}</div>
            <div class="bar" style="margin-top:10px">
              <input id="fpts" type="number" step="1" placeholder="Your points" aria-label="Custom points">
              <button type="button" data-f="custom">Add custom</button>
            </div>
          </div>`}
        <p role="status">${fantasyMsg}</p>
        <h3>Session log</h3>
        ${s.entries.map((x, i) => `<div class="row"><span>${D.fantasyTeams[x.t - 1].cap}: ${esc(x.a)} ${sign(x.p)}${x.n ? ' · ' + esc(x.n) : ''}</span><button type="button" data-f="del:${i}">Remove</button></div>`).reverse().join('') || '<p>No points yet.</p>'}
        <div class="bar">
          <button type="button" data-f="back">All sessions</button>
          <button type="button" data-f="end">${s.done ? 'Reopen session' : 'End session'}</button>
        </div>`;
    }

    const doneSessions = fantasyList.filter(x => x.done);
    return `
      <h2>Fantasy <span class="badge-pill">Private</span></h2>
      <p>Private. Only you decide the points.</p>
      ${D.fantasyTeams.map(x => fantasyCard(x)).join('')}
      <h3>New real-life session</h3>
      <div class="bar">
        <input id="fname" maxlength="40" placeholder="Session name" aria-label="Session name">
        <button type="button" data-f="new">Start</button>
      </div>
      <p role="status">${fantasyMsg}</p>
      <h3>Season table</h3>
      ${D.fantasyTeams.map(x => [
        x,
        doneSessions.reduce((a, s) => a + teamSum(s, x.id), 0),
        doneSessions.filter(s => D.fantasyTeams.every(o => o.id === x.id || teamSum(s, x.id) > teamSum(s, o.id))).length
      ])
        .sort((a, b) => b[1] - a[1])
        .map(([x, pts, wins]) => `<div class="row"><span>${x.name}</span><b>${pts} pts · ${wins} wins</b></div>`).join('')}
      <h3>Sessions</h3>
      ${fantasyList.map(s => `
        <div class="row">
          <span>${esc(s.name)} · ${s.date}${s.done ? ' · finished' : ''}</span>
          <button type="button" data-f="open:${s.id}">Open</button>
          <button type="button" data-f="kill:${s.id}">${confirmDeleteId === s.id ? 'Confirm delete' : 'Delete'}</button>
        </div>`).join('') || '<p>None yet.</p>'}
      <h3>Points criteria</h3>
      ${panel('All captains', D.fantasyCommonActs.map(([a, p]) => a + ' ' + sign(p)).join('<br>'))}
      ${D.fantasyTeams.map(x => panel(x.cap + ' only', x.acts.map(([a, p]) => a + ' ' + sign(p)).join('<br>'))).join('')}`;
  };

  const writeFantasy = async s => {
    try {
      await state.db.doc('fantasy/' + s.id).set(s);
      fantasyMsg = 'Saved.';
    } catch (err) {
      fantasyMsg = 'Not saved. ' + err.message;
    }
    if (S.getRoute() === 'fantasy') {
      const y = scrollY;
      S.render(true);
      scrollTo(0, y);
    }
  };

  app.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-f]');
    if (!b || !state.owner || !state.db) return;
    const [a, v] = b.dataset.f.split(':');
    const s = curSession();
    fantasyMsg = '';

    if (a === 'new') {
      const n = {
        id: 's' + Date.now(),
        name: ($('fname')?.value || '').trim() || 'Session ' + (fantasyList.length + 1),
        date: new Date().toLocaleDateString('en-CA'),
        entries: [],
        done: false
      };
      fantasyList.unshift(n);
      curSessionId = n.id;
      await writeFantasy(n);
    } else if (a === 'open') {
      curSessionId = v;
      S.render(true);
    } else if (a === 'back') {
      curSessionId = null;
      S.render(true);
    } else if (a === 'team') {
      selectedTeamId = +v;
      S.render(true);
      $('give')?.scrollIntoView({ behavior: 'smooth' });
    } else if (a === 'add' || a === 'custom') {
      const t = D.fantasyTeams[selectedTeamId - 1];
      const note = ($('fnote')?.value || '').trim();
      let act, p;
      if (a === 'add') [act, p] = teamActs(t)[+v];
      else {
        p = Math.round(+($('fpts')?.value || 0));
        if (!p) {
          fantasyMsg = 'Enter a non-zero number.';
          S.render(true);
          return;
        }
        act = 'Custom';
      }
      s.entries.push({ t: selectedTeamId, a: act, p, n: note });
      await writeFantasy(s);
    } else if (a === 'del') {
      s.entries.splice(+v, 1);
      await writeFantasy(s);
    } else if (a === 'end') {
      s.done = !s.done;
      await writeFantasy(s);
    } else if (a === 'kill') {
      if (confirmDeleteId !== v) {
        confirmDeleteId = v;
        S.render(true);
        return;
      }
      try {
        await state.db.doc('fantasy/' + v).delete();
        fantasyList = fantasyList.filter(x => x.id !== v);
      } catch (err) {
        fantasyMsg = 'Not deleted. ' + err.message;
      }
      confirmDeleteId = '';
      S.render(true);
    }
  });

  // Connect to real owner auth/db provider (Claude host OR custom configured SHENO_AUTH_ADAPTER)
  const initAuth = async () => {
    try {
      // 1. Original Claude host integration
      if (window.claude) {
        const db = await window.claude.use('db');
        const user = await window.claude.use('user');
        const assets = await window.claude.use('assets');
        if (db) {
          state.db = db;
          state.assets = assets || null;
          state.owner = (await user?.isOwner()) ?? false;
          if (state.owner && !S.G.Games.some(p => p[0] === 'fantasy')) {
            S.G.Games.push(['fantasy', 'Fantasy (private)']);
            S.menu();
          }
          db.collection('kits').onSnapshot(snap => {
            state.savedKits = Object.fromEntries(snap.docs.map(d => [d.id, { ...d.data() }]));
            const h = S.getRoute();
            if (!['tools', 'game', 'compare', 'defend', 'fir', 'quiz', 'warmup', 'training', 'replays', 'studio', 'kitbuilder', 'matchmaker', 'sudden', 'roles', 'career', 'fantasy', 'onplayer'].includes(h)) {
              if (h !== 'owner' || !$('f')) S.render(true);
            }
          }, () => {});

          if (state.owner) {
            db.collection('fantasy').onSnapshot(snap => {
              fantasyList = snap.docs
                .map(x => JSON.parse(JSON.stringify(x.data())))
                .sort((a, b) => b.id.localeCompare(a.id));
              fantasyLoaded = true;
              if (S.getRoute() === 'fantasy') S.render(true);
            }, () => {
              fantasyMsg = 'Could not load sessions.';
              if (S.getRoute() === 'fantasy') S.render(true);
            });
          }
          if (S.getRoute() === 'owner' || S.getRoute() === 'fantasy') S.render(true);
        }
        return;
      }

      // 2. Pluggable real backend adapter (for standalone GitHub/Vercel/Netlify deployments)
      if (window.SHENO_AUTH_ADAPTER && typeof window.SHENO_AUTH_ADAPTER.connect === 'function') {
        const conn = await window.SHENO_AUTH_ADAPTER.connect();
        if (conn && conn.db && conn.isOwner === true) {
          state.db = conn.db;
          state.assets = conn.assets || null;
          state.owner = true;
          if (!S.G.Games.some(p => p[0] === 'fantasy')) {
            S.G.Games.push(['fantasy', 'Fantasy (private)']);
            S.menu();
          }
          if (S.getRoute() === 'owner' || S.getRoute() === 'fantasy') S.render(true);
        }
      }
    } catch (err) {
      console.warn('Owner auth adapter init skipped:', err.message);
    }
  };

  return { renderOwner, initAuth };
})();
