import { writeFileSync } from 'node:fs';
import * as C from './content.mjs';
const out = new URL('./docs/', import.meta.url);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function page() {
  const t = esc;
  const u = Object.fromEntries(Object.entries(C.ui).map(([k, v]) => [k, t(v)]));
  const tags = a => `<ul class="tags">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const bar = b => !b ? '' : `<div class="bars"><p>${t(b.label)}</p>
    <div class="row"><span>${u.before}</span><i style="width:100%"></i></div>
    <div class="row now"><span>${u.after}</span><i style="width:${b.after}%"></i></div>
    <p class="big">−${100 - b.after}% <small>${u.best}</small></p></div>`;
  const flow = f => !f ? '' : `<ol class="flow">${f.map(([a, d]) => `<li><b>${t(a)}</b>${t(d)}</li>`).join('')}</ol>`;
  // A stop is a link to its entry under Experience; map.js opens the pop-up instead.
  const stop = (id, name, year, x, y, tx, ty, o = {}) => {
    const w = o.w, left = o.end ? tx - w : tx, gap = o.gap;
    return `<a class="station" href="#job-${id}" data-job="${id}"><title>${name}, details</title>
      <rect class="hit" x="${Math.min(x - 24, left - 6)}" y="${Math.min(y - 24, ty - 24)}" width="${Math.max(x + 24, left + w + 6) - Math.min(x - 24, left - 6)}" height="${Math.max(y + 24, ty + gap + 10) - Math.min(y - 24, ty - 24)}" rx="8"/>
      <circle class="stop" cx="${x}" cy="${y}" r="${o.big ? 17 : 12}"/>
      <text class="n" x="${tx}" y="${ty}"${o.end ? ' text-anchor="end"' : ''}>${name}</text><text x="${tx}" y="${ty + gap}"${o.end ? ' text-anchor="end"' : ''}>${year}</text></a>`;
  };
  const end = (x, y) => `<circle class="stop" cx="${x}" cy="${y}" r="12"/>`;
  const wide = `<svg class="map wide" viewBox="0 0 1200 425" role="group" aria-label="${u.mapAlt}">
    <path class="l amber" d="M228 345H852"/><path class="l blue" d="M578 205L678 105H1210"/><path class="l red" d="M72 105H222L322 205H1210"/>${end(852, 345)}
    ${stop('renault', 'Groupe Renault', 2018, 72, 105, 60, 54, { gap: 24, w: 160 })}
    ${stop('devoteam', 'Devoteam', 2021, 354, 205, 342, 248, { gap: 24, w: 105 })}
    ${stop('orange', 'Orange Business', 2022, 578, 205, 562, 248, { gap: 24, w: 172, big: 1 })}
    ${stop('lamater', 'La Mater', 2020, 228, 345, 216, 388, { gap: 24, w: 92 })}<text x="832" y="388">2024</text>
    <g text-anchor="middle"><text class="n tb" x="939" y="82">${u.lineAI}</text><text class="n tr" x="939" y="182">${u.lineData}</text><text class="n ta" x="540" y="322">${u.lineVenture}</text></g></svg>`;
  const tall = `<svg class="map tall" viewBox="0 0 360 500" role="group" aria-label="${u.mapAlt}">
    <path class="l amber" d="M322 102V392"/><path class="l blue" d="M32 262L82 312V510"/><path class="l red" d="M32 30V510"/>${end(322, 392)}
    ${stop('renault', 'Groupe Renault', 2018, 32, 30, 60, 29, { gap: 19, w: 122 })}
    ${stop('lamater', 'La Mater', 2020, 322, 102, 300, 101, { gap: 19, w: 70, end: 1 })}<text x="300" y="397" text-anchor="end">2024</text>
    ${stop('devoteam', 'Devoteam', 2021, 32, 160, 60, 159, { gap: 19, w: 80 })}
    ${stop('orange', 'Orange Business', 2022, 32, 262, 66, 254, { gap: 19, w: 130, big: 1 })}
    <text class="n tr" x="52" y="98">${u.lineData}</text><text class="n tb" x="102" y="450">${u.lineAI}</text><text class="n ta" x="302" y="216" text-anchor="end">${u.lineVenture}</text></svg>`;
  const popups = C.jobs.map(j => `<dialog class="${j.c}" id="popup-${j.id}" aria-labelledby="popup-${j.id}-title"><div>
    <h2 id="popup-${j.id}-title">${t(j.org)}</h2><p class="org">${t(j.role)}${j.place ? ', ' + t(j.place) : ''}</p><p>${t(j.when)}</p>
    <ul>${j.details.map(d => `<li>${t(d)}</li>`).join('')}</ul><form method="dialog"><button class="btn">${u.close}</button></form></div></dialog>`).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ryan Tcheugoue, Data &amp; AI Engineer</title>
<meta name="description" content="${u.desc}">
<meta property="og:type" content="website"><meta property="og:title" content="Ryan Tcheugoue, Data &amp; AI Engineer"><meta property="og:description" content="${u.desc}">
<script>document.documentElement.classList.add('js');try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#projects">${u.skip}</a>
<header class="band">
  <button id="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i></button>
  <nav id="nav"><a href="#projects">${u.navProjects}</a><a href="#career">${u.navCareer}</a><a href="#education">${u.navEducation}</a><a href="#skills">${u.navSkills}</a><a href="#outside">${u.outsideTitle}</a><a href="#contact">${u.navContact}</a></nav>
  <button id="theme" type="button"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg><span>Dark mode</span></button>
</header>
<main>
<section class="hero">
  <div class="band intro"><div><h1>Ryan Tcheugoue</h1><p class="role">${u.role}</p></div>
  <div><p>${u.intro}</p><p class="act"><a class="btn" href="#projects">${u.see}</a><a class="btn line" href="mailto:${C.email}">${u.write}</a></p></div></div>
  <p class="hint">${u.mapHint}</p>
  ${wide}${tall}
</section>
<section class="band fill blue" id="projects">
  <p class="org">${t(C.featured.org)}</p><h2>${t(C.featured.title)}</h2><p class="lead">${t(C.featured.text)}</p>
  <div class="parts">${C.featured.parts.map(([h, p]) => `<div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('')}</div>
  <dl class="stats">${C.featured.stats.map(([n, d]) => `<div><dt>${t(d)}</dt><dd>${t(n)}</dd></div>`).join('')}</dl>
</section>
<section class="band ai"><h2>${u.aiTitle}</h2><div class="two">${C.ai.map(p => `<article><p class="org">${t(p.org)}</p><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${tags(p.tags)}</article>`).join('')}</div></section>
<section class="band data"><h2>${u.dataTitle}</h2>${C.data.map(p => `<article class="${p.bar || p.flow ? 'split' : ''}"><div><p class="org">${t(p.org)}</p><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${tags(p.tags)}</div>${bar(p.bar)}${flow(p.flow)}</article>`).join('')}</section>
<section class="band fill amber"><div class="two"><div><p class="org">${t(C.venture.org)}</p><h2>${t(C.venture.title)}</h2><p class="lead">${t(C.venture.text)}</p></div>
  <p class="huge"><b>${t(C.venture.stat[0])}</b>${t(C.venture.stat[1])}</p></div></section>
<section class="band" id="career"><h2>${u.careerTitle}</h2><ol class="jobs">${C.jobs.map(j => `<li class="${j.c}" id="job-${j.id}"><p class="when">${t(j.when)}</p><div><h3>${t(j.org)}</h3><p class="org">${t(j.role)}${j.place ? ', ' + t(j.place) : ''}</p><p>${t(j.text)}</p></div></li>`).join('')}</ol></section>
<section class="band" id="education"><h2>${u.educationTitle}</h2><ol class="jobs">${C.education.map(e => `<li class="green"><div><h3>${t(e.title)}</h3><p class="org">${t(e.org)}</p></div></li>`).join('')}</ol></section>
<section class="band" id="skills"><h2>${u.skillsTitle}</h2><dl class="skills">${C.skills.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></section>
<section class="band" id="outside"><h2>${u.outsideTitle}</h2><ul class="outside">${C.outside.map(x => `<li>${t(x)}</li>`).join('')}</ul></section>
</main>
<footer class="band fill red" id="contact"><h2>${u.contactTitle}</h2><p class="links"><a href="mailto:${C.email}">Email</a><a href="${C.linkedin}">LinkedIn</a></p></footer>
${popups}
<script src="theme.js"></script><script src="menu.js"></script><script src="map.js"></script>
</body></html>
`;
}
writeFileSync(new URL('index.html', out), page());
console.log('Built docs/index.html');
