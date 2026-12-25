const $ = (s, r = document) => r.querySelector(s);
const registry = [];
let current = ME.profiles[0];

/* ---------- INTRO -> PICKER ---------- */
$('#introMark').textContent = ME.short;
$('#logo').textContent = ME.name.replace(/\s+/g, '').toUpperCase();
$('#footName').textContent = ME.name;
$('#yr').textContent = new Date().getFullYear();
document.title = ME.name + " | Now Streaming";

setTimeout(() => {
  $('#intro').style.opacity = 0;
  setTimeout(() => $('#intro').remove(), 600);
  $('#picker').classList.remove('hidden');
}, 1900);

$('#profiles').innerHTML = ME.profiles.map((p, i) => `
  <button class="profile" data-i="${i}">
    <div class="av" style="background:linear-gradient(135deg,${p.c1},${p.c2})">${p.emoji}</div>
    <span>${p.label}</span><small>${p.sub}</small>
  </button>`).join('');
$('#profiles').addEventListener('click', e => {
  const b = e.target.closest('.profile'); if (!b) return;
  enter(ME.profiles[b.dataset.i]);
});

function enter(p) {
  current = p;
  document.documentElement.style.setProperty('--accent', p.accent);
  $('#picker').classList.add('hidden');
  $('#site').classList.remove('hidden');
  $('#watchAs').textContent = 'WATCHING AS ' + p.label.toUpperCase();
  $('#heroTitle').innerHTML = p.title;
  $('#heroDesc').textContent = p.text;
  $('#heroRole').textContent = ME.role;
  $('#playTxt').textContent = p.cta;
  const av = $('#navAv');
  av.textContent = p.emoji; av.style.background = `linear-gradient(135deg,${p.c1},${p.c2})`;
  window.scrollTo(0, 0);
  runCode();
}
$('#navAv').onclick = () => { $('#site').classList.add('hidden'); $('#picker').classList.remove('hidden'); };
$('#logo').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

/* ---------- HERO CODE WINDOW ---------- */
let codeTimer;
function runCode() {
  const box = $('#codeBox'); box.innerHTML = '';
  const skills = ME.skillsLine.map(s => `<span class="s">"${s}"</span>`).join(', ');
  const lines = [
    `<span class="c">// about.js</span>`,
    `<span class="k">const</span> <span class="p">developer</span> = {`,
    `  name: <span class="s">"${ME.name}"</span>,`,
    `  role: <span class="s">"${ME.role}"</span>,`,
    `  skills: [${skills}],`,
    `  location: <span class="s">"${ME.location}"</span>,`,
    `  coffeeCups: <span class="n">Infinity</span>,`,
    `  openToWork: <span class="n">true</span>`,
    `};`,
    `<span class="p">console</span>.log(<span class="s">"Let's build something!"</span>);`
  ];
  clearInterval(codeTimer);
  let i = 0;
  codeTimer = setInterval(() => {
    if (i >= lines.length) return clearInterval(codeTimer);
    const s = document.createElement('span'); s.className = 'ln'; s.innerHTML = lines[i++];
    box.appendChild(s);
  }, 380);
}

/* ---------- ROWS ---------- */
function card(item, kind, opts = {}) {
  const idx = registry.push({ ...item, kind }) - 1;
  const bg = `linear-gradient(135deg,${item.c1},${item.c2})`;
  const prog = item.progress ? `<div class="prog"><i style="width:${item.progress}%"></i></div>` : '';
  const inner = `
    <span class="emo">${item.emoji}</span>
    <div class="ttl">${item.title}</div>
    <div class="foot"><span class="m">${item.match || ''}</span><span>${item.tag || ''}</span></div>
    <div class="more">${(item.stack || []).slice(0, 4).join(' • ')}</div>${prog}`;
  if (opts.rank) {
    return `<div class="card rank" data-i="${idx}" data-s="${(item.title + ' ' + (item.stack || []).join(' ') + ' ' + (item.tag || '')).toLowerCase()}">
      <div class="no">${opts.rank}</div><div class="box" style="background:${bg}">${inner}</div></div>`;
  }
  return `<div class="card" data-i="${idx}" style="background:${bg}" data-s="${(item.title + ' ' + (item.stack || []).join(' ') + ' ' + (item.tag || '')).toLowerCase()}">${inner}</div>`;
}
function row(id, title, sub, html) {
  return `<section class="row" id="${id}">
    <h3>${title}<small>${sub}</small></h3>
    <button class="arrow l" data-d="-1">&#8249;</button>
    <div class="scroller">${html}</div>
    <button class="arrow r" data-d="1">&#8250;</button>
  </section>`;
}
$('#rows').innerHTML =
  row('projects', 'Featured Projects', 'Things I built', ME.projects.map(p => card(p, 'Project')).join('')) +
  row('top10', 'Top 10 Skills Right Now', 'Ranked by confidence', ME.skills.map((s, i) => card(s, 'Skill', { rank: i + 1 })).join('')) +
  row('experience', 'Experience & Education', 'The storyline so far', ME.experience.map(p => card(p, 'Experience')).join('')) +
  row('learning', 'Continue Learning', 'Currently watching', ME.learning.map(p => card(p, 'Learning')).join('')) +
  `<div class="empty" id="empty">No results found. Try another keyword.</div>`;

document.addEventListener('click', e => {
  const a = e.target.closest('.arrow');
  if (a) { const sc = a.parentElement.querySelector('.scroller'); sc.scrollBy({ left: a.dataset.d * sc.clientWidth * .8, behavior: 'smooth' }); return; }
  const c = e.target.closest('.card');
  if (c) openModal(registry[c.dataset.i]);
});

/* ---------- MODAL ---------- */
function openModal(it) {
  const links = it.live || it.code
    ? `<div class="mbtns">${it.live ? `<a class="btn btn-play" href="${it.live}" target="_blank" rel="noopener">&#9654; Live Demo</a>` : ''}${it.code ? `<a class="btn btn-info" href="${it.code}" target="_blank" rel="noopener">&lt;/&gt; Source Code</a>` : ''}</div>` : '';
  $('#mbox').innerHTML = `
    <button class="mx" id="mx">&#10005;</button>
    <div class="mhead" style="background:linear-gradient(135deg,${it.c1},${it.c2})"><span class="big">${it.emoji}</span><h2>${it.title}</h2></div>
    <div class="mbody">
      <div>
        <div class="meta"><span class="match">${it.match || ''}</span>${it.year ? `<span class="pill">${it.year}</span>` : ''}<span class="pill">HD</span></div>
        <p>${it.desc}</p>
        ${it.points ? `<ul>${it.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        ${links}
      </div>
      <div class="side">
        <b>Type:</b> ${it.kind}<br>
        <b>Category:</b> ${it.tag || '-'}<br>
        <b>Built with:</b><div class="chips">${(it.stack || []).map(s => `<span>${s}</span>`).join('')}</div>
      </div>
    </div>`;
  $('#modal').classList.add('show'); document.body.style.overflow = 'hidden';
  $('#mx').onclick = closeModal;
}
function closeModal() { $('#modal').classList.remove('show'); document.body.style.overflow = ''; }
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === '/' && !$('#site').classList.contains('hidden') && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault(); $('#search').classList.add('open'); $('#searchInput').focus();
  }
});
$('#infoBtn').onclick = () => openModal({
  title: ME.name, emoji: current.emoji, c1: current.c1, c2: current.c2, kind: 'Profile', tag: ME.role, match: '99% Match', year: ME.location,
  desc: ME.about, points: null, stack: ME.skillsLine
});

/* ---------- NAV / SEARCH ---------- */
addEventListener('scroll', () => $('#nav').classList.toggle('solid', scrollY > 60));
$('#burger').onclick = () => $('#menu').classList.toggle('open');
$('#menu').addEventListener('click', () => $('#menu').classList.remove('open'));
$('#searchBtn').onclick = () => { $('#search').classList.toggle('open'); $('#searchInput').focus(); };
$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(); let any = false;
  document.querySelectorAll('.row').forEach(r => {
    let n = 0;
    r.querySelectorAll('.card').forEach(c => { const m = !q || c.dataset.s.includes(q); c.classList.toggle('hidden', !m); if (m) n++; });
    r.classList.toggle('hidden', n === 0); if (n) any = true;
  });
  $('#empty').style.display = any ? 'none' : 'block';
});

/* ---------- CONTACT ---------- */
$('#mailBtn').href = 'mailto:' + ME.email + '?subject=Hello%20' + encodeURIComponent(ME.name);
$('#copyBtn').onclick = () => {
  (navigator.clipboard ? navigator.clipboard.writeText(ME.email) : Promise.reject()).catch(() => {}).finally(() => toast('Email copied: ' + ME.email));
};
$('#soc').innerHTML = `<a href="${ME.github}" target="_blank" rel="noopener">GitHub</a><a href="${ME.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:${ME.email}">Email</a>`;
$('#playBtn').href = ME.resume;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); }
