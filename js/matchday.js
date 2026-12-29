/* Sheno FC — New Idea Category: Matchday Hub (Trio Chemistry, Challenge Spinner, Checklist & Viral Form) */
(() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const ST = window.SHENO_STORAGE;
  const { app, esc } = S;

  const FORMATIONS = {
    counter: {
      name: 'Counter-Attack',
      chem: 96,
      note: 'Mood launches fast long balls to Kik on the left touchline; Fir sprints into space at the far post.',
      spots: { Mood: [50, 82], Kik: [22, 46], Fir: [64, 22] }
    },
    flair: {
      name: 'Total Flair',
      chem: 93,
      note: 'Kik drifts central for 1v1 skills and nutmegs while Fir creates angled cutbacks.',
      spots: { Mood: [50, 82], Kik: [38, 36], Fir: [66, 30] }
    },
    lockdown: {
      name: 'Lockdown Defense',
      chem: 91,
      note: 'Mood commands the box; Kik and Fir tuck tight to force mistakes and break on turnover.',
      spots: { Mood: [50, 82], Kik: [28, 60], Fir: [58, 44] }
    }
  };

  const MATCHDAY_CHECKS = [
    'All 3 kits matched (no color clash)',
    '5-minute guided warm-up done',
    'Tripod + phone set at 60fps',
    'Balls pumped & cones placed',
    'First try + best try clips planned'
  ];

  const RANDOM_CHALLENGES = [
    'Weak Foot Only: Fir (#7) shoots 5 with his left, Kik (#9) shoots 5 with his weak foot. Mood keeps goal.',
    'One-Touch Finish: Kik cuts back 5 passes from the wing; Fir must score first time.',
    '3-Save Streak: Mood must save 3 consecutive shots from close range to win the round.',
    'Skill Then Shoot: Kik must land an elastico or step over before shooting against Mood.',
    'Role Swap Derby: Mood takes 3 shots as striker while Fir puts on the gloves!',
    'Trivela Target: Aim for the far corner using only outside-of-the-foot shots.'
  ];

  const KEY = 'sheno_matchday_v1';
  const loadState = () => ST.safeGet(KEY, { form: 'counter', checks: [], challenge: '' });
  const saveState = s => ST.safeSet(KEY, s);

  const thumbs = {
    Kik: 'img/p-kik-purple2.jpg',
    Mood: 'img/p-mood-0.jpg',
    Fir: 'img/p-fir-2.jpg'
  };

  S.pages.matchday = () => {
    const ms = loadState();
    const fm = FORMATIONS[ms.form] || FORMATIONS.counter;

    return `
      <h2>Matchday Hub</h2>
      <p>Trio chemistry, real-life session checklist, viral channel form, and random 3-player challenges.</p>

      <div class="md-grid">
        <div class="panel" style="margin:0">
          <h3>Trio Chemistry</h3>
          <div class="bar" style="margin-bottom:8px">
            ${Object.entries(FORMATIONS).map(([k, v]) => `
              <button type="button" data-md="form:${k}" aria-pressed="${ms.form === k}">${v.name}</button>`).join('')}
          </div>
          <div class="md-pitch" aria-label="${fm.name} formation pitch">
            ${['Mood', 'Kik', 'Fir'].map(p => `
              <div class="md-node" style="left:${fm.spots[p][0]}%;top:${fm.spots[p][1]}%">
                <img src="${thumbs[p]}" alt="${p}">
                <span>${p} #${D.P[p][0]}</span>
              </div>`).join('')}
          </div>
          <div class="md-chem-bar">
            <b>Chemistry</b>
            <span class="badge-pill">${fm.chem} / 100</span>
          </div>
          <progress max="100" value="${fm.chem}"></progress>
          <p><small>${esc(fm.note)}</small></p>
        </div>

        <div class="panel" style="margin:0">
          <h3>Random Trio Challenge</h3>
          <p>Spin a real-life pitch or filming challenge for Kik, Mood, and Fir.</p>
          <button type="button" data-md="spin">🎲 Spin a challenge</button>
          <div class="panel" style="background:rgba(0,0,0,0.35);margin-top:12px">
            <p role="status"><b>${ms.challenge ? esc(ms.challenge) : 'Tap Spin to pick today’s challenge!'}</b></p>
          </div>
          <h3>Pre-Match Checklist</h3>
          ${MATCHDAY_CHECKS.map((item, i) => `
            <label class="drill">
              <input type="checkbox" data-mdchk="${i}" ${ms.checks.includes(i) ? 'checked' : ''}>
              <span>${esc(item)}</span>
            </label>`).join('')}
        </div>
      </div>

      <div class="panel">
        <h3>Channel Form (@kik_mood75)</h3>
        <div class="stats" style="margin:10px 0 0">
          <div class="panel"><div class="big">21.4K</div>Followers</div>
          <div class="panel"><div class="big">374K</div>Views (16 clips)</div>
          <div class="panel"><div class="big">168.8K</div>Top Video (Mood)</div>
          <div class="panel"><div class="big">3</div>Core Players</div>
        </div>
      </div>

      <h3>Quick Launch</h3>
      <div class="bar">
        <a class="btn" href="#players">Open Players & FC Cards</a>
        <a class="btn alt" href="#fir">Play Fir #7</a>
        <a class="btn alt" href="#game">Penalty vs Mood</a>
        <a class="btn alt" href="#defend">Defend vs Kik</a>
        <a class="btn alt" href="#warmup">5-Min Warm-Up</a>
      </div>`;
  };

  // Place Matchday right after Players in main navigation
  const entries = Object.entries(S.G);
  const newG = {};
  for (const [k, v] of entries) {
    newG[k] = v;
    if (k === 'Players') {
      newG.Matchday = [['matchday', 'Matchday']];
    }
  }
  Object.keys(S.G).forEach(k => delete S.G[k]);
  Object.assign(S.G, newG);

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-md]');
    if (!b) return;
    const [cmd, val] = b.dataset.md.split(':');
    const ms = loadState();
    if (cmd === 'form') ms.form = val;
    if (cmd === 'spin') {
      const choices = RANDOM_CHALLENGES.filter(c => c !== ms.challenge);
      ms.challenge = choices[Math.random() * choices.length | 0];
    }
    saveState(ms);
    const y = scrollY;
    S.render(true);
    scrollTo(0, y);
  });

  app.addEventListener('change', ev => {
    const idx = ev.target.dataset.mdchk;
    if (idx === undefined) return;
    const ms = loadState();
    const num = +idx;
    ms.checks = ev.target.checked
      ? [...new Set([...ms.checks, num])]
      : ms.checks.filter(x => x !== num);
    saveState(ms);
  });
})();
