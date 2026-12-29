/* Sheno FC — Phase 3: Upgraded Fir Number 7 Five-Round Finishing Challenge */
(() => {
  const S = window.SHENO;
  const ST = window.SHENO_STORAGE;
  const { app, $, esc } = S;

  // 5 distinct centre-forward rounds with progressive difficulty
  const ROUNDS = [
    {
      id: 'first-time',
      num: 1,
      title: 'First-time finish',
      diffLabel: 'Warm-up',
      diffClass: '',
      scenario: 'Kik drives down the left wing and cuts a low pass across the penalty spot. One defender is closing fast — hit it first time.',
      keeperStart: 'right',
      keeperClue: 'Mood leans slightly to his right (your right corner), leaving the left side slightly more open.',
      speed: 0.92,
      windowWidth: 28,
      sweetWidth: 10,
      windowCenter: 50,
      defenderBlock: null,
      actions: [
        { id: 'sidefoot', name: 'Side-foot placement', desc: 'Calm open foot. Wider green zone (+4%), pinpoint accuracy.', winMod: 4, fit: 'right-left', fitNote: 'Smart composure on a cutback.' },
        { id: 'lace', name: 'Driven lace strike', desc: 'High power straight through the ball. Narrower zone (-2%), beats reaction saves.', winMod: -2, fit: 'any', fitNote: 'Clean power gives Mood little time.' },
        { id: 'curl', name: 'Open-body curl', desc: 'Smooth bend away from the keeper. Ideal when aiming left/right.', winMod: 1, fit: 'corner', fitNote: 'Curves away from the centre line.' }
      ],
      bestAction: 'sidefoot',
      bestDir: 'left'
    },
    {
      id: 'back-to-goal',
      num: 2,
      title: 'Back-to-goal turn',
      diffLabel: 'Medium',
      diffClass: 'med',
      scenario: 'Fir receives a firm pass into feet with his back to goal. The centre-back is locked tight on your LEFT shoulder — pick your turn before shooting.',
      keeperStart: 'centre',
      keeperClue: 'Mood holds the centre line waiting to see which shoulder you spin off. Turning away from the defender opens a clean lane.',
      speed: 1.18,
      windowWidth: 24,
      sweetWidth: 8,
      windowCenter: 50,
      defenderBlock: 'left',
      actions: [
        { id: 'turn-left', name: 'Turn left (into pressure)', desc: 'Try to spin across the defender’s left side — tighter angle (-5% zone).', winMod: -5, fit: 'bad', fitNote: 'Spinning into tight pressure cramped the shot.' },
        { id: 'turn-right', name: 'Turn right (roll defender)', desc: 'Drop your shoulder and roll away from the marker (+4% zone).', winMod: 4, fit: 'good', fitNote: 'Brilliant turn away from pressure opened the goal.' },
        { id: 'layoff-spin', name: 'Quick lay-off & spin', desc: 'One-touch bounce off Kik and spin clean into space (+2% zone).', winMod: 2, fit: 'good', fitNote: 'Quick bounce shook the marker completely.' }
      ],
      bestAction: 'turn-right',
      bestDir: 'right'
    },
    {
      id: 'near-post',
      num: 3,
      title: 'Near-post run',
      diffLabel: 'Medium-Hard',
      diffClass: 'med',
      scenario: 'Cross whipped low from the right flank. Time your dart ahead of the defender toward the near post.',
      keeperStart: 'left',
      keeperClue: 'Mood has stepped slightly toward his right (your LEFT / near post) anticipating the early dart. Back-side across goal has space.',
      speed: 1.42,
      windowWidth: 21,
      sweetWidth: 7,
      windowCenter: 48,
      defenderBlock: null,
      actions: [
        { id: 'early-glance', name: 'Early dart — near-post glance', desc: 'Beat the defender to the front spot; razor timing needed.', winMod: -1, fit: 'near', fitNote: 'Sharp front-post movement.' },
        { id: 'low-poke', name: 'Late dart — low sharp poke', desc: 'Hold a split second, then strike hard low before Mood resets (+3% zone).', winMod: 3, fit: 'good', fitNote: 'Late arrival caught Mood on the wrong foot.' },
        { id: 'cut-across', name: 'Redirect across goal', desc: 'Guide the cross back across the keeper into the far corner (+2% zone).', winMod: 2, fit: 'far', fitNote: 'Textbook centre-forward redirect across the keeper.' }
      ],
      bestAction: 'cut-across',
      bestDir: 'right'
    },
    {
      id: 'far-post',
      num: 4,
      title: 'Far-post arrival',
      diffLabel: 'Hard',
      diffClass: 'hard',
      scenario: 'A looping diagonal ball sails over the centre-back toward the far post. Fir arrives at full sprint on the blind side.',
      keeperStart: 'right',
      keeperClue: 'Mood scrambled across early toward the far post (RIGHT side), leaving the left side back across goal open.',
      speed: 1.66,
      windowWidth: 18,
      sweetWidth: 6,
      windowCenter: 54,
      defenderBlock: null,
      actions: [
        { id: 'volley', name: 'First-time back-post volley', desc: 'Unstoppable if timed in the sweet spot, risky if early/late (-3% zone).', winMod: -3, fit: 'power', fitNote: 'Explosive technique on the full volley.' },
        { id: 'cushion-drive', name: 'Ghost late — cushion & drive', desc: 'Kill the ball dead and pick your corner (+3% zone).', winMod: 3, fit: 'good', fitNote: 'Composed touch bought the extra half-second.' },
        { id: 'header-across', name: 'Header back across', desc: 'Use the ball’s momentum back to the opposite corner (+2% zone).', winMod: 2, fit: 'across', fitNote: 'Directed cleanly back against Mood’s momentum.' }
      ],
      bestAction: 'header-across',
      bestDir: 'left'
    },
    {
      id: 'trivela',
      num: 5,
      title: 'Trivela finish',
      diffLabel: 'Elite',
      diffClass: 'hard',
      scenario: 'Match-ball moment! Fir drifts onto his right edge just inside the box. The defender blocks the direct near-post lane — the outside-foot whip is calling.',
      keeperStart: 'left',
      keeperClue: 'Mood shields the LEFT side behind the defender wall, daring you to bend it around his reach to the RIGHT far corner.',
      speed: 1.9,
      windowWidth: 15,
      sweetWidth: 5,
      windowCenter: 52,
      defenderBlock: 'left',
      actions: [
        { id: 'trivela', name: 'Outside-foot whip (Trivela)', desc: 'Classic bends around the keeper’s reach when aimed RIGHT (+4% zone when aimed right).', winMod: 2, fit: 'trivela', fitNote: 'Iconic outside-of-the-boot whip around Mood.' },
        { id: 'disguise-poke', name: 'Disguised near-post poke', desc: 'Quick toe-poke through the crowd — narrow lane (-3% zone).', winMod: -3, fit: 'bad', fitNote: 'Tight lane against the defender block.' },
        { id: 'instep-bend', name: 'Steady instep bend', desc: 'Safer contact (+1% zone) but less whip around the keeper.', winMod: 1, fit: 'ok', fitNote: 'Solid contact, slightly readable arc.' }
      ],
      bestAction: 'trivela',
      bestDir: 'right'
    }
  ];

  // Runtime state for active session
  let tab = 'play'; // 'play' | 'history'
  let matchId = '';
  let roundIdx = 0;
  let selectedAction = null;
  let selectedDir = null;
  let phase = 'choose'; // 'choose' | 'timing' | 'result' | 'report'
  let markerPos = 5;
  let markerDir = 1;
  let rafId = 0;
  let lastTs = 0;
  let results = [];
  let savedThisMatch = false;
  let viewingMatchId = null;

  const newMatch = () => {
    matchId = 'fir7-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
    roundIdx = 0;
    selectedAction = null;
    selectedDir = null;
    phase = 'choose';
    markerPos = 5;
    markerDir = 1;
    results = [];
    savedThisMatch = false;
    stopTimer();
  };

  const stopTimer = () => {
    cancelAnimationFrame(rafId);
    rafId = 0;
    lastTs = 0;
  };

  const getWindow = (r, actionId) => {
    const act = r.actions.find(a => a.id === actionId) || r.actions[0];
    let mod = act ? act.winMod : 0;
    if (r.id === 'trivela' && actionId === 'trivela' && selectedDir === 'right') mod += 2;
    const width = Math.max(10, Math.min(36, r.windowWidth + mod));
    const sweet = Math.max(4, Math.min(12, r.sweetWidth + (mod > 0 ? 1 : 0)));
    const center = r.windowCenter;
    const greenStart = Math.max(4, center - width / 2);
    const greenEnd = Math.min(96, center + width / 2);
    const sweetStart = center - sweet / 2;
    const sweetEnd = center + sweet / 2;
    const amberStart = Math.max(0, greenStart - 8);
    const amberEnd = Math.min(100, greenEnd + 8);
    return { center, width, greenStart, greenEnd, sweetStart, sweetEnd, amberStart, amberEnd };
  };

  const startMarker = () => {
    stopTimer();
    markerPos = 6;
    markerDir = 1;
    const r = ROUNDS[roundIdx];
    const tick = ts => {
      const el = $('fir-marker');
      if (!el || phase !== 'timing') {
        stopTimer();
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      // Smooth speed in % per second
      const pctPerSec = 58 * r.speed;
      markerPos += markerDir * pctPerSec * dt;
      if (markerPos >= 98) {
        markerPos = 98;
        markerDir = -1;
      } else if (markerPos <= 2) {
        markerPos = 2;
        markerDir = 1;
      }
      el.style.left = markerPos + '%';
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  };

  // 100% deterministic outcome evaluation based on user decisions + timing + keeper positioning
  const evaluateShot = (r, actionId, dir, pos) => {
    const act = r.actions.find(a => a.id === actionId);
    const win = getWindow(r, actionId);
    const dist = Math.abs(pos - win.center);

    // Timing grade
    let timingGrade = 'MISS';
    let timingAccuracy = Math.max(0, Math.round(100 - dist * 2.2));
    if (pos >= win.sweetStart && pos <= win.sweetEnd) {
      timingGrade = 'PERFECT';
      timingAccuracy = Math.min(100, Math.max(92, timingAccuracy));
    } else if (pos >= win.greenStart && pos <= win.greenEnd) {
      timingGrade = 'GOOD';
    } else if (pos >= win.amberStart && pos <= win.amberEnd) {
      timingGrade = pos < win.greenStart ? 'EARLY' : 'LATE';
    } else {
      timingGrade = pos < win.amberStart ? 'TOO EARLY' : 'TOO LATE';
    }

    // Tactical fit check
    const isBestAction = actionId === r.bestAction ||
      (r.id === 'back-to-goal' && actionId === 'layoff-spin') ||
      (r.id === 'near-post' && actionId === 'low-poke') ||
      (r.id === 'far-post' && actionId === 'cushion-drive');
    const badTurn = r.id === 'back-to-goal' && actionId === 'turn-left';
    const defenderHit = r.id === 'trivela' && dir === 'left' && actionId !== 'trivela' && timingGrade !== 'PERFECT';
    const beatsKeeperStart = dir !== r.keeperStart;

    // Deterministic keeper dive response based on clue + shot timing + disguise
    let keeperDive = r.keeperStart;
    if (timingGrade === 'PERFECT') {
      // Clinical contact freezes keeper on starting lean
      keeperDive = r.keeperStart;
    } else if (timingGrade === 'GOOD') {
      // Good timing: keeper holds starting side unless shot is straight at him
      keeperDive = r.keeperStart;
    } else {
      // Mishit gives keeper time to read the ball trajectory
      keeperDive = dir;
    }

    // Outcome rules (fair, transparent, zero randomness)
    let outcome = 'goal'; // 'goal' | 'save' | 'miss'
    let keeperReaction = '';
    let accuracyFeedback = '';
    let commentary = '';

    if (timingGrade === 'TOO EARLY' || timingGrade === 'TOO LATE') {
      outcome = 'miss';
      keeperReaction = 'Mood watches it sail past the frame.';
      accuracyFeedback = timingGrade === 'TOO EARLY'
        ? `Struck too early (${Math.round(pos)}% vs green ${Math.round(win.greenStart)}–${Math.round(win.greenEnd)}%). Wait for the marker to enter the green zone.`
        : `Struck too late (${Math.round(pos)}% vs green ${Math.round(win.greenStart)}–${Math.round(win.greenEnd)}%). Pull the trigger slightly sooner.`;
      commentary = timingGrade === 'TOO EARLY'
        ? `Fir rushes the ${act.name.toLowerCase()} and drags it wide of the ${dir} post.`
        : `Fir leans back on the ${act.name.toLowerCase()} and fires over the bar.`;
    } else if (defenderHit) {
      outcome = 'save';
      keeperReaction = 'Deflected off the defender into Mood’s gloves.';
      accuracyFeedback = 'The left lane was blocked — whip the trivela or aim right to clear the defender.';
      commentary = `Blocked! Fir tried to force it left with the defender closing the near post.`;
    } else if (badTurn && timingGrade !== 'PERFECT') {
      outcome = 'save';
      keeperReaction = `Mood smothers the cramped shot diving ${dir}.`;
      accuracyFeedback = 'Turning into the defender’s tight shoulder cramped the angle. Roll right or use the lay-off & spin.';
      commentary = `Tight pressure! Fir turned into his marker and couldn’t generate clean power.`;
    } else if (timingGrade === 'EARLY' || timingGrade === 'LATE') {
      if (beatsKeeperStart && isBestAction && r.id === 'trivela' && actionId === 'trivela' && dir === 'right') {
        outcome = 'goal';
        keeperReaction = `Mood dives full stretch ${keeperDive} but the bend carries it inside the post.`;
        accuracyFeedback = `Slight ${timingGrade.toLowerCase()} contact, rescued by great technique and placement away from Mood.`;
        commentary = `What whip! Not the purest strike, but Fir bends the trivela just beyond Mood’s fingertips!`;
      } else {
        outcome = 'save';
        keeperReaction = `Mood reads the ${timingGrade.toLowerCase()} contact and dives ${dir} to parry it away.`;
        accuracyFeedback = `Just outside the green window (${timingGrade.toLowerCase()} at ${Math.round(pos)}%). Tighten timing inside ${Math.round(win.greenStart)}–${Math.round(win.greenEnd)}%.`;
        commentary = `Saved! Mood had time to read Fir’s ${timingGrade.toLowerCase()} strike to the ${dir}.`;
      }
    } else if (!beatsKeeperStart && timingGrade === 'GOOD' && actionId !== 'lace' && actionId !== 'volley') {
      // Shot placed right where the keeper was leaning, without Perfect or Lace/Volley power
      outcome = 'save';
      keeperReaction = `Mood stays home on the ${r.keeperStart} side and blocks it cleanly.`;
      accuracyFeedback = `Timing was good, but you aimed straight into Mood’s starting zone (${r.keeperStart}). Read the clue and aim away.`;
      commentary = `Strong stop by Mood! He didn’t even have to shift off his ${r.keeperStart} position.`;
    } else {
      outcome = 'goal';
      if (timingGrade === 'PERFECT' && !beatsKeeperStart) {
        keeperReaction = `Mood got a hand to the ${dir} side, unable to stop the bullet pace.`;
        accuracyFeedback = `Pure timing powered it past Mood even on his strong side.`;
        commentary = `Unstoppable from #7! Perfect timing blasts it right past Mood!`;
      } else {
        keeperReaction = `Mood commits ${keeperDive === dir ? 'too late' : keeperDive} while the ball flies ${dir}.`;
        accuracyFeedback = `${timingGrade} timing (${timingAccuracy}%) + placement away from Mood’s lean.`;
        commentary = r.id === 'trivela' && actionId === 'trivela'
          ? `OUTSIDE OF THE BOOT! Fir #7 whips an iconic trivela around Mood into the ${dir} corner!`
          : r.id === 'back-to-goal'
            ? `Clinical centre-forward play! Fir rolls the defender and buries it ${dir}!`
            : `GOAL! Fir arrives on cue and finishes cleanly into the ${dir} corner!`;
      }
    }

    // Points breakdown (max 200 per round, 1000 per match)
    let points = 0;
    if (outcome === 'goal') points += 100;
    if (timingGrade === 'PERFECT') points += 50;
    else if (timingGrade === 'GOOD') points += 25;
    else if (timingGrade === 'EARLY' || timingGrade === 'LATE') points += 10;
    if (isBestAction && !badTurn) points += 30;
    if (beatsKeeperStart && outcome === 'goal') points += 20;

    return {
      roundNum: r.num,
      roundId: r.id,
      roundTitle: r.title,
      actionId,
      actionName: act.name,
      direction: dir,
      timingPos: Math.round(pos),
      timingGrade,
      timingAccuracy,
      keeperStart: r.keeperStart,
      keeperDive,
      keeperReaction,
      outcome,
      accuracyFeedback,
      commentary,
      points
    };
  };

  // Render crisp goal & pitch SVG diagram showing keeper clue and post-shot trajectory
  const renderGoalSvg = (r, shotResult = null) => {
    const xMap = { left: 115, centre: 220, right: 325 };
    const kx = xMap[shotResult ? shotResult.keeperDive : r.keeperStart];
    const leanOffset = r.keeperStart === 'left' ? -18 : r.keeperStart === 'right' ? 18 : 0;
    const defBlock = r.defenderBlock === 'left'
      ? `<g transform="translate(128, 128)"><circle r="11" fill="#ff3b4e" stroke="#fff" stroke-width="2"/><text y="4" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">DEF</text></g>`
      : '';

    let shotGraphic = '';
    if (shotResult) {
      const tx = xMap[shotResult.direction];
      const ty = shotResult.outcome === 'miss' ? 12 : shotResult.outcome === 'save' ? 74 : 52;
      const strokeCol = shotResult.outcome === 'goal' ? '#18c46a' : '#ff3b4e';
      const isTrivela = shotResult.roundId === 'trivela' && shotResult.actionId === 'trivela';
      const ctrlX = isTrivela ? 380 : 220;
      shotGraphic = `
        <path d="M 220 175 Q ${ctrlX} 115 ${tx} ${ty}" fill="none" stroke="${strokeCol}" stroke-width="3.5" stroke-dasharray="6 4"/>
        <circle cx="${tx}" cy="${ty}" r="8" fill="#fff" stroke="${strokeCol}" stroke-width="3"/>`;
    } else if (selectedDir) {
      const tx = xMap[selectedDir];
      shotGraphic = `
        <line x1="220" y1="175" x2="${tx}" y2="55" stroke="#1677ff" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.8"/>
        <circle cx="${tx}" cy="55" r="10" fill="none" stroke="#1677ff" stroke-width="2.5"/>`;
    }

    return `
      <svg viewBox="0 0 440 200" role="img" aria-label="Goal diagram for ${esc(r.title)}">
        <defs>
          <pattern id="firNet" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#ffffff22" stroke-width="1"/>
          </pattern>
        </defs>
        <!-- Pitch grass -->
        <rect x="0" y="105" width="440" height="95" fill="#093832"/>
        <rect x="60" y="105" width="320" height="80" fill="none" stroke="#ffffff40" stroke-width="2"/>
        <!-- Goal frame -->
        <rect x="70" y="24" width="300" height="82" fill="url(#firNet)" stroke="#fff" stroke-width="4"/>
        <!-- Target labels -->
        <text x="115" y="42" text-anchor="middle" fill="#9dbabd" font-size="11" font-weight="700">LEFT</text>
        <text x="220" y="42" text-anchor="middle" fill="#9dbabd" font-size="11" font-weight="700">CENTRE</text>
        <text x="325" y="42" text-anchor="middle" fill="#9dbabd" font-size="11" font-weight="700">RIGHT</text>
        <!-- Keeper indicator -->
        <g transform="translate(${kx}, 84)">
          <circle r="15" fill="#1677ff" stroke="#fff" stroke-width="2.5"/>
          <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">GK</text>
          ${!shotResult && leanOffset ? `<path d="M ${leanOffset > 0 ? 18 : -18} 0 L ${leanOffset > 0 ? 30 : -30} 0" stroke="#f5a623" stroke-width="3" marker-end="none"/>` : ''}
        </g>
        ${defBlock}
        ${shotGraphic}
        <!-- Fir #7 marker -->
        <g transform="translate(220, 175)">
          <circle r="13" fill="#0f766e" stroke="#fff" stroke-width="2"/>
          <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">7</text>
        </g>
      </svg>`;
  };

  const renderReportHtml = (matchObj, isHistoryDetail = false) => {
    const store = ST.getFirStore();
    const totalGoals = matchObj.totalGoals;
    const totalPts = matchObj.totalPoints;
    const rating =
      totalPts >= 820 ? 'Elite #7'
        : totalPts >= 640 ? 'Clinical'
          : totalPts >= 420 ? 'Sharp'
            : 'Developing';
    const bestRound = [...matchObj.rounds].sort((a, b) => b.points - a.points)[0];
    const misses = matchObj.rounds.filter(x => x.outcome !== 'goal');
    const perfectCount = matchObj.rounds.filter(x => x.timingGrade === 'PERFECT').length;
    const goodCount = matchObj.rounds.filter(x => x.timingGrade === 'GOOD').length;
    const avgAcc = Math.round(
      matchObj.rounds.reduce((sum, x) => sum + x.timingAccuracy, 0) / matchObj.rounds.length
    );

    const summaryText =
      totalGoals === 5
        ? 'Perfect five-for-five masterclass. Fir #7 punished every corner and kept total composure.'
        : totalGoals >= 3
          ? 'Strong centre-forward display. You read Mood’s positioning well and converted key chances.'
          : 'Mixed outing. Focus on reading the keeper’s starting clue and stopping inside the green zone.';

    return `
      <div class="fir-report-hero">
        <div>
          <div class="fir-kicker">${isHistoryDetail ? 'Saved Match Replay' : 'Full-Time Match Report'}</div>
          <h3>Fir #7 — ${rating}</h3>
          <p><small>${esc(matchObj.date)}</small></p>
        </div>
        <div class="fir-scoreboard">
          <div class="fir-stat"><b>${totalGoals} / 5</b><small>Goals</small></div>
          <div class="fir-stat"><b>${totalPts}</b><small>Points</small></div>
        </div>
      </div>

      <div class="fir-report-kpis">
        <div class="fir-stat"><b>${avgAcc}%</b><small>Avg Timing</small></div>
        <div class="fir-stat"><b>${perfectCount} / ${goodCount}</b><small>Perfect / Good</small></div>
        <div class="fir-stat"><b>${store.bestGoals} / 5</b><small>Best Goals</small></div>
        <div class="fir-stat"><b>${store.bestPoints}</b><small>Best Points</small></div>
      </div>

      <div class="panel">
        <h3>Performance summary</h3>
        <p>${summaryText}</p>
        <p><b>Best finish:</b> Round ${bestRound.roundNum} (${esc(bestRound.roundTitle)}) — ${esc(bestRound.actionName)} to ${bestRound.direction} (${bestRound.points} pts, ${bestRound.timingGrade}).</p>
        <p><b>Missed opportunities:</b> ${misses.length ? misses.map(m => `R${m.roundNum} ${esc(m.roundTitle)} (${m.outcome})`).join(', ') : 'None — 100% conversion!'}</p>
      </div>

      <h3>All five rounds</h3>
      <div class="fir-round-list">
        ${matchObj.rounds.map(x => `
          <div class="fir-round-row ${x.outcome}">
            <div>
              <b>R${x.roundNum}: ${esc(x.roundTitle)}</b>
              <br><small>${esc(x.actionName)} · Aim: ${x.direction} · Timing: ${x.timingGrade} (${x.timingAccuracy}%)</small>
            </div>
            <div>
              <b style="text-transform:uppercase">${x.outcome}</b> · ${x.points} pts
            </div>
          </div>`).join('')}
      </div>

      <div class="bar">
        ${isHistoryDetail
          ? `<button type="button" data-fir="close-view">← Back to history</button>`
          : `<button type="button" data-fir="restart">Play again</button><button type="button" data-fir="tab:history">View match history</button>`}
      </div>`;
  };

  const renderHistoryHtml = () => {
    const store = ST.getFirStore();
    if (viewingMatchId) {
      const m = store.history.find(x => x.matchId === viewingMatchId);
      if (m) return renderReportHtml(m, true);
    }
    return `
      <div class="fir-stage">
        <div class="fir-round-head">
          <h3>Saved Match History</h3>
          <small>${store.totalMatches} completed ${store.totalMatches === 1 ? 'match' : 'matches'}</small>
        </div>
        <div class="fir-report-kpis">
          <div class="fir-stat"><b>${store.bestGoals} / 5</b><small>Personal Best</small></div>
          <div class="fir-stat"><b>${store.bestPoints}</b><small>Top Score</small></div>
          <div class="fir-stat"><b>${store.totalGoals}</b><small>Career Goals</small></div>
        </div>
        ${store.history.length
          ? store.history.map(m => `
              <div class="fir-history-card">
                <div>
                  <b>${m.totalGoals} / 5 goals · ${m.totalPoints} pts</b>
                  <br><small>${esc(m.date)} · ${m.rounds.filter(x => x.outcome === 'goal').length} scored, ${m.rounds.filter(x => x.timingGrade === 'PERFECT').length} perfect</small>
                </div>
                <button type="button" data-fir="view:${esc(m.matchId)}">Inspect rounds</button>
              </div>`).join('')
          : '<p>No completed matches saved yet. Finish a 5-round challenge to save your first record.</p>'}
        ${store.history.length ? `<div class="bar"><button type="button" data-fir="clear-history">Clear history log</button></div>` : ''}
      </div>`;
  };

  const renderPlayHtml = () => {
    if (phase === 'report') {
      const matchObj = {
        matchId,
        date: new Date().toLocaleString(),
        totalGoals: results.filter(x => x.outcome === 'goal').length,
        totalPoints: results.reduce((a, x) => a + x.points, 0),
        rounds: results
      };
      return renderReportHtml(matchObj, false);
    }

    const r = ROUNDS[roundIdx];
    const currentResult = phase === 'result' ? results[results.length - 1] : null;
    const win = getWindow(r, selectedAction || r.actions[0].id);

    const pips = ROUNDS.map((rd, i) => {
      const res = results[i];
      const cls = res ? res.outcome : i === roundIdx ? 'active' : '';
      return `<div class="fir-pip ${cls}"><b>R${rd.num}</b><br>${res ? (res.outcome === 'goal' ? 'GOAL' : res.outcome.toUpperCase()) : rd.id.split('-')[0]}</div>`;
    }).join('');

    return `
      <div class="fir-progress">${pips}</div>
      <div class="fir-stage">
        <div class="fir-round-head">
          <h3>Round ${r.num} of 5: ${esc(r.title)}</h3>
          <span class="fir-diff ${r.diffClass}">${esc(r.diffLabel)} · ${r.speed.toFixed(1)}x</span>
        </div>
        <p class="fir-scenario">${esc(r.scenario)}</p>
        <div class="fir-clue-box"><b>Goalkeeper clue:</b> ${esc(r.keeperClue)}</div>

        <div class="fir-pitch-box" id="fir-pitch-box">${renderGoalSvg(r, currentResult)}</div>

        ${phase === 'choose' || phase === 'timing' ? `
          <div class="fir-step">
            <div class="fir-step-label">1. Choose attacking action</div>
            <div class="fir-actions">
              ${r.actions.map(a => `
                <button type="button" class="fir-action-btn ${selectedAction === a.id ? 'selected' : ''}" data-fir="act:${a.id}" ${phase === 'timing' ? 'disabled' : ''}>
                  <strong>${esc(a.name)}</strong>
                  <small>${esc(a.desc)}</small>
                </button>`).join('')}
            </div>
          </div>

          <div class="fir-step">
            <div class="fir-step-label">2. Choose shot placement</div>
            <div class="fir-dirs">
              ${['left', 'centre', 'right'].map(d => `
                <button type="button" class="fir-dir-btn ${selectedDir === d ? 'selected' : ''}" data-fir="dir:${d}" ${phase === 'timing' ? 'disabled' : ''}>
                  ${d.toUpperCase()}
                </button>`).join('')}
            </div>
          </div>
        ` : ''}

        ${phase === 'choose' ? `
          <div class="fir-shoot-row">
            <button type="button" class="fir-shoot-btn" data-fir="lock" ${(!selectedAction || !selectedDir) ? 'disabled' : ''}>
              ${(!selectedAction || !selectedDir) ? 'Select action & direction' : 'Lock in & time shot →'}
            </button>
            <button type="button" data-fir="restart">Reset match</button>
          </div>
        ` : ''}

        ${phase === 'timing' ? `
          <div class="fir-step">
            <div class="fir-step-label">3. Stop the marker in the green zone (or press Space)</div>
            <div class="fir-meter-wrap">
              <div class="fir-meter">
                <div class="fir-zone-amber" style="left:${win.amberStart}%;width:${win.amberEnd - win.amberStart}%"></div>
                <div class="fir-zone-green" style="left:${win.greenStart}%;width:${win.greenEnd - win.greenStart}%"></div>
                <div class="fir-zone-sweet" style="left:${win.sweetStart}%;width:${win.sweetEnd - win.sweetStart}%"></div>
                <div class="fir-marker" id="fir-marker" style="left:${markerPos}%"></div>
              </div>
              <div class="fir-meter-legend">
                <span>Too early</span>
                <span>Green zone (${Math.round(win.greenStart)}–${Math.round(win.greenEnd)}%)</span>
                <span>Too late</span>
              </div>
            </div>
            <div class="fir-shoot-row">
              <button type="button" class="fir-shoot-btn" data-fir="shoot">SHOOT!</button>
            </div>
          </div>
        ` : ''}

        ${phase === 'result' && currentResult ? `
          <div class="fir-result ${currentResult.outcome}" role="status">
            <div class="fir-result-banner">
              <h4>${currentResult.outcome === 'goal' ? '⚽ GOAL!' : currentResult.outcome === 'save' ? '🧤 SAVED' : '✖ OFF TARGET'}</h4>
              <span class="fir-pts-pill">+${currentResult.points} pts</span>
            </div>
            <p class="fir-commentary">${esc(currentResult.commentary)}</p>
            <div class="fir-details-grid">
              <div class="fir-detail"><span>Action</span><b>${esc(currentResult.actionName)}</b></div>
              <div class="fir-detail"><span>Placement</span><b>${currentResult.direction.toUpperCase()}</b></div>
              <div class="fir-detail"><span>Timing</span><b>${currentResult.timingGrade} (${currentResult.timingAccuracy}%)</b></div>
              <div class="fir-detail"><span>Keeper Reaction</span><b>${esc(currentResult.keeperReaction)}</b></div>
            </div>
            <p class="fir-feedback"><b>Accuracy feedback:</b> ${esc(currentResult.accuracyFeedback)}</p>
            <div class="bar">
              <button type="button" data-fir="next">${roundIdx < 4 ? 'Next round →' : 'View full-time report →'}</button>
            </div>
          </div>
        ` : ''}
      </div>`;
  };

  const renderFirPage = () => {
    const store = ST.getFirStore();
    const curGoals = results.filter(x => x.outcome === 'goal').length;
    const curPts = results.reduce((a, x) => a + x.points, 0);
    return `
      <div class="fir-wrap">
        <div class="fir-header">
          <div class="fir-title-row">
            <img class="fir-avatar" src="img/p-fir-2.jpg" alt="Fir number 7">
            <div>
              <div class="fir-kicker">Number 7 · Centre Forward</div>
              <h2 style="margin:0">Fir Finishing</h2>
            </div>
          </div>
          <div class="fir-scoreboard">
            <div class="fir-stat"><b>${curGoals} / ${results.length}</b><small>Goals</small></div>
            <div class="fir-stat"><b>${curPts}</b><small>Points</small></div>
            <div class="fir-stat"><b>${store.bestGoals} / 5</b><small>Best</small></div>
          </div>
        </div>

        <div class="fir-tabs">
          <button type="button" class="${tab === 'play' ? 'on' : ''}" data-fir="tab:play">5-Round Challenge</button>
          <button type="button" class="${tab === 'history' ? 'on' : ''}" data-fir="tab:history">History & Replays (${store.history.length})</button>
        </div>

        ${tab === 'play' ? renderPlayHtml() : renderHistoryHtml()}
      </div>`;
  };

  // Register route in core pages
  S.pages.fir = () => {
    if (!matchId) newMatch();
    return renderFirPage();
  };

  const refreshFir = () => {
    if (S.getRoute() === 'fir') {
      const y = scrollY;
      app.innerHTML = renderFirPage();
      if (phase === 'timing') startMarker();
      scrollTo(0, y);
    }
  };

  app.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-fir]');
    if (!btn) return;
    const [cmd, val] = btn.dataset.fir.split(':');

    if (cmd === 'tab') {
      stopTimer();
      tab = val;
      viewingMatchId = null;
      refreshFir();
    } else if (cmd === 'act' && phase === 'choose') {
      selectedAction = val;
      refreshFir();
    } else if (cmd === 'dir' && phase === 'choose') {
      selectedDir = val;
      refreshFir();
    } else if (cmd === 'lock' && phase === 'choose' && selectedAction && selectedDir) {
      phase = 'timing';
      refreshFir();
    } else if (cmd === 'shoot' && phase === 'timing') {
      stopTimer();
      const res = evaluateShot(ROUNDS[roundIdx], selectedAction, selectedDir, markerPos);
      results.push(res);
      phase = 'result';
      refreshFir();
    } else if (cmd === 'next' && phase === 'result') {
      if (roundIdx < ROUNDS.length - 1) {
        roundIdx++;
        selectedAction = null;
        selectedDir = null;
        phase = 'choose';
      } else {
        phase = 'report';
        if (!savedThisMatch && results.length === 5) {
          savedThisMatch = true;
          ST.saveFirMatch({
            matchId,
            date: new Date().toLocaleString(),
            totalGoals: results.filter(x => x.outcome === 'goal').length,
            totalPoints: results.reduce((a, x) => a + x.points, 0),
            rounds: results
          });
        }
      }
      refreshFir();
    } else if (cmd === 'restart') {
      newMatch();
      tab = 'play';
      refreshFir();
    } else if (cmd === 'view') {
      viewingMatchId = val;
      refreshFir();
    } else if (cmd === 'close-view') {
      viewingMatchId = null;
      refreshFir();
    } else if (cmd === 'clear-history') {
      if (confirm('Clear saved match history log? Personal bests will be kept.')) {
        ST.resetFirHistory();
        viewingMatchId = null;
        refreshFir();
      }
    }
  });

  // Keyboard support (Space / Enter to shoot during timing phase)
  addEventListener('keydown', ev => {
    if (S.getRoute() === 'fir' && tab === 'play' && phase === 'timing' && (ev.code === 'Space' || ev.code === 'Enter')) {
      ev.preventDefault();
      const shootBtn = app.querySelector('[data-fir="shoot"]');
      if (shootBtn) shootBtn.click();
    }
  });

  S.onCleanup(h => {
    if (h !== 'fir') stopTimer();
  });
})();
