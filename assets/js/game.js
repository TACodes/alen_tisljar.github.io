/*
 * Game screen: menu, panels and dialog box.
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
      say: 'The languages I use most, from Erlang and Elixir to Python and Java.',
      html: () => `
        <h2>SKILLS</h2>
        <div class="stack">
          <ul class="stack-chips">${CV.stack.map((s) => `
            <li><span class="gem" style="--c:${s.color}" aria-hidden="true"></span>${esc(s.name.toUpperCase())}</li>`).join('')}
          </ul>
          <div class="abilities"><span class="label">ABILITIES</span>${CV.skillGroups.map((g) => `
            <div><h3>${esc(g.name)}</h3><p class="muted">${esc(g.text)}</p></div>`).join('')}
          </div>
        </div>`
    },
    quests: {
      say: 'Six years at Ericsson on telecom systems, and now Pontis Technology on a financial platform. Before that, business analysis in Qatar.',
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
        </div>`
    },
    'side-quests': {
      say: 'What I build in my free time: a PS1 disc image editor, local LLM benchmarks and a self-hosted home lab.',
      html: () => `
        <h2>SIDE QUESTS</h2>
        <div class="stack">${CV.projects.map((p) => `
          <article class="quest">
            <div class="quest-head"><h3>${esc(p.name)}</h3><span class="chip done">CLEARED</span></div>
            ${bullets(p.bullets)}
          </article>`).join('')}
        </div>`
    },
    items: {
      say: 'My everyday tools. Claude Code helps me write scripts and tests faster.',
      html: () => `
        <h2>ITEMS</h2>
        <div class="items">${CV.items.map((it) => `
          <div class="item"><span class="gem" style="--c:${it.color}" aria-hidden="true"></span><span>${esc(it.name)}</span><small>${esc(it.kind)}</small></div>`).join('')}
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
      say: 'Save your progress? This downloads my CV as a normal, printable PDF.',
      html: () => `
        <h2>SAVE CV</h2>
        <div class="stack">
          <div class="save-slot">
            <span class="slot-no">SLOT 1</span>
            <div><h3>Alen_Tisljar_CV.pdf</h3><p class="muted">A4 · clean layout · LV ${level} · ${esc(CV.location)}</p></div>
          </div>
          <div class="save-actions">
            <a class="big-btn" id="save-pdf" href="${PDF}" download>▶ SAVE (DOWNLOAD PDF)</a>
          </div>
        </div>`
    }
  };
  const order = Object.keys(panels);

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

  /*========== MENU ==========*/
  const panel = $('#panel');
  const buttons = [...document.querySelectorAll('#menu-list button')];

  function show(name, { focusPanel = false, updateHash = true } = {}) {
    if (!panels[name]) name = 'status';
    buttons.forEach((b) => b.setAttribute('aria-current', String(b.dataset.panel === name)));
    panel.innerHTML = panels[name].html();
    say(panels[name].say);
    if (name === 'status') {
      wireCopy();
      $('[data-goto]', panel).addEventListener('click', (e) => show(e.currentTarget.dataset.goto, { focusPanel: true }));
    }
    if (name === 'save') $('#save-pdf').addEventListener('click', () => say('Your progress has been saved!'));
    if (updateHash && location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
    if (focusPanel) panel.focus({ preventScroll: true });
  }

  buttons.forEach((b, i) => {
    b.addEventListener('click', () => {
      show(b.dataset.panel);
      if (window.matchMedia('(max-width: 760px)').matches) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    b.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = buttons[(i + step + buttons.length) % buttons.length];
      next.focus();
      show(next.dataset.panel);
    });
  });

  const startBtn = $('#press-start');
  startBtn.addEventListener('click', () => {
    $('#game').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    buttons.find((b) => b.getAttribute('aria-current') === 'true').focus({ preventScroll: true });
  });

  // Enter anywhere on the title screen starts the game (unless a link/button already has focus).
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('a, button, input, textarea, select, [tabindex]')) return;
    const title = $('.title-screen').getBoundingClientRect();
    if (title.bottom < innerHeight / 2) return;
    e.preventDefault();
    startBtn.classList.add('pressed');
    setTimeout(() => { startBtn.classList.remove('pressed'); startBtn.click(); }, 120);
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

  const fromHash = () => location.hash.slice(1);
  window.addEventListener('hashchange', () => { if (panels[fromHash()]) show(fromHash(), { updateHash: false }); });
  const start = fromHash();
  show(panels[start] ? start : 'status', { updateHash: false });
  if (panels[start]) $('#game').scrollIntoView();
})();
