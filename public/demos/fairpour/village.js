/* FairPour's river combines canvas scenery, real level buttons, and a travelling boat. */
(function () {
  'use strict';

  const WIDTH = 360;
  const BENDS = [184, 101, 75, 128, 232, 279, 246, 158, 81, 119, 223, 281];
  const position = (index, chapter) => {
    const x = BENDS[(index + (chapter - 1) * 2) % BENDS.length];
    return { x: chapter % 2 ? x : WIDTH - x, y: 53 + index * 66 + (index % 4) * 3 };
  };
  let movement;
  const SCROLL_SETTLE_MS = 140;
  let riverGrid, scrollFrame, riverStops, scrollSettleTimer;
  let lastScroll = -Infinity;
  let riverCurrent, riverRoute, currentFrame, currentRegion, lastCurrent = 0;
  const chapterWater = [
    ['#639357', '#50c6b1', '#116b91'], ['#8d713f', '#8bcbb2', '#1e777d'],
    ['#6c6593', '#86d8da', '#3a6395'], ['#809461', '#93dcc3', '#276d90'],
    ['#a17646', '#81ded0', '#2a7a91'], ['#4e8663', '#58e5bc', '#007e98'],
    ['#8298a8', '#acd9e4', '#396c99'], ['#65608a', '#80c9d9', '#303e85'],
    ['#6a886e', '#9adfcf', '#145a89'], ['#8c8d59', '#8de8d3', '#1d6c8e']
  ];

  function riverDepth(y, height) {
    return Math.min(1, Math.abs((y - height * .52) / (height * .52)));
  }

  function riverRoll() {
    scrollFrame = 0;
    if (!riverGrid || !document.getElementById('home').classList.contains('active')) return;
    const staticMap = document.body.classList.contains('reduce-motion');
    const top = riverGrid.getBoundingClientRect().top;
    const height = window.innerHeight;
    const width = riverGrid.clientWidth;
    const gridHeight = riverGrid.clientHeight;
    if (!width || !gridHeight) return;
    const start = Math.max(0, Math.floor(-top));
    const span = Math.min(gridHeight, Math.ceil(height - top)) - start;
    const scrolling = performance.now() - lastScroll < SCROLL_SETTLE_MS;
    riverCurrent.hidden = staticMap || scrolling || span <= 0;
    currentRegion = null;
    if (!riverCurrent.hidden) {
      if (riverCurrent.width !== width) riverCurrent.width = width;
      if (riverCurrent.height !== height) riverCurrent.height = height;
      riverCurrent.style.translate = '0 ' + start + 'px';
      currentRegion = { start, span, height, width };
      queueCurrent();
    }
    riverStops ||= Array.from(riverGrid.querySelectorAll('.lvl, .river-animal'), element => ({
      element, offset: parseFloat(element.style.top)
    }));
    for (const { element, offset } of riverStops) {
      const y = top + offset;
      if (!staticMap && (y < -80 || y > height + 80)) continue;
      const depth = riverDepth(y, height);
      element.style.setProperty('--river-size', staticMap ? 1 : 1 - .15 * depth ** 2);
      element.style.setProperty('--river-tilt', staticMap ? '0deg' : (y < height * .52 ? -1 : 1) * 21 * depth + 'deg');
    }
  }

  function queueRiverRoll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(riverRoll);
  }
  window.addEventListener('scroll', () => {
    lastScroll = performance.now();
    clearTimeout(scrollSettleTimer);
    scrollSettleTimer = setTimeout(() => {
      queueRiverRoll();
      queueCharacters();
    }, SCROLL_SETTLE_MS);
    queueRiverRoll();
  }, { passive: true });
  window.addEventListener('resize', queueRiverRoll, { passive: true });
  new MutationObserver(queueRiverRoll).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  function riverXAt(y) {
    const last = riverRoute.length - 2;
    let index = Math.max(0, Math.min(last, Math.floor((y - 53) / 66) + 1));
    while (index > 0 && riverRoute[index].y > y) index--;
    while (index < last && riverRoute[index + 1].y < y) index++;
    const a = riverRoute[Math.max(0, index - 1)], b = riverRoute[index];
    const c = riverRoute[index + 1], d = riverRoute[Math.min(index + 2, last + 1)];
    const t = Math.max(0, Math.min(1, (y - b.y) / (c.y - b.y)));
    return b.x + .5 * t * (c.x - a.x + t * (2 * a.x - 5 * b.x + 4 * c.x - d.x
      + t * (-a.x + 3 * b.x - 3 * c.x + d.x)));
  }

  function drawCurrent(now) {
    currentFrame = 0;
    if (!currentRegion || document.hidden || document.body.classList.contains('reduce-motion') ||
        !document.getElementById('home').classList.contains('active')) return;
    if (now - lastCurrent >= (document.body.classList.contains('low-power') ? 70 : 36)) {
      lastCurrent = now;
      const { start, span, height, width } = currentRegion;
      const ctx = riverCurrent.getContext('2d');
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';
      for (let lane = 0; lane < 3; lane++) {
        const offset = (lane - 1) * 17;
        const interval = 52 + lane * 14;
        const drift = now * (.013 + lane * .004) + lane * 19;
        const first = Math.floor((start - drift) / interval) * interval + drift;
        for (let y = first; y < start + span + 13; y += interval) {
          if (y < start - 13) continue;
          const projection = width / WIDTH;
          const x = (riverXAt(y) + offset + Math.sin(y * .07) * 3) * projection;
          const dy = y - start;
          const dx = (riverXAt(y + 8) - riverXAt(y)) * projection;
          ctx.strokeStyle = lane === 1 ? '#e1fff85c' : '#c9ffed66';
          ctx.lineWidth = lane === 1 ? 1 : 1.5;
          ctx.beginPath();
          ctx.moveTo(x, dy);
          ctx.quadraticCurveTo(x + dx * .49 + 3, dy + 3, x + dx, dy + 8);
          ctx.stroke();
        }
      }
    }
    queueCurrent();
  }

  function queueCurrent() {
    if (!currentFrame) currentFrame = requestAnimationFrame(drawCurrent);
  }
  document.addEventListener('visibilitychange', queueRiverRoll);

  function drawRoad(canvas, points, chapter) {
    const last = points.at(-1);
    const height = last.y + 64;
    const scale = Math.min(2, window.devicePixelRatio || 1, 4096 / height);
    canvas.width = Math.round(WIDTH * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return height;
    ctx.scale(canvas.width / WIDTH, canvas.height / height);

    const route = [{ x: points[0].x - 15, y: -8 }, ...points, { x: last.x + 13, y: height + 6 }];
    riverRoute = route;
    const [bank, shallows, deep] = chapterWater[chapter - 1] || chapterWater[0];
    // Frayed shorelines and shallow water use the same route, with different widths.
    function channel(radius) {
      ctx.beginPath();
      for (const side of [-1, 1]) {
        const from = side < 0 ? 0 : height;
        const to = side < 0 ? height : 0;
        for (let step = 0; step <= Math.ceil(height / 4); step++) {
          const y = side < 0 ? Math.min(to, from + step * 4) : Math.max(to, from - step * 4);
          const ripple = 3 * Math.sin(y * .032 + chapter) + 1.7 * Math.sin(y * .11 + side * 2);
          const x = riverXAt(y) + side * (radius + ripple);
          if (side < 0 && step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
    }
    const water = ctx.createLinearGradient(0, 0, WIDTH, 0);
    water.addColorStop(0, deep);
    water.addColorStop(.33, shallows);
    water.addColorStop(.66, deep);
    water.addColorStop(1, shallows);
    for (const [radius, paint, opacity] of [
      [46, '#192e2b', .31], [42, bank, .74], [39, shallows, .86], [35, deep, .88], [30, water, .48]
    ]) {
      channel(radius);
      ctx.fillStyle = paint;
      ctx.globalAlpha = opacity;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    for (let y = 20; y < height; y += 9) {
      const lane = 29 * Math.sin(y * 1.337 + chapter);
      const x = riverXAt(y) + lane;
      const length = 3 + 5 * Math.abs(Math.sin(y * .83));
      ctx.strokeStyle = y % 3 ? '#dcfff321' : '#ddfff342';
      ctx.beginPath();
      ctx.moveTo(x - length, y);
      ctx.quadraticCurveTo(x, y - 2, x + length, y + 1);
      ctx.stroke();
    }

    const ends = ctx.createLinearGradient(0, 0, 0, height);
    ends.addColorStop(0, '#0000');
    ends.addColorStop(38 / height, '#000');
    ends.addColorStop(1 - 32 / height, '#000');
    ends.addColorStop(1, '#0000');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = ends;
    ctx.fillRect(0, 0, WIDTH, height);
    ctx.globalCompositeOperation = 'source-over';
    return height;
  }

  function renderRoad(grid, count, chapter, outfit) {
    grid.dataset.chapter = chapter;
    const world = grid.parentElement;
    world.dataset.scenery = chapter;
    if (chapter > 1) world.style.setProperty('--chapter-scene', 'url("assets/chapter-' + chapter + '.webp")');
    else world.style.removeProperty('--chapter-scene');
    const points = Array.from({ length: count }, (_, index) => position(index, chapter));
    const canvas = document.createElement('canvas');
    canvas.className = 'village-scenery';
    canvas.setAttribute('aria-hidden', 'true');
    grid.style.height = drawRoad(canvas, points, chapter) + 'px';
    clearCharacters(grid);
    riverCurrent = document.createElement('canvas');
    riverCurrent.className = 'village-scenery river-viewport river-current';
    riverCurrent.setAttribute('aria-hidden', 'true');
    riverCurrent.hidden = true;
    currentRegion = null;
    grid.replaceChildren(canvas, riverCurrent);
    const marker = makeBoat(outfit);
    grid.append(marker);
    riverGrid = grid;
    riverStops = null;
    queueRiverRoll();
    return { points, marker };
  }

  function makeBoat(outfit) {
    const boat = document.createElement('span');
    boat.className = 'journey-avatar river-boat';
    boat.setAttribute('aria-hidden', 'true');
    boat.dataset.outfit = outfit;
    const captain = document.createElement('span');
    captain.className = 'teddy-boat';
    boat.append(captain);
    animateCharacter(captain, 'rowboat');
    return boat;
  }

  // Each rig moves a different part of the original artwork. Bounds are in percentages
  // of the square portrait and leave room around the moving features.
  const characterRigs = {
    crocodile: { crop: [0, 0, 360], area: [0, 22, 52, 65], vertical: true, amount: 6, cycle: 2400 },
    turtle: { crop: [360, 0, 360], area: [0, 18, 48, 65], amount: 5, cycle: 2600 },
    heron: { crop: [0, 360, 360], area: [30, 0, 92, 62], amount: 7, cycle: 3300 },
    frog: { crop: [360, 360, 360], area: [12, 20, 85, 78], vertical: true, amount: 5, cycle: 2100 },
    rabbit: { file: 'riverbank-characters', crop: [0, 0, 320], cycle: 1800, parts: [
      { area: [18, 0, 49, 32], amount: 6 },
      { area: [49, 0, 80, 32], amount: 6, phase: 1.5 }
    ] },
    fox: { file: 'riverbank-characters', crop: [320, 0, 320], area: [50, 12, 99, 95], vertical: true, amount: 13, cycle: 1900 },
    duck: { file: 'riverbank-characters', crop: [0, 320, 320], area: [42, 30, 98, 81], vertical: true, amount: 11, cycle: 1150 },
    raccoon: { file: 'riverbank-characters', crop: [320, 320, 320], area: [51, 14, 100, 92], vertical: true, amount: 13, cycle: 2100 },
    rowboat: { file: 'river-characters', crop: [0, 0, 320], area: [19, 45, 75, 100], amount: 8, cycle: 920 },
    fish: { file: 'river-characters', crop: [320, 0, 320], area: [0, 19, 49, 83], vertical: true, amount: 14, cycle: 690 },
    octopus: { file: 'river-characters', crop: [0, 320, 320], cycle: 1450, parts: [
      { area: [0, 48, 50, 100], vertical: true, amount: 9 },
      { area: [50, 48, 100, 100], vertical: true, amount: 9, phase: Math.PI }
    ] },
    swimmingTurtle: { file: 'river-characters', crop: [320, 320, 320], cycle: 1560, parts: [
      { area: [0, 13, 44, 63], vertical: true, amount: 8 },
      { area: [56, 13, 100, 63], vertical: true, amount: 8, phase: 1.4 }
    ] },
    otter: { area: [24, 12, 79, 82], vertical: true, amount: 4, cycle: 2600 },
    panda: { area: [48, 18, 91, 73], vertical: true, amount: 6, cycle: 2200 },
    robot: { area: [14, 0, 79, 59], amount: 6, cycle: 2100 },
    axolotl: { atlas: true, area: [8, 39, 73, 97], amount: 9, cycle: 2400 },
    hermit: { atlas: true, area: [22, 47, 86, 91], vertical: true, amount: 5, cycle: 2000 },
    lighthouse: { atlas: true, area: [20, 0, 81, 54], amount: 6, cycle: 3000 }
  };
  const portraitSize = 120;
  const portraitSources = new Map();
  const characterStates = new WeakMap();
  const visibleCharacters = new Set();
  let characterFrame = 0;
  let lastCharacterFrame = 0;

  function loadPortrait(kind, rig) {
    if (!portraitSources.has(kind)) {
      const portrait = document.createElement('canvas');
      portrait.width = portrait.height = portraitSize;
      portraitSources.set(kind, portrait);
      const image = new Image();
      image.onload = () => {
        const [x, y, width, height = width] = rig.crop ||
          [0, 0, rig.atlas ? image.naturalHeight : image.naturalWidth, image.naturalHeight];
        const scale = portraitSize / Math.max(width, height);
        const w = width * scale, h = height * scale;
        portrait.getContext('2d').drawImage(image, x, y, width, height,
          (portraitSize - w) / 2, (portraitSize - h) / 2, w, h);
        portrait.dataset.ready = 'true';
        queueCharacters();
      };
      image.src = 'assets/' + (rig.file || (rig.crop ? 'village-wildlife' : kind)) + '.webp';
    }
    return portraitSources.get(kind);
  }

  function bendRegion(ctx, source, part, wave, stride) {
    const { bounds, vertical, amount } = part;
    const [x, y, right, bottom] = bounds;
    const w = right - x, h = bottom - y;
    ctx.clearRect(x, y, w, h);
    // Bend the selected area in strips. Each strip shares its edges with the still art.
    const length = vertical ? w : h;
    const half = Math.round((vertical ? h : w) / 2);
    for (let i = 0; i < length; i += stride) {
      const band = Math.min(stride, length - i);
      const edge = Math.sin(Math.PI * (i + .5) / length) ** 2;
      const moved = half + Math.round(wave * amount * edge);
      if (vertical) {
        ctx.drawImage(source, x + i, y, band, half, x + i, y, band, moved);
        ctx.drawImage(source, x + i, y + half, band, h - half, x + i, y + moved, band, h - moved);
      } else {
        ctx.drawImage(source, x, y + i, half, band, x, y + i, moved, band);
        ctx.drawImage(source, x + half, y + i, w - half, band, x + moved, y + i, w - moved, band);
      }
    }
  }

  function drawCharacter(state, phase, amplitude, stride) {
    const { canvas, source, parts } = state;
    const ctx = canvas.getContext('2d');
    if (!ctx || !source.dataset.ready) return;
    ctx.clearRect(0, 0, portraitSize, portraitSize);
    ctx.drawImage(source, 0, 0);
    for (const part of parts) {
      bendRegion(ctx, source, part, Math.sin(phase + (part.phase || 0)) * amplitude, stride);
    }
    canvas.parentElement.classList.add('character-ready');
  }

  function updateCharacters(now) {
    characterFrame = 0;
    if (document.hidden || document.body.classList.contains('reduce-motion') || !visibleCharacters.size ||
        now - lastScroll < SCROLL_SETTLE_MS) return;
    const lite = document.body.classList.contains('low-power');
    if (now - lastCharacterFrame >= (lite ? 66 : 35)) {
      lastCharacterFrame = now;
      for (const actor of visibleCharacters) {
        if (!actor.isConnected) {
          visibleCharacters.delete(actor);
          continue;
        }
        const state = characterStates.get(actor);
        const phase = (now - state.start) / state.rig.cycle * 2 * Math.PI;
        drawCharacter(state, phase, actor.dataset.reaction ? 1.2 : 1, lite ? 2 : 1);
      }
    }
    if (visibleCharacters.size) queueCharacters();
  }

  function queueCharacters() {
    if (!characterFrame) characterFrame = requestAnimationFrame(updateCharacters);
  }

  const characterObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle('character-in-view', isIntersecting);
      if (isIntersecting && target.isConnected) visibleCharacters.add(target);
      else visibleCharacters.delete(target);
      if (!target.isConnected) characterObserver.unobserve(target);
    }
    queueCharacters();
  }) : null;
  document.addEventListener('visibilitychange', queueCharacters);
  new MutationObserver(queueCharacters).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  function animateCharacter(actor, kind) {
    const previous = characterStates.get(actor);
    if (!characterObserver || previous?.kind === kind) return;
    const rig = characterRigs[kind];
    const canvas = previous?.canvas || document.createElement('canvas');
    canvas.width = canvas.height = portraitSize;
    canvas.className = 'character-motion';
    actor.classList.remove('character-ready');
    if (!previous) actor.append(canvas);
    characterStates.set(actor, {
      kind, rig, canvas, source: loadPortrait(kind, rig), start: performance.now(),
      parts: (rig.parts || [rig]).map(part => ({
        ...part,
        bounds: part.area.map(point => Math.round(point * portraitSize / 100))
      }))
    });
    characterObserver.observe(actor);
    queueCharacters();
  }

  function clearCharacters(container) {
    for (const canvas of container.querySelectorAll('.character-motion')) {
      const actor = canvas.parentElement;
      characterObserver?.unobserve(actor);
      visibleCharacters.delete(actor);
    }
  }

  // Pause off-screen wildlife so the 50-stop chapter stays light on a phone.
  const wildlifeObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.dataset.inView = String(isIntersecting);
    }
  }) : null;

  function addWildlife(grid, points, companionStops) {
    wildlifeObserver?.disconnect();
    const bankFriends = ['rabbit', 'fox', 'duck', 'raccoon'];
    const chapter = Number(grid.dataset.chapter || 1);
    const species = ['crocodile', 'heron', 'turtle', 'frog'];
    for (let i = 1, encounter = 0; i < points.length - 1; i += 3, encounter++) {
      if (companionStops.some(stop => Math.abs(stop - i) <= 1)) continue;
      const point = points[i], next = points[i + 1];
      const bankFriend = encounter % 3 !== 0;
      const kind = bankFriend
        ? bankFriends[(Math.floor(encounter / 3) * 2 + encounter % 3 + chapter - 2) % bankFriends.length]
        : species[(chapter + encounter) % species.length];
      const animal = document.createElement('span');
      animal.className = 'village-creature';
      if (bankFriend) animal.classList.add('riverbank-friend');
      animal.dataset.creature = kind;
      animal.setAttribute('aria-hidden', 'true');
      animateCharacter(animal, kind);
      const right = (point.x + next.x) / 2 < WIDTH / 2;
      place(animal, { x: right ? 269 : 92, y: (point.y + next.y) / 2 });
      grid.append(animal);
      if (wildlifeObserver) wildlifeObserver.observe(animal);
      else animal.dataset.inView = 'true';
    }
    const riverSpecies = ['fish', 'octopus', 'turtle'];
    for (let i = 0; i < points.length - 1; i += 2) {
      const a = points[i], b = points[i + 1];
      const animal = document.createElement('span');
      animal.className = 'river-animal';
      animal.dataset.riverAnimal = riverSpecies[i / 2 % riverSpecies.length];
      animateCharacter(animal, animal.dataset.riverAnimal === 'turtle' ? 'swimmingTurtle' : animal.dataset.riverAnimal);
      animal.setAttribute('aria-hidden', 'true');
      place(animal, { x: (a.x + b.x) / 2 + (i % 4 ? -16 : 15), y: (a.y + b.y) / 2 + 5 });
      grid.append(animal);
      if (wildlifeObserver) wildlifeObserver.observe(animal);
      else animal.dataset.inView = 'true';
    }
  }

  const percent = x => x / WIDTH * 100 + '%';
  function place(node, point) {
    node.style.left = percent(point.x);
    node.style.top = point.y + 'px';
  }

  function move(marker, target, from, reduced) {
    stopMotion();
    place(marker, target);
    queueRiverRoll();
    if (!from || reduced || !marker.animate) return;
    const { x, y } = from;
    const dx = target.x - x, dy = target.y - y;
    movement = marker.animate([
      { left: percent(x), top: y + 'px', rotate: '0deg' },
      { offset: .4, left: percent(x + dx * .4), top: (y + dy * .4) + 'px', rotate: (dx > 0 ? 11 : -11) + 'deg' },
      { left: percent(target.x), top: target.y + 'px', rotate: '0deg' }
    ], { duration: 930, easing: 'ease-in-out' });
  }

  function stopMotion() {
    if (!movement) return;
    movement.cancel();
    movement = null;
  }

  function celebrate(container, outfit, reduced, flag) {
    clearCharacters(container);
    container.innerHTML = '<span class="victory-stop"></span><span class="victory-stop"></span>'
      + (flag ? '<span class="victory-flag"></span>' : '');
    container.firstElementChild.after(makeBoat(outfit));
    container.classList.toggle('village-cheer', !reduced);
  }

  window.FairPourVillage = { renderRoad, addWildlife, animateCharacter, clearCharacters, place, move, celebrate, stopMotion };
})();
