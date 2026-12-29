/* Sheno FC — Studio (Ideas Lab, Matchmaker, Kit Builder), Sudden Death, Role Swap, Career & Trophies */
(() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const ST = window.SHENO_STORAGE;
  const { app, $, esc, panel } = S;

  const X = ST.getSX();
  const keep = () => ST.saveSX(X);
  const addStat = (p, k, n = 1) => {
    (X.stats[p] = X.stats[p] || {})[k] = (X.stats[p][k] || 0) + n;
    keep();
  };
  const recMax = (k, v) => {
    X.rec[k] = Math.max(X.rec[k] || 0, v);
    keep();
  };
  const any = a => a[Math.random() * a.length | 0];
  const players = ['Kik', 'Mood', 'Fir'];
  const opt = (list, sel) => list.map(v => `<option ${v === sel ? 'selected' : ''}>${esc(v)}</option>`).join('');

  /* Ideas Lab */
  let ip = 'Kik', idea = '';
  S.pages.studio = () => `
    <h2>Ideas Lab</h2>
    <p>Video ideas for your next upload.</p>
    <div class="bar">${players.map(p => `<button type="button" data-x="idea:${p}">Idea for ${p}</button>`).join('')}</div>
    ${idea ? `<div class="panel"><h3>${ip}</h3><p>${esc(idea)}</p><button type="button" data-x="keep">Save idea</button></div>` : ''}
    <h3>Saved ideas</h3>
    ${X.ideas.map((t, i) => `<div class="row"><span>${esc(t)}</span><button type="button" data-x="drop:${i}">Remove</button></div>`).join('') || '<p>None yet.</p>'}`;

  /* Matchmaker */
  let duel = null;
  S.pages.matchmaker = () => `
    <h2>Matchmaker</h2>
    <p>Draw a matchup, play it for real, then record the winner.</p>
    <button type="button" data-x="duel">Draw a matchup</button>
    ${duel ? `<div class="panel"><h3>${duel[0]} v ${duel[1]}: ${duel[2]}</h3><p>${duel[3]}</p><div class="bar"><button type="button" data-x="won:${duel[0]}">${duel[0]} won</button><button type="button" data-x="won:${duel[1]}">${duel[1]} won</button></div></div>` : ''}
    <h3>Matchups won</h3>
    ${players.map(p => `<div class="row"><span>${p}</span><b>${X.stats[p]?.matchups || 0}</b></div>`).join('')}`;

  /* Kit Builder */
  let kb = { main: '#0f766e', trim: '#1677ff', design: 'Plain', name: 'KIK', num: 9 };
  const shirtSvg = (k, id = 'cl') => {
    const pattern = {
      Plain: '',
      Stripes: [75, 115, 155, 195].map(x => `<rect x="${x}" y="40" width="18" height="290"/>`).join(''),
      Sash: '<path d="M70 70L110 50 240 330H190Z"/>',
      Hoops: [120, 190, 260].map(y => `<rect x="60" y="${y}" width="180" height="28"/>`).join(''),
      Chevron: '<path d="M75 150L150 200 225 150V180L150 232 75 180Z"/>'
    }[k.design] || '';
    const d = 'M105 50L40 80 20 160 70 175 75 150V330H225V150L230 175 280 160 260 80 195 50Q150 95 105 50Z';
    return `<svg id="shirt" viewBox="0 0 300 350" role="img" aria-label="Kit preview">
      <clipPath id="${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="${esc(k.main)}"/>
      <g clip-path="url(#${id})" fill="${esc(k.trim)}">${pattern}</g>
      <path d="${d}" fill="none" stroke="${esc(k.trim)}" stroke-width="6"/>
      <g fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke" text-anchor="middle" font-family="sans-serif" font-weight="800">
        <text x="150" y="130" font-size="28">${esc(k.name)}</text>
        <text x="150" y="255" font-size="100">${esc(k.num)}</text>
      </g>
    </svg>`;
  };

  S.pages.kitbuilder = () => `
    <h2>Kit Builder</h2>
    <div id="prev">${shirtSvg(kb)}</div>
    <form id="kbf" onsubmit="return false">
      <div class="row2">
        <label>Shirt color<input type="color" name="main" value="${esc(kb.main)}"></label>
        <label>Trim color<input type="color" name="trim" value="${esc(kb.trim)}"></label>
      </div>
      <label>Design<select name="design">${opt(['Plain', 'Stripes', 'Sash', 'Hoops', 'Chevron'], kb.design)}</select></label>
      <div class="row2">
        <label>Name<input name="name" maxlength="10" value="${esc(kb.name)}"></label>
        <label>Number<input type="number" name="num" min="1" max="99" value="${esc(kb.num)}"></label>
      </div>
      <button type="button" data-x="savekit">Save design</button>
    </form>
    <h3>My designs</h3>
    <div class="grid">
      ${X.kits.map((k, i) => `
        <div class="panel">
          ${shirtSvg(k, 'c' + i)}
          <div class="bar">
            <button type="button" data-x="editkit:${i}">Edit</button>
            <button type="button" data-x="delkit:${i}">Delete</button>
          </div>
        </div>`).join('') || '<p>None yet.</p>'}
    </div>`;

  /* Sudden Death */
  let sd;
  const sdNew = () => {
    sd = { r: 1, me: 0, them: 0, shoot: true, mine: 0, over: '', clue: '', msg: 'Your shot. Pick a side.' };
  };
  sdNew();
  window.SHENO_SD_NEW = sdNew;

  const playPk = i => {
    if (sd.over) return;
    if (sd.shoot) {
      const saved = Math.random() < Math.min(0.7, 0.25 + 0.07 * sd.r);
      sd.mine = !saved;
      sd.me += sd.mine ? 1 : 0;
      addStat('Mood', saved ? 'saves' : 'conceded');
      sd.msg = saved ? 'Mood saved it.' : 'Goal. You beat Mood.';
      sd.shoot = false;
      const aim = Math.random() * 3 | 0;
      sd.aim = aim;
      const hint = sd.r === 1 || Math.random() < 0.65 ? aim : Math.random() * 3 | 0;
      sd.clue = ['He is looking left.', 'He is squared up to the middle.', 'He is opening up to the right.'][hint];
    } else {
      const stop = i === sd.aim && Math.random() < Math.max(0.55, 1 - 0.08 * sd.r);
      sd.them += !stop ? 1 : 0;
      addStat('Kik', stop ? 'missed' : 'goals');
      sd.msg = stop ? 'Great save. Kik is stopped.' : 'Kik scores.';
      recMax('sdRounds', sd.r);
      if (sd.mine !== !stop) {
        sd.over = sd.mine ? 'win' : 'loss';
        sd.msg += sd.mine ? ' You win the shootout.' : ' Kik wins the shootout.';
        if (sd.mine) {
          addStat('You', 'shootouts');
          X.done['Win a shootout'] = 1;
          keep();
        }
      } else {
        sd.r++;
        sd.msg += ' Level. Next round.';
      }
      sd.shoot = true;
    }
  };

  S.pages.sudden = () => `
    <h2>Sudden Death</h2>
    <p>You and Kik take one penalty each per round. When one scores and the other does not, it is over. Mood gets sharper every round.</p>
    <div class="panel">
      <div class="big">You ${sd.me} : ${sd.them} Kik</div>
      <p>Round ${sd.r}. ${sd.shoot ? 'You shoot against Mood.' : 'Kik shoots. You are in goal.'}${!sd.shoot && sd.r < 4 ? ' Clue: ' + sd.clue : ''}</p>
    </div>
    <p class="big" role="status">${sd.msg}</p>
    ${sd.over
      ? '<button type="button" data-x="sdnew">Play again</button>'
      : `<div class="zone">${['Left', 'Middle', 'Right'].map((t, i) => `<button type="button" data-x="pk:${i}">${sd.shoot ? 'Shoot' : 'Dive'} ${t.toLowerCase()}</button>`).join('')}</div>`}
    <p>Longest shootout: ${X.rec.sdRounds || 0} rounds. Wins: ${X.stats.You?.shootouts || 0}.</p>`;

  /* Role Swap */
  let rs = { p: 'Kik', role: 'Goalkeeper', n: 5, score: 0, open: false, t: 0, pos: 0 };
  let tm = 0, anim = 0;
  const tips2 = {
    Goalkeeper: 'Tap the green zone before it goes out. It gets quicker each time.',
    Winger: 'The defender leans to one side. Attack the other side.',
    Striker: 'Tap Shoot when the marker is in the green area.'
  };
  const stopRS = () => { clearTimeout(tm); cancelAnimationFrame(anim); };

  const turnRS = () => {
    stopRS();
    const box = $('rbox');
    if (!box) return;
    if (rs.n >= 5) {
      recMax(rs.p + rs.role, rs.score);
      addStat(rs.p, 'roleRuns');
      X.done[rs.p + ' as ' + rs.role] = 1;
      keep();
      box.innerHTML = '';
      $('rsay').textContent = `${rs.p} scored ${rs.score} / 5 as ${rs.role.toLowerCase()}`;
      return;
    }
    rs.open = true;
    $('rsay').textContent = `Attempt ${rs.n + 1} of 5. Score ${rs.score}`;
    if (rs.role === 'Striker') {
      box.innerHTML = '<div class="meter"><span></span><i id="rm"></i></div><button type="button" data-x="hit:0">Shoot</button>';
      const t0 = performance.now();
      const sp = 900 - rs.n * 90;
      const step = t => {
        const m = $('rm');
        if (!m) return;
        const q = ((t - t0) / sp) % 2;
        rs.pos = (q > 1 ? 2 - q : q) * 100;
        m.style.left = rs.pos + '%';
        anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    } else {
      const g = rs.role === 'Goalkeeper';
      rs.t = Math.random() * (g ? 6 : 2) | 0;
      if (g) {
        box.innerHTML = `<div class="zone">${[0, 1, 2, 3, 4, 5].map(i => `<button type="button" data-x="hit:${i}" class="${i === rs.t ? 'lit' : ''}" aria-label="${['Top', 'Bottom'][i / 3 | 0]} ${['left', 'middle', 'right'][i % 3]}">●</button>`).join('')}</div>`;
        tm = setTimeout(() => answerRS(-1), Math.max(450, 1200 - rs.n * 130));
      } else {
        box.innerHTML = `<p>Defender leans ${['left', 'right'][1 - rs.t]}.</p><div class="zone"><button type="button" data-x="hit:0">Go left</button><button type="button" data-x="hit:1">Go right</button></div>`;
      }
    }
  };

  const answerRS = v => {
    if (!rs.open) return;
    rs.open = false;
    stopRS();
    const ok = rs.role === 'Striker' ? rs.pos > 38 && rs.pos < 62 : v === rs.t;
    rs.score += ok ? 1 : 0;
    rs.n++;
    turnRS();
  };

  S.pages.roles = () => `
    <h2>Role Swap</h2>
    <p>Put any player in any position. 5 attempts.</p>
    <div class="row2">
      <label>Player<select id="rp">${opt(players, rs.p)}</select></label>
      <label>Role<select id="rr">${opt(['Goalkeeper', 'Winger', 'Striker'], rs.role)}</select></label>
    </div>
    <p>${tips2[rs.role]}</p>
    <button type="button" data-x="rsgo">Start challenge</button>
    <div class="panel"><p id="rsay" class="big" role="status">Ready</p><div id="rbox"></div></div>
    <h3>Records</h3>
    ${players.map(p => `<div class="row"><span>${p}</span><b>${['Goalkeeper', 'Winger', 'Striker'].map(r => r[0] + ' ' + (X.rec[p + r] || 0)).join(' · ')}</b></div>`).join('')}
    <p><small>G goalkeeper, W winger, S striker.</small></p>`;

  /* Trophy Room & Career (Integrated with upgraded Fir #7 records) */
  const statNames = { saves: 'Saves', conceded: 'Goals conceded', goals: 'Goals', missed: 'Shots stopped', matchups: 'Matchups won', roleRuns: 'Role Swap runs' };
  const trophyGoals = () => {
    const firStore = ST.getFirStore();
    return [
      ['Wall of Fire', "Stop all 5 of Kik's attacks.", ST.getNum('clean'), 1],
      ['Hat-trick hero', 'Score 3 or more with Fir #7.', Math.max(ST.getNum('fir'), firStore.bestGoals), 3],
      ['Clinical #7', 'Score 650+ points in a Fir #7 match.', firStore.bestPoints, 650],
      ['Quiz captain', 'Score 5 in the quiz.', ST.getNum('quiz'), 5],
      ['Kit collector', 'Save 3 favorite kits.', ST.safeGet('favs', []).length, 3],
      ['Spot-kick star', 'Score 4 penalties in one game.', ST.getNum('pen'), 4],
      ['Shootout winner', 'Win a Sudden Death.', X.stats.You?.shootouts || 0, 1],
      ['Marathon nerve', 'Reach round 4 of Sudden Death.', X.rec.sdRounds || 0, 4],
      ['All-rounder', 'Finish 5 different Role Swap combinations.', Object.keys(X.done).filter(k => k.includes(' as ')).length, 5],
      ['Designer', 'Save 2 kit designs.', X.kits.length, 2],
      ['Hard worker', 'Tick all 9 drills.', ST.safeGet('done', []).length, 9],
      ['Challenger', 'Complete 3 challenges.', D.tasks.filter(t => X.done[t]).length, 3]
    ];
  };

  const progressBar = (v, max) => `<progress max="${max}" value="${Math.min(v, max)}"></progress><small>${Math.min(v, max)} / ${max}</small>`;

  S.pages.trophies = () => {
    const g = trophyGoals();
    return `<h2>Trophy room</h2><p>${g.filter(t => t[2] >= t[3]).length} of ${g.length} won.</p>` +
      g.map(([n, d, v, m]) => panel((v >= m ? '🏆 ' : '🔒 ') + n, d + '<br>' + progressBar(v, m))).join('');
  };

  S.pages.career = () => {
    const firStore = ST.getFirStore();
    return `
      <h2>My career</h2>
      <p>Saved on this device.</p>
      <h3>Personal records</h3>
      <div class="stats">
        ${[
          ['Penalty goals', ST.getNum('pen') + ' / 5'],
          ['Kik attacks stopped', ST.getNum('def') + ' / 5'],
          ['Fir #7 best goals', Math.max(ST.getNum('fir'), firStore.bestGoals) + ' / 5'],
          ['Fir #7 best points', firStore.bestPoints + ' pts'],
          ['Quiz score', ST.getNum('quiz') + ' / 5'],
          ['Shootout rounds', X.rec.sdRounds || 0],
          ['Drills done', ST.safeGet('done', []).length + ' / 9']
        ].map(([t, v]) => `<div class="panel"><div class="big">${v}</div>${t}</div>`).join('')}
      </div>
      <h3>Player statistics</h3>
      <p>From Fir #7, Sudden Death, Matchmaker and Role Swap.</p>
      ${players.map(p => panel(p, Object.entries(X.stats[p] || {}).map(([k, v]) => `${statNames[k] || k}: ${v}`).join('<br>') || 'No games yet.')).join('')}
      <h3>Challenges</h3>
      ${D.tasks.map((t, i) => `<label class="drill"><input type="checkbox" data-task="${i}" ${X.done[t] ? 'checked' : ''}><span>${t}</span></label>`).join('')}`;
  };

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-x]');
    if (!b) return;
    const [a, v, w] = b.dataset.x.split(':');
    let redraw = true;

    if (a === 'seek') {
      const el = $('v-' + v);
      if (el) {
        const go = () => {
          el.currentTime = (el.duration || 1) * (v === 'bike' ? [0.1, 0.37, 0.52, 0.66] : [0.12, 0.37, 0.62, 0.88])[+w];
        };
        el.pause();
        el.readyState ? go() : (el.addEventListener('loadedmetadata', go, { once: true }), el.load());
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      redraw = false;
    }
    if (a === 'idea') { ip = v; idea = any(D.ideas[v].filter(t => t !== idea)); }
    if (a === 'keep' && idea && !X.ideas.includes(ip + ': ' + idea)) X.ideas.push(ip + ': ' + idea);
    if (a === 'drop') X.ideas.splice(+v, 1);
    if (a === 'duel') duel = any(D.duels.filter(d => d !== duel));
    if (a === 'won') { addStat(v, 'matchups'); duel = null; }
    if (a === 'savekit') {
      X.kits.push({ ...kb });
      if (window.SHENO_MARK_ACTIVITY) window.SHENO_MARK_ACTIVITY('k');
    }
    if (a === 'editkit') kb = { ...X.kits[+v] };
    if (a === 'delkit') X.kits.splice(+v, 1);
    if (a === 'sdnew') sdNew();
    if (a === 'pk') playPk(+v);
    if (a === 'rsgo') { stopRS(); rs.n = 0; rs.score = 0; turnRS(); redraw = false; }
    if (a === 'hit') { answerRS(+v); redraw = false; }

    keep();
    if (redraw) {
      const y = scrollY;
      S.render(true);
      scrollTo(0, y);
    }
  });

  app.addEventListener('input', ev => {
    if (ev.target.form?.id === 'kbf') {
      kb = { ...kb, [ev.target.name]: ev.target.value };
      if ($('prev')) $('prev').innerHTML = shirtSvg(kb);
    }
  });

  app.addEventListener('change', ev => {
    const t = ev.target;
    if (t.dataset.task !== undefined) {
      const k = D.tasks[t.dataset.task];
      t.checked ? (X.done[k] = 1) : delete X.done[k];
      keep();
    }
    if (t.id === 'rp' || t.id === 'rr') {
      stopRS();
      rs.p = $('rp').value;
      rs.role = $('rr').value;
      rs.n = 5;
      S.render(true);
    }
  });

  S.onCleanup(() => stopRS());
  /* sudden death reset handled via S.go() */
})();
