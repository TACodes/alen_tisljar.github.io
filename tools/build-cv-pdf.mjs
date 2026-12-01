// Writes the printable CV as HTML, built from assets/js/cv-data.js.
// Usage: node tools/build-cv-pdf.mjs > cv.html   (tools/build-cv-pdf.sh turns it into the PDF)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const CV = vm.runInNewContext(readFileSync(root + 'assets/js/cv-data.js', 'utf8') + '\nCV');
const css = readFileSync(root + 'tools/cv-print.css', 'utf8');

const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Never break at a slash, as in the reference CV: keep "Erlang/Elixir" and
// "EUnit / Common" on one line (WeasyPrint would break after the slash).
const esc = (s) => escHtml(s).replace(/\S+ ?\/ ?\S+/g, (w) => `<span style="white-space: nowrap">${w}</span>`);
// "–  text": an en dash, then two spaces like the reference CV.
const list = (items) => `<ul class="cv-list">${items.map((b) => `<li>–&nbsp; ${esc(b)}</li>`).join('')}</ul>`;
// Contact icons, drawn at the reference CV's sizes (pt) and colour.
const icon = {
  pin: '<svg class="i-pin" viewBox="0 0 7.4 10" fill="none" stroke="#4a5560" stroke-width="0.9"><path d="M3.7 9.5S.45 6.6.45 3.7a3.25 3.25 0 0 1 6.5 0c0 2.9-3.25 5.8-3.25 5.8z"/><circle cx="3.7" cy="3.7" r="1.3"/></svg>',
  mail: '<svg class="i-mail" viewBox="0 0 8.6 6.4" fill="none" stroke="#4a5560" stroke-width="0.9"><rect x="0.45" y="0.45" width="7.7" height="5.5"/><path d="M.45.45 4.3 3.6 8.15.45"/></svg>',
  linkedin: '<svg class="i-in" viewBox="0 0 10 10"><rect width="10" height="10" rx="1.4" fill="#4a5560"/><path fill="#bfdbf0" d="M2.2 4h1.3v3.9H2.2zM2.85 2.1a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zM4.3 4h1.25v.55c.2-.35.65-.65 1.3-.65 1.3 0 1.45.85 1.45 1.9v2.1H7V6.1c0-.5 0-1.1-.65-1.1s-.75.5-.75 1.05v1.85H4.3z"/></svg>'
};

process.stdout.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escHtml(CV.name)} · CV</title>
<style>${css}</style>
</head>
<body>
<article class="cv-print">
  <aside class="cv-side">
    <div class="cv-name"><h1>${esc(CV.name.toUpperCase())}</h1><p>${esc(CV.title)}</p></div>
    <div class="cv-contact">
      <div>${icon.pin}<span>${esc(CV.location)}</span></div>
      <div>${icon.mail}<a href="mailto:${escHtml(CV.email)}">${escHtml(CV.email)}</a></div>
      <div>${icon.linkedin}<a href="${escHtml(CV.linkedin.url)}">${escHtml(CV.linkedin.label)}</a></div>
    </div>
    <h2 class="cv-h">PROFILE</h2>
    <p class="cv-text">${esc(CV.profile)}</p>
    <h2 class="cv-h">SKILLS</h2>
    ${CV.skillGroups.map((g) => `<div class="cv-skill"><b>${esc(g.name)}</b><p class="cv-text">${esc(g.text)}</p></div>`).join('\n    ')}
    <h2 class="cv-h">EDUCATION</h2>
    <div class="cv-edu">${CV.education.map((e) => `<div><b>${esc(e.degree)}</b><span>${esc(e.school)} · ${esc(e.years)}</span></div>`).join('')}</div>
    <h2 class="cv-h">LANGUAGES</h2>
    <p class="cv-text">${esc(CV.languages)}</p>
    <h2 class="cv-h">INTERESTS</h2>
    <p class="cv-text">${esc(CV.interests)}</p>
  </aside>
  <div class="cv-main">
    <h2 class="cv-h">EXPERIENCE</h2>
    <div class="cv-jobs">${CV.experience.map((j) => `
      <div class="cv-job"><h3>${esc(j.role)}</h3><p class="cv-meta">${esc(j.years)}  |  ${esc(j.company)}, ${esc(j.place)}</p>${list(j.bullets)}</div>`).join('')}
    </div>
    <h2 class="cv-h">SELECTED PROJECTS</h2>
    <div class="cv-block">${CV.projects.map((p) => `
      <div class="cv-proj"><h3>${esc(p.name)}</h3>${list(p.bullets)}</div>`).join('')}
    </div>
    <h2 class="cv-h">CERTIFICATES</h2>
    <div class="cv-block">${CV.certificates.map((c) => `
      <div class="cv-cert"><b>${esc(c.name)}</b><p>${esc(c.text)}</p></div>`).join('')}
    </div>
  </div>
</article>
</body>
</html>
`);
