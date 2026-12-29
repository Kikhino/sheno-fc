/* Sheno FC — Core App Shell, Router, Navigation, Kits, Club, Games & Training */
window.SHENO = (() => {
  const D = window.SHENO_DATA;
  const ST = window.SHENO_STORAGE;
  const app = document.getElementById('app');

  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const panel = (title, body) => `<div class="panel"><h3>${title}</h3><p>${body}</p></div>`;
  const vid = (c, idAttr = '') =>
    `<video class="skimg" ${idAttr ? `id="${idAttr}"` : ''} muted loop autoplay playsinline controls preload="metadata" poster="img/c-${c}.jpg" src="img/c-${c}.mp4"></video>`;

  // Shared mutable state exposed to feature modules
  const state = {
    route: (location.hash.slice(1) || 'home'),
    savedKits: {},
    owner: false,
    ownerReason: 'No verified owner session detected.',
    db: null,
    assets: null,
    editing: null,
    favs: ST.safeGet('favs', []),
    done: ST.safeGet('done', []),
    loved: ST.safeGet('loved', []),
    whoFilter: 'All',
    query: '',
    // Penalty game
    shots: 0,
    goals: 0,
    // Defend vs Kik
    atk: null,
    deck: [],
    turn: 0,
    won: 0,
    streak: 0,
    // Quiz
    qi: 0,
    qs: 0,
    // Warm-up
    wi: 0,
    wt: 0,
    wrun: null,
    // Match tools timer
    secs: 0,
    timer: null,
    sc: { us: 0, them: 0 }
  };

  // All kits (base 16 + owner-saved kits)
  const allKits = () =>
    Object.values({
      ...Object.fromEntries(D.baseKits.map(k => [k.id, k])),
      ...state.savedKits
    });

  const liveKits = () => allKits().filter(k => !k.hidden);

  const pic = (k, side) => {
    const v = k[side];
    if (v) {
      const src = v.startsWith('img/') || v.startsWith('data:') ? v : '/_blob/' + v;
      return `<img class="pic" loading="lazy" alt="${esc(k.name)} ${side}" src="${esc(src)}">`;
    }
    return `<svg class="pic" viewBox="0 0 300 400" role="img" aria-label="Photo coming soon" style="background:#14101f">
      <path d="M100 80L40 110 25 180 70 195 75 170V330H225V170L230 195 275 180 260 110 200 80Q150 115 100 80Z" fill="#3b1a6e" stroke="#1677ff" stroke-width="6"/>
      <text x="150" y="245" fill="#fff" font-size="90" text-anchor="middle" font-family="sans-serif">${esc(k.number)}</text>
      <text x="150" y="375" fill="#9dbabd" font-size="18" text-anchor="middle">Photo coming soon</text>
    </svg>`;
  };

  const heart = id =>
    `<button type="button" class="fav" data-fav="${esc(id)}" aria-label="Favorite" aria-pressed="${state.favs.includes(id)}">${state.favs.includes(id) ? '♥' : '♡'}</button>`;

  const kitCards = list =>
    list.length
      ? `<div class="grid">${list.map(k => `
          <div class="card">
            ${heart(k.id)}
            <a href="#kit-${esc(k.id)}">
              ${pic(k, 'front')}
              <div class="meta">
                <div><h3>${esc(k.name)}</h3><small>${esc(k.player)}</small></div>
                <b class="num">${esc(k.number)}</b>
              </div>
            </a>
          </div>`).join('')}</div>`
      : '<p class="panel">No kits match your filter. Try clearing the search.</p>';

  const filteredKits = () =>
    kitCards(
      liveKits().filter(k =>
        (state.whoFilter === 'All' ||
          (state.whoFilter === 'Favorites' ? state.favs.includes(k.id) : k.player === state.whoFilter)) &&
        (k.name + ' ' + k.colors + ' ' + k.player).toLowerCase().includes(state.query.toLowerCase())
      )
    );

  const kitsGridHtml = () => `
    <h2>Kits</h2>
    <div class="bar">
      ${['All', 'Kik', 'Mood', 'Fir', 'Favorites']
        .map(p => `<button type="button" data-who="${p}" aria-pressed="${p === state.whoFilter}">${p}</button>`)
        .join('')}
      <input id="q" type="search" placeholder="Search name or color" aria-label="Search kits" value="${esc(state.query)}">
    </div>
    <div id="list">${filteredKits()}</div>`;

  // Navigation structure — preserves every original route
  const G = {
    Home: [['home', 'Home']],
    Club: [
      ['squad', 'Squad'],
      ['highlights', 'Highlights'],
      ['replays', 'Replay room'],
      ['career', 'My career'],
      ['trophies', 'Trophies'],
      ['about', 'About'],
      ['timeline', 'Head-to-head']
    ],
    Kits: [
      ['kits', 'All kits'],
      ['compare', 'Compare'],
      ['onplayer', 'Players in kits']
    ],
    Games: [
      ['game', 'Penalty game'],
      ['defend', 'Defend vs Kik'],
      ['fir', 'Fir finishing'],
      ['quiz', 'Quiz'],
      ['sudden', 'Sudden Death'],
      ['roles', 'Role Swap']
    ],
    Train: [
      ['training', 'Training plan'],
      ['warmup', 'Warm-up'],
      ['skills', 'Skill guide'],
      ['daily', 'Daily challenge'],
      ['tools', 'Match tools'],
      ['builder', 'Session builder']
    ],
    Studio: [
      ['studio', 'Ideas Lab'],
      ['matchmaker', 'Matchmaker'],
      ['kitbuilder', 'Kit Builder'],
      ['planner', 'Shot planner']
    ],
    Media: [['vault', 'Media Vault']],
    Tactics: [['tactics', 'Tactics board']],
    Almanac: [['almanac', 'Records']]
  };

  const getRoute = () => state.route || 'home';
  const go = (r, stay) => {
    const clean = String(r || 'home').replace(/^#/, '') || 'home';
    state.route = clean;
    state.editing = null;
    try { history.replaceState(null, '', '#' + clean); } catch {}
    if (clean === 'sudden' && window.SHENO_SD_NEW) window.SHENO_SD_NEW();
    menu();
    render(stay);
  };

  function menu() {
    const h = getRoute();
    const g =
      Object.keys(G).find(k => G[k].some(p => p[0] === h)) ||
      (h.startsWith('kit-') ? 'Kits' : h === 'owner' ? '' : 'Home');
    $('nav').innerHTML = Object.keys(G)
      .map(k => `<a href="#${G[k][0][0]}" ${k === g ? 'class="on"' : ''}>${k}</a>`)
      .join('');
    $('sub').innerHTML =
      g && G[g].length > 1
        ? G[g].map(([p, t]) => `<a href="#${p}" ${p === h ? 'class="on"' : ''}>${t}</a>`).join('')
        : '';
  }

  // Warm-up helpers
  const wshow = () => {
    if (!$('wname')) return;
    const w = D.warm[state.wi];
    $('wname').textContent = w ? `Step ${state.wi + 1} of ${D.warm.length}: ${w[0]}` : 'Warm-up complete';
    $('wtime').textContent = w ? state.wt + 's' : '✓';
    $('wtip').textContent = w ? w[2] : 'You are ready to play.';
    if (w === undefined && state.wi >= D.warm.length && window.SHENO_MARK_ACTIVITY) {
      window.SHENO_MARK_ACTIVITY('w');
    }
  };
  const wstop = () => { clearInterval(state.wrun); state.wrun = null; };
  const wset = i => { state.wi = i; state.wt = D.warm[i] ? D.warm[i][1] : 0; wshow(); };

  // Compare kits helper
  const kitOpts = sel =>
    liveKits()
      .map((k, i) => `<option value="${esc(k.id)}" ${i === sel ? 'selected' : ''}>${esc(k.name)} (${esc(k.player)})</option>`)
      .join('');
  const renderCompare = () => {
    if (!$('cmp') || !$('c1') || !$('c2')) return;
    $('cmp').innerHTML = ['c1', 'c2']
      .map(id => {
        const k = liveKits().find(x => x.id === $(id).value);
        return k
          ? `<div class="panel"><a href="#kit-${esc(k.id)}">${pic(k, 'front')}</a><h3>${esc(k.name)}</h3><p><small>${esc(k.player)} #${esc(k.number)}</small><br>${esc(k.colors)}</p><p>${esc(k.desc)}</p></div>`
          : '';
      })
      .join('');
  };

  // Quiz helper
  const renderQuiz = () => {
    const q = D.quiz[state.qi];
    if (!$('q')) return;
    $('q').innerHTML = q
      ? `<h3>${q[0]}</h3><p><small>Question ${state.qi + 1} of ${D.quiz.length}</small></p><div class="pick">${q[1].map((a, i) => `<button type="button" data-q="${i}">${a}</button>`).join('')}</div>`
      : `<h3>Full time: You scored ${state.qs} / ${D.quiz.length}</h3><p>Best score: ${ST.best('quiz', state.qs)} / 5</p><button type="button" data-q="r">Play again</button>`;
  };

  // Defend vs Kik helper
  const nextAttack = () => {
    if (state.turn === 0) {
      state.deck = [...D.moves].sort(() => Math.random() - 0.5);
    }
    state.atk = state.deck[state.turn] || D.moves[Math.random() * 4 | 0];
    if ($('hint')) $('hint').textContent = state.atk.h;
  };

  // Match tools clock display
  const showClock = () => {
    if ($('clock')) {
      $('clock').textContent =
        String(state.secs / 60 | 0).padStart(2, '0') + ':' + String(state.secs % 60).padStart(2, '0');
    }
    if ($('us')) $('us').textContent = state.sc.us;
    if ($('them')) $('them').textContent = state.sc.them;
  };

  // Skill film helper with 4 clickable key moments
  const skillFilm = (c, t) => `
    <video class="skimg" id="v-${c}" muted loop playsinline controls preload="metadata" poster="img/c-${c}.jpg" src="img/c-${c}.mp4"></video>
    <p><small>Four key moments. Tap one to jump to it in the video.</small></p>
    <div class="moments">
      ${D.skillMoments[c]
        .map((x, i) => `
          <button type="button" data-x="seek:${c}:${i}">
            <img loading="lazy" src="img/m-${c}-${i + 1}.jpg" alt="${esc(t)}, moment ${i + 1}">
            <span><b>${i + 1}.</b> ${esc(x)}</span>
          </button>`)
        .join('')}
    </div>`;

  // Core pages map (extended by fir-game.js, studio.js, extras.js, lookbook.js, owner.js)
  const pages = {
    squad: () =>
      '<h2>Squad</h2><p>One club, three players.</p>' +
      Object.entries(D.P)
        .map(([p, [n, role]]) => {
          const [strength, sig, bio, note] = D.playerInfo[p];
          return panel(
            `#${n} · ${p}`,
            `<b>${role}</b><br>${bio}<br><br><b>Strength:</b> ${strength}<br><b>Signature:</b> ${sig}<br><b>Coach note:</b> ${note}<br><b>Kits in catalogue:</b> ${liveKits().filter(k => k.player === p).length}`
          );
        })
        .join(''),

    highlights: () =>
      '<h2>Highlights</h2><p>16 videos from 6 to 22 December 2026 reached about 374K views. Top five, counted on 27 December:</p>' +
      D.viralVideos
        .map(([, title, views, likes, id]) =>
          panel(
            esc(title),
            `${views.toLocaleString()} views, ${likes.toLocaleString()} likes<br><a href="https://www.tiktok.com/@kik_mood75/video/${id}" target="_blank" rel="noopener"><u>Watch on TikTok</u></a>`
          )
        )
        .join(''),

    replays: () =>
      `<h2>Replay room</h2><p>Watch Kik's moments again. Slow them down and mark your favorites.</p>` +
      D.reel
        .map(([c, t, d]) => `
          <div class="panel">
            <h3>${t}</h3>
            ${vid(c)}
            <p>${d}</p>
            <div class="bar">
              <button type="button" data-sp="0.5">Slow motion</button>
              <button type="button" data-sp="1">Normal</button>
              <button type="button" data-love="${c}" aria-pressed="${state.loved.includes(c)}">${state.loved.includes(c) ? '♥ Favorite' : '♡ Favorite'}</button>
            </div>
          </div>`)
        .join(''),

    about: () =>
      '<h2>About Sheno FC</h2>' +
      panel(
        'Kik.Mood',
        'Kik.Mood (@kik_mood75) is a short-form football channel built around the chemistry, rivalries, and highlight-reel moments of Kik, Mood, and Fir. Across TikTok and YouTube, the channel shares fast-paced, bite-sized clips packed with acrobatic diving saves, flashy skills, trivelas, bicycle kicks, and playful role reversals.<br><br>Mood usually takes center stage between the posts with dramatic multi-save sequences and clutch stops, Kik brings the flair with tricky shots, creative skills, and tight ball control, and Fir leads the line as the centre forward, driving the attack and testing the defense. Occasionally switching roles just to keep things interesting, Kik.Mood delivers energetic edits, slow-motion replays, and light-hearted challenge hooks for anyone who loves the game.'
      ) +
      panel(
        'The page',
        'Sheno FC is the club of our TikTok page, with about 21.4K followers (24 December 2026). <a href="https://www.tiktok.com/@kik_mood75" target="_blank" rel="noopener"><u>TikTok @kik_mood75</u></a><br><a href="https://www.youtube.com/channel/UCU3ETEezfYER2hW35KPcA8Q" target="_blank" rel="noopener"><u>YouTube channel</u></a>'
      ) +
      panel('The players', 'Kik attacks on the wing with number 9. Mood keeps goal with number 1. Fir leads the line with number 7.') +
      panel('The badge', 'A circular crest with a K and M, a wing for the attackers and a glove for the goalkeeper.') +
      panel('Can I buy a kit?', 'Not yet. This is a lookbook. Sales are coming soon.'),

    compare: () =>
      `<h2>Compare kits</h2><div class="bar"><select id="c1" aria-label="First kit">${kitOpts(0)}</select><select id="c2" aria-label="Second kit">${kitOpts(1)}</select></div><div class="two" id="cmp"></div>`,

    game: () => `
      <h2>Penalty game</h2>
      <p>You have 5 shots. Beat Mood.</p>
      <div class="net">
        <img id="mood" class="z4 idle" src="img/dive4.png" alt="Mood in goal">
        <span id="ball">⚽</span>
        ${[0, 1, 2, 3, 4, 5]
          .map(i => `<button type="button" data-shot="${i}" aria-label="Shoot ${['top', 'bottom'][i / 3 | 0]} ${['left', 'middle', 'right'][i % 3]}"></button>`)
          .join('')}
      </div>
      <p id="tag" role="status">Tap a corner to shoot</p>
      <p id="res" role="status" class="big">0 / 0</p>
      <p id="dots" aria-label="Shot history"></p>
      <p>Best: ${ST.getNum('pen')} / 5</p>
      <button type="button" id="again">Play again</button>`,

    defend: () => `
      <h2>Defend against Kik</h2>
      <p>5 attacks. Read the clue, then choose your defence.</p>
      <div class="panel"><h3 id="hint"></h3></div>
      <div class="pick">${D.moves.map(m => `<button type="button" data-def="${m.c}">${m.c}</button>`).join('')}</div>
      <p id="tag" role="status">Kik has the ball</p>
      <figure id="replay" hidden>
        <video id="rvid" muted loop playsinline controls hidden></video>
        <img id="rimg" alt="">
        <figcaption id="rtext"></figcaption>
      </figure>
      <p id="res" class="big">Stops 0 / 0</p>
      <p>Best score: <span id="best">${ST.getNum('def')}</span> / 5</p>
      <button type="button" id="redo">Play again</button>
      <h3>Match commentary</h3>
      <ol id="log"></ol>`,

    quiz: () => `<h2>Club quiz</h2><div class="panel" id="q"></div>`,

    training: () =>
      `<h2>Training plan</h2><p>Warm up first. Tick each drill when you finish. Stop if you feel pain.</p><progress max="9" value="${state.done.length}"></progress><p><small>${state.done.length} / 9 drills completed</small></p>` +
      Object.entries(D.plan)
        .map(([p, list]) => `
          <div class="panel">
            <h3>${p} · ${D.P[p][1]}</h3>
            ${list.map(([t, reps, tip]) => `
              <label class="drill">
                <input type="checkbox" data-d="${p}:${t}" ${state.done.includes(p + ':' + t) ? 'checked' : ''}>
                <span><b>${t}</b> · ${reps}<br><small>${tip}</small></span>
              </label>`).join('')}
          </div>`)
        .join(''),

    warmup: () => `
      <h2>Guided warm-up</h2>
      <p>About 5 minutes. Do this before any match or filming.</p>
      <div class="panel">
        <h3 id="wname"></h3>
        <div class="big" id="wtime"></div>
        <p id="wtip"></p>
      </div>
      <div class="bar">
        <button type="button" data-w="go">Start or pause</button>
        <button type="button" data-w="skip">Next step</button>
        <button type="button" data-w="reset">Reset</button>
      </div>`,

    skills: () =>
      '<h2>Skill guide</h2><p>Learn the move, then learn how to stop it.</p>' +
      D.moves
        .map(m => {
          const c = D.clips[m.n];
          const img = `<img class="skimg" loading="lazy" src="img/r${D.scenes[m.n].no[0]}.jpg" alt="${m.n}">`;
          return `<div class="panel">
            <h3>${m.n}</h3>
            ${img}
            ${c ? skillFilm(c, m.n) : ''}
            <h3>Step by step</h3>
            <ol>${D.skillHow[m.n].map(x => `<li>${x}</li>`).join('')}</ol>
            <p><b>Coach tip:</b> ${D.skillTips[m.n]}<br><b>To stop it:</b> ${m.c}.</p>
          </div>`;
        })
        .join('') +
      `<div class="panel">
        <h3>Flick up and bicycle kick</h3>
        ${skillFilm('bike', 'Bicycle kick')}
        <p><b>Coach tip:</b> Learn this on a soft surface only, with space around you.</p>
      </div>`,

    daily: () => {
      const days = [
        ['Weak foot day', 'Make 30 passes with your weaker foot.'],
        ['Keeper day', 'Take 20 catches, high and low.'],
        ['Flair day', 'Practise 15 step overs on each side.'],
        ['Finisher day', 'Take 10 shots into each corner.'],
        ['Control day', 'Do 3 sets of juggling and record your best.'],
        ['Trivela day', 'Try 10 outside-foot passes to a target.'],
        ['Rest day', 'Stretch, drink water and watch your best clips.']
      ];
      const d = days[new Date().getDay()];
      return (
        '<h2>Daily challenge</h2>' +
        panel(d[0], d[1]) +
        panel('Content idea', 'Film your first try and your best try, then post them side by side.')
      );
    },

    tools: () => `
      <h2>Match tools</h2>
      <div class="panel">
        <h3>Kit assistant</h3>
        <p>Avoid a color clash with your opponent.</p>
        <div class="bar">
          <select id="ap" aria-label="Player"><option>Kik</option><option>Mood</option><option>Fir</option></select>
          <select id="opp" aria-label="Opponent color"><option value="dark">Opponent wears dark</option><option value="light">Opponent wears light</option></select>
          <button type="button" id="go">Suggest a kit</button>
        </div>
        <div id="pick"></div>
      </div>
      <div class="panel">
        <h3>Score and timer</h3>
        <div class="big"><span id="clock">00:00</span></div>
        <div class="big"><span id="us">0</span> : <span id="them">0</span></div>
        <div class="bar">
          <button type="button" id="run">Start or pause</button>
          <button type="button" data-g="us">Sheno FC goal</button>
          <button type="button" data-g="them">Opponent goal</button>
          <button type="button" id="reset">Reset</button>
        </div>
      </div>`
  };

  // Decorator hooks (registered by extras.js, lookbook.js, etc.)
  const afterRenderHooks = [];
  const onAfterRender = fn => afterRenderHooks.push(fn);

  // Stop any running animation timers on route transition
  const cleanupHooks = [];
  const onCleanup = fn => cleanupHooks.push(fn);

  function render(stay) {
    const h = getRoute();
    cleanupHooks.forEach(fn => fn(h));

    if (h === 'owner' && window.SHENO_OWNER) {
      window.SHENO_OWNER.renderOwner();
      afterRenderHooks.forEach(fn => fn(h));
      if (stay !== true) scrollTo(0, 0);
      return;
    }

    if (pages[h]) {
      app.innerHTML = pages[h]();
      showClock();
      if (h === 'game') state.shots = state.goals = 0;
      if (h === 'compare') renderCompare();
      wstop();
      if (h === 'warmup') wset(0);
      if (h === 'quiz') { state.qi = state.qs = 0; renderQuiz(); }
      if (h === 'defend') { state.turn = state.won = state.streak = 0; nextAttack(); }
      afterRenderHooks.forEach(fn => fn(h));
      if (stay !== true) scrollTo(0, 0);
      return;
    }

    // Individual kit detail page
    const kit = h.startsWith('kit-') && allKits().find(x => 'kit-' + x.id === h && (!x.hidden || state.owner));
    if (kit) {
      app.innerHTML = `
        <a class="back-link" href="#kits">← Back to kits</a>
        <h1>${esc(kit.name)}</h1>
        <div class="two">${pic(kit, 'front')}${pic(kit, 'back')}</div>
        <dl>
          <dt>Player</dt><dd>${esc(kit.player)}, ${esc(D.P[kit.player]?.[1])}</dd>
          <dt>Number</dt><dd>#${esc(kit.number)}</dd>
          <dt>Colors</dt><dd>${esc(kit.colors)}</dd>
        </dl>
        <p>${esc(kit.desc)}</p>
        <div class="bar">
          <button type="button" data-fav="${esc(kit.id)}" aria-pressed="${state.favs.includes(kit.id)}">${state.favs.includes(kit.id) ? '♥ Favorited' : '♡ Add to favorites'}</button>
          <a class="btn alt" href="#onplayer">View in Locker Room</a>
        </div>
        <span class="soon">Coming soon</span>`;
      afterRenderHooks.forEach(fn => fn(h));
      if (stay !== true) scrollTo(0, 0);
      return;
    }

    // Home or All Kits page — Mood Save hero ALWAYS preserved on Home!
    const isKitsOnly = h === 'kits';
    const heroHtml = isKitsOnly
      ? ''
      : `<section class="save">
          <div class="mstage mstage-photo">
            <span>SHENO FC</span>
            <img src="img/home-hero.jpg" alt="Sheno FC — KIK-KIK75 double dive moment">
          </div>
          <div class="intro">
            <img class="crest" src="img/badge.jpg" alt="Sheno FC club badge">
            <h1>Sheno FC</h1>
            <p>One club, three players: Kik on the wing (#9), Fir up front (#7), Mood in goal (#1).</p>
            <div class="bar">
              <a class="btn" href="#sudden">Play Sudden Death</a>
              <a class="btn alt" href="#fir">Play Fir #7</a>
              <a class="btn alt" href="#studio">Open Studio</a>
            </div>
          </div>
        </section>`;

    const exploreHtml = isKitsOnly
      ? ''
      : `<h2>Explore</h2>
        <div class="stats">
          ${[
            ['game', 'Games', 'Penalties, defending, Fir #7 finishing, quiz & more.'],
            ['training', 'Train', 'Drills, warm-up, skill guides & session builder.'],
            ['squad', 'Club', 'Players, highlights, replays & your records.'],
            ['compare', 'Compare kits', 'Put two shirts side by side.']
          ].map(([p, t, d]) => `<a class="panel" href="#${p}"><h3>${t}</h3><p>${d}</p></a>`).join('')}
        </div>`;

    app.innerHTML = heroHtml + kitsGridHtml() + exploreHtml;
    afterRenderHooks.forEach(fn => fn(h));
    if (stay !== true) scrollTo(0, 0);
  }

  // Delegated core events
  app.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b) return;

    if (b.dataset.fav) {
      const id = b.dataset.fav;
      const on = !state.favs.includes(id);
      state.favs = on ? [...state.favs, id] : state.favs.filter(x => x !== id);
      ST.safeSet('favs', state.favs);
      b.textContent = b.classList.contains('fav') ? (on ? '♥' : '♡') : (on ? '♥ Favorited' : '♡ Add to favorites');
      b.setAttribute('aria-pressed', String(on));
      if (state.whoFilter === 'Favorites' && $('list')) $('list').innerHTML = filteredKits();
    }

    if (b.dataset.shot && state.shots < 5) {
      const z = +b.dataset.shot;
      const save = Math.random() < 0.45;
      const far = [0, 2, 3, 5].filter(i => i !== z);
      const d = save ? z : far[Math.random() * far.length | 0];
      const cls = save ? 'save' : 'goal';
      state.shots++;
      state.goals += !save;
      $('mood').className = 'z' + d;
      $('mood').src = `img/dive${d}.png`;
      $('ball').className = 'z' + z;
      $('ball').hidden = save && (z === 1 || z === 4);
      $('tag').textContent = save ? '🧤 Mood saved' : '⚽ Scored on Mood';
      $('tag').className = cls;
      $('dots').insertAdjacentHTML('beforeend', `<i class="${cls}"></i>`);
      $('res').textContent =
        'Goals ' + state.goals + ' / ' + state.shots +
        (state.shots === 5 ? (state.goals > 2 ? '. You win' : '. Mood wins') : '');
      if (state.shots === 5) ST.best('pen', state.goals);
    }

    if (b.dataset.def && state.turn < 5) {
      const ok = b.dataset.def === state.atk.c;
      state.turn++;
      state.won += ok ? 1 : 0;
      state.streak = ok ? state.streak + 1 : 0;
      const goodLines = ['You smashed Kik.', 'Clean tackle. Kik is on the floor.', 'You read Kik like a book.', 'Kik has nowhere to go.'];
      $('tag').textContent = ok
        ? goodLines[Math.random() * 4 | 0] + (state.streak > 1 ? ` ${state.streak} in a row.` : '')
        : state.atk.w;
      $('tag').className = ok ? 'save' : 'goal';
      $('res').textContent = `Stops ${state.won} / ${state.turn}` + (state.turn === 5 ? (state.won > 2 ? '. You win' : '. Kik wins') : '');
      const [img, why] = D.scenes[state.atk.n][ok ? 'ok' : 'no'];
      const line = `Round ${state.turn}, ${state.atk.n}. ${why}`;
      const clip = !ok && D.clips[state.atk.n];
      const v = $('rvid');
      v.hidden = !clip;
      $('rimg').hidden = false;
      $('rimg').src = `img/r${img}.jpg`;
      if (clip) {
        v.poster = `img/c-${clip}.jpg`;
        v.src = `img/c-${clip}.mp4`;
        v.autoplay = true;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
      $('rimg').alt = $('rtext').textContent = line;
      $('replay').className = ok ? 'save' : 'goal';
      $('replay').hidden = false;
      $('log').insertAdjacentHTML('beforeend', `<li>${state.atk.n}: ${ok ? 'stopped' : 'Kik got past'}</li>`);
      if (state.turn === 5 && state.won === 5) ST.best('clean', 1);
      if (state.turn < 5) nextAttack();
      else {
        $('hint').textContent = 'Full time';
        $('best').textContent = ST.best('def', state.won);
      }
    }

    if (b.id === 'redo' || b.id === 'again') {
      if (b.id === 'again') state.shots = state.goals = 0;
      render(true);
    }

    if (b.dataset.sp) {
      const v = b.closest('.panel').querySelector('video');
      v.playbackRate = +b.dataset.sp;
      v.play().catch(() => {});
    }

    if (b.dataset.love) {
      const c = b.dataset.love;
      const on = !state.loved.includes(c);
      state.loved = on ? [...state.loved, c] : state.loved.filter(x => x !== c);
      ST.safeSet('loved', state.loved);
      b.textContent = on ? '♥ Favorite' : '♡ Favorite';
      b.setAttribute('aria-pressed', String(on));
    }

    if (b.dataset.w) {
      if (b.dataset.w === 'reset') { wstop(); wset(0); }
      else if (b.dataset.w === 'skip') wset(Math.min(state.wi + 1, D.warm.length));
      else if (state.wrun) wstop();
      else {
        state.wrun = setInterval(() => {
          if (!$('wname')) return wstop();
          if (--state.wt <= 0) {
            wset(state.wi + 1);
            if (state.wi >= D.warm.length) wstop();
          } else {
            wshow();
          }
        }, 1000);
      }
    }

    if (b.dataset.q) {
      if (b.dataset.q === 'r') state.qi = state.qs = 0;
      else {
        state.qs += (+b.dataset.q === D.quiz[state.qi][2] ? 1 : 0);
        state.qi++;
        if (state.qi === D.quiz.length) ST.best('quiz', state.qs);
      }
      renderQuiz();
    }

    if (b.dataset.who) {
      state.whoFilter = b.dataset.who;
      render(true);
    }

    if (b.id === 'go') {
      const light = /^(white|ivory|ice|silver|cream|pale|sand)/i;
      const wantLight = $('opp').value === 'dark';
      const matches = liveKits().filter(k => k.player === $('ap').value && light.test(k.colors) === wantLight);
      $('pick').innerHTML = matches.length
        ? kitCards([matches[Math.random() * matches.length | 0]])
        : '<p>No matching kit yet.</p>';
    }

    if (b.id === 'run') {
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      } else {
        const start = Date.now() - state.secs * 1000;
        state.timer = setInterval(() => {
          state.secs = (Date.now() - start) / 1000 | 0;
          showClock();
        }, 500);
      }
    }

    if (b.dataset.g) {
      state.sc[b.dataset.g]++;
      showClock();
    }

    if (b.id === 'reset') {
      clearInterval(state.timer);
      state.timer = null;
      state.secs = 0;
      state.sc = { us: 0, them: 0 };
      showClock();
    }
  });

  app.addEventListener('change', ev => {
    const d = ev.target.dataset.d;
    if (d) {
      state.done = ev.target.checked ? [...state.done, d] : state.done.filter(x => x !== d);
      ST.safeSet('done', state.done);
      const pr = document.querySelector('progress');
      if (pr) pr.value = state.done.length;
    }
    if (ev.target.id === 'c1' || ev.target.id === 'c2') renderCompare();
  });

  app.addEventListener('input', ev => {
    if (ev.target.id === 'q') {
      state.query = ev.target.value;
      if ($('list')) $('list').innerHTML = filteredKits();
    }
  });

  return {
    app,
    $,
    esc,
    panel,
    vid,
    state,
    G,
    pages,
    allKits,
    liveKits,
    pic,
    getRoute,
    go,
    menu,
    render,
    onAfterRender,
    onCleanup,
    wstop,
    wshow
  };
})();
