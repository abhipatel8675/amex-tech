/* Fairpour — game UI. Depends on solver.js (window.FP) and levels.js (window.LEVELS). */
(function () {
  'use strict';
  const FP = window.FP, LEVELS = window.LEVELS, EXTRAS = window.FairPourExtras;
  const CHAPTERS = window.CHAPTERS || [{ id: 1, name: 'Levels', from: 1, to: LEVELS.length }];
  const COLORS = ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#0072B2', '#D55E00', '#CC79A7', '#8E5CC9', '#B9BDC4', '#8C5A2B'];
  const NAMES = ['orange', 'sky blue', 'green', 'yellow', 'blue', 'red', 'pink', 'purple', 'silver', 'brown'];
  const KEY = 'fairpour.v1';
  const POUR_MS = 660;

  // ---------- persistence ----------
  const defaults = { unlocked: 1, campaignDone: false, stars: {}, best: {}, settings: { symbols: true, sound: true, ocean: false, confirmRestart: true, haptics: true, reducedMotion: false, showCompanion: true }, companion: 'otter', glass: 'clear', tutorialDone: false, inProgress: null, parkedBoards: [], extras: { daily: {}, challenges: {} } };
  let save = load();
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); return s ? Object.assign({}, defaults, s, { settings: Object.assign({}, defaults.settings, s.settings) }) : JSON.parse(JSON.stringify(defaults)); }
    catch (e) { return JSON.parse(JSON.stringify(defaults)); }
  }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* storage full/blocked: game still playable */ } }

  // ---------- state ----------
  let pendingFinish = null, bonus = null;
  let level = null, tubes = null, caps = null, history = [], redoMoves = [], selected = -1, busy = false, won = false, tutStep = 0;
  const $ = id => document.getElementById(id);
  const board = $('board');

  const COMPANIONS = [
    { id: 'otter', name: 'Otter', milestone: 0 },
    { id: 'panda', name: 'Red panda', milestone: 50 },
    { id: 'robot', name: 'Robot', milestone: 150 },
    { id: 'axolotl', name: 'Axolotl', milestone: 25, poses: true },
    { id: 'hermit', name: 'Hermit crab', milestone: 75, poses: true },
    { id: 'lighthouse', name: 'Lighthouse sprite', milestone: 125, poses: true }
  ];
  const GLASS = [
    { id: 'clear', name: 'Sea glass', milestone: 0 },
    { id: 'amber', name: 'Amber glass', milestone: 10 },
    { id: 'pearl', name: 'Pearl glass', milestone: 100 },
    { id: 'moon', name: 'Moon glass', goal: '3 daily puzzles', unlock: () => clearedCount(save.extras.daily) >= 3 },
    { id: 'coral', name: 'Coral glass', goal: '4 challenges', unlock: () => clearedCount(save.extras.challenges) >= 4 }
  ];
  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = () => save.settings.reducedMotion || systemMotion.matches;
  const earned = item => item.unlock ? item.unlock() : item.milestone < save.unlocked;

  function syncAppearance() {
    const companion = COMPANIONS.find(item => item.id === save.companion && earned(item)) || COMPANIONS[0];
    const glass = GLASS.find(item => item.id === save.glass && earned(item)) || GLASS[0];
    document.body.classList.toggle('reduce-motion', reducedMotion());
    document.body.dataset.glass = glass.id;
    $('companionStage').hidden = !save.settings.showCompanion;
    $('companionName').textContent = companion.name;
    $('companionStage').setAttribute('aria-label', 'Ask ' + companion.name + ' for a hint');
    $('winCompanion').hidden = !save.settings.showCompanion;
    for (const id of ['companionSprite', 'companionBadge', 'winCompanion']) {
      const sprite = $(id);
      rest(sprite);
      sprite.dataset.companion = companion.id;
      sprite.classList.toggle('companion-poses', !!companion.poses);
    }
  }
  systemMotion.addEventListener('change', () => {
    syncAppearance();
    if (reducedMotion()) $('chapterTitle').getAnimations().forEach(animation => animation.cancel());
  });

  const reactions = new WeakMap();
  function rest(sprite) {
    const animation = reactions.get(sprite);
    if (animation) animation.cancel();
    reactions.delete(sprite);
    delete sprite.dataset.reaction;
    delete sprite.dataset.direction;
  }

  function react(event, target = null, sprite = $('companionSprite')) {
    if (!save.settings.showCompanion || reducedMotion() || !sprite.animate) return;
    rest(sprite);
    sprite.dataset.reaction = event;
    if (target !== null) {
      const bottle = tubeNode(target).getBoundingClientRect();
      const actor = sprite.getBoundingClientRect();
      sprite.dataset.direction = bottle.left + bottle.width / 2 < actor.left + actor.width / 2 ? 'left' : 'right';
    }
    const celebrate = event === 'win';
    const actor = sprite.dataset.companion;
    const lift = celebrate ? -11 : event === 'bottle' ? -6 : -3;
    const turn = { otter: -8, panda: 12, robot: 0, axolotl: -21, hermit: 15, lighthouse: 0 }[actor];
    const twirl = celebrate && actor === 'axolotl';
    const step = celebrate && actor === 'hermit' ? 6 : 0;
    const action = sprite.animate([
      { transform: 'translate(0, 0) rotate(0)' },
      { offset: .34, transform: 'translate(' + step + 'px, ' + lift + 'px) rotate(' + (twirl ? -125 : turn) + 'deg) scale(1.1)' },
      { offset: .67, transform: 'translate(' + -step + 'px, -2px) rotate(' + (twirl ? -290 : turn / -2) + 'deg)' },
      { transform: 'translate(0, 0) rotate(' + (twirl ? -360 : 0) + 'deg)' }
    ], { duration: celebrate ? 720 : event === 'tap-hint' ? 560 : 440, easing: 'ease-out' });
    reactions.set(sprite, action);
    action.onfinish = () => {
      if (reactions.get(sprite) === action) rest(sprite);
    };
  }

  function renderChoices(container, items, key) {
    $(container).replaceChildren(...items.map(item => {
      const button = document.createElement('button');
      button.className = 'reward-choice';
      button.disabled = !earned(item);
      button.setAttribute('aria-pressed', String(save[key] === item.id));
      const art = document.createElement('span');
      art.className = key === 'companion' ? 'companion-sprite' : 'glass-swatch';
      art.dataset[key] = item.id;
      if (item.poses) art.classList.add('companion-poses');
      art.setAttribute('aria-hidden', 'true');
      const label = document.createElement('strong');
      label.textContent = item.name;
      const state = document.createElement('small');
      state.textContent = button.disabled ? item.goal || 'Beat level ' + item.milestone : save[key] === item.id ? 'Selected' : 'Unlocked';
      button.append(art, label, state);
      button.onclick = () => {
        save[key] = item.id;
        persist();
        syncAppearance();
        renderChoices(container, items, key);
        $(container).querySelector('[aria-pressed="true"]').focus();
      };
      return button;
    }));
  }

  function vibrate(duration) {
    if (save.settings.haptics && navigator.vibrate) navigator.vibrate(duration);
  }

  // ---------- sound ----------
  let ac = null, oceanBuffer = null, oceanLoop = null;
  function soundContext() {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }
  function oceanSample(context) {
    const seconds = 10;
    const buffer = context.createBuffer(1, seconds * context.sampleRate, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let foam = 0, surge = 0;
    for (let i = 0; i < samples.length; i++) {
      const phase = i * 2 * Math.PI / samples.length;
      const wave = .4 + .28 * Math.sin(phase * 2 - .8) + .12 * Math.sin(phase * 3);
      foam += ((Math.random() * 2 - 1) - foam) * .075;
      surge += (foam - surge) * .010;
      const seam = Math.min(1, i / 1000, (samples.length - 1 - i) / 1000);
      samples[i] = (foam * .55 + surge) * wave * seam;
    }
    return buffer;
  }
  function syncAmbience() {
    if (!save.settings.ocean || document.hidden) {
      if (oceanLoop) {
        oceanLoop.stop();
        oceanLoop.disconnect();
        oceanLoop = null;
      }
      return;
    }
    if (oceanLoop) return;
    try {
      const context = soundContext();
      oceanBuffer ||= oceanSample(context);
      const source = context.createBufferSource();
      const gain = context.createGain();
      gain.gain.value = .22;
      source.buffer = oceanBuffer;
      source.loop = true;
      source.connect(gain).connect(context.destination);
      source.start();
      oceanLoop = source;
    } catch (e) { }
  }
  document.addEventListener('pointerdown', syncAmbience, {once: true});
  document.addEventListener('keydown', syncAmbience, {once: true});
  function beep(freq, dur, type, vol) {
    if (!save.settings.sound || document.hidden) return;
    try {
      soundContext();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.08, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
    } catch (e) { }
  }
  function pourSound() {
    if (!save.settings.sound || !ac || document.hidden) return;
    const duration = .26;
    const sample = ac.createBuffer(1, Math.ceil(ac.sampleRate * duration), ac.sampleRate);
    const data = sample.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / data.length);
    const source = ac.createBufferSource();
    source.buffer = sample;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1300, ac.currentTime);
    filter.frequency.exponentialRampToValueAtTime(440, ac.currentTime + duration);
    const gain = ac.createGain();
    gain.gain.value = .1;
    source.connect(filter).connect(gain).connect(ac.destination);
    source.start();
  }
  const sfx = { pick: () => beep(1180, .065, 'sine', .035), pour: pourSound, bad: () => beep(140, .18, 'square', .05), win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .2, 'sine', .08), i * 110)) };

  // ---------- screens ----------
  function show(id) {
    const changed = !$(id).classList.contains('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    if (changed) window.scrollTo(0, 0);
    if (id !== 'game') { rest($('companionSprite')); rest($('winCompanion')); }
  }
  const chapterOf = id => CHAPTERS.find(c => id >= c.from && id <= c.to) || CHAPTERS[0];
  let viewChapter = null; // chapter shown on the map (null = the player's current chapter)
  // A level counts as "in progress" only once a move was made; just opening an old level to look at it
  // must not hide the player's real current level.
  const resumable = () => !!(save.inProgress && save.inProgress.moves && save.inProgress.moves.length);
  function campaignAction() {
    if (resumable()) return { id: save.inProgress.level, label: 'Continue level ' };
    if (save.unlocked <= LEVELS.length) return { id: save.unlocked, label: 'Play level ' };
    const unfinished = LEVELS.find(level => !save.stars[level.id]);
    if (unfinished) return { id: unfinished.id, label: 'Play level ' };
    return { id: LEVELS[0].id, label: 'Replay level ' };
  }
  function renderHome() {
    updateWorkshopCards();
    const action = campaignAction();
    const ch = viewChapter || chapterOf(action.id).id; viewChapter = ch;
    const C = CHAPTERS[ch - 1];
    $('home').style.setProperty('--chapter-hue', 173 + (ch - 1) * 15);
    // chapter strip
    const strip = $('chapterStrip'); strip.innerHTML = '';
    CHAPTERS.forEach(c => {
      const b = document.createElement('button'); b.className = 'chip' + (c.id === ch ? ' on' : '');
      const open = c.from <= save.unlocked; if (!open) b.classList.add('locked');
      const done = LEVELS.filter(l => l.id >= c.from && l.id <= c.to).every(l => save.stars[l.id]);
      b.textContent = c.id; if (done) b.classList.add('done');
      if (c.id === ch) b.setAttribute('aria-current', 'true');
      b.setAttribute('aria-label', 'Chapter ' + c.id + ' ' + c.name + (open ? '' : ' locked') + (done ? ', complete' : ''));
      b.onclick = () => { viewChapter = c.id; renderHome(); };
      strip.appendChild(b);
    });
    const ls = LEVELS.filter(l => l.id >= C.from && l.id <= C.to);
    const got = ls.reduce((n, l) => n + (save.stars[l.id] || 0), 0), cleared = ls.filter(l => save.stars[l.id]).length;
    const chapterTitle = $('chapterTitle');
    const chapterLabel = 'Chapter ' + C.id + ' · ' + C.name;
    if (chapterTitle.textContent !== chapterLabel) {
      chapterTitle.textContent = chapterLabel;
      if ($('home').classList.contains('active') && !reducedMotion()) {
        chapterTitle.getAnimations().forEach(animation => animation.cancel());
        chapterTitle.animate([
          { opacity: .35, transform: 'translateY(4px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 280, easing: 'ease-out' });
      }
    }
    $('chapterStats').textContent = '★ ' + got + ' / ' + ls.length * 3 + ' · ' + cleared + ' / ' + ls.length + ' cleared';
    $('btnPrevCh').disabled = ch <= 1; $('btnNextCh').disabled = ch >= CHAPTERS.length;
    const g = $('levelGrid'); g.innerHTML = '';
    ls.forEach(l => {
      const b = document.createElement('button'); b.className = 'lvl'; b.dataset.id = l.id;
      const locked = l.id > save.unlocked; const st = save.stars[l.id] || 0;
      const unfinished = !locked && savedBoard(l.id)?.moves.length;
      if (unfinished) b.classList.add('unfinished');
      if (locked) b.classList.add('locked');
      if (l.id === action.id) {
        b.classList.add('current');
        b.setAttribute('aria-current', 'step');
      }
      b.innerHTML = (locked ? '🔒' : l.id) + '<small>' + '★'.repeat(st) + '</small>';
      b.setAttribute('aria-label', 'Level ' + l.id + (locked ? ' locked' : ', ' + st + ' stars' + (unfinished ? ', saved position' : '')));
      b.disabled = locked; b.onclick = () => startLevel(l.id);
      g.appendChild(b);
    });
    const total = Object.values(save.stars).reduce((a, b) => a + b, 0);
    $('totalStars').textContent = '★ ' + total + ' / ' + LEVELS.length * 3;
    $('btnPlay').textContent = action.label + action.id;
  }
  function openLevel(id) { viewChapter = chapterOf(id).id; renderHome(); show('home'); const b = $('levelGrid').querySelector('[data-id="' + id + '"]'); if (b && !b.disabled) b.click(); return !!b && !b.disabled; }

  const DAY_MS = 86400000;
  const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const todayKey = () => {
    const now = new Date();
    return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
  };
  const bonusRecords = kind => save.extras[kind];
  const clearedCount = records => Object.values(records).filter(record => record.best).length;
  const dailyName = day => dateLabel.format(new Date(day * DAY_MS));

  const TROPHIES = [
    { name: 'First Light', goal: 'Finish a daily puzzle', target: 1, count: () => clearedCount(save.extras.daily) },
    { name: 'Moon Collector', goal: 'Finish 3 daily puzzles · Moon glass', target: 3, count: () => clearedCount(save.extras.daily) },
    { name: 'Coral Keeper', goal: 'Finish 4 challenges · Coral glass', target: 4, count: () => clearedCount(save.extras.challenges) },
    { name: 'Master of Tides', goal: 'Finish all 12 challenges', target: 12, count: () => clearedCount(save.extras.challenges) },
    { name: 'Stargazer', goal: 'Earn 100 campaign stars', target: 100, count: () => Object.values(save.stars).reduce((sum, stars) => sum + stars, 0) }
  ];

  function bonusBoard(kind, id) {
    if (kind === 'daily') {
      const index = ((id % EXTRAS.daily.length) + EXTRAS.daily.length) % EXTRAS.daily.length;
      return EXTRAS.daily[index];
    }
    return EXTRAS.challenges.find(board => board.id === id);
  }

  let workshopView = 'daily';
  function updateWorkshopCards() {
    const daily = bonusRecords('daily')[todayKey()];
    $('todayStatus').textContent = daily?.best ? 'Solved · ' + daily.best + ' moves' : daily?.moves?.length ? 'Resume today’s puzzle' : dailyName(todayKey());
    $('challengeStatus').textContent = clearedCount(save.extras.challenges) + ' / ' + EXTRAS.challenges.length + ' cleared';
    $('trophyStatus').textContent = TROPHIES.filter(trophy => trophy.count() >= trophy.target).length + ' / ' + TROPHIES.length + ' earned';
  }

  function workshopRow(title, note, mark, action) {
    const row = document.createElement(action ? 'button' : 'div');
    row.className = 'workshop-row';
    if (action) { row.type = 'button'; row.onclick = action; }
    const copy = document.createElement('span');
    const header = document.createElement('strong');
    header.textContent = title;
    const detail = document.createElement('small');
    detail.textContent = note;
    copy.append(header, detail);
    const tag = document.createElement('span');
    tag.className = 'workshop-mark';
    tag.textContent = mark;
    row.append(copy, tag);
    return row;
  }

  function renderWorkshop() {
    const kind = workshopView;
    const list = $('workshopList');
    list.replaceChildren();
    $('workshop').dataset.view = kind;
    $('workshopTitle').textContent = { daily: 'Daily Puzzles', challenges: 'Challenges', trophies: 'Trophies' }[kind];

    if (kind === 'daily') {
      const today = todayKey();
      const entries = Array.from({ length: 7 }, (_, index) => today - index);
      $('workshopSummary').textContent = 'Play today or replay the last six days.';
      for (const day of entries) {
        const record = save.extras.daily[day];
        const label = day === today ? 'Today · ' + dailyName(day) : dailyName(day);
        const status = record?.best ? 'Best · ' + record.best + ' moves' : record?.moves?.length ? 'Saved position' : 'Goal · ' + bonusBoard('daily', day).par;
        const row = workshopRow(label, status, record?.best ? '★ Solved' : record?.moves?.length ? 'Resume ›' : 'Play ›', () => startBonus('daily', day));
        row.dataset.day = day;
        if (day === today) row.classList.add('featured');
        list.append(row);
      }
      return;
    }

    if (kind === 'challenges') {
      $('workshopSummary').textContent = 'Meet the move goal to earn 3 stars.';
      let tier;
      for (const puzzle of EXTRAS.challenges) {
        if (tier !== puzzle.tier) {
          tier = puzzle.tier;
          const heading = document.createElement('h3');
          heading.textContent = tier;
          list.append(heading);
        }
        const record = save.extras.challenges[puzzle.id];
        const status = record?.best ? 'Best · ' + record.best + ' moves' : 'Goal · ' + puzzle.par;
        const label = record?.moves?.length ? 'Resume ›' : record?.stars ? '★'.repeat(record.stars) : 'Play ›';
        const row = workshopRow(puzzle.title, status, label, () => startBonus('challenges', puzzle.id));
        row.dataset.challenge = puzzle.id;
        list.append(row);
      }
      return;
    }

    $('workshopSummary').textContent = 'Finish puzzles to earn trophies and bottle finishes.';
    for (const trophy of TROPHIES) {
      const count = Math.min(trophy.count(), trophy.target);
      const complete = count === trophy.target;
      const row = workshopRow(trophy.name, trophy.goal, complete ? '✓ Earned' : count + ' / ' + trophy.target);
      row.classList.toggle('earned', complete);
      list.append(row);
    }
  }

  function openWorkshop(kind) {
    workshopView = kind;
    renderWorkshop();
    show('workshop');
  }

  function startBonus(kind, id, resume = true) {
    const puzzle = bonusBoard(kind, id);
    if (!puzzle) return;
    bonus = { kind, id };
    enterBoard(puzzle, resume && bonusRecords(kind)[id]?.moves);
  }

  function storeBonus(moves, stars) {
    const { kind, id } = bonus;
    const records = bonusRecords(kind);
    const previous = records[id] || {};
    records[id] = {
      best: Math.min(previous.best || Infinity, moves),
      stars: Math.max(previous.stars || 0, stars),
      moves: []
    };
    const count = clearedCount(records);
    if (!previous.best && kind === 'daily' && count === 3) return 'Moon glass unlocked';
    if (!previous.best && kind === 'challenges' && count === 4) return 'Coral glass unlocked';
    return '';
  }

  // ---------- level ----------
  function savedBoard(id) {
    if (save.inProgress?.level === id) return save.inProgress;
    return save.parkedBoards.find(board => board.level === id);
  }

  function removeBoard(id) {
    save.parkedBoards = save.parkedBoards.filter(board => board.level !== id);
    if (save.inProgress?.level === id) save.inProgress = save.parkedBoards.pop() || null;
  }

  function saveBoard() {
    const moves = history.map(step => step.m);
    if (bonus) {
      const records = bonusRecords(bonus.kind);
      if (!moves.length && !records[bonus.id]?.best) delete records[bonus.id];
      else records[bonus.id] = { ...records[bonus.id], moves };
      persist();
      return;
    }
    const id = level.id;
    if (!history.length) {
      removeBoard(id);
    } else {
      save.parkedBoards = save.parkedBoards.filter(board => board.level !== id);
      if (resumable() && save.inProgress.level !== id) save.parkedBoards.push(save.inProgress);
      save.inProgress = { level: id, moves };
    }
    persist();
  }

  function startLevel(id, resume = true) {
    bonus = null;
    enterBoard(LEVELS.find(l => l.id === id) || LEVELS[0], resume && savedBoard(id)?.moves);
  }

  function enterBoard(puzzle, moves) {
    level = puzzle;
    tubes = FP.clone(level.tubes); caps = level.caps.slice(); history = []; redoMoves = []; selected = -1; busy = false; won = false;
    for (const [i, j] of moves || []) {
      const next = FP.applyMove(tubes, caps, i, j);
      if (!next) break;
      history.push({ t: tubes, m: [i, j] });
      tubes = next;
    }
    $('btnHome').setAttribute('aria-label', bonus ? 'Back to ' + (bonus.kind === 'daily' ? 'daily puzzles' : 'challenges') : 'Levels');
    $('game').style.setProperty('--chapter-hue', bonus ? (bonus.kind === 'daily' ? 167 : 259) : 173 + (chapterOf(level.id).id - 1) * 15);
    rest($('companionSprite')); rest($('winCompanion'));
    show('game'); layout(); render(); setupTips();
    if (FP.isWin(tubes)) {
      if (level.tutorial) { save.tutorialDone = true; $('tip').hidden = true; }
      win(false);
    }
  }
  function setupTips() {
    tutStep = 0; const tip = $('tip'); tip.hidden = true;
    if (bonus) return;
    if (level.tutorial && history.length < 2) { tutStep = history.length ? 3 : 1; tutorial(); }
    else if (level.id === 2 && !won) showTip('<b>Undo</b> a move anytime. Tap <b>Hint</b> for help.');
    else if (level.vialIntro) showTip('The small <b>vial</b> holds one drop.');
    else if (level.twoVialIntro) showTip('Use the <b>two vials</b> to hold a drop each.');
    else if (level.scatterIntro) showTip('Partly filled bottles give you space to sort.');
    else if (level.id === chapterOf(level.id).from && level.id > 1) showTip('<b>Chapter ' + chapterOf(level.id).id + ': ' + chapterOf(level.id).name + '</b>');
  }
  function showTip(html) { const tip = $('tip'); tip.innerHTML = html; tip.hidden = false; }
  function tutorial() {
    clearPointer();
    if (tutStep === 1) { showTip('<b>Tap the first bottle.</b>'); pointAt(0); }
    else if (tutStep === 2) { showTip('Pour onto the <b>same top color</b> or into an <b>empty bottle</b>.'); pointAt(1); }
    else if (tutStep === 3) { showTip('One left! Pour the last <b>' + NAMES[0] + '</b> drop into the first bottle.'); pointAt(2); }
    else { $('tip').hidden = true; save.tutorialDone = true; persist(); }
  }
  // The pointer is redrawn after every render (Android WebView fires resize at startup, which re-renders the board).
  let ptrIndex = -1;
  function pointAt(i) { ptrIndex = i; drawPointer(); }
  function drawPointer() {
    const i = ptrIndex;
    if (i < 0) return;
    $('ptr')?.remove();
    const tube = tubeNode(i);
    if (!tube) return;
    const pointer = document.createElement('span');
    pointer.id = 'ptr';
    pointer.className = 'pointer';
    pointer.textContent = '👇';
    pointer.setAttribute('aria-hidden', 'true');
    tube.prepend(pointer);
  }
  function clearPointer() { ptrIndex = -1; const p = $('ptr'); if (p) p.remove(); }

  // map tube index -> board child index (row-break elements are interleaved)
  let elIndex = [];
  function tubeEl(i) { return elIndex[i]; }
  function layout() {
    const n = tubes.length, vw = Math.min(window.innerWidth, 560);
    const perRow = n <= 5 ? n : Math.ceil(n / 2);
    const dense = vw < 360 && perRow >= 6;
    const gapx = dense ? 6 : vw < 360 ? 8 : 12;
    const padding = dense ? 16 : 24;
    let w = Math.floor((vw - padding - gapx * (perRow - 1)) / perRow); w = Math.max(34, Math.min(w, 64));
    const companionHeight = $('companionStage').offsetHeight;
    const availH = Math.max(200, window.innerHeight - 230 - companionHeight);
    const rows = n <= 5 ? 1 : 2;
    let hgt = Math.round(w * 3.1); hgt = Math.min(hgt, Math.floor((availH - (rows - 1) * 46) / rows));
    const u = Math.floor((hgt - 8) / 4);
    board.style.setProperty('--w', w + 'px'); board.style.setProperty('--u', u + 'px'); board.style.setProperty('--gapx', gapx + 'px'); board.style.setProperty('--gap', '44px');
    board.dataset.perRow = perRow;
    board.classList.toggle('dense', dense);
  }
  function render() {
    board.innerHTML = ''; elIndex = [];
    const perRow = +board.dataset.perRow; const u = parseInt(getComputedStyle(board).getPropertyValue('--u'));
    tubes.forEach((t, i) => {
      if (i > 0 && i % perRow === 0) { const br = document.createElement('div'); br.className = 'row-break'; board.appendChild(br); }
      const el = document.createElement('button'); el.className = 'tube' + (caps[i] === 1 ? ' vial' : '');
      el.style.setProperty('--h', (caps[i] * u + 8) + 'px');
      el.dataset.i = i;
      const solid = t.length === FP.UNITS && t.every(x => x === t[0]);
      if (solid) el.classList.add('done'); if (i === selected) el.classList.add('sel');
      t.forEach(color => el.appendChild(liquidSegment(color)));
      el.setAttribute('aria-label', (caps[i] === 1 ? 'Vial ' : 'Bottle ') + (i + 1) + ': ' + (t.length ? t.map(c => NAMES[c]).join(', ') + ' (bottom to top)' : 'empty'));
      el.addEventListener('pointerdown', ev => { ev.preventDefault(); onTap(i); });
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onTap(i); } });
      elIndex[i] = board.children.length; board.appendChild(el);
    });
    $('lvlName').textContent = bonus ? (bonus.kind === 'daily' ? 'Daily · ' + dailyName(bonus.id) : level.title) : 'Level ' + level.id;
    $('moveInfo').textContent = history.length + (history.length === 1 ? ' move' : ' moves') + ' · Goal ' + level.par;
    $('btnMenu').disabled = busy;
    $('btnUndo').disabled = !history.length || busy;
    $('btnRedo').disabled = !redoMoves.length || busy;
    $('btnRestart').disabled = !history.length || busy;
    $('btnHint').disabled = busy;
    $('companionStage').disabled = busy;
    document.body.classList.toggle('nosym', !save.settings.symbols);
    if (ptrIndex >= 0 && level.tutorial && tutStep >= 1 && tutStep <= 3) drawPointer(); else if (ptrIndex >= 0 && !level.tutorial) clearPointer();
  }
  function tubeNode(i) { return board.children[tubeEl(i)]; }

  // ---------- input ----------
  board.addEventListener('pointerdown', event => {
    if (event.target !== board || !board.classList.contains('dense') || busy || won) return;
    // Share the narrow gaps between adjacent bottles without extending into another row.
    let closest = null, distance = 3.1;
    for (const bottle of board.querySelectorAll('.tube')) {
      const rect = bottle.getBoundingClientRect();
      if (event.clientY < rect.top || event.clientY > rect.bottom) continue;
      const gap = Math.max(rect.left - event.clientX, event.clientX - rect.right, 0);
      if (gap < distance) { closest = bottle; distance = gap; }
    }
    if (closest) { event.preventDefault(); onTap(Number(closest.dataset.i)); }
  });

  function onTap(i) {
    if (busy || won) return; // ignore taps during pour animation
    if (selected === -1) {
      if (!tubeNode(i).classList.contains('hint-from')) clearHint();
      if (!tubes[i].length) { bad(i, 'Pick a bottle with liquid.'); return; }
      if (level.tutorial && tutStep === 1 && i !== 0) { bad(i, 'Follow the hand to the first bottle.'); return; }
      if (level.tutorial && tutStep === 3 && i !== 2) { bad(i, 'Pick the bottle with one ' + NAMES[0] + ' drop.'); return; }
      selected = i; sfx.pick(); tubeNode(i).classList.add('sel');
      if (level.tutorial && tutStep === 1) { tutStep = 2; tutorial(); }
      return;
    }
    if (i === selected) { tubeNode(i).classList.remove('sel'); selected = -1; clearHint(); return; }
    const r = FP.checkMove(tubes, caps, selected, i);
    if (!r.ok) {
      const msg = r.reason === 'full' ? 'Bottle full.' : r.reason === 'color' ? 'Colors must match. Try a different bottle.' : 'Try another bottle.';
      bad(i, msg); return;
    }
    clearHint();
    redoMoves = [];
    pour(selected, i, r.amount);
  }
  function bad(i, msg) { const el = tubeNode(i); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); sfx.bad(); toast(msg); vibrate(22); }
  let toastT = 0;
  function toast(msg, good) { const t = $('toast'); t.textContent = msg;
    // never cover the tutorial / tip text: sit just below it when it is showing
    const tip = $('tip'); t.style.top = (!tip.hidden && tip.offsetHeight) ? (tip.getBoundingClientRect().bottom + 8) + 'px' : ''; t.classList.toggle('good', !!good); t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), Math.max(2200, 900 + msg.length * 45)); }

  // ---------- pour animation ----------
  function liquidSegment(color) {
    const layer = document.createElement('div');
    layer.className = 'seg';
    layer.style.setProperty('--liquid', COLORS[color]);
    if ([4, 7, 9].includes(color)) layer.classList.add('light-symbol');
    layer.innerHTML = '<svg><use href="#s' + color + '"/></svg>';
    return layer;
  }

  function jetCurve(tail, front, depth, spread, phase) {
    if (front - tail < .5) return '';
    const points = 14;
    const frequency = Math.min(.28, 18 / depth);
    const point = i => {
      const y = tail + (front - tail) * i / points;
      const edge = Math.sin(Math.PI * y / depth);
      const x = Math.sin(y * frequency - phase) * spread * edge;
      return { x, y };
    };
    const start = point(0);
    let path = 'M ' + start.x.toFixed(1) + ' ' + start.y.toFixed(1);
    for (let i = 1; i < points; i++) {
      const current = point(i), next = point(i + 1);
      const endX = i === points - 1 ? next.x : (current.x + next.x) / 2;
      const endY = i === points - 1 ? next.y : (current.y + next.y) / 2;
      path += ' Q ' + current.x.toFixed(1) + ' ' + current.y.toFixed(1) +
        ' ' + endX.toFixed(1) + ' ' + endY.toFixed(1);
    }
    return path;
  }

  function pour(a, b, amount) {
    busy = true;
    $('btnMenu').disabled = true;
    $('btnUndo').disabled = true;
    $('btnRedo').disabled = true;
    $('btnHint').disabled = true;
    $('companionStage').disabled = true;
    $('btnRestart').disabled = true;
    const next = FP.applyMove(tubes, caps, a, b);
    const moved = tubes[a].slice(-amount);
    const src = tubeNode(a), dst = tubeNode(b);

    // Save when the move is accepted so a force-close during the pour is safe.
    history.push({ t: tubes, m: [a, b] });
    tubes = next;
    selected = -1;
    saveBoard();
    let finished = false, fallback, frame, bottle, stream;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(fallback);
      cancelAnimationFrame(frame);
      bottle?.cancel();
      stream?.remove();
      busy = false; pendingFinish = null; layout(); render();
      if (stream && !reducedMotion()) tubeNode(b).classList.add('landed');
      afterMove(b);
    };
    pendingFinish = finish;
    if (reducedMotion() || !src.animate) {
      sfx.pour();
      finish();
      return;
    }

    const destinationX = dst.offsetLeft + dst.offsetWidth / 2;
    const streamTop = dst.offsetTop - 13;
    const sourceX = src.offsetLeft + src.offsetWidth / 2;
    const direction = destinationX >= sourceX ? 1 : -1;
    // Keep the tilted bottle inside the board while its lip stays above the target.
    const roomBehindMouth = direction > 0 ? destinationX : board.clientWidth - destinationX;
    const swing = Math.max(0, roomBehindMouth - src.offsetWidth / 2 - 4);
    const angle = direction * Math.min(1.07, Math.asin(Math.min(1, swing / src.offsetHeight)));
    const halfHeight = src.offsetHeight / 2;
    const lip = halfHeight + 2;
    const dx = destinationX - sourceX - Math.sin(angle) * lip;
    const dy = streamTop - src.offsetTop - halfHeight + Math.cos(angle) * lip;
    const tilt = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + angle + 'rad)';
    const lift = getComputedStyle(src).transform;
    src.classList.remove('sel');
    src.dataset.pour = direction < 0 ? 'left' : 'right';
    dst.classList.add('receiving');
    src.style.zIndex = 4;
    const duration = POUR_MS + (amount - 1) * 38;
    const liftEnd = .28;
    const releaseEnd = .65;
    const returnStart = .78;
    bottle = src.animate([
      { transform: lift, easing: 'cubic-bezier(.22,.72,.27,1)' },
      { transform: tilt, offset: liftEnd },
      { transform: tilt, offset: returnStart, easing: 'cubic-bezier(.26,.1,.27,1)' },
      { transform: 'translateY(0)' }
    ], { duration });

    stream = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    stream.classList.add('stream');
    stream.setAttribute('aria-hidden', 'true');
    stream.style.setProperty('--liquid', COLORS[moved[0]]);
    stream.style.left = destinationX + 'px';
    stream.style.top = streamTop + 'px';
    stream.innerHTML = `
      <use href="#pour-jet" class="jet-halo"/>
      <path id="pour-jet" class="jet-core"/>
      <use href="#pour-jet" class="jet-shine"/>
      <g class="pour-impact" opacity="0">
        <g class="impact-rings">
          <ellipse rx="18" ry="5"/>
          <ellipse rx="10" ry="2.7"/>
        </g>
        <g class="impact-drops">
          <path d="M -4 -1 Q -10 -20 -18 -12 M 4 -1 Q 11 -16 16 -10"/>
          <circle cx="-23" cy="-17" r="2"/>
          <circle cx="1" cy="-24" r="2.5"/>
          <circle cx="21" cy="-19" r="1.8"/>
        </g>
      </g>`;
    board.appendChild(stream);
    const jet = stream.querySelector('#pour-jet');
    const impact = stream.querySelector('.pour-impact');
    const rings = impact.querySelector('.impact-rings');
    const drops = impact.querySelector('.impact-drops');
    const splashScale = Math.min(1.08, dst.offsetWidth / 58);
    const spread = Math.min(8, dst.offsetWidth * .17);

    const unit = parseFloat(board.style.getPropertyValue('--u'));
    const destinationStyle = getComputedStyle(dst);
    const bottom = dst.offsetTop + dst.offsetHeight -
      parseFloat(destinationStyle.paddingBottom) - parseFloat(destinationStyle.borderBottomWidth);
    const initialDepth = (next[b].length - amount) * unit;
    const initialDistance = bottom - initialDepth - streamTop;
    const flight = Math.min(.12, Math.sqrt(initialDistance) * 6 / duration);
    const sourceLayers = Array.from(src.children).slice(-amount).reverse();
    const targetLayers = moved.map(liquidSegment);
    const clamp = value => Math.max(0, Math.min(1, value));
    const released = time => {
      const progress = clamp((time - liftEnd) / (releaseEnd - liftEnd));
      return amount * progress * progress * (3 - 2 * progress);
    };

    let sounded = false;
    const draw = () => {
      const time = (bottle.currentTime || 0) / duration;
      const out = released(time);
      const received = released(time - flight);
      sourceLayers.forEach((layer, i) => {
        const remaining = 1 - clamp(out - i);
        if (remaining === 0) layer.remove();
        else layer.style.height = remaining * unit + 'px';
      });
      targetLayers.forEach((layer, i) => {
        const filled = clamp(received - i);
        if (filled > 0) {
          layer.style.height = filled * unit + 'px';
          if (!layer.parentNode) dst.appendChild(layer);
        }
      });
      if (time >= liftEnd && !sounded) {
        sfx.pour();
        sounded = true;
      }
      const contact = initialDistance - received * unit;
      const front = contact * clamp((time - liftEnd) / flight) ** 2;
      const tail = contact * clamp((time - releaseEnd) / flight) ** 2;
      jet.setAttribute('d', jetCurve(tail, front, contact, Math.min(spread, contact * .35), time * 22));
      const sinceImpact = time - liftEnd - flight;
      const splash = clamp(sinceImpact / .30);
      impact.setAttribute('opacity', sinceImpact > 0 ? 1 - splash : 0);
      impact.setAttribute('transform', 'translate(0 ' + contact + ') scale(' + splashScale + ')');
      const rippleScale = .30 + .88 * splash;
      rings.setAttribute('transform', 'scale(' + rippleScale + ' ' + (.65 + splash * .35) + ')');
      drops.setAttribute('opacity', Math.sin(Math.PI * splash) * (1 - splash));
      drops.setAttribute('transform', 'translate(0 ' + (-8 * Math.sin(Math.PI * splash)) + ') scale(' + (.4 + splash * .7) + ')');
      if (time < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    bottle.onfinish = finish;
    fallback = setTimeout(finish, duration + 300);
  }
  function afterMove(b) {
    if (level.tutorial) { tutStep = history.length === 1 ? 3 : 4; tutorial(); }
    if (FP.isWin(tubes)) return win();
    const t = tubes[b]; if (t.length === FP.UNITS && t.every(x => x === t[0])) { beep(880, .12); vibrate(12); react('bottle'); }
    // dead-end detection (cheap): no legal useful move at all
    if (!FP.usefulMoves(tubes, caps).length) toast('No moves left. Tap Undo or Hint.', false);
  }

  // ---------- tools ----------
  function undo() {
    if (busy || won || !history.length) return;
    const previous = history.pop();
    redoMoves.push(previous.m);
    tubes = previous.t;
    selected = -1;
    saveBoard(); render();
    if (level.tutorial) setupTips();
  }

  function redo() {
    if (busy || won || !redoMoves.length) return;
    const [a, b] = redoMoves.pop();
    const move = FP.checkMove(tubes, caps, a, b);
    if (move.ok) { clearHint(); pour(a, b, move.amount); }
  }

  function restart(force) {
    if (busy || won || !history.length) return;
    if (!force && save.settings.confirmRestart && history.length > 3) return confirm('Reset this puzzle? Your moves will be cleared.', () => restart(true), 'Reset puzzle');
    tubes = FP.clone(level.tubes); history = []; redoMoves = []; selected = -1;
    saveBoard(); render(); setupTips();
  }

  function clearHint() {
    for (const bottle of board.querySelectorAll('.hint')) {
      bottle.classList.remove('hint', 'hint-from', 'hint-to');
      bottle.removeAttribute('aria-description');
    }
  }
  const HINT_NODES = 150000;
  // A* (shortest) within budget; if the budget runs out, a fast best-first search.
  // Result: {solved, path} | {solved:false, proven:true} (no solution exists) | {solved:false, proven:false} (unknown)
  function solveFrom(t) {
    const s = FP.solve(t, caps, { maxNodes: HINT_NODES });
    if (s.solved) return s;
    if (!s.aborted) return { solved: false, proven: true };
    const b = FP.solve(t, caps, { mode: 'best', maxNodes: HINT_NODES });
    return b.solved ? b : { solved: false, proven: false };
  }
  function hint(fromCompanion = false) {
    if (busy || won) return; clearHint(); if (selected !== -1) { tubeNode(selected).classList.remove('sel'); selected = -1; }
    const s = solveFrom(tubes);
    if (s.solved && s.path.length) {
      const [a, b] = s.path[0];
      const source = tubeNode(a), destination = tubeNode(b);
      react(fromCompanion ? 'tap-hint' : 'hint', a);
      source.classList.add('hint', 'hint-from');
      source.setAttribute('aria-description', 'Hint: pick this first');
      destination.classList.add('hint', 'hint-to');
      destination.setAttribute('aria-description', 'Hint: pour here second');
      toast('Tap ①, then pour into ②. ' + s.path.length + (s.path.length === 1 ? ' move' : ' moves') + ' to go.', true);
      return;
    }
    if (fromCompanion) react('tap');
    if (!s.proven) { toast('Undo a few moves, then try Hint again.'); return; }
    // Proven dead end. Solvability only gets lost along the move history (a later position is reachable from
    // an earlier one), so binary-search the history for the last position the solver can still finish.
    let lo = 0, hi = history.length; // state(0) = level start (verified solvable); state(history.length) = now
    const stateAt = k => k === history.length ? tubes : history[k].t;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (solveFrom(stateAt(mid)).solved) lo = mid; else hi = mid; }
    const back = history.length - lo;
    confirm('This position can’t be finished. Undo ' + back + ' move' + (back > 1 ? 's' : '') + '?', () => rewind(back), 'Undo ' + back + (back === 1 ? ' move' : ' moves'));
  }
  // Rescue: step back one move at a time so the player can see what changed, then show the hint.
  function rewind(n) {
    redoMoves = [];
    if (reducedMotion()) {
      const retained = Math.max(0, history.length - n);
      tubes = history[retained].t;
      history.length = retained;
      saveBoard(); render(); hint();
      return;
    }
    const gap = Math.max(70, Math.min(280, Math.round(2400 / n))); // whole rewind stays under ~2.5 s
    busy = true; render();
    const step = () => {
      if (!n || !history.length) { busy = false; saveBoard(); render(); hint(); return; }
      tubes = history.pop().t; n--; render(); beep(360, .06);
      setTimeout(step, gap);
    };
    toast('Rewinding to a solvable position…', true);
    setTimeout(step, 200);
  }
  function win(playFeedback = true) {
    won = true;
    if (playFeedback) { sfx.win(); vibrate(25); }
    const moves = history.length, par = level.par;
    const stars = moves <= par ? 3 : moves <= Math.ceil(par * 1.35) ? 2 : 1;
    const previousBest = bonus ? bonusRecords(bonus.kind)[bonus.id]?.best : save.best[level.id];
    let reward;
    if (bonus) {
      reward = storeBonus(moves, stars);
    } else {
      save.stars[level.id] = Math.max(save.stars[level.id] || 0, stars);
      save.best[level.id] = Math.min(previousBest || Infinity, moves);
      const item = level.id === save.unlocked && [...COMPANIONS, ...GLASS].find(item => item.milestone === level.id);
      reward = item ? item.name + ' unlocked' : '';
      save.unlocked = Math.max(save.unlocked, level.id + 1);
      removeBoard(level.id);
      if (level.id === LEVELS.length) save.campaignDone = true;
    }
    persist();
    const improved = previousBest && moves < previousBest;
    const best = $('winBest');
    best.hidden = !previousBest;
    best.classList.toggle('improved', !!improved);
    if (previousBest) {
      const saved = previousBest - moves;
      best.textContent = improved
        ? 'New personal best · ' + saved + (saved === 1 ? ' move' : ' moves') + ' saved'
        : 'Personal best · ' + previousBest + (previousBest === 1 ? ' move' : ' moves');
    }

    $('winReward').hidden = !reward;
    $('winReward').textContent = reward;
    const rating = $('stars');
    rating.setAttribute('aria-label', stars + ' out of 3 stars');
    rating.innerHTML = [1, 2, 3].map(k =>
      '<span class="' + (k <= stars ? '' : 'off') + '"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#victory-star"/></svg></span>'
    ).join('');
    $('winText').textContent = moves + (moves === 1 ? ' move' : ' moves') + (stars < 3 ? ' · ' + par + ' for 3 stars' : ' · Perfect!');
    if (bonus) {
      $('winTitle').textContent = bonus.kind === 'daily' ? 'Daily puzzle solved!' : 'Challenge complete!';
      $('btnNext').textContent = nextChallenge() ? 'Next challenge' : 'Done';
      $('btnWinMap').textContent = 'Challenge list';
      $('btnWinMap').hidden = !nextChallenge();
    } else {
      const ch = chapterOf(level.id); const chDone = level.id === ch.to;
      $('winTitle').textContent = chDone ? 'Chapter ' + ch.id + ' complete!' : 'Level complete!';
      $('btnNext').textContent = level.id < LEVELS.length ? (chDone ? 'Start chapter ' + (ch.id + 1) : 'Next level') : 'Finish';
      $('btnWinMap').textContent = 'Level map';
      $('btnWinMap').hidden = false;
    }
    $('winBox').hidden = false; $('btnNext').focus();
    if (playFeedback) react('win', null, $('winCompanion'));
  }
  let confirmCb = null;
  function confirm(text, cb, action) {
    $('confirmText').textContent = text;
    $('btnYes').textContent = action;
    confirmCb = cb;
    $('confirmBox').hidden = false;
  }

  // ---------- wiring ----------
  $('btnPlay').onclick = () => startLevel(campaignAction().id);
  $('btnDaily').onclick = () => openWorkshop('daily');
  $('btnChallenges').onclick = () => openWorkshop('challenges');
  $('btnTrophies').onclick = () => openWorkshop('trophies');
  $('btnWorkshopBack').onclick = () => { renderHome(); show('home'); };

  function leaveBoard() {
    if (bonus) { openWorkshop(bonus.kind); return; }
    viewChapter = level ? chapterOf(level.id).id : null;
    renderHome(); show('home');
  }

  $('btnHome').onclick = () => { if (!busy) leaveBoard(); };
  $('btnUndo').onclick = undo; $('btnRedo').onclick = redo; $('btnRestart').onclick = () => restart(false);
  $('btnHint').onclick = () => hint(); $('companionStage').onclick = () => hint(true);

  function nextChallenge() {
    if (bonus?.kind !== 'challenges') return null;
    return EXTRAS.challenges[EXTRAS.challenges.findIndex(board => board.id === bonus.id) + 1];
  }
  $('btnNext').onclick = () => {
    $('winBox').hidden = true;
    if (bonus) {
      const next = nextChallenge();
      if (next) startBonus('challenges', next.id);
      else openWorkshop(bonus.kind);
    } else if (level.id < LEVELS.length) startLevel(level.id + 1);
    else showFinale();
  };
  function showFinale() {
    const total = Object.values(save.stars).reduce((a, b) => a + b, 0);
    $('finaleText').textContent = 'All ' + LEVELS.length + ' levels sorted. ★ ' + total + ' / ' + LEVELS.length * 3 + ' stars.';
    $('finaleBox').hidden = false; $('btnFinale').focus();
  }
  $('btnFinale').onclick = () => { $('finaleBox').hidden = true; viewChapter = CHAPTERS.length; renderHome(); show('home'); };
  $('btnPrevCh').onclick = () => { viewChapter = Math.max(1, (viewChapter || 1) - 1); renderHome(); };
  $('btnNextCh').onclick = () => { viewChapter = Math.min(CHAPTERS.length, (viewChapter || 1) + 1); renderHome(); };
  $('btnReplay').onclick = () => {
    $('winBox').hidden = true;
    if (bonus) startBonus(bonus.kind, bonus.id, false);
    else startLevel(level.id, false);
  };
  $('btnWinMap').onclick = () => {
    $('winBox').hidden = true;
    if (bonus) { openWorkshop(bonus.kind); return; }
    viewChapter = chapterOf(Math.min(level.id + 1, LEVELS.length)).id;
    renderHome(); show('home'); $('btnPlay').focus();
  };
  let menuFromResult = false;
  function updateMenuAudio() {
    $('btnMenuSound').setAttribute('aria-pressed', save.settings.sound);
    $('btnMenuOcean').setAttribute('aria-pressed', save.settings.ocean);
  }
  function showMenuPanel() {
    updateMenuAudio();
    $('menuBox').hidden = false;
    $('btnResume').focus();
  }
  function openMenu() {
    if (busy) return;
    menuFromResult = !$('winBox').hidden;
    $('winBox').hidden = true;
    $('game').inert = true;
    $('menuLevel').textContent = $('lvlName').textContent;
    $('btnResume').textContent = menuFromResult ? 'Back to results' : 'Resume';
    $('btnMenuReset').disabled = !menuFromResult && !history.length;
    $('btnMenuReset').lastElementChild.textContent = menuFromResult ? 'Replay' : 'Reset';
    $('btnMenuMap').lastElementChild.textContent = bonus ? (bonus.kind === 'daily' ? 'Daily puzzles' : 'Challenges') : 'Level map';
    showMenuPanel();
    beep(680, .08, 'sine', .045);
  }
  function dismissMenu() {
    $('menuBox').hidden = true;
    $('game').inert = false;
  }
  function closeMenu() {
    dismissMenu();
    if (menuFromResult) {
      $('winBox').hidden = false;
      $('btnWinMenu').focus();
    } else {
      $('btnMenu').focus();
    }
  }
  function quitToHome() {
    dismissMenu();
    $('winBox').hidden = true;
    renderHome(); show('home'); $('btnPlay').focus();
    exitApp();
  }
  $('btnMenu').onclick = $('btnWinMenu').onclick = openMenu;
  $('btnResume').onclick = closeMenu;
  $('btnMenuMap').onclick = () => {
    dismissMenu();
    if (menuFromResult) $('btnWinMap').click(); else leaveBoard();
  };
  $('btnMenuReset').onclick = () => {
    dismissMenu();
    if (menuFromResult) $('btnReplay').click(); else restart(false);
  };
  $('btnMenuQuit').onclick = $('btnQuit').onclick = quitToHome;
  $('btnMenuSound').onclick = () => {
    save.settings.sound = !save.settings.sound;
    persist(); updateMenuAudio();
    beep(780, .09, 'sine', .045);
  };
  $('btnMenuOcean').onclick = () => {
    save.settings.ocean = !save.settings.ocean;
    persist(); updateMenuAudio(); syncAmbience();
  };
  $('btnCompanions').onclick = () => {
    renderChoices('companionChoices', COMPANIONS, 'companion');
    renderChoices('glassChoices', GLASS, 'glass');
    $('companionBox').hidden = false;
    $('btnCloseCompanions').focus();
  };
  $('btnCloseCompanions').onclick = () => { $('companionBox').hidden = true; $('btnCompanions').focus(); };

  const settingsFields = { optSymbols: 'symbols', optSound: 'sound', optOcean: 'ocean', optConfirm: 'confirmRestart', optMotion: 'reducedMotion', optHaptics: 'haptics', optCompanions: 'showCompanion' };
  $('btnSettings').onclick = () => {
    for (const [id, key] of Object.entries(settingsFields)) $(id).checked = save.settings[key];
    $('menuBox').hidden = true;
    $('settingsBox').hidden = false;
    $('optSymbols').focus();
  };
  $('btnCloseSettings').onclick = () => {
    for (const [id, key] of Object.entries(settingsFields)) save.settings[key] = $(id).checked;
    persist(); syncAppearance(); syncAmbience();
    $('settingsBox').hidden = true; layout();
    if (!won) render();
    showMenuPanel();
  };
  $('btnTutorial').onclick = () => { $('settingsBox').hidden = true; dismissMenu(); startLevel(1, false); };
  $('btnYes').onclick = () => { $('confirmBox').hidden = true; const cb = confirmCb; confirmCb = null; if (cb) cb(); };
  $('btnNo').onclick = () => { $('confirmBox').hidden = true; confirmCb = null; };
  window.addEventListener('resize', () => { if (level && !busy) { layout(); render(); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (!$('settingsBox').hidden || !$('menuBox').hidden)) {
      e.preventDefault();
      back();
    }
    if (!$('game').inert && (e.ctrlKey || e.metaKey) && e.key === 'z') undo();
  });

  // Android: finish any pour that was frozen while the app was in the background
  // (progress is saved after every move, so nothing extra is needed when the app is killed)
  document.addEventListener('visibilitychange', () => {
    if (ac) syncAmbience();
    if (document.hidden) { rest($('companionSprite')); rest($('winCompanion')); }
    else {
      if (pendingFinish) pendingFinish();
      if ($('home').classList.contains('active')) updateWorkshopCards();
      if ($('workshop').classList.contains('active') && workshopView === 'daily') renderWorkshop();
    }
  });
  // Android hardware/gesture back: close the top dialog, then leave the level, then exit.
  function back() {
    if (!$('finaleBox').hidden) { $('btnFinale').click(); return 'closed-finale'; }
    if (!$('companionBox').hidden) { $('btnCloseCompanions').click(); return 'closed-companionBox'; }
    if (!$('confirmBox').hidden) { $('btnNo').click(); return 'closed-confirmBox'; }
    if (!$('settingsBox').hidden) { $('settingsBox').hidden = true; showMenuPanel(); return 'closed-settingsBox'; }
    if (!$('menuBox').hidden) { closeMenu(); return 'closed-menu'; }
    if (!$('winBox').hidden) {
      if (bonus) { $('winBox').hidden = true; openWorkshop(bonus.kind); return 'workshop'; }
      $('btnNext').click(); return 'next';
    }
    if ($('game').classList.contains('active')) {
      if (busy) return 'busy';
      const destination = bonus ? 'workshop' : 'home';
      leaveBoard(); return destination;
    }
    if ($('workshop').classList.contains('active')) { $('btnWorkshopBack').click(); return 'home'; }
    exitApp(); return 'exit';
  }
  function exitApp() { window.Capacitor?.Plugins?.App?.exitApp(); }
  try { const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (App) App.addListener('backButton', back); } catch (e) { }

  // test hook (read-only snapshot + reset), used by tests/e2e.js
  window.__fairpour = { back, openLevel, chapterOf, state: () => ({ level: bonus ? bonus.id : level && level.id, mode: bonus?.kind || 'campaign', tubes: tubes && FP.clone(tubes), moves: history.length, busy, won, selected, save: JSON.parse(JSON.stringify(save)) }) };

  syncAppearance(); renderHome(); show('home');
  if (!save.tutorialDone && save.unlocked === 1) startLevel(1, true);
})();
