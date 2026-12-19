/* Fairpour — game UI. Depends on solver.js (window.FP) and levels.js (window.LEVELS). */
(function () {
  'use strict';
  const FP = window.FP, LEVELS = window.LEVELS, EXTRAS = window.FairPourExtras;
  const Village = window.FairPourVillage;
  const CHAPTERS = window.CHAPTERS || [{ id: 1, name: 'Levels', from: 1, to: LEVELS.length }];
  const CHAPTER_GUIDES = [
    ['Color Match', 'Match top colors and use empty bottles to separate layers.'],
    ['More Colors', 'Build one color at a time as the shelves get busier.'],
    ['Vial Workshop', 'Use a short vial to park up to two drops of one color.'],
    ['Half-Full Shelves', 'Use space in partly filled bottles before opening a new one.'],
    ['One Spare Shelf', 'With one spare full-size bottle, choose which color to free first.'],
    ['Twin Vials', 'Use one vial for each color you need to move out of the way.'],
    ['Mixed Heights', 'Work with uneven layers and two vials in the finale.'],
    ['Ten-Color Workshop', 'Plan several pours ahead as the palette grows to ten colors.'],
    ['Last Spare Bottle', 'Save your only spare bottle for the color that opens the board.'],
    ['Master’s Shelf', 'Combine uneven stacks, twin vials, and ten colors in the finale.']
  ];
  // Capacity variants retain the original arrangement. Exact pars are checked by the campaign tests.
  const WIDE_VIAL_PARS = new Map([[101, 13], [150, 28], [251, 18], [300, 29], [350, 31], [450, 34], [500, 34]]);
  // Themed skins swap the liquid palette. Each array keeps per-index lightness aligned to
  // default so the light-symbol indices [4,7,9] stay the dark liquids (symbols read fine).
  const PALETTES = {
    default: ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#0072B2', '#D55E00', '#CC79A7', '#8E5CC9', '#B9BDC4', '#8C5A2B'],
    zombie:  ['#3FB84A', '#9BE861', '#15A86B', '#DFF23A', '#0C5E3F', '#E24530', '#C85BB8', '#5A2E8E', '#CFE0B0', '#4A3312'],
    flower:  ['#E58BA0', '#AEC6F0', '#6FA87C', '#F2E07A', '#5B3B8C', '#E2714E', '#CC79A7', '#6B3F7A', '#EDE3D2', '#6B4A2B']
  };
  const THEME_HUE = { zombie: 96, flower: 320 };  // top-wash hue for themed skins
  let COLORS = PALETTES.default;
  const activeGlassHue = fallback => THEME_HUE[document.body.dataset.glass] ?? fallback;
  const NAMES = ['orange', 'sky blue', 'green', 'yellow', 'blue', 'red', 'pink', 'purple', 'silver', 'brown'];
  const KEY = 'fairpour.v1';
  const POUR_MS = 740;
  const HINT_LIMIT = 5;
  const CAMPAIGN_LOOKAHEAD = 10;
  const BONUS_HINTS = 2;
  const DIAMONDS_PER_STAR = 1;

  // ---------- persistence ----------
  const defaults = { unlocked: 1, campaignDone: false, stars: {}, best: {}, hintsUsed: {}, hintUpgrades: {}, supplyPassesUsed: 0, settings: { symbols: true, sound: true, ocean: false, confirmRestart: true, haptics: true, reducedMotion: false, showCompanion: true, lowPower: null }, companion: 'otter', glass: 'clear', outfit: 'classic', charm: 'none', cosmetics: [], boosterSpent: 0, helpSeen: false, tutorialDone: false, inProgress: null, parkedBoards: [], extras: { daily: {}, challenges: {} } };
  let save = load();
  // ponytail: cheap one-time heuristic; weak GPUs (<=4 cores / <=4GB RAM) default to low-power. User toggle overrides.
  if (save.settings.lowPower == null) save.settings.lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); return s ? Object.assign({}, defaults, s, { settings: Object.assign({}, defaults.settings, s.settings) }) : JSON.parse(JSON.stringify(defaults)); }
    catch (e) { return JSON.parse(JSON.stringify(defaults)); }
  }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* storage full/blocked: game still playable */ } }

  // ---------- state ----------
  let pendingFinish = null, bonus = null;
  let level = null, tubes = null, caps = null, history = [], redoMoves = [], selected = -1, busy = false, won = false, tutStep = 0;
  let extraBottle = false, combo = 0, lastBottleAt = 0, soundUnlocked = false, helpFromMenu = false;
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
    { id: 'tide', name: 'Tide glass', milestone: 5 },
    { id: 'amber', name: 'Amber glass', milestone: 10 },
    { id: 'pearl', name: 'Pearl glass', milestone: 100 },
    { id: 'moon', name: 'Moon glass', goal: '3 daily puzzles', unlock: () => clearedCount(save.extras.daily) >= 3 },
    { id: 'coral', name: 'Coral glass', goal: '4 challenges', unlock: () => clearedCount(save.extras.challenges) >= 4 },
    { id: 'aurora', name: 'Aurora glass', price: 90 },
    { id: 'zombie', name: 'Zombie glass', milestone: 30, theme: 'zombie' },
    { id: 'flower', name: 'Flower glass', milestone: 60, theme: 'flower' }
  ];
  const OUTFITS = [
    { id: 'classic', name: 'Village Scout', color: '#fcbe47' },
    { id: 'mint', name: 'Mint Explorer', color: '#65e1a5', chapter: 1 },
    { id: 'berry', name: 'Berry Jumper', color: '#f49ad6', chapter: 3 },
    { id: 'sunset', name: 'Sunset Trekker', color: '#ffb558', chapter: 6 },
    { id: 'rainbow', name: 'Rainbow Hero', color: 'linear-gradient(135deg,#ff8c8e,#ffe286,#87ceab,#ac96f5)', chapter: 10 },
    { id: 'lantern', name: 'Lantern Keeper', color: '#e4a0ff', price: 120 }
  ];
  const CHARMS = [
    { id: 'none', name: 'No charm', milestone: 0 },
    { id: 'star', name: 'Star charm', price: 60 }
  ];
  const STORE = [...GLASS, ...OUTFITS, ...CHARMS].filter(item => item.price);
  const owns = item => save.cosmetics.includes(item.id);
  const chapterCleared = chapter => LEVELS.every(level => level.id < chapter.from || level.id > chapter.to || save.stars[level.id]);
  const supplyPasses = () => Math.max(0, CHAPTERS.filter(chapterCleared).length - save.supplyPassesUsed);
  const outfitEarned = outfit => outfit.price ? owns(outfit) : !outfit.chapter || chapterCleared(CHAPTERS[outfit.chapter - 1]);
  const currentOutfit = () => OUTFITS.find(outfit => outfit.id === save.outfit && outfitEarned(outfit)) || OUTFITS[0];
  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = () => save.settings.reducedMotion || systemMotion.matches;
  const lowPower = () => save.settings.lowPower;
  const earned = item => item.price ? owns(item) : item.unlock ? item.unlock() :
    item.milestone < save.unlocked || !!save.stars[item.milestone];
  const nextCompanion = () => COMPANIONS.filter(item => !earned(item)).sort((a, b) => a.milestone - b.milestone)[0];

  function syncAppearance() {
    const companion = COMPANIONS.find(item => item.id === save.companion && earned(item)) || COMPANIONS[0];
    const glass = GLASS.find(item => item.id === save.glass && earned(item)) || GLASS[0];
    document.body.classList.toggle('reduce-motion', reducedMotion());
    document.body.classList.toggle('low-power', lowPower());
    $('soundHint').hidden = !save.settings.sound || soundUnlocked;
    document.body.dataset.glass = glass.id;
    document.body.dataset.charm = CHARMS.some(item => item.id === save.charm && earned(item)) ? save.charm : 'none';
    COLORS = PALETTES[glass.theme] || PALETTES.default;
    // repaint any liquid already on the board so a skin switch applies live
    for (const seg of document.querySelectorAll('.seg')) {
      const use = seg.querySelector('use');
      if (use) seg.style.setProperty('--liquid', COLORS[+use.getAttribute('href').slice(2)]);
    }
    $('companionStage').hidden = !save.settings.showCompanion;
    $('companionName').textContent = companion.name;
    updateHintControls();
    $('winCompanion').hidden = !save.settings.showCompanion;
    for (const id of ['companionSprite', 'companionBadge', 'winCompanion']) {
      const sprite = $(id);
      rest(sprite);
      sprite.dataset.companion = companion.id;
      sprite.classList.toggle('companion-atlas', !!companion.poses);
      Village.animateCharacter(sprite, companion.id);
    }
  }
  const dailyCompanion = $('btnDaily').querySelector('.companion-sprite');
  Village.animateCharacter(dailyCompanion, dailyCompanion.dataset.companion);
  systemMotion.addEventListener('change', () => {
    syncAppearance();
    if (reducedMotion()) Village.stopMotion();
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
    const thinking = event === 'hint' || event === 'tap-hint';
    const worried = event === 'oops';
    const actor = sprite.dataset.companion;
    const lift = celebrate ? -11 : worried ? 2 : event === 'bottle' ? -6 : -3;
    const turn = { otter: -8, panda: 12, robot: 3, axolotl: -21, hermit: 15, lighthouse: 5 }[actor];
    const twirl = celebrate && actor === 'axolotl';
    const step = celebrate && actor === 'hermit' ? 6 : 0;
    const action = sprite.animate([
      { transform: 'translate(0, 0) rotate(0)' },
      { offset: .34, transform: 'translate(' + step + 'px, ' + lift + 'px) rotate(' + (twirl ? -125 : turn) + 'deg) scale(' + (worried ? .92 : 1.1) + ')' },
      { offset: .67, transform: 'translate(' + -step + 'px, -2px) rotate(' + (twirl ? -290 : turn / -2) + 'deg)' },
      { transform: 'translate(0, 0) rotate(' + (twirl ? -360 : 0) + 'deg)' }
    ], { duration: celebrate ? 720 : thinking ? 660 : 440, easing: 'ease-out' });
    reactions.set(sprite, action);
    action.onfinish = () => {
      if (reactions.get(sprite) === action) rest(sprite);
    };
  }

  function setRewardPreview(item, key) {
    const art = $('rewardPreviewArt');
    art.className = (key === 'companion' ? 'companion-sprite' : 'glass-swatch') + (item.poses ? ' companion-atlas' : '');
    delete art.dataset.companion; delete art.dataset.glass;
    art.dataset[key] = item.id;
    $('rewardPreviewName').textContent = item.name;
    const locked = !earned(item);
    $('rewardPreviewHint').textContent = locked ? (item.goal || 'Beat level ' + item.milestone) : save[key] === item.id ? 'Selected' : 'Unlocked';
    $('rewardPreview').classList.toggle('locked', locked);
    if (!reducedMotion() && !lowPower()) { art.classList.remove('pop'); void art.offsetWidth; art.classList.add('pop'); }
  }

  function renderChoices(container, items, key) {
    if (key === 'companion') Village.clearCharacters($(container));
    $(container).replaceChildren(...items.map(item => {
      const button = document.createElement('button');
      button.className = 'reward-choice';
      button.disabled = !earned(item) && (!item.price || diamondBalance() < item.price);
      button.setAttribute('aria-pressed', String(save[key] === item.id));
      button.dataset.choice = item.id;
      const art = document.createElement('span');
      art.className = { companion: 'companion-sprite', glass: 'glass-swatch', charm: 'charm-swatch' }[key];
      art.dataset[key] = item.id;
      if (key === 'charm') art.textContent = item.id === 'star' ? '★' : '—';
      if (item.poses) art.classList.add('companion-atlas');
      if (key === 'companion') Village.animateCharacter(art, item.id);
      art.setAttribute('aria-hidden', 'true');
      const label = document.createElement('strong');
      label.textContent = item.name;
      const state = document.createElement('small');
      state.textContent = choiceText(item, earned(item), save[key] === item.id);
      button.append(art, label, state);
      button.onclick = () => selectCosmetic(item, () => {
        save[key] = item.id;
        persist();
        syncAppearance();
        setRewardPreview(item, key);
        renderChoices(container, items, key);
        $(container).querySelector('[aria-pressed="true"]').focus();
      }, button);
      return button;
    }));
  }

  function choiceText(item, unlocked, selected) {
    if (unlocked) return selected ? 'Selected' : 'Unlocked';
    if (item.price) return item.price + ' diamonds';
    return item.goal || (item.chapter ? 'Clear chapter ' + item.chapter : 'Beat level ' + item.milestone);
  }

  function selectCosmetic(item, equip, button) {
    if (!item.price || owns(item)) { equip(); return; }
    if (diamondBalance() < item.price) return;
    confirm('Spend ' + item.price + ' diamonds on ' + item.name + '?', () => {
      if (owns(item) || diamondBalance() >= item.price) {
        if (!owns(item)) save.cosmetics.push(item.id);
        equip();
        renderChoices('glassChoices', GLASS, 'glass');
        renderChoices('charmChoices', CHARMS, 'charm');
        renderOutfits();
        updateDiamondDisplays();
        const shop = $('companionBox').hidden ? $('outfitBox') : $('companionBox');
        shop.querySelector('[data-choice="' + item.id + '"]')?.focus();
      }
    }, 'Spend ' + item.price + ' diamonds', button);
  }

  function vibrate(duration) {
    if (save.settings.haptics && navigator.vibrate) navigator.vibrate(duration);
  }

  // ---------- sound ----------
  let ac = null, oceanBuffer = null, oceanLoop = null, openingSoundPending = false;
  function soundContext() {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function unlockSound() {
    if (soundUnlocked || !save.settings.sound) return;
    try {
      const context = soundContext();
      if (context.state === 'running') {
        soundUnlocked = true;
        $('soundHint').hidden = true;
        playOpeningSound();
      } else context.resume().then(() => {
        soundUnlocked = true;
        $('soundHint').hidden = true;
        playOpeningSound();
      }).catch(() => {});
    } catch (e) { $('soundHint').hidden = true; }
  }
  document.addEventListener('pointerup', unlockSound);
  document.addEventListener('keydown', unlockSound);
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && !button.disabled && !button.classList.contains('tube')) beep(540, .045, 'sine', .024);
  }, true);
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
  function beep(freq, dur, type, vol, delay = 0) {
    if (!save.settings.sound || document.hidden) return;
    try {
      soundContext();
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.value = freq;
      const start = ac.currentTime + delay;
      g.gain.setValueAtTime(.001, start);
      g.gain.linearRampToValueAtTime(vol || .08, start + .008);
      g.gain.exponentialRampToValueAtTime(.0001, start + dur);
      o.connect(g); g.connect(ac.destination); o.start(start); o.stop(start + dur);
    } catch (e) { }
  }
  function playOpeningSound() {
    if (!openingSoundPending || !save.settings.sound || !ac || ac.state !== 'running' ||
        !$('game').classList.contains('active')) return;
    openingSoundPending = false;
    beep(440, .18, 'sine', .032);
    beep(660, .24, 'sine', .028, .075);
  }

  function pourSound(seconds = .24) {
    if (!save.settings.sound || document.hidden) return;
    try {
      const context = soundContext();
      const sample = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
      const data = sample.getChannelData(0);
      let water = 0;
      for (let i = 0; i < data.length; i++) {
        const t = i / context.sampleRate;
        const ripple = .68 + .18 * Math.sin(2 * Math.PI * 29 * t) + .12 * Math.sin(2 * Math.PI * 53 * t);
        const noise = Math.random() * 2 - 1;
        water += (noise - water) * .18;
        data[i] = (.73 * water + .27 * noise) * ripple;
      }
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      const now = context.currentTime;
      source.buffer = sample;
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(2600, now + seconds);
      source.playbackRate.setValueAtTime(1, now);
      source.playbackRate.linearRampToValueAtTime(1.18, now + seconds);
      gain.gain.setValueAtTime(.001, now);
      gain.gain.linearRampToValueAtTime(.23, now + .034);
      gain.gain.exponentialRampToValueAtTime(.001, now + seconds);
      source.connect(filter).connect(gain).connect(context.destination);
      source.start(now);
      source.stop(now + seconds);
    } catch (e) { /* audio can be unavailable */ }
  }
  function fullBottleSound(multiplier = 1) {
    [659.25, 987.77, 1318.51].forEach((frequency, index) =>
      beep(frequency * multiplier, .20, index === 0 ? 'triangle' : 'sine', .05, index * .039));
  }
  function winSound(delay = 0) {
    if (!save.settings.sound || document.hidden) return;
    try {
      const context = soundContext();
      const start = context.currentTime + delay / 1000;
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((frequency, index) => {
        const at = start + index * .073;
        const tone = context.createOscillator();
        const gain = context.createGain();
        tone.type = index < 3 ? 'triangle' : 'sine';
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(.001, at);
        gain.gain.linearRampToValueAtTime(index < 3 ? .14 : .10, at + .014);
        gain.gain.exponentialRampToValueAtTime(.001, at + .30);
        tone.connect(gain).connect(context.destination);
        tone.start(at);
        tone.stop(at + .30);
      });
    } catch (e) { /* audio can be unavailable */ }
  }
  const sfx = { pick: () => beep(1180, .065, 'sine', .035), pour: pourSound,
    splash: () => beep(380, .075, 'sine', .025), bad: () => beep(140, .18, 'square', .05), win: winSound };

  // ---------- screens ----------
  function show(id) {
    const changed = !$(id).classList.contains('active');
    const fromMap = $('home').classList.contains('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    if (changed) {
      window.Capacitor?.Plugins?.EmulatorRendering?.setGameplayVisible({ visible: id === 'game' })
        .catch(error => console.warn('Could not switch emulator rendering mode', error));
      window.scrollTo({top: 0, behavior: 'instant'});
      if (!reducedMotion() && !lowPower() && (id === 'home' || (id === 'game' && fromMap))) {
        $(id).animate([{ opacity: .65 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
      }
    }
    if (id !== 'game') { rest($('companionSprite')); rest($('winCompanion')); }
  }
  const chapterOf = id => CHAPTERS.find(c => id >= c.from && id <= c.to) || CHAPTERS[0];
  let lastVillageHop = null;
  let viewChapter = null; // chapter shown on the map (null = the player's current chapter)
  // A level counts as "in progress" only once a move was made; just opening an old level to look at it
  // must not hide the player's real current level.
  const resumable = () => !!(save.inProgress?.moves?.length || save.inProgress?.extraBottle || save.inProgress?.redo?.length);
  const campaignFrontier = () => LEVELS.find(puzzle => !save.stars[puzzle.id])?.id ?? LEVELS.length + 1;
  const campaignLimit = (frontier = campaignFrontier()) => Math.min(LEVELS.length, frontier + CAMPAIGN_LOOKAHEAD);
  function nextCampaignLevel(id) {
    const frontier = campaignFrontier();
    if (id < campaignLimit(frontier)) return id + 1;
    return frontier <= LEVELS.length ? frontier : null;
  }
  function campaignAction() {
    const id = campaignFrontier();
    if (id > LEVELS.length) return { id: LEVELS[0].id, label: 'Replay level ' };
    const saved = savedBoard(id);
    const active = saved?.moves.length || saved?.extraBottle || saved?.redo?.length;
    return { id, label: active ? 'Continue level ' : 'Play level ' };
  }
  function villagePrizes(id, chapter) {
    const prize = [];
    if (id % 5 === 0) prize.push('Candy');
    for (const glass of GLASS) if (glass.milestone === id) prize.push(glass.name);
    for (const companion of COMPANIONS) if (companion.milestone === id) prize.push(companion.name);
    if (id === chapter.to) {
      prize.push('Village flag');
      const outfit = OUTFITS.find(item => item.chapter === chapter.id);
      if (outfit) prize.push(outfit.name + ' outfit');
    }
    return prize;
  }

  function focusVillageStop(instant = false) {
    const grid = $('levelGrid');
    const stop = grid.querySelector('[data-id="' + campaignAction().id + '"]') || grid.querySelector('.lvl');
    if (!stop) return;
    const header = $('home').querySelector('.village-hud').getBoundingClientRect();
    const dock = $('home').querySelector('.village-dock').getBoundingClientRect();
    const rect = stop.getBoundingClientRect();
    const visibleCenter = (header.bottom + dock.top) / 2;
    window.scrollTo({
      top: window.scrollY + rect.top + rect.height / 2 - visibleCenter,
      behavior: instant || reducedMotion() ? 'instant' : 'smooth'
    });
  }

  const currentStopObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      target.classList.add('tap-cue-visible');
      currentStopObserver.unobserve(target);
    }
  }, { threshold: .65 }) : null;

  function renderHome(animateJourney = false) {
    currentStopObserver?.disconnect();
    updateWorkshopCards();
    const action = campaignAction();
    const frontier = campaignFrontier();
    const playableThrough = campaignLimit(frontier);
    const ch = viewChapter || chapterOf(action.id).id; viewChapter = ch;
    const C = CHAPTERS[ch - 1];
    $('home').style.setProperty('--chapter-hue', activeGlassHue(173 + (ch - 1) * 15));
    const strip = $('chapterStrip');
    strip.replaceChildren(...CHAPTERS.map((chapter, index) => {
      const levels = LEVELS.slice(chapter.from - 1, chapter.to);
      const cleared = levels.filter(stop => save.stars[stop.id]).length;
      const complete = cleared === levels.length;
      const locked = chapter.from > playableThrough;
      const current = chapter.id === ch;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.classList.toggle('on', current);
      button.classList.toggle('locked', locked);
      button.classList.toggle('done', complete);
      button.style.setProperty('--chapter-tint', [159, 187, 247, 24, 304, 199, 101, 265, 349, 43][index % 10]);
      button.style.setProperty('--chapter-art-x', (index % 2 ? 100 : 0) + '%');
      button.style.setProperty('--chapter-art-y', Math.floor(index / 2) * 23 + '%');
      button.style.setProperty('--chapter-fill', cleared / levels.length * 100 + '%');
      if (current) button.setAttribute('aria-current', 'true');
      const status = locked ? 'Preview' : complete ? 'Flag earned' : current ? 'On map' : 'Explore';
      button.innerHTML = '<span class="chapter-number" aria-hidden="true">' + chapter.id + '</span>'
        + '<span class="chapter-destination"></span><small class="chapter-range"></small>'
        + '<span class="chapter-status" aria-hidden="true">' + status + '</span>'
        + '<span class="chapter-progress" aria-hidden="true"><i></i></span>';
      button.querySelector('.chapter-destination').textContent = chapter.name;
      button.querySelector('.chapter-range').textContent = 'Levels ' + chapter.from + '–' + chapter.to
        + (locked ? '' : ' · ' + cleared + '/' + levels.length + ' cleared');
      button.setAttribute('aria-label', 'Chapter ' + chapter.id + ', ' + chapter.name + ', levels ' + chapter.from + ' to ' + chapter.to
        + (locked ? ', locked, preview available' : ', ' + cleared + ' of ' + levels.length + ' cleared')
        + (complete ? ', flag earned' : ''));
      button.onclick = () => {
        closeChapters();
        goToVillageChapter(chapter.id);
      };
      return button;
    }));
    const ls = LEVELS.filter(l => l.id >= C.from && l.id <= C.to);
    const got = ls.reduce((n, l) => n + (save.stars[l.id] || 0), 0), cleared = ls.filter(l => save.stars[l.id]).length;
    const chapterLabel = 'Chapter ' + C.id + ' · ' + C.name;
    const starLabel = '★ ' + got + ' / ' + ls.length * 3;
    const clearLabel = cleared + ' / ' + ls.length + ' cleared';
    const chapterChanged = $('chapterTitle').textContent !== chapterLabel;
    const statsChanged = $('chapterStars').textContent !== starLabel || $('chapterClears').textContent !== clearLabel;
    if (chapterChanged) {
      $('chapterNumber').textContent = 'Chapter ' + C.id;
      $('chapterName').textContent = C.name;
    }
    if (statsChanged) {
      $('chapterStars').textContent = starLabel;
      $('chapterClears').textContent = clearLabel;
    }
    const world = $('villageWorld');
    world.style.setProperty('--map-chapter-progress', cleared / ls.length);
    if ((chapterChanged || statsChanged) && !reducedMotion()) {
      world.classList.remove('chapter-enter');
      void world.offsetWidth;
      world.classList.add('chapter-enter');
    }
    $('btnPrevCh').disabled = ch <= 1; $('btnNextCh').disabled = ch >= CHAPTERS.length;
    const gate = $('btnVillageGate');
    gate.hidden = ch === CHAPTERS.length;
    gate.textContent = ch < CHAPTERS.length ? 'Explore ' + CHAPTERS[ch].name + ' ›' : '';
    const g = $('levelGrid');
    const { points, marker } = Village.renderRoad(g, ls.length, ch, currentOutfit().id);
    const boatStop = Math.min(frontier, LEVELS.length);
    marker.hidden = boatStop < C.from || boatStop > C.to;
    if (!marker.hidden) {
      const target = points[boatStop - C.from];
      const from = animateJourney && lastVillageHop === boatStop - 1
        ? points[lastVillageHop - C.from] || { x: target.x, y: target.y - 26 }
        : null;
      Village.move(marker, target, from, reducedMotion());
      if (from) lastVillageHop = null;
    }
    const flags = CHAPTERS.filter(chapterCleared).length;
    $('chaptersSummary').textContent = CHAPTERS.length + ' chapters · ' + flags + ' flags earned';
    const candies = LEVELS.filter(level => level.id % 5 === 0 && save.stars[level.id]).length;
    $('villagePrizes').textContent = '🍬 ' + candies + ' candy · 🚩 ' + flags + ' / ' + CHAPTERS.length + ' flags';
    const chapterOutfit = OUTFITS.find(outfit => outfit.chapter === ch);
    $('chapterPrize').classList.toggle('flag-earned', cleared === ls.length);
    $('chapterPrizeText').textContent = (cleared === ls.length ? 'Flag and supply pass earned' : 'Clear this chapter for a flag and supply pass')
      + (chapterOutfit ? ' · ' + chapterOutfit.name + ' outfit' : '');
    const [finale, guide] = CHAPTER_GUIDES[ch - 1];
    $('chapterGuide').textContent = guide;

    const companionStops = COMPANIONS.filter(item => item.milestone >= C.from && item.milestone <= C.to)
      .sort((a, b) => a.milestone - b.milestone);
    Village.addWildlife(g, points, companionStops.map(item => item.milestone - C.from));
    function addCompanionSign(companion, point) {
      const sign = document.createElement('button');
      sign.type = 'button';
      sign.className = 'village-companion-unlock';
      sign.classList.toggle('earned', earned(companion));
      sign.setAttribute('aria-label', companion.name + (earned(companion) ? ', unlocked' : ', beat level ' + companion.milestone + ' to unlock'));
      const portrait = document.createElement('span');
      portrait.className = 'companion-sprite' + (companion.poses ? ' companion-atlas' : '');
      portrait.dataset.companion = companion.id;
      Village.animateCharacter(portrait, companion.id);
      portrait.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = companion.name;
      const progress = document.createElement('small');
      progress.textContent = earned(companion) ? 'Unlocked' : 'Level ' + companion.milestone;
      sign.append(portrait, label, progress);
      sign.onclick = () => $('btnCompanions').click();
      Village.place(sign, { x: point.x < 190 ? 269 : 91, y: point.y });
      g.append(sign);
    }

    for (const companion of companionStops) addCompanionSign(companion, points[companion.milestone - C.from]);

    ls.forEach((l, index) => {
      const b = document.createElement('button'); b.className = 'lvl'; b.dataset.id = l.id;
      const locked = l.id > playableThrough; const st = save.stars[l.id] || 0;
      b.classList.toggle('cleared', st > 0);
      const unfinished = !locked && savedBoard(l.id)?.moves.length;
      if (unfinished) b.classList.add('unfinished');
      if (locked) b.classList.add('locked');
      if (l.id === action.id) {
        b.classList.add('current');
        b.setAttribute('aria-current', 'step');
      }
      const prizes = villagePrizes(l.id, C);
      const shortPrize = l.id === action.id ? 'You are here' : l.id === C.to ? 'Chapter flag' : prizes.find(prize => prize !== 'Candy');
      b.classList.toggle('chapter-finale', l.id === C.to);
      b.innerHTML = '<span>' + l.id + '</span><span class="stop-stars" aria-hidden="true">' + [1, 2, 3].map(k =>
        '<svg class="' + (k <= st ? 'earned' : 'off') + '" viewBox="0 0 64 64"><use href="#victory-star"/></svg>').join('') + '</span>'
        + (locked ? '<span class="stop-lock" aria-hidden="true"></span>' : '')
        + (shortPrize ? '<span class="stop-reward" aria-hidden="true">' + shortPrize + '</span>' : '')
        + (l.id === action.id ? '<span class="stop-tap-cue" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#nav-tap"/></svg></span>' : '');
      b.setAttribute('aria-label', 'Level ' + l.id + (l.id === C.to ? ', ' + finale + ' finale' : '')
        + (locked ? ', locked until the current level reaches ' + (l.id - CAMPAIGN_LOOKAHEAD) : ', ' + st + ' stars' + (unfinished ? ', saved position' : ''))
        + ', up to 3 stars' + (prizes.length ? ', rewards: ' + prizes.join(', ') : ''));
      b.title = (l.id === C.to ? finale + ' · ' : '') + 'Up to 3 stars' + (prizes.length ? ' · ' + prizes.join(' · ') : '');
      Village.place(b, points[index]);
      b.disabled = locked; b.onclick = () => startLevel(l.id);
      g.appendChild(b);
      if (l.id === action.id) currentStopObserver?.observe(b);
    });
    const total = Object.values(save.stars).reduce((a, b) => a + b, 0);
    $('mapStarTotal').textContent = total;
    $('totalStars').setAttribute('aria-label', total + ' of ' + LEVELS.length * 3 + ' campaign stars');
    updateDiamondDisplays();
    $('btnPlay').textContent = action.label + action.id;
    $('mapCurrentLabel').textContent = (action.label === 'Replay level ' ? action.label : 'Current level ') + action.id;
    $('mapCurrentStop').setAttribute('aria-label', 'Find your current level, level ' + action.id);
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
    if (!history.length && !extraBottle && !redoMoves.length) {
      removeBoard(id);
    } else {
      save.parkedBoards = save.parkedBoards.filter(board => board.level !== id);
      if (resumable() && save.inProgress.level !== id) save.parkedBoards.push(save.inProgress);
      save.inProgress = { level: id, moves, ...(level.wideVial && { wideVial: true }),
        ...(extraBottle && { extraBottle: true }), ...(redoMoves.length && { redo: redoMoves }) };
    }
    persist();
  }

  function startLevel(id, resume = true) {
    if (!Number.isInteger(id) || id < 1 || id > campaignLimit()) return;
    bonus = null;
    const saved = resume ? savedBoard(id) : null;
    const original = LEVELS[id - 1];
    enterBoard(campaignBoard(original, saved), saved?.moves, saved);
  }

  function campaignBoard(original, saved) {
    const par = WIDE_VIAL_PARS.get(original.id);
    // Older in-progress pours keep their original capacity until the run ends.
    if (!par || ((saved?.moves.length || saved?.redo?.length) && !saved.wideVial)) return original;
    const caps = original.caps.slice();
    caps[caps.indexOf(1)] = 2;
    return { ...original, caps, par, wideVial: true };
  }

  function enterBoard(puzzle, moves, saved) {
    level = puzzle;
    tubes = FP.clone(level.tubes); caps = level.caps.slice(); history = []; redoMoves = []; selected = -1; busy = false; won = false;
    combo = 0; lastBottleAt = 0;
    extraBottle = !!saved?.extraBottle;
    if (extraBottle) { caps.push(FP.UNITS); tubes.push([]); }
    redoMoves = saved?.redo?.slice() || [];
    for (const [i, j] of moves || []) {
      const next = FP.applyMove(tubes, caps, i, j);
      if (!next) break;
      history.push({ t: tubes, m: [i, j] });
      tubes = next;
    }
    $('btnHome').setAttribute('aria-label', bonus ? 'Back to ' + (bonus.kind === 'daily' ? 'daily puzzles' : 'challenges') : 'Levels');
    $('game').style.setProperty('--chapter-hue', activeGlassHue(bonus ? (bonus.kind === 'daily' ? 167 : 259) : 173 + (chapterOf(level.id).id - 1) * 15));
    rest($('companionSprite')); rest($('winCompanion'));
    $('btnBoosters').hidden = !!bonus || level.id < 6;
    show('game'); layout(); render(); setupTips();
    if (!reducedMotion() && !lowPower()) {
      const direction = history.length ? 8 : 15;
      board.animate([{ opacity: .65, transform: 'translateY(' + direction + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: 290, easing: 'cubic-bezier(.2,.7,.25,1)' });
    }
    openingSoundPending = save.settings.sound && !FP.isWin(tubes);
    if (openingSoundPending && (soundUnlocked || navigator.userActivation?.isActive)) {
      unlockSound();
      playOpeningSound();
    }
    if (FP.isWin(tubes)) {
      if (level.tutorial) { save.tutorialDone = true; $('tip').hidden = true; }
      win(false);
    }
  }
  function setupTips() {
    tutStep = 0; const tip = $('tip'); tip.hidden = true;
    if (bonus) return;
    if (level.tutorial && history.length < 2) { tutStep = history.length ? 3 : 1; tutorial(); }
    else if (level.id === 2 && !won) showTip('Use an <b>empty bottle</b> to set a color aside.');
    else if (level.id === 3) showTip('Try it on your own. Tap <b>Hint</b> if you get stuck.');
    else if (level.id === 5 && !save.stars[5]) showTip('Finish this puzzle to unlock <b>Tide glass</b>.');
    else if (level.id === 101) showTip(level.wideVial
      ? 'The <b>wide vial</b> holds two drops of the same color.'
      : 'This saved puzzle has a <b>one-drop vial</b>.');
    else if (level.id === chapterOf(level.id).to) showTip('<b>' + CHAPTER_GUIDES[chapterOf(level.id).id - 1][0] + '</b> · Chapter finale');
    else if (level.vialIntro) showTip('The small <b>vial</b> holds one drop.');
    else if (level.twoVialIntro) showTip(level.wideVial
      ? 'Use the <b>wide vial</b> for two drops and the small vial for one.'
      : 'Use the <b>two vials</b> to hold a drop each.');
    else if (level.scatterIntro) showTip('Partly filled bottles give you space to sort.');
    else if (level.id === chapterOf(level.id).from && level.id > 1) {
      const chapter = chapterOf(level.id);
      showTip('<b>Chapter ' + chapter.id + ': ' + chapter.name + '</b><br>' + CHAPTER_GUIDES[chapter.id - 1][1]);
    }
  }
  function showTip(html) { const tip = $('tip'); tip.innerHTML = html; tip.hidden = false; }
  function tutorial() {
    clearPointer();
    if (tutStep === 1) { showTip('<b>Tap the first bottle.</b>'); pointAt(0); }
    else if (tutStep === 2) { showTip('Pour onto the <b>same top color</b> or into an <b>empty bottle</b>.'); pointAt(1); }
    else if (tutStep === 3) {
      showTip('One left! Pour the last <b>' + NAMES[0] + '</b> drop into the first bottle.');
      pointAt(selected === -1 ? 2 : 0);
    }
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
    pointer.innerHTML = '<svg viewBox="0 0 24 24"><use href="#nav-tap"/></svg>';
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
    const helperHeight = $('btnBoosters').parentElement.offsetHeight;
    const availH = Math.max(160, window.innerHeight - 230 - companionHeight - helperHeight);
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
      const el = document.createElement('button'); el.className = 'tube' + (caps[i] < FP.UNITS ? ' vial' : '');
      if (caps[i] === 2) el.classList.add('wide-vial');
      el.style.setProperty('--h', (caps[i] * u + 8) + 'px');
      el.dataset.i = i;
      const solid = t.length === FP.UNITS && t.every(x => x === t[0]);
      if (solid) el.classList.add('done'); if (i === selected) el.classList.add('sel');
      t.forEach(color => el.appendChild(liquidSegment(color)));
      el.setAttribute('aria-label', (caps[i] === 2 ? 'Wide vial, holds two drops. ' : caps[i] === 1 ? 'Vial ' : 'Bottle ') + (i + 1) + ': ' + (t.length ? t.map(c => NAMES[c]).join(', ') + ' (bottom to top)' : 'empty'));
      el.addEventListener('pointerdown', ev => {
        if (!ev.isPrimary || ev.button !== 0) return;
        ev.preventDefault();
        onTap(i);
      });
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onTap(i); } });
      elIndex[i] = board.children.length; board.appendChild(el);
    });
    $('lvlName').textContent = bonus ? (bonus.kind === 'daily' ? 'Daily · ' + dailyName(bonus.id) : level.title) : 'Level ' + level.id;
    $('movesValue').textContent = history.length;
    $('goalValue').textContent = level.par;
    $('moveInfo').setAttribute('aria-label', history.length + ' pours taken. Three-star goal: ' + level.par + ' pours.');
    $('btnMenu').disabled = busy;
    $('btnUndo').disabled = !history.length || busy;
    $('btnRedo').disabled = !redoMoves.length || busy;
    $('btnRestart').disabled = !history.length || busy;
    $('btnBoosters').hidden = !!bonus || level.id < 6;
    $('btnBoosters').disabled = busy || won;
    updateHintControls();
    document.body.classList.toggle('nosym', !save.settings.symbols);
    if (ptrIndex >= 0 && level.tutorial && tutStep >= 1 && tutStep <= 3) drawPointer(); else if (ptrIndex >= 0 && !level.tutorial) clearPointer();
  }
  function tubeNode(i) { return board.children[tubeEl(i)]; }

  // ---------- input ----------
  board.addEventListener('pointerdown', event => {
    if (event.target !== board || !board.classList.contains('dense') || !event.isPrimary || event.button !== 0 || busy || won) return;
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

  $('game').addEventListener('pointerdown', event => {
    if (event.defaultPrevented || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    putBottleDown();
  });

  function putBottleDown() {
    if (selected === -1 || busy || won) return;
    tubeNode(selected).classList.remove('sel');
    selected = -1;
    if (level.tutorial && tutStep === 2) tutStep = 1;
    if (level.tutorial) tutorial();
  }

  function onTap(i) {
    if (busy || won) return; // ignore taps during pour animation
    if (selected === -1) {
      if (!tubeNode(i).classList.contains('hint-from')) clearHint();
      if (!tubes[i].length) { bad(i, 'Pick a bottle with liquid.'); return; }
      if (level.tutorial && tutStep === 1 && i !== 0) { bad(i, 'Follow the hand to the first bottle.'); return; }
      if (level.tutorial && tutStep === 3 && i !== 2) { bad(i, 'Pick the bottle with one ' + NAMES[0] + ' drop.'); return; }
      selected = i; sfx.pick(); tubeNode(i).classList.add('sel');
      if (level.tutorial) {
        if (tutStep === 1) tutStep = 2;
        tutorial();
      }
      return;
    }
    if (i === selected) { putBottleDown(); return; }
    const r = FP.checkMove(tubes, caps, selected, i);
    if (!r.ok) {
      const msg = r.reason === 'full' ? 'That bottle is full. Choose a bottle with room.' : r.reason === 'color' ? 'Colors must match. Choose an empty bottle or one with the same top color.' : 'Choose a different bottle.';
      bad(i, msg); return;
    }
    clearHint();
    redoMoves = [];
    pour(selected, i, r.amount);
  }
  function bad(i, msg) { const el = tubeNode(i); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); sfx.bad(); react('oops', i); toast(msg, false, true); vibrate(22); }
  let toastT = 0;
  function toast(msg, good, warning = false) { const t = $('toast'); t.textContent = msg;
    // never cover the tutorial / tip text: sit just below it when it is showing
    const tip = $('tip'); t.style.top = (!tip.hidden && tip.offsetHeight) ? (tip.getBoundingClientRect().bottom + 8) + 'px' : ''; t.classList.toggle('good', !!good); t.classList.toggle('warning', warning); t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), Math.max(2200, 900 + msg.length * 45)); }

  // ---------- pour animation ----------
  function liquidSegment(color) {
    const layer = document.createElement('div');
    layer.className = 'seg';
    layer.style.setProperty('--liquid', COLORS[color]);
    if ([4, 7, 9].includes(color)) layer.classList.add('light-symbol');
    layer.innerHTML = '<svg><use href="#s' + color + '"/></svg>';
    return layer;
  }

  function jetCurve(tail, front, depth, spread, phase, points = 14) {
    if (front - tail < .5) return '';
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

  // Shared canvas over the board for the particle water stream (full-quality pour).
  function fxCanvas() {
    let c = board.querySelector('canvas.fx');
    if (!c) { c = document.createElement('canvas'); c.className = 'fx'; c.setAttribute('aria-hidden', 'true'); board.appendChild(c); }
    const w = board.clientWidth, h = board.clientHeight;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return c;
  }

  function pour(a, b, amount) {
    busy = true;
    const lite = lowPower();  // ponytail: cheaper pour on weak GPUs — one jet stroke, no splash, fewer points
    $('btnMenu').disabled = true;
    $('btnUndo').disabled = true;
    $('btnRedo').disabled = true;
    $('btnHint').disabled = true;
    $('companionStage').disabled = true;
    $('btnRestart').disabled = true;
    $('btnBoosters').disabled = true;
    const next = FP.applyMove(tubes, caps, a, b);
    const moved = tubes[a].slice(-amount);
    const src = tubeNode(a), dst = tubeNode(b);

    // Save when the move is accepted so a force-close during the pour is safe.
    history.push({ t: tubes, m: [a, b] });
    tubes = next;
    selected = -1;
    saveBoard();
    let finished = false, fallback, frame, bottle, stream, fxLayer;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(fallback);
      cancelAnimationFrame(frame);
      bottle?.cancel();
      stream?.remove();
      if (fxLayer) fxLayer.getContext('2d').clearRect(0, 0, fxLayer.width, fxLayer.height);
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
    const angle = direction * Math.min(1.46, Math.asin(Math.min(1, swing / src.offsetHeight)));
    const halfHeight = src.offsetHeight / 2;
    const lip = halfHeight + 2;
    const dx = destinationX - sourceX - Math.sin(angle) * lip;
    const dy = streamTop - src.offsetTop - halfHeight + Math.cos(angle) * lip;
    const tilt = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + angle + 'rad)';
    const selectedPosition = getComputedStyle(src).transform;
    const liftY = Math.min(-15, dy * .2 - 10);
    src.classList.remove('sel');
    src.dataset.pour = direction < 0 ? 'left' : 'right';
    dst.classList.add('receiving');
    src.style.zIndex = 4;
    const duration = POUR_MS + (amount - 1) * 38;
    const liftEnd = .31;
    const releaseEnd = .67;
    const returnStart = .80;
    bottle = src.animate([
      { transform: selectedPosition, easing: 'ease-out' },
      { transform: 'translate(' + dx * .16 + 'px,' + liftY + 'px)', offset: .09, easing: 'cubic-bezier(.26,.05,.25,1)' },
      { transform: tilt, offset: liftEnd },
      { transform: tilt, offset: returnStart, easing: 'cubic-bezier(.34,.06,.42,1)' },
      { transform: 'translateY(0)' }
    ], { duration });

    stream = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    stream.classList.add('stream');
    stream.setAttribute('aria-hidden', 'true');
    stream.style.setProperty('--liquid', COLORS[moved[0]]);
    stream.style.left = destinationX + 'px';
    stream.style.top = streamTop + 'px';
    stream.innerHTML = '<path class="jet-core"/>';
    board.appendChild(stream);
    const jet = stream.firstElementChild;
    const spread = Math.min(2.5, dst.offsetWidth * .05);
    const flowColor = COLORS[moved[0]];
    let fxCtx = null, particles = [], lastFxT = 0;
    if (!lite) {
      fxLayer = fxCanvas();
      fxCtx = fxLayer.getContext('2d');
      lastFxT = performance.now();
      if (fxCtx) stream.style.display = 'none';
    }

    const unit = parseFloat(board.style.getPropertyValue('--u'));
    const destinationStyle = getComputedStyle(dst);
    const bottom = dst.offsetTop + dst.offsetHeight -
      parseFloat(destinationStyle.paddingBottom) - parseFloat(destinationStyle.borderBottomWidth);
    const initialDepth = (next[b].length - amount) * unit;
    const initialDistance = Math.max(4, bottom - initialDepth - streamTop);
    // Travel time of water from lip to surface. Kept above a floor so there is always
    // visible water in transit (the stream = source-released minus destination-received).
    const flight = Math.min(.17, Math.max(.09, Math.sqrt(initialDistance) * 7 / duration));
    const sourceLayers = Array.from(src.children).slice(-amount).reverse();
    const targetLayers = moved.map(liquidSegment);
    const clamp = value => Math.max(0, Math.min(1, value));
    const released = time => {
      const progress = clamp((time - liftEnd) / (releaseEnd - liftEnd));
      return amount * progress * progress * (3 - 2 * progress);
    };

    let sounded = false, tick = 0;
    const draw = () => {
      if (lite && (tick++ & 1)) { if ((bottle.currentTime || 0) / duration < 1) frame = requestAnimationFrame(draw); return; }  // ~30fps on weak GPUs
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
        sfx.pour(duration * (releaseEnd - liftEnd + flight) / 1000);
        sounded = true;
      }
      const contact = initialDistance - received * unit;
      // Stream exists exactly while water is in transit (released by source, not yet received),
      // so drain, column and fill stay in lockstep. Column spans lip (0) to rising surface (contact).
      const streaming = (out - received) > .006 && contact > 2;
      if (!fxCtx) {
        const sway = Math.min(spread, contact * .35);
        jet.setAttribute('d', streaming ? jetCurve(0, contact, initialDistance, sway, time * 22, 6) : '');
      }
      if (fxCtx) {
        const nowT = performance.now();
        let dt = (nowT - lastFxT) / 1000; lastFxT = nowT; dt = Math.min(dt, .05);
        const lipX = destinationX, lipY = streamTop, surfaceY = streamTop + contact;
        fxCtx.clearRect(0, 0, fxLayer.width, fxLayer.height);
        if (streaming && contact > 2) {
          const tubeW = dst.offsetWidth;
          const thickness = Math.max(.19, clamp((out - received) / (amount * .3)));
          const wTop = tubeW * .26 * thickness, wBot = tubeW * .16 * thickness;
          const ph = time * 20, span = surfaceY - lipY;
          const wave = y => Math.sin(y * .055 + ph) * 2.2 * Math.sin(Math.PI * clamp((y - lipY) / span));
          const widthAt = f => (wTop + (wBot - wTop) * f) / 2;
          const steps = 12;
          fxCtx.beginPath();
          for (let s = 0; s <= steps; s++) { const f = s / steps, y = lipY + span * f, cx = lipX + wave(y), w = widthAt(f); s ? fxCtx.lineTo(cx - w, y) : fxCtx.moveTo(cx - w, y); }
          for (let s = steps; s >= 0; s--) { const f = s / steps, y = lipY + span * f, cx = lipX + wave(y), w = widthAt(f); fxCtx.lineTo(cx + w, y); }
          fxCtx.closePath();
          const g = fxCtx.createLinearGradient(lipX - wTop / 2, 0, lipX + wTop / 2, 0);
          g.addColorStop(0, flowColor); g.addColorStop(.27, '#ffffffa8'); g.addColorStop(.53, flowColor); g.addColorStop(1, flowColor);
          fxCtx.fillStyle = g; fxCtx.fill();
          // a little spray where it meets the surface
          if (Math.random() < .7) particles.push({ x: lipX + wave(surfaceY) + (Math.random() - .5) * wBot, y: surfaceY, vx: (Math.random() - .5) * 150, vy: -70 - Math.random() * 95, r: 1.5 + Math.random() * 1.4, life: 1 });
        }
        fxCtx.fillStyle = flowColor;
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.vy += 1500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 2.6;
          if (p.life <= 0) { particles.splice(i, 1); continue; }
          fxCtx.globalAlpha = Math.max(0, p.life);
          fxCtx.beginPath(); fxCtx.arc(p.x, p.y, p.r, 0, 6.283); fxCtx.fill();
        }
        fxCtx.globalAlpha = 1;
      }
      if (time < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    bottle.onfinish = finish;
    fallback = setTimeout(finish, duration + 300);
  }
  function afterMove(b) {
    if (level.tutorial) { tutStep = history.length === 1 ? 3 : 4; tutorial(); }
    const t = tubes[b];
    const full = t.length === FP.UNITS && t.every(color => color === t[0]);
    if (full) {
      const bottle = tubeNode(b);
      bottle.style.setProperty('--brim-liquid', COLORS[t[0]]);
      bottle.classList.add('brim-full');
      const now = performance.now();
      combo = now - lastBottleAt < 8000 ? combo + 1 : 1;
      lastBottleAt = now;
      fullBottleSound(1 + Math.min(3, combo - 1) * .08);
      if (combo >= 2 && !FP.isWin(tubes)) {
        toast(combo + ' bottles in a row!', true);
        if (!reducedMotion() && !lowPower()) $('toast').animate([
          { scale: .88 }, { scale: 1.08, offset: .55 }, { scale: 1 }
        ], { duration: 300, easing: 'ease-out' });
      }
      vibrate(12);
      react('bottle');
    }
    if (FP.isWin(tubes)) return win(true, full ? 165 : 0);
    // dead-end detection (cheap): no legal useful move at all
    if (!FP.usefulMoves(tubes, caps).length) toast('No moves left. Tap Undo or Hint.', false);
  }

  // ---------- tools ----------
  function undo() {
    if (busy || won || !history.length) return;
    const previous = history.pop();
    redoMoves.push(previous.m);
    tubes = previous.t;
    combo = 0;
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
    tubes = FP.clone(level.tubes);
    if (extraBottle) tubes.push([]);
    history = []; redoMoves = []; selected = -1; combo = 0;
    saveBoard(); render(); setupTips();
  }

  const BOOSTERS = [
    { id: 'boostBottle', title: 'an extra bottle', price: 5, pass: true, ready: () => !extraBottle, apply: () => {
      extraBottle = true;
      caps.push(FP.UNITS);
      tubes = [...tubes, []];
      history = history.map(step => ({ ...step, t: [...step.t, []] }));
    } },
    { id: 'boostHints', title: 'two extra hints', price: 4, pass: true,
      ready: () => !save.hintUpgrades[hintKey()], apply: () => {
        save.hintUpgrades[hintKey()] = BONUS_HINTS;
      } },
    { id: 'boostRewind', title: 'Undo all', price: 3, ready: () => history.length > 0, apply: () => {
      redoMoves.push(...history.map(step => step.m).reverse());
      tubes = history[0].t;
      history = [];
    } },
    { id: 'boostMagnet', title: 'Color magnet', price: 8, ready: () => true, apply: () => {
      const solution = solveFrom(tubes);
      if (!solution.solved) return false;
      const steps = [];
      let state = tubes;
      for (const move of solution.path) {
        const next = FP.applyMove(state, caps, ...move);
        steps.push({ t: state, m: move });
        state = next;
        const target = state[move[1]];
        if (target.length === FP.UNITS && FP.runLen(target) === FP.UNITS) break;
      }
      if (!steps.length) return false;
      history.push(...steps);
      tubes = state;
      redoMoves = [];
    } }
  ];

  function openBoosters() {
    if (bonus || level.id < 6 || busy || won) return;
    const balance = diamondBalance();
    const passes = supplyPasses();
    $('boosterBalance').textContent = '💎 ' + balance + ' available · ' + passes + (passes === 1 ? ' supply pass' : ' supply passes');
    for (const booster of BOOSTERS) {
      const button = $(booster.id);
      const usePass = booster.pass && passes > 0;
      const priceLabel = button.querySelector('.boost-cost');
      if (priceLabel) priceLabel.textContent = booster.ready() ? (usePass ? '1 supply pass' : booster.price + ' diamonds') : 'Already used here';
      button.disabled = !booster.ready() || (!usePass && balance < booster.price);
    }
    $('game').inert = true;
    $('boosterBox').hidden = false;
    $('btnCloseBoosters').focus();
  }
  function closeBoosters() {
    $('boosterBox').hidden = true;
    $('game').inert = false;
    $('btnBoosters').focus();
  }
  $('btnBoosters').onclick = openBoosters;
  $('btnCloseBoosters').onclick = closeBoosters;
  for (const booster of BOOSTERS) $(booster.id).onclick = () => {
    const puzzle = level;
    const usePass = booster.pass && supplyPasses() > 0;
    const cost = usePass ? '1 supply pass' : booster.price + ' diamonds';
    confirm('Use ' + cost + ' for ' + booster.title + '?', () => {
      if (puzzle !== level || busy || won || !booster.ready() ||
          (usePass ? supplyPasses() < 1 : diamondBalance() < booster.price)) return;
      closeBoosters();
      if (booster.apply() === false) {
        toast('The magnet has no clear route. Try Undo or an extra bottle.');
        return;
      }
      combo = 0;
      if (usePass) save.supplyPassesUsed++;
      else save.boosterSpent += booster.price;
      selected = -1;
      saveBoard(); layout(); render();
      if (FP.isWin(tubes)) win();
      else toast(booster.id === 'boostHints' ? 'Two extra hints added' : 'Booster used', true);
    }, 'Use ' + cost, $(booster.id));
    $('btnNo').focus();
  };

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
  const hintKey = () => bonus ? bonus.kind + ':' + bonus.id : 'level:' + level?.id;
  const hintsLeft = () => Math.max(0, HINT_LIMIT + (save.hintUpgrades[hintKey()] || 0) - (save.hintsUsed?.[hintKey()] || 0));

  function updateHintControls() {
    const left = hintsLeft();
    const exhausted = left === 0;
    const count = left + (left === 1 ? ' hint left' : ' hints left');
    $('hintCount').textContent = left;
    $('btnHint').setAttribute('aria-label', 'Hint, ' + count);
    $('btnHint').disabled = busy || exhausted;
    const companion = $('companionName').textContent;
    $('companionStage').setAttribute('aria-label', exhausted
      ? companion + ', no hints left for this puzzle'
      : 'Ask ' + companion + ' for a hint, ' + count);
    $('companionStage').disabled = busy || exhausted;
    $('companionHintLabel').textContent = exhausted ? 'No hints left' : 'Tap for a hint';
  }

  function hint(fromCompanion = false) {
    if (busy || won || !hintsLeft()) return;
    if (board.querySelector('.hint-from')) {
      toast('Your hint is still on the board. Pick ①, then pour into ②.', true);
      return;
    }
    if (selected !== -1) { tubeNode(selected).classList.remove('sel'); selected = -1; }
    const s = solveFrom(tubes);
    if (s.solved && s.path.length) {
      save.hintsUsed ||= {};
      const key = hintKey();
      save.hintsUsed[key] = (save.hintsUsed[key] || 0) + 1;
      persist();
      updateHintControls();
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
  const diamondBalance = () => {
    const records = [...Object.values(save.stars)];
    for (const kind of ['daily', 'challenges']) {
      records.push(...Object.values(bonusRecords(kind)).map(record => record.stars || 0));
    }
    const earnedTotal = records.reduce((total, stars) => total + stars * DIAMONDS_PER_STAR, 0);
    return Math.max(0, earnedTotal - save.boosterSpent - STORE.reduce((total, item) => total + (owns(item) ? item.price : 0), 0));
  };
  const nextShopReward = () => STORE.filter(item => !owns(item)).sort((a, b) => a.price - b.price)[0];
  function updateDiamondDisplays() {
    const diamonds = diamondBalance();
    $('mapDiamondTotal').textContent = diamonds;
    $('mapDiamonds').setAttribute('aria-label', diamonds + ' diamonds available. Browse finishes and charms');
    $('shopBalance').textContent = '💎 ' + diamonds + ' available';
    $('outfitBalance').textContent = $('shopBalance').textContent;
    const next = nextShopReward();
    $('mapReward').textContent = save.unlocked <= 5 && !save.stars[5]
      ? 'Beat level 5 to unlock Tide glass'
      : next ? next.name + ' · ' + next.price + ' diamonds' : 'Browse your unlocked rewards';
  }
  function win(playFeedback = true, soundDelay = 0) {
    won = true;
    if (playFeedback) {
      sfx.win(soundDelay);
      vibrate(25);
    }
    const moves = history.length, par = level.par;
    const stars = moves <= par ? 3 : moves <= Math.ceil(par * 1.35) ? 2 : 1;
    const previousRecord = bonus ? bonusRecords(bonus.kind)[bonus.id] : null;
    const previousBest = bonus ? previousRecord?.best : save.best[level.id];
    const previousStars = bonus ? previousRecord?.stars : save.stars[level.id];
    const diamondsEarned = Math.max(0, stars - (previousStars || 0)) * DIAMONDS_PER_STAR;
    let reward, plantedFlag = false, tideUnlocked = false;
    const villageRewards = [];
    if (bonus) {
      reward = storeBonus(moves, stars);
    } else {
      const firstClear = !save.stars[level.id];
      const item = firstClear && [...COMPANIONS, ...GLASS].find(candidate =>
        candidate.milestone === level.id && !earned(candidate));
      tideUnlocked = firstClear && level.id === 5;
      const chapter = chapterOf(level.id);
      const hadFlag = chapterCleared(chapter);
      if (firstClear && level.id === campaignFrontier() && level.id < LEVELS.length) lastVillageHop = level.id;
      save.stars[level.id] = Math.max(save.stars[level.id] || 0, stars);
      if (firstClear && level.id % 5 === 0) villageRewards.push('Candy collected');
      if (!hadFlag && chapterCleared(chapter)) {
        plantedFlag = true;
        villageRewards.push('Village flag earned');
        villageRewards.push('1 supply pass');
        const outfit = OUTFITS.find(item => item.chapter === chapter.id);
        if (outfit) villageRewards.push(outfit.name + ' outfit unlocked');
      }
      save.best[level.id] = Math.min(previousBest || Infinity, moves);
      reward = item ? item.name + ' unlocked' : '';
      const frontier = campaignFrontier();
      save.unlocked = Math.max(save.unlocked, frontier);
      removeBoard(level.id);
      if (frontier > LEVELS.length) save.campaignDone = true;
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
    $('btnEquipTide').hidden = !tideUnlocked;
    $('btnEquipTide').textContent = 'Equip Tide glass';
    $('btnEquipTide').setAttribute('aria-pressed', 'false');
    $('winVillagePrize').hidden = !villageRewards.length;
    $('winVillagePrize').textContent = villageRewards.join(' · ');
    $('diamondsEarned').textContent = diamondsEarned ? '+' + diamondsEarned + ' diamonds' : 'Diamonds';
    $('diamondsTotal').textContent = diamondBalance() + ' total';
    $('winDiamonds').classList.toggle('earned-diamonds', diamondsEarned > 0);
    $('winVillage').hidden = !plantedFlag;
    if (plantedFlag) Village.celebrate($('winVillage'), currentOutfit().id, reducedMotion() || !playFeedback, plantedFlag);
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
      const ch = chapterOf(level.id);
      const chDone = plantedFlag || (level.id === ch.to && chapterCleared(ch));
      const next = nextCampaignLevel(level.id);
      $('winTitle').textContent = chDone ? 'Chapter ' + ch.id + ' complete!' : 'Level complete!';
      $('btnNext').textContent = next === null ? 'Finish' :
        next === ch.to + 1 && chDone ? 'Start chapter ' + (ch.id + 1) :
        next === level.id + 1 ? 'Next level' : 'Play level ' + next;
      $('btnWinMap').textContent = 'Level map';
      $('btnWinMap').hidden = false;
    }
    const result = $('winBox');
    result.classList.toggle('after-final-pour', playFeedback && soundDelay > 0 && !reducedMotion() && !lowPower());
    result.hidden = false; $('btnNext').focus();
    const crest = result.querySelector('.win-crest');
    crest.classList.remove('confetti');
    if (playFeedback && !reducedMotion() && !lowPower()) { void crest.offsetWidth; crest.classList.add('confetti'); }
    if (reward && playFeedback) {
      [784, 1047, 1568].forEach((frequency, index) => beep(frequency, .17, 'sine', .035, .55 + index * .08));
    }
    if (playFeedback) react('win', null, $('winCompanion'));
  }
  let confirmCb = null, confirmReturn = null;
  function confirm(text, cb, action, returnFocus = null) {
    $('confirmText').textContent = text;
    $('btnYes').textContent = action;
    confirmReturn = returnFocus;
    confirmCb = cb;
    $('confirmBox').hidden = false;
  }

  // ---------- wiring ----------
  $('btnPlay').onclick = () => startLevel(campaignAction().id);
  function goToVillageChapter(id) {
    viewChapter = Math.max(1, Math.min(CHAPTERS.length, id));
    renderHome();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  $('btnVillage').onclick = () => {
    viewChapter = chapterOf(campaignAction().id).id;
    renderHome(true);
    focusVillageStop();
  };
  $('mapCurrentStop').onclick = $('btnVillage').onclick;
  function closeChapters() {
    $('chaptersBox').hidden = true;
    $('home').inert = false;
    $('btnChapters').focus({ preventScroll: true });
  }
  $('btnChapters').onclick = () => {
    $('home').inert = true;
    $('chaptersBox').hidden = false;
    const strip = $('chapterStrip');
    const active = strip.querySelector('[aria-current]') || strip.firstElementChild;
    strip.scrollTop = 0;
    if (active) {
      strip.scrollTop = Math.max(0, active.offsetTop - strip.clientHeight / 3);
      active.focus({ preventScroll: true });
    }
  };
  $('btnCloseChapters').onclick = closeChapters;
  $('chaptersBox').onclick = event => {
    if (event.target === $('chaptersBox')) closeChapters();
  };
  $('chaptersBox').onkeydown = event => {
    if (event.key !== 'Tab') return;
    const first = $('chaptersBox').querySelector('.dialog-close');
    const close = $('btnCloseChapters');
    const boundary = event.shiftKey ? first : close;
    if (document.activeElement !== boundary) return;
    event.preventDefault();
    (event.shiftKey ? close : first)?.focus();
  };
  $('btnHomeModes').onclick = () => {
    $('homeModesBox').hidden = false;
    $('btnDaily').focus();
  };
  $('btnCloseHomeModes').onclick = () => {
    $('homeModesBox').hidden = true;
    $('btnHomeModes').focus({ preventScroll: true });
  };
  function renderOutfits() {
    const grid = $('outfitChoices');
    grid.replaceChildren(...OUTFITS.map(outfit => {
      const button = document.createElement('button');
      button.className = 'reward-choice';
      button.disabled = !outfitEarned(outfit) && (!outfit.price || diamondBalance() < outfit.price);
      button.setAttribute('aria-pressed', String(currentOutfit().id === outfit.id));
      button.dataset.choice = outfit.id;
      const swatch = document.createElement('span');
      swatch.className = 'outfit-swatch';
      swatch.style.background = outfit.color;
      swatch.setAttribute('aria-hidden', 'true');
      const name = document.createElement('strong');
      name.textContent = outfit.name;
      const description = document.createElement('small');
      description.textContent = choiceText(outfit, outfitEarned(outfit), currentOutfit().id === outfit.id);
      button.append(swatch, name, description);
      button.onclick = () => selectCosmetic(outfit, () => {
        save.outfit = outfit.id;
        persist();
        renderHome();
        renderOutfits();
        grid.querySelector('[aria-pressed="true"]').focus();
      }, button);
      return button;
    }));
  }
  let outfitReturn;
  function openOutfits(from) {
    outfitReturn = from;
    updateDiamondDisplays();
    renderOutfits();
    $('outfitBox').hidden = false;
    $('btnCloseOutfits').focus();
  }
  $('btnOutfits').onclick = () => openOutfits($('btnOutfits'));
  $('btnCloseOutfits').onclick = () => {
    $('outfitBox').hidden = true;
    outfitReturn?.focus({ preventScroll: true });
  };
  for (const [id, mode] of [['btnDaily', 'daily'], ['btnChallenges', 'challenges'], ['btnTrophies', 'trophies']]) {
    $(id).onclick = () => {
      $('homeModesBox').hidden = true;
      openWorkshop(mode);
    };
  }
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
    } else {
      const next = nextCampaignLevel(level.id);
      if (next === null) showFinale();
      else startLevel(next);
    }
  };
  $('btnEquipTide').onclick = () => {
    save.glass = 'tide';
    persist();
    document.body.dataset.glass = 'tide';
    $('btnEquipTide').setAttribute('aria-pressed', 'true');
    $('btnEquipTide').textContent = 'Tide glass equipped';
  };
  function showFinale() {
    const total = Object.values(save.stars).reduce((a, b) => a + b, 0);
    $('finaleText').textContent = 'All ' + LEVELS.length + ' levels sorted. ★ ' + total + ' / ' + LEVELS.length * 3 + ' stars.';
    $('finaleBox').hidden = false; $('btnFinale').focus();
  }
  $('btnFinale').onclick = () => { $('finaleBox').hidden = true; viewChapter = CHAPTERS.length; renderHome(); show('home'); };
  $('btnPrevCh').onclick = () => goToVillageChapter((viewChapter || 1) - 1);
  $('btnNextCh').onclick = () => goToVillageChapter((viewChapter || 1) + 1);
  $('btnVillageGate').onclick = $('btnNextCh').onclick;
  $('btnReplay').onclick = () => {
    $('winBox').hidden = true;
    if (bonus) startBonus(bonus.kind, bonus.id, false);
    else startLevel(level.id, false);
  };
  $('btnWinMap').onclick = () => {
    $('winBox').hidden = true;
    if (bonus) { openWorkshop(bonus.kind); return; }
    viewChapter = chapterOf(Math.min(level.id + 1, LEVELS.length)).id;
    renderHome(true); show('home'); focusVillageStop();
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
    $('menuDiamonds').textContent = '💎 ' + diamondBalance() + ' diamonds';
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
  function showHowTo(fromMenu) {
    helpFromMenu = fromMenu;
    if (fromMenu) $('menuBox').hidden = true;
    $('game').inert = true;
    $('howToBox').hidden = false;
    $('btnCloseHowTo').focus();
  }
  $('btnHowTo').onclick = () => showHowTo(true);
  $('btnCloseHowTo').onclick = () => {
    save.helpSeen = true;
    persist();
    $('howToBox').hidden = true;
    if (helpFromMenu) showMenuPanel();
    else {
      $('game').inert = false;
      tubeNode(0)?.focus();
    }
  };
  $('soundHint').onclick = unlockSound;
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
  function openCollection(from, shop = false) {
    const next = nextCompanion();
    $('companionNext').textContent = next
      ? 'Beat level ' + next.milestone + ' to meet ' + next.name + '.'
      : 'All ' + COMPANIONS.length + ' companions unlocked.';
    renderChoices('companionChoices', COMPANIONS, 'companion');
    renderChoices('glassChoices', GLASS, 'glass');
    renderChoices('charmChoices', CHARMS, 'charm');
    updateDiamondDisplays();
    setRewardPreview(COMPANIONS.find(c => c.id === save.companion) || COMPANIONS[0], 'companion');
    $('companionBox').hidden = false;
    collectionReturn = from;
    if (shop) $('shopBalance').focus();
    else $('btnCloseCompanions').focus();
  }
  let collectionReturn = null;
  $('btnCompanions').onclick = () => openCollection($('btnCompanions'));
  $('mapDiamonds').onclick = () => openCollection($('mapDiamonds'), true);
  $('mapReward').onclick = () => {
    const button = $('mapReward');
    if (save.unlocked > 5 && OUTFITS.includes(nextShopReward())) openOutfits(button);
    else openCollection(button, true);
  };
  $('btnCloseCompanions').onclick = () => { $('companionBox').hidden = true; (collectionReturn || $('btnCompanions')).focus({ preventScroll: true }); };

  const settingsFields = { optSymbols: 'symbols', optSound: 'sound', optOcean: 'ocean', optConfirm: 'confirmRestart', optMotion: 'reducedMotion', optHaptics: 'haptics', optCompanions: 'showCompanion', optLowPower: 'lowPower' };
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
  $('btnYes').onclick = () => { $('confirmBox').hidden = true; const cb = confirmCb; confirmCb = null; confirmReturn = null; if (cb) cb(); };
  $('btnNo').onclick = () => { $('confirmBox').hidden = true; confirmCb = null; confirmReturn?.focus(); confirmReturn = null; };
  const dialogDismissal = {
    winBox: ['btnWinMap', 'Close results and return to the map'],
    finaleBox: ['btnFinale', 'Close campaign results'],
    menuBox: ['btnResume', 'Close menu'],
    settingsBox: ['btnCloseSettings', 'Save and close settings'],
    companionBox: ['btnCloseCompanions', 'Close companions'],
    chaptersBox: ['btnCloseChapters', 'Close chapters'],
    homeModesBox: ['btnCloseHomeModes', 'Close village extras'],
    outfitBox: ['btnCloseOutfits', 'Close outfits'],
    howToBox: ['btnCloseHowTo', 'Close how to play'],
    boosterBox: ['btnCloseBoosters', 'Close boosters'],
    confirmBox: ['btnNo', 'Cancel confirmation']
  };
  for (const [id, [action, label]] of Object.entries(dialogDismissal)) {
    const dialog = $(id);
    const card = dialog.querySelector('.card');
    const shell = document.createElement('div');
    shell.className = 'dialog-shell';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'dialog-close';
    close.setAttribute('aria-label', label);
    close.textContent = '×';
    close.onclick = () => $(action).click();
    card.replaceWith(shell);
    shell.append(close, card);
  }
  window.addEventListener('resize', () => { if (level && !busy) { layout(); render(); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const dialog = Object.keys(dialogDismissal).reverse().find(id => !$(id).hidden);
      if (dialog) {
        e.preventDefault();
        $(dialog).querySelector('.dialog-close').click();
      } else if ($('game').classList.contains('active')) {
        putBottleDown();
      }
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
    if (!$('confirmBox').hidden) { $('btnNo').click(); return 'closed-confirmBox'; }
    if (!$('howToBox').hidden) { $('btnCloseHowTo').click(); return 'closed-howToBox'; }
    if (!$('boosterBox').hidden) { closeBoosters(); return 'closed-boosterBox'; }
    if (!$('finaleBox').hidden) { $('btnFinale').click(); return 'closed-finale'; }
    if (!$('outfitBox').hidden) { $('btnCloseOutfits').click(); return 'closed-outfitBox'; }
    if (!$('chaptersBox').hidden) { $('btnCloseChapters').click(); return 'closed-chaptersBox'; }
    if (!$('homeModesBox').hidden) { $('btnCloseHomeModes').click(); return 'closed-homeModesBox'; }
    if (!$('companionBox').hidden) { $('btnCloseCompanions').click(); return 'closed-companionBox'; }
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

  // The Amex web demo always loads the deployed version without an offline worker.
  syncAppearance(); renderHome(); show('home');
  if (!save.tutorialDone && campaignFrontier() === 1) {
    startLevel(1, true);
    if (!save.helpSeen && !history.length) showHowTo(false);
  } else {
    requestAnimationFrame(() => {
      if (!$('home').classList.contains('active')) return;
      const stop = $('levelGrid').querySelector('.lvl.current');
      const dock = $('home').querySelector('.village-dock');
      if (stop && stop.getBoundingClientRect().bottom > dock.getBoundingClientRect().top) {
        focusVillageStop(true);
      }
    });
  }
})();
