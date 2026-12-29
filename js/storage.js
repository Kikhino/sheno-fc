/* Sheno FC — Safe LocalStorage & Versioned Fir #7 Persistence Layer */
window.SHENO_STORAGE = (() => {
  const safeGet = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  };

  const safeSet = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };

  const best = (key, value) => {
    let cur = 0;
    try {
      cur = +localStorage.getItem(key) || 0;
      if (typeof value === 'number' && value > cur) {
        localStorage.setItem(key, String(value));
        cur = value;
      }
    } catch {}
    return cur;
  };

  const getNum = (key) => {
    try {
      return +localStorage.getItem(key) || 0;
    } catch {
      return 0;
    }
  };

  // Studio / Career extended state (key 'sx' — matches original)
  const getSX = () => {
    const x = safeGet('sx', {});
    x.stats = x.stats || {};
    x.done = x.done || {};
    x.ideas = x.ideas || [];
    x.kits = x.kits || [];
    x.rec = x.rec || {};
    return x;
  };

  const saveSX = (x) => safeSet('sx', x);

  // Extras state (key 'sn' — matches original)
  const getSN = () => {
    return Object.assign(
      {
        log: {},
        lists: [],
        shots: [],
        miles: [],
        angles: {},
        clips: [],
        boards: {},
        board: '1v1',
        rules: '',
        news: ''
      },
      safeGet('sn', {})
    );
  };

  const saveSN = (n) => safeSet('sn', n);

  // Versioned Fir #7 match store (prevents duplicate recording & preserves full round history)
  const FIR_KEY = 'sheno_fir7_v1';

  const getFirStore = () => {
    const d = safeGet(FIR_KEY, null);
    if (d && d.version === 1 && Array.isArray(d.history)) {
      return d;
    }
    // Migrate legacy 'fir' best goal count seamlessly if present
    const legacyBest = getNum('fir');
    return {
      version: 1,
      bestGoals: legacyBest,
      bestPoints: 0,
      totalMatches: 0,
      totalGoals: 0,
      history: []
    };
  };

  const saveFirMatch = (matchRecord) => {
    const store = getFirStore();
    if (!matchRecord || !matchRecord.matchId) return store;
    // Prevent duplicate recording of the same completed match
    if (store.history.some(m => m.matchId === matchRecord.matchId)) {
      return store;
    }
    store.history.unshift(matchRecord);
    if (store.history.length > 25) {
      store.history = store.history.slice(0, 25);
    }
    store.totalMatches += 1;
    store.totalGoals += matchRecord.totalGoals;
    if (matchRecord.totalGoals > store.bestGoals) {
      store.bestGoals = matchRecord.totalGoals;
    }
    if (matchRecord.totalPoints > store.bestPoints) {
      store.bestPoints = matchRecord.totalPoints;
    }
    safeSet(FIR_KEY, store);

    // Keep legacy 'fir' best and 'sx.rec.firPoints' synced for Career & Trophy Room
    best('fir', matchRecord.totalGoals);
    const sx = getSX();
    sx.rec.firPoints = Math.max(sx.rec.firPoints || 0, matchRecord.totalPoints);
    sx.stats.Fir = sx.stats.Fir || {};
    sx.stats.Fir.goals = (sx.stats.Fir.goals || 0) + matchRecord.totalGoals;
    saveSX(sx);

    return store;
  };

  const resetFirHistory = () => {
    const store = getFirStore();
    const fresh = {
      version: 1,
      bestGoals: store.bestGoals,
      bestPoints: store.bestPoints,
      totalMatches: 0,
      totalGoals: 0,
      history: []
    };
    safeSet(FIR_KEY, fresh);
    return fresh;
  };

  return {
    safeGet,
    safeSet,
    best,
    getNum,
    getSX,
    saveSX,
    getSN,
    saveSN,
    getFirStore,
    saveFirMatch,
    resetFirHistory
  };
})();
