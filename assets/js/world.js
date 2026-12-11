/*
 * The walkable world on the game screen: a street in Zagreb at dusk with one
 * place per CV section. Drawn at 320x150 and scaled up with crisp pixels; the
 * hero and the sign text use 2x pixels for finer detail.
 * This file only draws. game.js owns the state (where the hero is, input).
 */
const World = (function () {
  const W = 320, H = 150, SCALE = 2, WORLD_W = 740;
  const HORIZON = 90, GRASS = 112, BASE = 122, FEET = 134;
  const OUT = '#140828', LIT = '#ffcf6b';

  // One place per CV section. x is the door, where the hero stops.
  const PLACES = [
    { id: 'status', x: 80, sign: 'HOME', name: "ALEN'S HOUSE", top: 68, draw: house },
    { id: 'skills', x: 220, sign: 'DOJO', name: 'TRAINING DOJO', top: 62, draw: dojo },
    { id: 'quests', x: 370, sign: 'GUILD', name: "ADVENTURERS' GUILD", top: 52, draw: guild },
    { id: 'records', x: 520, sign: 'LIBRARY', name: 'LIBRARY', top: 70, draw: library },
    { id: 'save', x: 660, sign: 'SAVE', name: 'SAVE POINT', top: 62, draw: savePoint }
  ];

  const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let g; // the layer being drawn into
  const px = (x, y, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /*========== SKY (fixed) ==========*/
  const sky = layer(W, HORIZON); g = sky.getContext('2d');
  const skyCols = ['#140a33', '#22104a', '#361462', '#541a78', '#7a2185', '#a62d84', '#d1437c', '#f26b6e', '#ff9a5c'];
  const bayer = [[0, 0.5], [0.75, 0.25]];
  for (let y = 0; y < HORIZON; y++) {
    const f = (y / (HORIZON - 1)) * (skyCols.length - 1);
    const i = Math.min(Math.floor(f), skyCols.length - 2), frac = f - i;
    for (let x = 0; x < W; x++) px(x, y, frac > bayer[y % 2][x % 2] ? skyCols[i + 1] : skyCols[i]);
  }
  const SUN = { x: 246, y: HORIZON - 2, r: 28 };
  const sunCol = (t) => (t < 0.35 ? '#ffe66d' : t < 0.55 ? '#ffc25a' : t < 0.72 ? '#ff9f43' : t < 0.86 ? '#ff6a6a' : '#ff2e88');
  const gaps = [[-17, -16], [-12, -11], [-8, -6], [-3, -1]];
  for (let y = SUN.y - SUN.r; y < HORIZON; y++) {
    const dy = y - HORIZON;
    if (gaps.some(([a, b]) => dy >= a && dy <= b)) continue;
    const half = Math.floor(Math.sqrt(Math.max(0, SUN.r * SUN.r - (y - SUN.y) ** 2)));
    px(SUN.x - half, y, sunCol((y - (SUN.y - SUN.r)) / SUN.r), half * 2 + 1, 1);
  }
  const stars = [];
  for (let n = 0; n < 40; n++) stars.push({ x: Math.floor(rand() * W), y: Math.floor(rand() * 40), p: rand() * 6.28 });

  /*========== FAR: Medvednica ridge with the Sljeme TV tower ==========*/
  const FAR_K = 0.15, MID_K = 0.4;
  const far = layer(Math.ceil(W + (WORLD_W - W) * FAR_K) + 2, HORIZON + 1); g = far.getContext('2d');
  const ridge = (x) => HORIZON - Math.round(
    28 * Math.exp(-(((x - 150) / 52) ** 2)) + 13 * Math.exp(-(((x - 330) / 50) ** 2)) + 10 * Math.exp(-(((x - 30) / 34) ** 2)) + 2 * Math.sin(x / 5)
  );
  for (let x = 0; x < far.width; x++) { const top = ridge(x); px(x, top, '#4b1a7a', 1, HORIZON + 1 - top); px(x, top, '#6a2a95'); }
  const TOWER = { x: 150, top: ridge(150) - 15 };
  px(TOWER.x, TOWER.top, '#1d0b3f', 1, 16); px(TOWER.x - 1, TOWER.top + 4, '#1d0b3f', 3, 2);

  /*========== MID: the city on its hill, with the cathedral ==========*/
  const mid = layer(Math.ceil(W + (WORLD_W - W) * MID_K) + 2, HORIZON + 1); g = mid.getContext('2d');
  const hill = (x) => HORIZON - Math.round(9 + 3 * Math.sin(x / 37) + 2 * Math.sin(x / 13));
  for (let x = 0; x < mid.width; x++) { const top = hill(x); px(x, top, '#2a1152', 1, HORIZON + 1 - top); }
  const CATH = 214;
  for (let x = 2; x < mid.width - 8;) {
    const w = 5 + Math.floor(rand() * 6), h = 4 + Math.floor(rand() * 11);
    if (x + w > CATH - 4 && x < CATH + 24) { x = CATH + 24; continue; }
    const top = hill(x) - h;
    px(x, top, '#1d0b3f', w, HORIZON + 1 - top);
    for (let wy = top + 2; wy < HORIZON - 3; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) if (rand() > 0.62) px(wx, wy, LIT);
    x += w + Math.floor(rand() * 5);
  }
  const nb = hill(CATH + 8);
  px(CATH, nb - 14, '#1d0b3f', 18, 15);
  [CATH + 1, CATH + 12].forEach((sx) => {
    px(sx, nb - 38, '#1d0b3f', 5, 24); px(sx + 1, nb - 44, '#1d0b3f', 3, 6); px(sx + 2, nb - 50, '#1d0b3f', 1, 6);
    px(sx + 2, nb - 30, LIT); px(sx + 2, nb - 22, LIT);
  });
  px(CATH + 7, nb - 9, LIT, 4, 3);

  /*========== PLAIN between the city and the street (grid drawn per frame) ==========*/
  const plain = layer(W, GRASS - HORIZON); g = plain.getContext('2d');
  for (let y = 0; y < plain.height; y++) px(0, y, y < 4 ? '#3a1466' : y < 12 ? '#271052' : '#1b0b40', W, 1);
  px(0, 0, '#ff7a8a', W, 1);

  /*========== STREET: grass, cobbles, lamps and the places ==========*/
  const fg = layer(WORLD_W, H); g = fg.getContext('2d');
  for (let x = 0; x < WORLD_W; x++) {
    const bump = Math.round(Math.sin(x / 7) + Math.sin(x / 2.7) * 0.6);
    px(x, GRASS + bump, '#2f8f7a', 1, BASE - GRASS - bump);
    px(x, GRASS + bump, '#4fd1a5');
    if (rand() > 0.8) px(x, GRASS + bump - 1, '#4fd1a5');
    if (rand() > 0.85) px(x, GRASS + 3 + Math.floor(rand() * 6), '#3fb592');
  }
  // cobblestones, Zagreb style
  px(0, BASE, '#2a1d44', WORLD_W, 18);
  for (let row = 0; row < 6; row++) {
    const y = BASE + 1 + row * 3, off = row % 2 ? 3 : 0;
    for (let x = -off; x < WORLD_W; x += 6) {
      px(x, y, row < 2 ? '#4a3a6e' : '#5a4a7e', 5, 2);
      px(x, y, row < 2 ? '#5a4a7e' : '#6e5c92', 5, 1);
    }
  }
  px(0, BASE + 18, '#1f6f60', WORLD_W, 2);
  px(0, BASE + 20, '#164c48', WORLD_W, H - BASE - 20);
  for (let x = 0; x < WORLD_W; x += 2) if (rand() > 0.7) px(x, BASE + 21 + Math.floor(rand() * 7), '#1f6f60');

  // gas lamps between the places
  [18, 150, 296, 446, 592, 726].forEach((x) => {
    px(x - 6, BASE - 1, '#3a2a5e', 14, 1);
    px(x, 92, OUT, 2, 30); px(x - 1, 120, OUT, 4, 2);
    px(x - 2, 87, OUT, 6, 6); px(x - 1, 88, LIT, 4, 4); px(x - 1, 86, OUT, 4, 1);
  });

  const windowAt = (x, y, w = 9, h = 9) => {
    px(x, y, OUT, w, h); px(x + 1, y + 1, LIT, w - 2, h - 2);
    px(x + (w >> 1), y + 1, OUT, 1, h - 2); px(x + 1, y + (h >> 1), OUT, w - 2, 1);
  };
  const door = (cx, color = '#3a1a3a') => {
    px(cx - 7, 106, OUT, 15, 16); px(cx - 6, 107, color, 13, 15);
    px(cx - 6, 107, 'rgba(255,255,255,0.12)', 13, 1); px(cx + 3, 114, LIT, 2, 2);
    px(cx - 9, 121, '#8a7aa8', 19, 1);
  };
  const board = (cx, y = 96) => { px(cx - 20, y, OUT, 41, 9); px(cx - 19, y + 1, '#3a2414', 39, 7); px(cx - 19, y + 1, '#5a3a20', 39, 1); };
  const wall = (cx, half, top, color, shade) => {
    px(cx - half - 1, top - 1, OUT, half * 2 + 3, BASE - top + 1);
    px(cx - half, top, color, half * 2 + 1, BASE - top);
    px(cx + half - 3, top, shade, 4, BASE - top);
  };

  function house(cx) {
    px(cx + 12, 72, OUT, 7, 14); px(cx + 13, 73, '#8a4a5a', 5, 13);
    wall(cx, 26, 94, '#6b3fa0', '#5a338a');
    for (let i = 0; i < 23; i++) {
      const y = 70 + i, half = Math.round(3 + (i / 22) * 29);
      px(cx - half - 1, y, OUT, half * 2 + 3, 1);
      px(cx - half, y, i % 4 === 3 ? '#9a2a48' : '#e0485f', half * 2 + 1, 1);
    }
    px(cx - 33, 93, OUT, 67, 1);
    px(cx - 3, 80, OUT, 7, 7); px(cx - 2, 81, LIT, 5, 5); px(cx, 81, OUT, 1, 5); px(cx - 2, 83, OUT, 5, 1);
    windowAt(cx - 22, 107); windowAt(cx + 14, 107);
    board(cx); door(cx, '#5a2a3a');
    // flower box
    px(cx - 23, 116, '#4a2c1c', 11, 2); px(cx - 22, 115, '#ff5f7e'); px(cx - 19, 115, '#ffd84a'); px(cx - 16, 115, '#ff5f7e');
  }

  function dojo(cx) {
    wall(cx, 28, 92, '#245a6e', '#1d4a5c');
    for (let x = cx - 24; x < cx + 26; x += 10) px(x, 92, '#1a3f50', 2, 30);
    // upper floor and two tiers of upturned roof
    wall(cx, 14, 76, '#245a6e', '#1d4a5c'); windowAt(cx - 4, 79, 9, 7);
    const roof = (y, half) => {
      px(cx - half - 1, y, OUT, half * 2 + 3, 7); px(cx - half, y + 1, '#1fa08a', half * 2 + 1, 4);
      px(cx - half, y + 1, '#4fd1a5', half * 2 + 1, 1);
      px(cx - half - 4, y - 3, OUT, 4, 5); px(cx - half - 3, y - 2, '#1fa08a', 2, 3);
      px(cx + half + 1, y - 3, OUT, 4, 5); px(cx + half + 2, y - 2, '#1fa08a', 2, 3);
    };
    roof(87, 34); roof(70, 22);
    px(cx, 63, OUT, 1, 7); px(cx - 1, 62, '#ffd84a', 3, 2);
    px(cx - 27, 97, OUT, 6, 14); px(cx - 26, 97, '#ff5f7e', 4, 13);
    px(cx + 21, 97, OUT, 6, 14); px(cx + 22, 97, '#b26bff', 4, 13);
    board(cx); door(cx, '#3a1a20');
  }

  function guild(cx) {
    wall(cx, 33, 74, '#7a3448', '#64293b');
    for (let y = 77; y < BASE; y += 4) for (let x = cx - 33 + ((y >> 2) % 2) * 4; x < cx + 30; x += 8) px(x, y, '#5e2638', 6, 1);
    for (let x = cx - 34; x <= cx + 30; x += 8) { px(x, 69, OUT, 6, 6); px(x + 1, 70, '#7a3448', 4, 5); }
    px(cx, 52, OUT, 1, 18); px(cx + 1, 53, OUT, 11, 7); px(cx + 1, 54, '#ff2e88', 10, 5); px(cx + 3, 55, '#ffd84a', 3, 3);
    windowAt(cx - 26, 80); windowAt(cx - 4, 80); windowAt(cx + 18, 80);
    windowAt(cx - 27, 106); windowAt(cx + 19, 106);
    board(cx); door(cx, '#3a1a20');
    // quest board
    px(cx + 39, 108, '#4a2c1c', 2, 14); px(cx + 51, 108, '#4a2c1c', 2, 14);
    px(cx + 37, 99, OUT, 18, 12); px(cx + 38, 100, '#7a4a2a', 16, 10);
    px(cx + 39, 101, '#f6f4ff', 5, 5); px(cx + 46, 101, '#ffe66d', 6, 4); px(cx + 45, 106, '#f6f4ff', 5, 3); px(cx + 40, 107, '#ff9f43', 3, 2);
  }

  function library(cx) {
    wall(cx, 30, 88, '#8f86b8', '#7a72a4');
    for (let i = 0; i < 15; i++) {
      const y = 73 + i, half = Math.round(4 + (i / 14) * 30);
      px(cx - half - 1, y, OUT, half * 2 + 3, 1);
      px(cx - half, y, i === 14 ? '#d8d0f8' : '#b8b0de', half * 2 + 1, 1);
    }
    px(cx - 35, 87, OUT, 71, 2);
    // open book in the pediment
    px(cx - 5, 80, '#f6f4ff', 5, 4); px(cx + 1, 80, '#f6f4ff', 5, 4); px(cx, 80, OUT, 1, 5);
    [cx - 29, cx - 24, cx + 21, cx + 26].forEach((x) => { px(x, 90, '#e6e0ff', 4, 30); px(x + 3, 90, '#a8a0d0', 1, 30); px(x - 1, 89, '#d8d0f8', 6, 1); });
    px(cx - 34, 118, '#6e6694', 69, 2); px(cx - 36, 120, '#5a5280', 73, 2);
    board(cx); door(cx, '#2a1a4a');
  }

  function savePoint(cx) {
    px(cx - 15, 104, OUT, 3, 18); px(cx + 13, 104, OUT, 3, 18);
    board(cx);
    // pedestal for the crystal
    px(cx - 6, 88, OUT, 13, 4); px(cx - 5, 89, '#8f86b8', 11, 2);
    px(cx - 3, 92, OUT, 7, 4); px(cx - 2, 92, '#6e6694', 5, 4);
  }

  PLACES.forEach((p) => p.draw(p.x));

  /*========== HERO frames: idle, step L, step R, each facing right and left ==========*/
  const { sprite: SPRITE, palette: PAL } = HERO_SPRITE;
  const SW = SPRITE[0].length, SH = SPRITE.length;
  const lift = (rows, c0, c1) => rows.map((row, r) => {
    if (r < 28) return row;
    return [...row].map((ch, c) => (c < c0 || c > c1 ? ch : r + 2 < SH ? rows[r + 2][c] : '.')).join('');
  });
  // idle breathing: the head (rows 0-15) sits one pixel lower
  const bobHead = (rows) => rows.map((row, r) => {
    const body = r >= 16 ? row : '.'.repeat(SW), head = r >= 1 && r <= 16 ? rows[r - 1] : '.'.repeat(SW);
    return [...body].map((ch, c) => (head[c] !== '.' ? head[c] : ch)).join('');
  });
  const frames = [SPRITE, bobHead(SPRITE), lift(SPRITE, 5, 10), lift(SPRITE, 12, 17)].map((rows) => [1, -1].map((dir) => {
    const c = layer(SW, SH), x = c.getContext('2d');
    rows.forEach((row, r) => [...row].forEach((ch, col) => {
      if (ch === '.') return;
      x.fillStyle = PAL[ch]; x.fillRect(dir > 0 ? col : SW - 1 - col, r, 1, 1);
    }));
    return c;
  }));

  /*========== per-frame drawing ==========*/
  const camera = (x) => Math.max(0, Math.min(WORLD_W - W, x - W / 2));

  function render(ctx, s) {
    const f = Math.floor(s.time * 8);
    const cam = Math.round(camera(s.x) * SCALE) / SCALE;
    ctx.imageSmoothingEnabled = false;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.drawImage(sky, 0, 0);
    stars.forEach((st) => {
      const b = Math.sin(st.p + f * 0.35);
      if (b > -0.3) { ctx.fillStyle = b > 0.6 ? '#ffffff' : '#bfa8ff'; ctx.fillRect(st.x, st.y, 1, 1); }
    });
    const farX = -Math.round(cam * FAR_K);
    ctx.drawImage(far, farX, 0);
    if (f % 8 < 4) { ctx.fillStyle = '#ff3b3b'; ctx.fillRect(farX + TOWER.x, TOWER.top - 1, 1, 1); }
    ctx.drawImage(mid, -Math.round(cam * MID_K), 0);
    ctx.drawImage(plain, 0, HORIZON);
    // neon grid: lines run to the sun and slide as the camera moves
    const SP = 40, off = (cam * 1.6) % SP;
    for (let y = HORIZON + 2; y < GRASS + 2; y++) {
      const t = (y - HORIZON) / (H - HORIZON);
      ctx.fillStyle = t < 0.15 ? '#5e2280' : '#c42a8a';
      for (let i = -24; i <= 24; i++) ctx.fillRect(Math.round(SUN.x + (i * SP - off) * t), y, 1, 1);
    }
    ctx.fillStyle = '#7a2a8f';
    [HORIZON + 4, HORIZON + 9, HORIZON + 16].forEach((y) => ctx.fillRect(0, y, W, 1));

    ctx.drawImage(fg, -cam, 0);

    // save point: floating crystal and a campfire
    const sp = PLACES[PLACES.length - 1], sx = sp.x - cam;
    const cy = 73 + [0, 1, 0, -1][Math.floor(f / 3) % 4];
    [1, 3, 5, 7, 9, 7, 5, 3, 1].forEach((w, r) => {
      ctx.fillStyle = OUT; ctx.fillRect(sx - (w >> 1) - 1, cy + r, w + 2, 1);
      ctx.fillStyle = r < 4 ? '#9be0ff' : '#5ec8ff'; ctx.fillRect(sx - (w >> 1), cy + r, w, 1);
    });
    ctx.fillStyle = OUT; ctx.fillRect(sx, cy - 1, 1, 1); ctx.fillRect(sx, cy + 9, 1, 1);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(sx - 1, cy + 3, 1, 1);
    if (f % 6 < 3) { ctx.fillStyle = '#c9f0ff'; ctx.fillRect(sx + 5, cy + 1 + (f % 3), 1, 1); ctx.fillRect(sx - 5, cy + 6 - (f % 3), 1, 1); }
    const fx = sx + 32, fy = BASE - 1;
    ctx.fillStyle = '#4a2416'; ctx.fillRect(fx - 4, fy - 1, 9, 2);
    [[0, 4, '#ff2e88'], [1, 6, '#ff9f43'], [2, 8, '#ffe66d'], [3, 6, '#ff9f43'], [4, 4, '#ff2e88']].forEach(([dx, h, c], i) => {
      const hh = h - ((i * 3 + f) % 3);
      ctx.fillStyle = c; ctx.fillRect(fx - 2 + dx, fy - 1 - hh, 1, hh);
    });

    // "!" over places not visited yet
    PLACES.forEach((p, i) => {
      if (s.visited.has(i)) return;
      const x = p.x - cam, y = p.top - 10 + (Math.floor(f / 3) % 2);
      if (x < -10 || x > W + 10) return;
      ctx.fillStyle = OUT; ctx.fillRect(x - 2, y - 1, 5, 11);
      ctx.fillStyle = '#ffd84a'; ctx.fillRect(x - 1, y, 3, 6); ctx.fillRect(x - 1, y + 7, 3, 2);
    });

    // sign text and hero at 2x detail
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    PLACES.forEach((p, i) => {
      const x = (p.x - cam) * SCALE;
      if (x < -60 || x > W * SCALE + 60) return;
      ctx.fillStyle = i === s.near ? '#ffd84a' : '#f6f4ff';
      ctx.fillText(p.sign, x + 1, 100 * SCALE + 2);
    });
    const hx = Math.round((s.x - cam) * SCALE);
    ctx.fillStyle = 'rgba(10,5,24,0.45)'; ctx.fillRect(hx - 9, FEET * SCALE - 2, 18, 3);
    const which = s.walking ? 2 + (Math.floor(s.stride / 7) % 2) : Math.floor(s.time * 2) % 2;
    ctx.drawImage(frames[which][s.dir > 0 ? 0 : 1], hx - SW / 2, FEET * SCALE - SH - (s.walking && which === 2 ? 1 : 0));
  }

  return { W, H, SCALE, WORLD_W, PLACES, camera, render };
})();
