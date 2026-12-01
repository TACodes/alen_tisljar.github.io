/*
 * Pixel-art title scene: Zagreb at dusk. Medvednica ridge with the Sljeme TV
 * tower, the cathedral's twin spires, a synthwave sun setting over a neon-grid
 * plain, and the hero by a campfire on a hill. Drawn at 320x150 and scaled up with crisp pixels.
 */
(function () {
  const canvas = document.getElementById('scene');
  if (!canvas) return;
  const W = 320, H = 150, HORIZON = 104;
  const SCALE = 2; // canvas renders at 2x so the hero sprite can use finer pixels
  canvas.width = W * SCALE; canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');

  // Static layer drawn once into an offscreen canvas.
  const base = document.createElement('canvas');
  base.width = W; base.height = H;
  const g = base.getContext('2d');
  const px = (x, y, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };

  // Seeded random so the scene is the same on every visit.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // --- sky: dithered dusk gradient (2x2 Bayer) ---
  const sky = ['#140a33', '#22104a', '#361462', '#541a78', '#7a2185', '#a62d84', '#d1437c', '#f26b6e', '#ff9a5c'];
  const bayer = [[0, 0.5], [0.75, 0.25]];
  for (let y = 0; y < HORIZON; y++) {
    const f = (y / (HORIZON - 1)) * (sky.length - 1);
    const i = Math.min(Math.floor(f), sky.length - 2), frac = f - i;
    for (let x = 0; x < W; x++) px(x, y, frac > bayer[y % 2][x % 2] ? sky[i + 1] : sky[i]);
  }

  // --- stars (animated later) ---
  const stars = [];
  for (let n = 0; n < 46; n++) stars.push({ x: Math.floor(rand() * W), y: Math.floor(rand() * 46), p: rand() * 6.28 });

  // --- sun with synthwave gaps ---
  const SUN = { x: 228, y: 101, r: 31 };
  const sunCol = (t) => (t < 0.35 ? '#ffe66d' : t < 0.55 ? '#ffc25a' : t < 0.72 ? '#ff9f43' : t < 0.86 ? '#ff6a6a' : '#ff2e88');
  const gaps = [[86, 87], [91, 92], [96, 98], [101, 103]];
  for (let y = SUN.y - SUN.r; y < HORIZON; y++) {
    if (gaps.some(([a, b]) => y >= a && y <= b)) continue;
    const half = Math.floor(Math.sqrt(Math.max(0, SUN.r * SUN.r - (y - SUN.y) ** 2)));
    px(SUN.x - half, y, sunCol((y - (SUN.y - SUN.r)) / SUN.r), half * 2 + 1, 1);
  }

  // --- Medvednica ridge with the Sljeme TV tower ---
  const ridge = (x) => HORIZON - Math.round(
    33 * Math.exp(-(((x - 150) / 48) ** 2)) + 12 * Math.exp(-(((x - 62) / 34) ** 2)) + 2 * Math.sin(x / 5)
  );
  for (let x = 0; x < 205; x++) { const top = ridge(x); px(x, top, '#4b1a7a', 1, HORIZON - top); px(x, top, '#6a2a95'); }
  const TOWER = { x: 150, top: ridge(150) - 15 };
  px(TOWER.x, TOWER.top, '#1d0b3f', 1, 16); px(TOWER.x - 1, TOWER.top + 4, '#1d0b3f', 3, 2);

  // --- city hill with buildings and the cathedral ---
  const hill = (x) => HORIZON - Math.round(14 * Math.exp(-(((x - 88) / 46) ** 2)));
  for (let x = 14; x < 190; x++) { const top = hill(x); px(x, top, '#2a1152', 1, HORIZON - top); }
  const lit = '#ffcf6b';
  const building = (x, w, h) => {
    const top = hill(x) - h;
    px(x, top, '#1d0b3f', w, HORIZON - top);
    for (let wy = top + 2; wy < HORIZON - 3; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (rand() > 0.62) px(wx, wy, lit);
  };
  [[28, 7, 7], [36, 6, 11], [43, 9, 6], [54, 6, 9], [100, 8, 10], [109, 6, 14], [116, 10, 7], [127, 7, 11], [135, 9, 6], [145, 6, 8]].forEach(([x, w, h]) => building(x, w, h));
  // cathedral: nave + twin spires
  const cx = 72, nb = hill(cx + 8);
  px(cx, nb - 14, '#1d0b3f', 18, 14);
  [cx + 1, cx + 12].forEach((sx) => {
    px(sx, nb - 38, '#1d0b3f', 5, 24);
    px(sx + 1, nb - 44, '#1d0b3f', 3, 6);
    px(sx + 2, nb - 50, '#1d0b3f', 1, 6);
    px(sx + 2, nb - 30, lit); px(sx + 2, nb - 22, lit);
  });
  px(cx + 7, nb - 9, lit, 4, 3);

  // --- plain with a synthwave grid (land, not water) ---
  for (let y = HORIZON; y < H; y++) {
    const t = (y - HORIZON) / (H - HORIZON);
    px(0, y, t < 0.15 ? '#3a1466' : t < 0.4 ? '#271052' : t < 0.7 ? '#1b0b40' : '#120830', W, 1);
  }
  // grid lines running to the horizon, converging under the sun
  for (let y = HORIZON + 7; y < H; y++) {
    const t = (y - HORIZON) / (H - HORIZON);
    for (let i = -14; i <= 14; i++) px(Math.round(SUN.x + i * 34 * t), y, t < 0.35 ? '#5e2280' : '#c42a8a');
  }
  px(0, HORIZON, '#ff7a8a', W, 1);

  // --- foreground cliff ---
  const cliff = (x) => (x < 168 ? 117 + Math.round(2 * Math.sin(x / 9) + Math.sin(x / 3.3)) : 117 + Math.round((x - 168) ** 1.5 / 2.2));
  for (let x = 0; x < 200; x++) {
    const top = cliff(x);
    if (top >= H) continue;
    px(x, top, '#2b1452', 1, H - top);
    px(x, top, '#2f8f7a', 1, 3);
    px(x, top, '#4fd1a5');
    for (let y = top + 5; y < H; y += 4) if (rand() > 0.7) px(x, y, '#1f0d3d');
    if (rand() > 0.8 && x < 168) px(x, top - 1, '#4fd1a5');
  }

  // --- hero sprite: drawn at 2x the scene's resolution for finer detail ---
  // Short dark swept-up hair, white shirt and dark tie, like Alen's photo.
  const SPRITE = [
   '.........KKKKKKK........',
   '.......KKhhhHHHHK.......',
   '......KHhhHHHHHHHK......',
   '.....KHhHHHHHHHHHHK.....',
   '....KHHHHHHHHHHHHHK.....',
   '....KHHHHHHHHHHHHHK.....',
   '....KHSSSSSSSSSSSHK.....',
   '....KHSSSSSSSSSSSsK.....',
   '...KsHSHHHSSSSHHHsK.....',
   '...KsSSSESSSSSESSsK.....',
   '...KsSSSESSSSSESSsK.....',
   '....KSSSSSSSsSSSSsK.....',
   '....KSSSSKWWWKSSSK......',
   '.....KSSSSKKKSSSK.......',
   '......KKSSSSSSKK........',
   '........KsSSsK..........',
   '.....KKKWWTTWWKKK.......',
   '....KWWWWwTTwWWWWK......',
   '...KWWWWWWTTWWWWWWK.....',
   '...KWWWWWWTTWWWWWwK.....',
   '..KWWKWWWWTTWWWWKwwK....',
   '..KWWKWWWWtTWWWWKWwK....',
   '..KWWKWWWWTTWWWWKWwK....',
   '..KWWKWWWWWTTWWWKWwK....',
   '..KSSKWWWWWWWWWWKSSK....',
   '..KSSKPPPPPPPPPPKSSK....',
   '...KK.KPPPPPPPPK.KK.....',
   '......KPPPPPPPPK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '.....KBBBBKKBBBBK.......',
   '.....KBBBBK.KBBBBK......',
   '.....KKKKK...KKKKK......',
  ];
  const PAL = {
    K: '#140828', H: '#2a1a12', h: '#4a3020', S: '#f0c09a', s: '#c98a68', E: '#140828', W: '#f6f4ff', w: '#c9c3e6',
    T: '#1a1030', t: '#3a2f5a', P: '#2e3366', p: '#1f2348', B: '#4a2c1c'
  };
  const HERO = { x: 130, feet: cliff(136) };
  const FIRE = { x: 154, y: cliff(156) };

  const drawSprite = (bob) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const x0 = HERO.x * SCALE, y0 = HERO.feet * SCALE - SPRITE.length;
    SPRITE.forEach((row, r) => {
      const dy = r < 16 ? bob : 0;
      [...row].forEach((ch, c) => {
        if (ch === '.') return;
        ctx.fillStyle = PAL[ch];
        ctx.fillRect(x0 + c, y0 + r + dy, 1, 1);
      });
    });
  };

  // --- animation ---
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0, visible = true, last = 0;

  function draw() {
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(base, 0, 0);
    // twinkling stars
    stars.forEach((s) => {
      const b = Math.sin(s.p + frame * 0.35);
      if (b > -0.3) { ctx.fillStyle = b > 0.6 ? '#ffffff' : '#bfa8ff'; ctx.fillRect(s.x, s.y, 1, 1); }
    });
    // tower light
    if (frame % 8 < 4) { ctx.fillStyle = '#ff3b3b'; ctx.fillRect(TOWER.x, TOWER.top - 1, 1, 1); }
    // grid rows moving toward the viewer (skipped where the hill is in front)
    const phase = (frame % 8) / 8;
    for (let k = 0; k < 9; k++) {
      const d = (k + phase) / 9, y = HORIZON + Math.round((H - HORIZON) * d * d);
      if (y <= HORIZON + 3) continue;
      ctx.fillStyle = d < 0.4 ? '#7a2a8f' : '#ff2e88';
      let run = -1;
      for (let x = 0; x <= W; x++) {
        const open = x < W && !(x < 200 && y >= cliff(x) - 4);
        if (open && run < 0) run = x;
        if (!open && run >= 0) { ctx.fillRect(run, y, x - run, 1); run = -1; }
      }
    }
    // campfire at 2x detail: warm light on the grass, crossed logs, flickering flame
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const fx0 = FIRE.x * SCALE, fy0 = FIRE.y * SCALE;
    ctx.fillStyle = '#ffb36b'; ctx.fillRect(fx0 - 12, fy0, 26, 2);
    ctx.fillStyle = '#4a2416'; ctx.fillRect(fx0 - 7, fy0 - 3, 15, 3);
    ctx.fillStyle = '#7a3f22'; ctx.fillRect(fx0 - 6, fy0 - 4, 6, 2); ctx.fillRect(fx0 + 1, fy0 - 4, 6, 2);
    const flame = [[0, 9, '#ff2e88'], [1, 12, '#ff9f43'], [2, 15, '#ff9f43'], [3, 11, '#ffe66d'], [4, 14, '#ffe66d'], [5, 10, '#ff9f43'], [6, 7, '#ff2e88']];
    flame.forEach(([dx, h, c], i) => {
      const hh = h - ((i * 3 + frame) % 4);
      ctx.fillStyle = c; ctx.fillRect(fx0 - 3 + dx, fy0 - 4 - hh, 1, hh);
    });
    ctx.fillStyle = '#fff6c9'; ctx.fillRect(fx0, fy0 - 8, 2, 3);
    if (frame % 3 === 0) { ctx.fillStyle = '#ffe66d'; ctx.fillRect(fx0 + 2 + (frame % 4), fy0 - 22 - (frame % 6), 1, 1); }
    drawSprite(Math.floor(frame / 4) % 2);
  }

  function loop(t) {
    requestAnimationFrame(loop);
    if (!visible || t - last < 125) return;
    last = t; frame++;
    draw();
  }

  draw();
  if (!reduce) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    }
    requestAnimationFrame(loop);
  }
})();
