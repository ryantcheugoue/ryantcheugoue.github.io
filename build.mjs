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
  const stop = (x, y, big) => `<circle class="stop" cx="${x}" cy="${y}" r="${big ? 17 : 12}"/>`;
  const wide = `<svg class="map wide" viewBox="0 0 1200 400" role="img" aria-label="${u.mapAlt}">
    <path class="l amber" d="M228 318H852"/><path class="l blue" d="M578 205L678 105H1210"/><path class="l red" d="M72 105H222L322 205H1210"/>
    ${stop(72, 105)}${stop(228, 318)}${stop(852, 318)}${stop(354, 205)}${stop(578, 205, 1)}
    <text class="n" x="60" y="54">Groupe Renault</text><text x="60" y="78">2018</text>
    <text class="n" x="342" y="248">Devoteam</text><text x="342" y="272">2021</text>
    <text class="n" x="562" y="248">Orange Business</text><text x="562" y="272">2022</text>
    <text class="n" x="216" y="361">La Mater</text><text x="216" y="385">2020, ${u.cofounder.toLowerCase()}</text><text x="832" y="361">2024</text>
    <text class="n tb" x="690" y="82">${u.lineAI}</text><text class="n tr" x="800" y="182">${u.lineData}</text></svg>`;
  const tall = `<svg class="map tall" viewBox="0 0 360 500" role="img" aria-label="${u.mapAlt}">
    <path class="l amber" d="M322 102V392"/><path class="l blue" d="M32 262L82 312V510"/><path class="l red" d="M32 30V510"/>
    ${stop(32, 30)}${stop(322, 102)}${stop(322, 392)}${stop(32, 160)}${stop(32, 262, 1)}
    <text class="n" x="60" y="29">Groupe Renault</text><text x="60" y="48">2018</text>
    <text class="n" x="300" y="101" text-anchor="end">La Mater</text><text x="300" y="120" text-anchor="end">2020</text><text x="300" y="397" text-anchor="end">2024</text>
    <text class="n" x="60" y="159">Devoteam</text><text x="60" y="178">2021</text>
    <text class="n" x="66" y="254">Orange Business</text><text x="66" y="273">2022</text>
    <text class="n tr" x="52" y="98">${u.lineData}</text><text class="n tb" x="102" y="450">${u.lineAI}</text></svg>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ryan Tcheugoue, Lead Data &amp; AI Engineer</title>
<meta name="description" content="${u.desc}">
<meta property="og:type" content="website"><meta property="og:title" content="Ryan Tcheugoue, Lead Data &amp; AI Engineer"><meta property="og:description" content="${u.desc}">
<script>try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#projects">${u.skip}</a>
<header class="band">
  <nav><a href="#projects">${u.navProjects}</a><a href="#career">${u.navCareer}</a><a href="#education">${u.navEducation}</a><a href="#skills">${u.navSkills}</a><a href="#contact">${u.navContact}</a></nav>
  <button id="theme" type="button"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg><span>Dark mode</span></button>
</header>
<main>
<section class="hero">
  <div class="band intro"><div><h1>Ryan Tcheugoue</h1><p class="role">${u.role}</p></div>
  <div><p>${u.intro}</p><p class="act"><a class="btn" href="#projects">${u.see}</a><a class="btn line" href="mailto:${C.email}">${u.write}</a></p></div></div>
  ${wide}${tall}
</section>
<section class="band fill blue" id="projects">
  <p class="org">${t(C.featured.org)}</p><h2>${t(C.featured.title)}</h2><p class="lead">${t(C.featured.text)}</p>
  <div class="parts">${C.featured.parts.map(([h, p]) => `<div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('')}</div>
  <dl class="stats">${C.featured.stats.map(([n, d]) => `<div><dt>${t(d)}</dt><dd>${t(n)}</dd></div>`).join('')}</dl>
</section>
<section class="band ai"><h2>${u.aiTitle}</h2><div class="two">${C.ai.map(p => `<article><p class="org">${t(p.org)}</p><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${tags(p.tags)}</article>`).join('')}</div></section>
<section class="band data"><h2>${u.dataTitle}</h2>${C.data.map(p => `<article class="${p.bar ? 'split' : ''}"><div><p class="org">${t(p.org)}</p><h3>${t(p.title)}</h3><p>${t(p.text)}</p>${tags(p.tags)}</div>${bar(p.bar)}</article>`).join('')}</section>
<section class="band fill amber"><div class="two"><div><p class="org">${t(C.venture.org)}</p><h2>${t(C.venture.title)}</h2><p class="lead">${t(C.venture.text)}</p></div>
  <p class="huge"><b>${t(C.venture.stat[0])}</b>${t(C.venture.stat[1])}</p></div></section>
<section class="band" id="career"><h2>${u.careerTitle}</h2><ol class="jobs">${C.jobs.map(j => `<li class="${j.c}"><p class="when">${t(j.when)}</p><div><h3>${t(j.org)}</h3><p class="org">${t(j.role)}${j.place ? ', ' + t(j.place) : ''}</p><p>${t(j.text)}</p></div></li>`).join('')}</ol></section>
<section class="band" id="education"><h2>${u.educationTitle}</h2><ol class="jobs">${C.education.map(e => `<li class="green"><div><h3>${t(e.title)}</h3><p class="org">${t(e.org)}</p></div></li>`).join('')}</ol></section>
<section class="band" id="skills"><h2>${u.skillsTitle}</h2><dl class="skills">${C.skills.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></section>
</main>
<footer class="band fill red" id="contact"><h2>${u.contactTitle}</h2><p class="links"><a href="mailto:${C.email}">Email</a><a href="${C.linkedin}">LinkedIn</a></p></footer>
<script src="theme.js"></script>
</body></html>
`;
}
writeFileSync(new URL('index.html', out), page());
console.log('Built docs/index.html');
