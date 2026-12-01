// Writes the printable CV as HTML, built from assets/js/cv-data.js.
// Usage: node tools/build-cv-pdf.mjs > cv.html   (tools/build-cv-pdf.sh turns it into the PDF)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const CV = vm.runInNewContext(readFileSync(root + 'assets/js/cv-data.js', 'utf8') + '\nCV');
const css = readFileSync(root + 'tools/cv-print.css', 'utf8');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const list = (items) => `<ul class="cv-list">${items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
const icon = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>'
};

process.stdout.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(CV.name)} · CV</title>
<style>${css}</style>
</head>
<body>
<article class="cv-print">
  <aside class="cv-side">
    <div class="cv-name"><h1>${esc(CV.name.toUpperCase())}</h1><p>${esc(CV.title)}</p></div>
    <div class="cv-contact">
      <div>${icon.pin}<span>${esc(CV.location)}</span></div>
      <div>${icon.mail}<a href="mailto:${esc(CV.email)}">${esc(CV.email)}</a></div>
      <div>${icon.link}<a href="${esc(CV.linkedin.url)}">${esc(CV.linkedin.label)}</a></div>
      <div>${icon.code}<a href="${esc(CV.github.url)}">${esc(CV.github.label)}</a></div>
    </div>
    <section><h2 class="cv-h">PROFILE</h2><p>${esc(CV.profile)}</p></section>
    <section><h2 class="cv-h">SKILLS</h2><div class="cv-block">${CV.skillGroups.map((g) => `<div><p class="cv-sub">${esc(g.name)}</p><p>${esc(g.text)}</p></div>`).join('')}</div></section>
    <section><h2 class="cv-h">EDUCATION</h2><div class="cv-edu">${CV.education.map((e) => `<div><b>${esc(e.degree)}</b>${esc(e.school)} · ${esc(e.years)}</div>`).join('')}</div></section>
    <section><h2 class="cv-h">LANGUAGES</h2><p>${esc(CV.languages)}</p></section>
    <section><h2 class="cv-h">INTERESTS</h2><p>${esc(CV.interests)}</p></section>
  </aside>
  <div class="cv-main">
    <section><h2 class="cv-h">EXPERIENCE</h2><div class="cv-jobs">${CV.experience.map((j) => `
      <div class="cv-job"><h3>${esc(j.role)}</h3><p class="cv-meta">${esc(j.years)} &nbsp;|&nbsp; ${esc(j.company)}, ${esc(j.place)}</p>${list(j.bullets)}</div>`).join('')}</div></section>
    <section><h2 class="cv-h">SELECTED PROJECTS</h2><div class="cv-block">${CV.projects.map((p) => `
      <div class="cv-proj"><h3>${esc(p.name)}</h3>${list(p.bullets)}</div>`).join('')}</div></section>
    <section><h2 class="cv-h">CERTIFICATES</h2><div class="cv-block">${CV.certificates.map((c) => `
      <div class="cv-cert"><b>${esc(c.name)}</b><p>${esc(c.text)}</p></div>`).join('')}</div></section>
  </div>
</article>
</body>
</html>
`);
