/* Sheno FC — Core Club, Kit, Player, Media & Content Data (Preserved from Original Source) */
window.SHENO_DATA = (() => {
  const P = {
    Kik: [9, 'Attacker / winger'],
    Mood: [1, 'Goalkeeper'],
    Fir: [7, 'Center forward']
  };

  const makeKit = (id, name, player, colors, desc, hidden, noimg) => ({
    id,
    name,
    player,
    number: P[player][0],
    colors,
    desc,
    hidden: !!hidden,
    front: noimg ? '' : `img/${id}-f.jpg`,
    back: noimg ? '' : `img/${id}-b.jpg`
  });

  // Exact original 16-kit catalogue
  const baseKits = [
    makeKit('purple', 'Midnight Purple', 'Kik', 'Deep purple, electric blue, white', 'Attacker kit with sharp wing graphics down both sides.'),
    makeKit('teal', 'Teal Street', 'Kik', 'Deep teal, black, electric blue', 'Black side panels and electric blue trim.'),
    makeKit('kik-carbon', 'Carbon Edge', 'Kik', 'Charcoal, black, electric blue', 'Carbon texture with lightning side panels.'),
    makeKit('kik-white', 'Frost Blade', 'Kik', 'White, black, electric blue', 'Diagonal speed lines and blade side graphics.'),
    makeKit('kik-grey', 'Steel Velocity', 'Kik', 'Slate grey, black, electric blue', 'Double blue chevron and black sleeves.'),
    makeKit('crimson', 'Crimson Keeper', 'Mood', 'Deep crimson, black, white', 'Longer sleeves, black collar and padded elbows.'),
    makeKit('ice', 'Ice Grey', 'Mood', 'Ice grey, black, electric blue', 'Clean goalkeeper kit with slim side panels.'),
    makeKit('fir-blue', 'Royal Cobalt', 'Fir', 'Cobalt blue, black, white', 'Bold black sash over a geometric pattern.'),
    makeKit('fir-burgundy', 'Deep Burgundy', 'Fir', 'Burgundy, black, electric blue', 'Black sleeves and an arrow pattern.'),
    makeKit('fir-sky', 'Glacier', 'Fir', 'Silver blue, black', 'Pale pinstripes with dark trim.'),
    makeKit('obsidian-cyan', 'Obsidian Cyan', 'Kik', 'Black, electric blue, white', 'Black shirt with a blue dotted shade and white stripes on the shoulders.'),
    makeKit('deep-plum', 'Deep Plum', 'Kik', 'Deep plum, black, electric blue', 'Plum shirt with diagonal texture and black sleeves.'),
    makeKit('arctic-wall', 'Arctic Wall', 'Mood', 'White, black, electric blue', 'Long-sleeve goalkeeper shirt with a hexagon pattern and padded black sleeves.'),
    makeKit('midnight-forest', 'Midnight Forest', 'Mood', 'Forest green, black, electric blue', 'Long-sleeve goalkeeper shirt with a dark green pattern and black sleeves.'),
    makeKit('solar-sand', 'Solar Sand', 'Fir', 'Sand, black, electric blue', 'Sand shirt with black raglan sleeves and blue trim.'),
    makeKit('electric-indigo', 'Electric Indigo', 'Fir', 'Indigo, electric blue, white', 'Indigo shirt with lightning zig-zag graphics and white trim.')
  ];

  // Extended hex lookup for all 16 kits
  const hex = {
    purple: '#4c1d95',
    teal: '#0f766e',
    charcoal: '#36393f',
    navy: '#0b1f4d',
    white: '#ffffff',
    black: '#000000',
    slate: '#64748b',
    grey: '#8b949e',
    crimson: '#8f1024',
    ice: '#cfd8dc',
    cobalt: '#1d4ed8',
    burgundy: '#6d1231',
    ivory: '#f4efdc',
    silver: '#b8c7d9',
    blue: '#1677ff',
    plum: '#5b2149',
    forest: '#14532d',
    green: '#166534',
    sand: '#d6c198',
    indigo: '#3730a3',
    cyan: '#0ea5e9'
  };

  // Player bios & profiles
  const playerInfo = {
    Kik: [
      'Flair and close control',
      'Elastico, step overs, heel flick, nutmeg',
      'Takes on his marker, creates chances and keeps the crowd watching.',
      'Use the move, then look up for the pass.'
    ],
    Mood: [
      'Diving and multi-save sequences',
      'Full-stretch dive',
      'Keeps goal, organizes the defence and starts attacks with a throw or pass.',
      'Stay on your toes and set your feet before the shot.'
    ],
    Fir: [
      'Finishing and pressing',
      'Near-post finish',
      'Leads the line, tests the defence and finishes chances.',
      'Look at the keeper once, then commit to a corner.'
    ]
  };

  // Position-specific training plan (9 drills)
  const plan = {
    Kik: [
      ['Cone weave', '6 cones, 5 runs', 'Small touches, head up after the last cone.'],
      ['One against one', '8 attempts', "Attack the defender's front foot."],
      ['Trivelas', '10 each side', 'Strike with the outside of the foot, ankle firm.']
    ],
    Mood: [
      ['Set position and side steps', '4 sets of 30s', 'Knees bent, weight forward.'],
      ['Low and high catches', '20 of each', 'Get your body behind the ball.'],
      ['Diving on a soft surface', '5 each side', 'Land on your side, never on your elbow.']
    ],
    Fir: [
      ['First touch and shot', '10 each foot', 'Push the ball out of your feet.'],
      ['Back to goal turns', '8 each side', 'Check your shoulder before the pass arrives.'],
      ['Near and far post runs', '10 runs', 'Start late and arrive fast.']
    ]
  };

  // Defend vs Kik & Skill Guide moves
  const moves = [
    {
      n: 'Elastico',
      c: 'Stay patient',
      h: 'Kik pushes the ball outward with the outside of his foot.',
      w: 'Kik just did an elastico on you.',
      t: 'The ball goes out, then snaps back inside. Do not jump at the first touch.'
    },
    {
      n: 'Nutmeg',
      c: 'Close your legs',
      h: 'Kik looks down at the gap between your feet.',
      w: 'Kik nutmegged you.',
      t: 'He plays the ball between your legs. Keep your feet closer and stay side on.'
    },
    {
      n: 'Heel flick',
      c: 'Drop back',
      h: 'Kik steps past the ball and lines up his heel.',
      w: 'Kik just did a heel flick on you.',
      t: 'He uses his heel to send the ball past you. Give yourself space to turn.'
    },
    {
      n: 'Step overs',
      c: 'Watch the ball',
      h: 'Kik starts circling his feet around the ball.',
      w: 'Kik broke your ankles with step overs.',
      t: 'His feet fake a direction. Move only when the ball moves.'
    }
  ];

  const scenes = {
    Elastico: {
      ok: [2383, 'You stayed low and square. Kik had no side to go to.'],
      no: [2383, 'Outside touch, inside snap. Kik cut across you and went.']
    },
    Nutmeg: {
      ok: [2389, 'You got tight with your legs closed and smothered the ball.'],
      no: [2386, 'Legs open for one second. The ball went straight through.']
    },
    'Heel flick': {
      ok: [2387, 'You dropped back and stayed with the ball in the air.'],
      no: [2385, 'Kik just did a heel flick on you.']
    },
    'Step overs': {
      ok: [2382, 'You waited off him and watched the ball. No bite.'],
      no: [2382, 'You followed his feet. Kik stepped over and left you.']
    }
  };

  const clips = { Elastico: 'nutmeg', 'Step overs': 'steps' };

  const skillMoments = {
    nutmeg: [
      'Set up: face your defender with the ball close to your leading foot.',
      'Push: take the ball out with the outside of the foot so he shifts his weight.',
      'Snap: turn the ankle over and bring it back the other way.',
      'Go: get your body between him and the ball, then accelerate.'
    ],
    steps: [
      'Approach: run at him with small touches and a low body.',
      'Circle: swing your foot around the front of the ball without touching it.',
      'Sell it: drop your shoulder so he leans the wrong way.',
      'Exit: push the ball the other way with your other foot and burst past.'
    ],
    bike: [
      'Lift: get the ball up in front of you and watch it.',
      'Strike: lean back, swing one leg up, then whip the kicking leg over.',
      'Land: bring your hands down and land on your side and back.',
      'Reset: get up and follow the ball.'
    ]
  };

  const skillHow = {
    Elastico: [
      'Keep the ball by your stronger foot.',
      'Push out with the outside of the foot.',
      'Roll the ankle over the ball.',
      'Snap inside and accelerate.'
    ],
    Nutmeg: [
      'Wait for his legs to open.',
      'Aim a short pass through the gap.',
      'Run around the other side.'
    ],
    'Heel flick': [
      'Let the ball come level with your back foot.',
      'Flick it with your heel.',
      'Turn and follow it.'
    ],
    'Step overs': [
      'Stay low.',
      'Circle one foot around the ball.',
      'Drop your shoulder.',
      'Take it away with the other foot.'
    ]
  };

  const skillTips = {
    Elastico: 'Practise slowly first. The second touch must be quicker than the first.',
    Nutmeg: 'Keep the pass short and firm, and decide before he closes his legs.',
    'Heel flick': 'Keep your eyes on the ball until your heel meets it.',
    'Step overs': 'Two clean step overs beat five rushed ones.'
  };

  const quiz = [
    ['What number does Kik wear?', ['7', '9', '1'], 1],
    ['Who keeps goal?', ['Mood', 'Fir', 'Kik'], 0],
    ['Where does Fir play?', ['In goal', 'Left back', 'Centre forward'], 2],
    ['Which move goes between the legs?', ['Nutmeg', 'Trivela', 'Volley'], 0],
    ['A trivela uses which part of the foot?', ['The heel', 'The outside', 'The sole'], 1]
  ];

  const warm = [
    ['Light jog', 60, 'Easy pace. Nose breathing.'],
    ['Leg swings', 40, '10 forward and 10 sideways on each leg.'],
    ['Hip openers', 40, 'Lift the knee and circle it outward.'],
    ['Side shuffles', 40, 'Stay low, do not cross your feet.'],
    ['Ball touches', 60, 'Quick toe taps, then inside to inside.'],
    ['Short sprints', 30, '3 sprints of 10 metres.']
  ];

  const reel = [
    ['nutmeg', 'Elastico', 'Kik takes the ball past his marker up close.'],
    ['steps', 'Step overs', 'Quick feet around the ball before he goes.'],
    ['bike', 'Flick up and bicycle kick', 'The ball goes up and Kik strikes it overhead.'],
    ['elastico', 'Dribble and go', 'Kik drives past and leaves space behind him.']
  ];

  const ideas = {
    Kik: [
      'Five elasticos, five defenders: keep count on screen.',
      'Kik attacks Mood one against one: best of five.',
      'Slow-motion nutmeg with a "did you see it" hook.',
      'Weak foot only challenge for 60 seconds.',
      'Recreate your best move in three camera angles.'
    ],
    Mood: [
      'Multi-save run: how many in 20 seconds?',
      'Blind reaction saves on a countdown call.',
      "Mood ranks Kik's shots from 1 to 10.",
      'Top-corner challenge: viewers guess save or goal.',
      'Keeper for a day: what Mood looks for before a shot.'
    ],
    Fir: [
      'Ten finishes, four corners: call the corner first.',
      'Fir against the clock: turn and shoot.',
      "First-time finishes from Kik's passes.",
      'Trivela finishing challenge.',
      'Fir tries goalkeeping: three shots from Kik.'
    ]
  };

  const duels = [
    ['Kik', 'Mood', 'Penalty duel', 'Five penalties. Kik shoots, Mood saves. Three goals wins it for Kik.'],
    ['Fir', 'Mood', 'Finishing test', 'Five shots on the turn. Three goals wins it for Fir.'],
    ['Kik', 'Fir', 'Skill battle', 'One minute each. The cleanest skills win.'],
    ['Mood', 'Kik', 'Role reversal', 'Mood attacks and Kik keeps goal. First to three.'],
    ['Fir', 'Kik', 'Crossbar challenge', 'Five tries each. Most hits wins.'],
    ['Mood', 'Fir', 'Keepy-uppy', 'Longest run of touches wins.']
  ];

  const tasks = [
    'Land 3 elasticos in a row',
    'Keep the ball up 20 times',
    'Save 5 shots in a row',
    'Score into both bottom corners',
    'Film one new video'
  ];

  // Viral video records from TikTok @kik_mood75
  const viralVideos = [
    ['Mood', 'The first save', 168810, 12357, '7718480183656795410'],
    ['Mood', '5 saves by Mood', 111264, 4498, '7719938408751189255'],
    ['Kik', 'Kik as a goalkeeper', 27712, 1120, '7722248086189247752'],
    ['Kik Mood', 'Kik and Mood dives', 19730, 776, '7719024296072350977'],
    ['Kik Mood', "Kik's elastico nutmeg on Mood", 10743, 199, '7718576880399437064']
  ];

  // Exact original lookbook player-to-kit mappings
  const lookbook = {
    Kik: [
      ['Sky Wave', 'img/p-kik-sky.jpg', '#7cc4ff'],
      ['Midnight Purple', 'img/p-kik-purple2.jpg', '#6d4bd8'],
      ['Frost Blade', 'img/p-kik-0.jpg', '#dfe8f5'],
      ['Deep Plum', 'img/p-kik-3.jpg', '#a3284e'],
      ['Obsidian Cyan', 'img/p-kik-4.jpg', '#1fa8e0'],
      ['Teal Street', 'img/p-kik-5.jpg', '#14b8a6'],
      ['Steel Velocity', 'img/p-kik-6.jpg', '#9aa8b5'],
      ['Carbon Edge', 'img/p-kik-7.jpg', '#1677ff']
    ],
    Mood: [
      ['Crimson Keeper', 'img/p-mood-0.jpg', '#e0233f'],
      ['Ice Grey', 'img/p-mood-1.jpg', '#cfdbe6'],
      ['Midnight Forest', 'img/p-mood-2.jpg', '#2f9e6b'],
      ['Arctic Wall', 'img/p-mood-3.jpg', '#ffffff']
    ],
    Fir: [
      ['Solar Sand', 'img/p-fir-0.jpg', '#e3c489'],
      ['Electric Indigo', 'img/p-fir-1.jpg', '#6a5cff'],
      ['Royal Cobalt', 'img/p-fir-2.jpg', '#2f6bff'],
      ['Glacier', 'img/p-fir-3.jpg', '#bfe3ff'],
      ['Deep Burgundy', 'img/p-fir-4.jpg', '#b0203a']
    ]
  };

  // Media Vault assets (Fixed: replaced missing fir-cream-f.jpg & fir-fade-f.jpg with real existing Fir kits)
  const vaultAssets = [
    ['img/c-nutmeg.mp4', 'Kik', 'Elastico', 'clip'],
    ['img/c-steps.mp4', 'Kik', 'Step overs', 'clip'],
    ['img/c-bike.mp4', 'Kik', 'Bicycle kick', 'clip'],
    ['img/c-elastico.mp4', 'Kik', 'Dribble', 'clip'],
    ['img/r2383.jpg', 'Kik', 'Elastico', 'still'],
    ['img/r2389.jpg', 'Kik', 'Nutmeg', 'still'],
    ['img/r2386.jpg', 'Kik', 'Nutmeg', 'still'],
    ['img/r2387.jpg', 'Kik', 'Heel flick', 'still'],
    ['img/r2385.jpg', 'Kik', 'Heel flick', 'still'],
    ['img/r2382.jpg', 'Kik', 'Step overs', 'still'],
    ['img/r2384.jpg', 'Kik', 'Action still', 'still'],
    ['img/r2388.jpg', 'Kik', 'Action still', 'still'],
    ...[0, 1, 2, 3, 4, 5].map(i => [`img/dive${i}.png`, 'Mood', 'Dive', 'still']),
    ['img/fir-blue-f.jpg', 'Fir', 'Kit photo', 'still'],
    ['img/fir-burgundy-f.jpg', 'Fir', 'Kit photo', 'still'],
    ['img/fir-sky-f.jpg', 'Fir', 'Kit photo', 'still'],
    ['img/solar-sand-f.jpg', 'Fir', 'Kit photo', 'still'],
    ['img/electric-indigo-f.jpg', 'Fir', 'Kit photo', 'still']
  ];

  const fantasyTeams = [
    {
      id: 1,
      name: 'Teal Phantoms',
      cap: 'Kik',
      pos: 'Left wing',
      kit: 'teal',
      spot: [20, 28],
      acts: [['Take-on won', 2], ['Key pass', 2], ['Shot on target', 2], ['Clean sheet', 2]]
    },
    {
      id: 2,
      name: 'Crimson Wall',
      cap: 'Mood',
      pos: 'Goalkeeper',
      kit: 'crimson',
      spot: [50, 88],
      acts: [['Save', 2], ['Penalty save', 5], ['Clean sheet', 5], ['Accurate long throw or pass', 1], ['Goal conceded', -1]]
    },
    {
      id: 3,
      name: 'Sky Strikers',
      cap: 'Fir',
      pos: 'Striker',
      kit: 'fir-sky',
      spot: [50, 18],
      acts: [['Shot on target', 2], ['Key pass', 2], ['Ball won by pressing', 2], ['Hat-trick bonus', 3], ['Clean sheet', 2]]
    }
  ];

  const fantasyCommonActs = [
    ['Goal', 6],
    ['Assist', 4],
    ['Tackle or interception', 2],
    ['Skill move', 1],
    ['Yellow card', -1],
    ['Red card', -3],
    ['Own goal', -3],
    ['Missed penalty', -3]
  ];

  return {
    P,
    baseKits,
    hex,
    playerInfo,
    plan,
    moves,
    scenes,
    clips,
    skillMoments,
    skillHow,
    skillTips,
    quiz,
    warm,
    reel,
    ideas,
    duels,
    tasks,
    viralVideos,
    lookbook,
    vaultAssets,
    fantasyTeams,
    fantasyCommonActs
  };
})();
