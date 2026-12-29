/* Sheno FC — Players Category: Full Profiles, All Kit Photos & FC Build Cards */
(() => {
  const S = window.SHENO;
  const D = window.SHENO_DATA;
  const { app, esc } = S;

  // Player profiles grounded in original Sheno FC data & @kik_mood75 channel records
  // Weak Foot & Skill Moves match exact user specification:
  //   Mood: 4★ WF, 3★ SM
  //   Kik:  4★ WF, 5★ SM
  //   Fir:  5★ WF, 2★ SM
  const PROFILES = {
    Kik: {
      name: 'Kik',
      number: 9,
      posShort: 'LW',
      posFull: 'Attacker / Winger',
      cardClass: 'kik',
      weakFoot: 4,
      skillStars: 5,
      bestKit: 'Midnight Purple',
      bestThing: '5-star flair, tight close control & unpredictable 1v1 skills (elastico, nutmegs, step overs, bicycle kicks).',
      bio: 'Kik is the flair engine of Sheno FC and @kik_mood75. Wearing #9 on the wing, he creates highlight-reel chaos with rapid step overs, elasticos, heel flicks, trivelas, and overhead bicycle kicks. On the channel he even switched into goal in a viral clip ("Kik as a goalkeeper", 27,712 views) and hit a famous elastico nutmeg on Mood (10,743 views).',
      channelStats: '27.7K top solo clip · 8 signature kits',
      stats: [
        ['PAC', 93],
        ['SHO', 88],
        ['PAS', 86],
        ['DRI', 95],
        ['DEF', 54],
        ['PHY', 77]
      ],
      ovr: 90
    },
    Mood: {
      name: 'Mood',
      number: 1,
      posShort: 'GK',
      posFull: 'Goalkeeper',
      cardClass: 'mood',
      weakFoot: 4,
      skillStars: 3,
      bestKit: 'Crimson Keeper',
      bestThing: 'Explosive full-stretch diving & back-to-back clutch multi-save sequences that keep Sheno FC in every match.',
      bio: 'Mood is the backbone of Sheno FC and the breakout star of @kik_mood75 between the posts. Known for acrobatic dives, razor-sharp reflexes, and calm handling under pressure, he anchors the club’s biggest viral moments—including "The first save" (168,810 views, 12,357 likes) and "5 saves by Mood" (111,264 views, 4,498 likes).',
      channelStats: '168.8K top viral video · 4 keeper kits',
      stats: [
        ['DIV', 92],
        ['HAN', 89],
        ['KIC', 81],
        ['REF', 93],
        ['SPD', 64],
        ['POS', 88]
      ],
      ovr: 88
    },
    Fir: {
      name: 'Fir',
      number: 7,
      posShort: 'ST',
      posFull: 'Centre Forward',
      cardClass: 'fir',
      weakFoot: 5,
      skillStars: 2,
      bestKit: 'Royal Cobalt',
      bestThing: 'True two-footed (5★ weak foot) finishing, relentless pressing & deadly movement at both the near and far post.',
      bio: 'Fir leads the line for Sheno FC as the clinical #7 centre-forward. He thrives inside the penalty box—receiving back-to-goal, rolling defenders, timing sharp near-post and far-post runs, and burying chances with either foot. A natural presser who drives the attack and finishes what Kik creates.',
      channelStats: '5★ weak foot striker · 5 club kits',
      stats: [
        ['PAC', 86],
        ['SHO', 92],
        ['PAS', 77],
        ['DRI', 81],
        ['DEF', 49],
        ['PHY', 88]
      ],
      ovr: 87
    }
  };

  let activePlayer = 'Kik';
  let activeLookIdx = { Kik: 1, Mood: 0, Fir: 2 }; // Default hero wears each player's Best Kit!

  const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

  const buildCardHtml = (prof, heroImg) => `
    <div class="fc-card ${prof.cardClass}" aria-label="${prof.name} FC Build Card, ${prof.ovr} overall">
      <div class="fc-top">
        <div class="fc-meta">
          <div class="fc-ovr">${prof.ovr}</div>
          <div class="fc-pos">${prof.posShort}</div>
          <img class="fc-crest" src="img/badge.jpg" alt="Sheno FC">
        </div>
        <div class="fc-photo-wrap">
          <img class="fc-photo" src="${heroImg}" alt="${prof.name} wearing kit">
        </div>
      </div>
      <div class="fc-name">${prof.name} #${prof.number}</div>
      <div class="fc-stats">
        ${prof.stats.map(([lbl, val]) => `<div class="fc-stat-row"><b>${val}</b><span>${lbl}</span></div>`).join('')}
      </div>
      <div class="fc-stars">
        <div class="fc-star-box">
          <small>Weak Foot</small>
          <b>${stars(prof.weakFoot)}</b>
        </div>
        <div class="fc-star-box">
          <small>Skill Moves</small>
          <b>${stars(prof.skillStars)}</b>
        </div>
      </div>
      <p class="fc-foot-note">Sheno FC concept build card · ratings reflect club roles & channel highlights</p>
    </div>`;

  const findKitIdByName = name => {
    const k = D.baseKits.find(x => x.name.toLowerCase() === name.toLowerCase());
    return k ? k.id : null;
  };

  const renderPlayersPage = () => {
    const prof = PROFILES[activePlayer];
    const looks = D.lookbook[activePlayer];
    const idx = Math.min(activeLookIdx[activePlayer] || 0, looks.length - 1);
    const currentLook = looks[idx];
    const bestLook = looks.find(l => l[0] === prof.bestKit) || looks[0];
    const bestKitId = findKitIdByName(prof.bestKit);

    return `
      <h2>Players</h2>
      <p>Full profiles, EA FC-style build cards, and every official kit look for Sheno FC’s trio.</p>

      <div class="pl-tabs" role="tablist" aria-label="Select player">
        ${['Kik', 'Mood', 'Fir'].map(p => {
          const pr = PROFILES[p];
          const thumb = (D.lookbook[p].find(l => l[0] === pr.bestKit) || D.lookbook[p][0])[1];
          return `
            <button type="button" class="pl-tab ${p === activePlayer ? 'on' : ''}" data-plp="pick:${p}" role="tab" aria-selected="${p === activePlayer}">
              <img src="${thumb}" alt="${p}">
              <div>
                <strong>${p} #${pr.number}</strong>
                <small>${pr.posShort} · ${pr.ovr} OVR</small>
              </div>
            </button>`;
        }).join('')}
      </div>

      <section class="pl-hero">
        <div class="pl-portrait-card">
          <img src="${currentLook[1]}" alt="${prof.name} wearing ${esc(currentLook[0])}">
          <div class="pl-portrait-overlay">
            <span class="pl-num">#${prof.number}</span>
            <h2>${prof.name}</h2>
            <p>${prof.posFull} · Wearing <b>${esc(currentLook[0])}</b></p>
          </div>
        </div>
        ${buildCardHtml(prof, currentLook[1])}
      </section>

      <div class="panel">
        <h3>About ${prof.name}</h3>
        <p>${esc(prof.bio)}</p>
        <p><small><b>Channel snapshot (@kik_mood75):</b> ${esc(prof.channelStats)}</small></p>
      </div>

      <div class="pl-highlights">
        <div class="panel" style="margin:0">
          <h3>Best kit</h3>
          <div class="pl-best-kit">
            <img src="${bestLook[1]}" alt="${prof.name} best kit ${esc(bestLook[0])}">
            <div>
              <b>${esc(bestLook[0])}</b>
              <p><small>${prof.name}’s signature look in the Sheno FC catalogue.</small></p>
              ${bestKitId ? `<a class="btn alt" style="min-height:36px;padding:6px 12px;font-size:14px" href="#kit-${bestKitId}">View kit details</a>` : ''}
            </div>
          </div>
        </div>
        <div class="panel" style="margin:0">
          <h3>Best thing about ${prof.name}</h3>
          <p>${esc(prof.bestThing)}</p>
          <p><small>Weak Foot: <b>${prof.weakFoot}★</b> · Skill Moves: <b>${prof.skillStars}★</b></small></p>
        </div>
      </div>

      <h3>All ${looks.length} pictures of ${prof.name} in kits</h3>
      <p><small>Tap any picture to feature it in the profile & FC Build Card above.</small></p>
      <div class="pl-gallery">
        ${looks.map((l, i) => `
          <button type="button" class="pl-kit-tile ${i === idx ? 'active' : ''}" data-plp="look:${i}" aria-pressed="${i === idx}">
            <img loading="lazy" src="${l[1]}" alt="${prof.name} wearing ${esc(l[0])}">
            <span>${esc(l[0])}<small>${l[0] === prof.bestKit ? '★ Best kit' : `${prof.name} #${prof.number}`}</small></span>
          </button>`).join('')}
      </div>`;
  };

  S.pages.players = renderPlayersPage;

  // Insert Players right after Home in main nav
  const entries = Object.entries(S.G);
  const newG = {};
  for (const [k, v] of entries) {
    newG[k] = v;
    if (k === 'Home') {
      newG.Players = [['players', 'Players']];
    }
  }
  Object.keys(S.G).forEach(k => delete S.G[k]);
  Object.assign(S.G, newG);

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-plp]');
    if (!b) return;
    const [cmd, val] = b.dataset.plp.split(':');
    if (cmd === 'pick') activePlayer = val;
    if (cmd === 'look') activeLookIdx[activePlayer] = +val;
    const y = scrollY;
    S.render(true);
    scrollTo(0, y);
  });
})();
