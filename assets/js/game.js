/*
 * Game screen: walk the street (world.js draws it) and step into each place
 * to open its CV panel. Enter walks to the next place and opens it, so
 * pressing Enter again and again gives the whole tour. ← → walk, ↑ goes in,
 * Esc comes out. Touch: the on-screen pad. Mouse: click a place.
 * "Save CV" downloads assets/pdf/Alen_Tisljar_CV.pdf (rebuild it with tools/build-cv-pdf.sh).
 * Content comes from CV in cv-data.js.
 */
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const level = new Date().getFullYear() - CV.careerStart;
  const PDF = 'assets/pdf/Alen_Tisljar_CV.pdf';
  const bullets = (list) => `<ul class="bullets">${list.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;

  $('#copyright').textContent = `© ${CV.careerStart}–${new Date().getFullYear()} ${CV.name.toUpperCase()} · ZAGREB`;

  /*========== PANELS ==========*/
  const panels = {
    status: {
      say: `Hi! I'm ${CV.name.split(' ')[0]}, a software developer from Zagreb. I build backend services in Python and Java, and fault-tolerant systems in Erlang/Elixir.`,
      html: () => `
        <h2>STATUS</h2>
        <div class="stack">
          <dl class="stats">
            <dt>NAME</dt><dd class="big">${esc(CV.name.toUpperCase())}</dd>
            <dt>CLASS</dt><dd>${esc(CV.title)}</dd>
            <dt>LV</dt><dd>${level} <span class="muted">(years in software, since ${CV.careerStart})</span></dd>
            <dt>HOME</dt><dd>${esc(CV.location)}</dd>
          </dl>
          <div><span class="label">CAREER</span>
            <ul class="career">${CV.experience.map((j) => `
              <li><b>${esc(j.company)}</b> · ${esc(j.role)} <span class="muted">· ${esc(j.years)}</span></li>`).join('')}
            </ul>
            <div class="status-actions">
              <button type="button" class="mini-btn" data-goto="quests">▶ Quest log</button>
              <a class="mini-btn" href="${PDF}" download>▶ Download CV (PDF)</a>
            </div>
          </div>
          <div><span class="label">BIO</span><p>${esc(CV.profile)}</p></div>
          <div><span class="label">LANGUAGES</span><p>${esc(CV.languages)}</p></div>
          <div><span class="label">INTERESTS</span><p>${esc(CV.interests)}</p></div>
          <div class="contact"><span class="label">CONTACT</span>
            <div class="copy-row"><a href="mailto:${esc(CV.email)}">${esc(CV.email)}</a><button type="button" class="mini-btn" id="copy-email">Copy</button></div>
            <a href="${esc(CV.linkedin.url)}" target="_blank" rel="noopener">${esc(CV.linkedin.label)}</a>
            <a href="${esc(CV.github.url)}" target="_blank" rel="noopener">${esc(CV.github.label)}</a>
          </div>
        </div>`
    },
    skills: {
      say: 'The languages I use most, from Erlang and Elixir to Python and Java, and the tools I carry every day.',
      html: () => `
        <h2>SKILLS</h2>
        <div class="stack">
          <ul class="stack-chips">${CV.stack.map((s) => `
            <li><span class="gem" style="--c:${s.color}" aria-hidden="true"></span>${esc(s.name.toUpperCase())}</li>`).join('')}
          </ul>
          <div class="abilities"><span class="label">ABILITIES</span>${CV.skillGroups.map((g) => `
            <div><h3>${esc(g.name)}</h3><p class="muted">${esc(g.text)}</p></div>`).join('')}
          </div>
          <div><span class="label">ITEMS</span>
            <div class="items">${CV.items.map((it) => `
              <div class="item"><span class="gem" style="--c:${it.color}" aria-hidden="true"></span><span>${esc(it.name)}</span><small>${esc(it.kind)}</small></div>`).join('')}
            </div>
          </div>
        </div>`
    },
    quests: {
      say: 'Six years at Ericsson on telecom systems, and now Pontis Technology on a financial platform. Plus a few side quests from my free time.',
      html: () => `
        <h2>QUEST LOG</h2>
        <div class="stack">${CV.experience.map((j) => `
          <article class="quest">
            <div class="quest-head">
              <h3>${esc(j.role)} · ${esc(j.company)}</h3>
              <span class="chip ${j.current ? 'active' : 'done'}">${j.current ? 'IN PROGRESS' : 'COMPLETE'}</span>
            </div>
            <span class="when">${esc(j.years)} · ${esc(j.place)}</span>
            ${bullets(j.bullets)}
          </article>`).join('')}
          <h2 class="sub">SIDE QUESTS</h2>${CV.projects.map((p) => `
          <article class="quest">
            <div class="quest-head"><h3>${esc(p.name)}</h3><span class="chip done">CLEARED</span></div>
            ${bullets(p.bullets)}
          </article>`).join('')}
        </div>`
    },
    records: {
      say: "A master's degree from the University of Zagreb, plus courses from MIT and Dartmouth.",
      html: () => `
        <h2>RECORDS</h2>
        <div class="stack">
          <div class="stack"><span class="label">EDUCATION</span>${CV.education.map((e) => `
            <div class="record"><span class="star" aria-hidden="true">★</span><div><h3>${esc(e.degree)}</h3><p class="muted">${esc(e.school)} · ${esc(e.years)}</p></div></div>`).join('')}
          </div>
          <div class="stack"><span class="label">CERTIFICATES</span>${CV.certificates.map((c) => `
            <div class="record"><span class="star" aria-hidden="true">★</span><div><h3>${esc(c.name)}</h3><p class="muted">${esc(c.text)}</p></div></div>`).join('')}
          </div>
        </div>`
    },
    save: {
      say: 'Save your progress? Saving downloads my CV as a normal, printable PDF.',
      html: () => `
        <h2>SAVE CV</h2>
        <div class="stack">
          <div class="save-slot">
            <span class="slot-no">SLOT 1</span>
            <div><h3>Alen_Tisljar_CV.pdf</h3><p class="muted">A4 · clean layout · LV ${level} · ${esc(CV.location)}</p></div>
          </div>
          <div class="choices" role="group" aria-labelledby="save-q">
            <p class="question" id="save-q">SAVE YOUR PROGRESS?</p>
            <a class="choice" id="save-yes" href="${PDF}" download>YES <span>Download my CV (PDF)</span></a>
            <button type="button" class="choice" id="save-no">NO <span>Start the walk again</span></button>
          </div>
        </div>`
    }
  };

  /*========== DIALOG ==========*/
  const typed = $('#dialog-typed'), full = $('#dialog-full');
  let typing = null;
  function say(text) {
    clearInterval(typing);
    full.textContent = text;
    if (reduce) { typed.textContent = text; return; }
    let i = 0;
    typed.textContent = '';
    typing = setInterval(() => {
      i += 1;
      typed.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typing);
    }, 22);
  }
  $('#dialog').addEventListener('click', () => { clearInterval(typing); typed.textContent = full.textContent; });

  /*========== STATE ==========*/
  const { PLACES, WORLD_W } = World;
  const WALK = 70, AUTO = 150; // logical px per second: held arrow, auto-walk
  const NEAR = 14;
  const START = 34;
  const hero = { x: START, dir: 1, walking: false, stride: 0 };
  const keys = new Set();
  const visited = new Set();
  let target = null; // { x, i, open } while auto-walking
  let openIdx = -1, near = -1, lastClosed = -1, playing = false;

  const canvas = $('#world');
  canvas.width = World.W * World.SCALE; canvas.height = World.H * World.SCALE;
  const ctx = canvas.getContext('2d');
  // Crisp pixels when the street is shown at full size or bigger; smooth when
  // a small screen shrinks it, so the sign text stays readable.
  new ResizeObserver(() => {
    canvas.style.imageRendering = canvas.clientWidth < canvas.width ? 'auto' : '';
  }).observe(canvas);
  const overlay = $('#overlay'), panel = $('#panel'), stage = $('#stage');
  const mapButtons = [...document.querySelectorAll('#map-list button')];
  const hudPlace = $('#hud-place'), hudStars = $('#hud-stars'), prompt = $('#prompt');
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const KEY = touch ? 'A' : 'ENTER';
  // Old links to sections that are now part of another place.
  const ALIAS = { items: 'skills', 'side-quests': 'quests' };
  const indexOf = (id) => PLACES.findIndex((p) => p.id === (ALIAS[id] || id));
  const nextIndex = () => PLACES.findIndex((p) => p.x > hero.x + NEAR);

  function updateHud() {
    hudPlace.textContent = near >= 0 ? PLACES[near].name : 'ZAGREB';
    hudStars.textContent = visited.size === PLACES.length ? 'ALL VISITED' : `${visited.size}/${PLACES.length}`;
    prompt.textContent = openIdx >= 0 || target ? ''
      : near >= 0 && lastClosed !== near ? `${KEY}: GO INSIDE`
      : nextIndex() < 0 ? `${KEY}: START OVER` : `${KEY}: NEXT PLACE`;
    mapButtons.forEach((b, i) => {
      b.setAttribute('aria-current', String(i === near));
      b.classList.toggle('visited', visited.has(i));
    });
  }

  /*========== PLACES (panels) ==========*/
  function openPlace(i) {
    const { id } = PLACES[i];
    keys.clear(); target = null;
    openIdx = i; visited.add(i);
    const nextLabel = i + 1 < PLACES.length ? mapButtons[i + 1].textContent : '';
    panel.innerHTML = `
      <button type="button" class="close-btn" id="close-panel">✕ <span>LEAVE</span></button>
      ${panels[id].html()}
      ${nextLabel ? `<div class="panel-foot">
        <span class="muted hint-key">Enter: next place · Esc: back to the street</span>
        <button type="button" class="next-btn" id="next-place">NEXT: ${esc(nextLabel)} ▶</button>
      </div>` : ''}`;
    const title = $('h2', panel);
    title.id = 'panel-title';
    title.insertAdjacentHTML('afterend', `<p class="intro">${esc(panels[id].say)}</p>`);
    $('#close-panel').addEventListener('click', closePlace);
    if (nextLabel) $('#next-place').addEventListener('click', act);
    if (id === 'status') {
      wireCopy();
      $('[data-goto]', panel).addEventListener('click', (e) => { closePlace(); walkTo(indexOf(e.currentTarget.dataset.goto), true); });
    }
    if (id === 'save') {
      $('#save-yes').addEventListener('click', () => {
        setTimeout(() => {
          closePlace();
          say(`Your progress has been saved! Thanks for visiting. Press ${touch ? 'A' : 'Enter'} to start over.`);
        });
      });
      $('#save-no').addEventListener('click', () => restart('No problem! Back at the start of the street. The save point waits at the end.'));
    }
    overlay.hidden = false;
    stage.inert = true;
    panel.scrollTop = 0;
    // the save point asks YES / NO with the cursor on YES, like an RPG
    ($('.choice', panel) || panel).focus({ preventScroll: true });
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    updateHud();
  }

  function closePlace() {
    if (openIdx < 0) return;
    lastClosed = openIdx; openIdx = -1;
    overlay.hidden = true;
    stage.inert = false;
    $('#game').focus({ preventScroll: true });
    history.replaceState(null, '', location.pathname + location.search);
    updateHud();
  }

  function walkTo(i, open) {
    if (i < 0) return;
    if (reduce || Math.abs(PLACES[i].x - hero.x) < 1) {
      hero.x = PLACES[i].x;
      updateNear();
      if (open) openPlace(i);
      return;
    }
    target = { x: PLACES[i].x, i, open };
    updateHud();
  }

  // Back to the beginning of the street, with a quick fade to black.
  const fade = $('#fade');
  let warping = false;
  function restart(message) {
    closePlace();
    target = null; keys.clear();
    const warp = () => { hero.x = START; hero.dir = 1; updateNear(); say(message); };
    if (reduce) { warp(); return; }
    warping = true;
    fade.classList.add('on');
    setTimeout(() => { warp(); fade.classList.remove('on'); warping = false; }, 450);
  }

  // Enter / A: go inside, or walk to the next place and go in there.
  // After the last place it starts over.
  function act() {
    if (warping || target) return;
    if (openIdx >= 0) closePlace();
    else if (near >= 0 && lastClosed !== near) { openPlace(near); return; }
    const i = nextIndex();
    if (i < 0) restart('Back at the start of the street. Have another look around!');
    else walkTo(i, true);
  }

  function updateNear() {
    const n = PLACES.findIndex((p) => Math.abs(p.x - hero.x) < NEAR);
    if (n === near) return;
    near = n;
    lastClosed = -1;
    // no chatter from the places walked past on the way to another one
    if (n >= 0 && !(target && target.i !== n)) say(panels[PLACES[n].id].say);
    updateHud();
  }

  /*========== LOOP ==========*/
  function step(dt) {
    const key = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
    let move = 0;
    if (openIdx >= 0 || warping) move = 0;
    else if (key) { target = null; move = key * WALK * dt; }
    else if (target) {
      const d = target.x - hero.x;
      move = Math.abs(d) <= AUTO * dt ? d : Math.sign(d) * AUTO * dt;
    }
    if (move) {
      const x = Math.max(12, Math.min(WORLD_W - 12, hero.x + move));
      hero.stride += Math.abs(x - hero.x);
      hero.dir = Math.sign(move);
      hero.x = x;
    }
    hero.walking = Math.abs(move) > 0.001;
    updateNear();
    if (target && Math.abs(hero.x - target.x) < 0.001) {
      const t = target; target = null;
      if (t.open) openPlace(t.i); else updateHud();
    }
  }

  let last = 0, clock = 0;
  function frame(t) {
    if (!playing) return;
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    if (!reduce) clock += dt;
    step(dt);
    World.render(ctx, { x: hero.x, dir: hero.dir, walking: hero.walking, stride: hero.stride, time: clock, near, visited });
  }

  /*========== INPUT ==========*/
  const DIRS = { ArrowLeft: 'left', ArrowRight: 'right', a: 'left', d: 'right', A: 'left', D: 'right' };
  const onControl = (e) => e.target.closest && e.target.closest('a, button, input, textarea, select');

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!playing) {
      if (e.key !== 'Enter' || e.repeat || onControl(e)) return;
      e.preventDefault();
      startBtn.classList.add('pressed');
      setTimeout(() => { startBtn.classList.remove('pressed'); startBtn.click(); }, 120);
      return;
    }
    const dir = DIRS[e.key];
    if (openIdx >= 0) {
      if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); closePlace(); }
      else if (e.key === 'Enter' && !e.repeat && !onControl(e)) { e.preventDefault(); act(); }
      else if (dir === 'left' || dir === 'right') { e.preventDefault(); closePlace(); keys.add(dir); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        // move the cursor between YES / NO
        const choices = [...panel.querySelectorAll('.choice')];
        if (!choices.length) return;
        e.preventDefault();
        const at = choices.indexOf(document.activeElement);
        choices[(at + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
      }
      return;
    }
    if (dir) { e.preventDefault(); keys.add(dir); return; }
    if (e.key === 'ArrowUp' || e.key === 'w') {
      e.preventDefault();
      if (near >= 0) openPlace(near);
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !onControl(e)) { e.preventDefault(); act(); }
  });
  document.addEventListener('keyup', (e) => { const dir = DIRS[e.key]; if (dir) keys.delete(dir); });
  window.addEventListener('blur', () => keys.clear());

  // Click or tap the street: walk there, and go inside if it's a place.
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * World.W + World.camera(hero.x);
    const i = PLACES.findIndex((p) => Math.abs(p.x - x) < 34);
    if (i >= 0) walkTo(i, true);
    else target = { x: Math.max(12, Math.min(WORLD_W - 12, x)), i: -1, open: false };
  });

  mapButtons.forEach((b) => b.addEventListener('click', () => { closePlace(); walkTo(indexOf(b.dataset.place), true); }));

  // Touch pad: hold ◀ ▶ to walk, A to act.
  document.querySelectorAll('[data-hold]').forEach((b) => {
    const dir = b.dataset.hold;
    const up = () => keys.delete(dir);
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); keys.add(dir); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => b.addEventListener(ev, up));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  $('#pad-a').addEventListener('click', act);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closePlace(); });

  /*========== TITLE → GAME ==========*/
  const startBtn = $('#press-start');
  function start() {
    if (playing) return;
    playing = true;
    document.body.classList.add('playing');
    scrollTo(0, 0);
    $('#game').focus({ preventScroll: true });
    updateHud();
    requestAnimationFrame(frame);
  }
  startBtn.addEventListener('click', () => {
    start();
    say(touch
      ? 'Welcome to Zagreb! Press A to visit each place in turn, or hold ◀ ▶ to walk.'
      : 'Welcome to Zagreb! Press Enter to visit each place in turn, or walk with ← →.');
  });

  function wireCopy() {
    const btn = $('#copy-email');
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(CV.email)
        .then(() => { btn.textContent = 'Copied'; })
        .catch(() => {
          const r = document.createRange(); r.selectNodeContents(btn.previousElementSibling);
          const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
          btn.textContent = 'Selected';
        });
    });
  }

  // A link like #quests starts the game at that place, with it open.
  function fromHash() {
    const i = indexOf(location.hash.slice(1));
    if (i < 0) return;
    start();
    closePlace();
    target = null;
    hero.x = PLACES[i].x;
    updateNear();
    openPlace(i);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
