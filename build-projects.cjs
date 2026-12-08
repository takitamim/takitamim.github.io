// Regenerate crawlable project summaries after editing projects.js. No dependencies.
const fs = require('node:fs');
const path = require('node:path');
global.window = {};
require('./projects.js');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const cards = window.PORTFOLIO_PROJECTS.map(p => {
  const url = p.repo ? `https://github.com/takitamim/${p.repo}${p.branch ? '/tree/' + p.branch : ''}` : p.url || `mailto:takitamim.12@gmail.com?subject=${encodeURIComponent(p.emailSubject)}`;
  const label = p.repo ? 'View source code' : p.linkLabel || 'Discuss this research';
  return `        <article class="project-card static-project"><div class="project-meta">${esc(p.label)} · ${esc(p.year)}</div><h3 class="project-title">${esc(p.name)}</h3><p>${esc(p.summary)}</p><div class="project-stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div><a class="text-link" href="${esc(url)}">${esc(label)}</a></article>`;
}).join('\n');
const file = path.join(__dirname, 'index.html');
const html = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const updated = html.replace(/<!-- PROJECTS:START -->[\s\S]*?<!-- PROJECTS:END -->/, `<!-- PROJECTS:START -->\n${cards}\n<!-- PROJECTS:END -->`);
if (process.argv.includes('--check')) {
  if (updated !== html) throw new Error('Static project summaries are stale. Run node build-projects.cjs.');
} else fs.writeFileSync(file, updated);
