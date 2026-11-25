/* School Tools – application 100 % locale (aucune dépendance).
   Les données sont stockées dans le navigateur (localStorage). */

const KEY = 'school-tools-v1';
const THEME_KEY = 'school-tools-theme';
const DAY = 86400000;
const $ = (s, r = document) => r.querySelector(s);

/* ---------- Icônes (style Lucide) ---------- */
const ICONS = {
  'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  square: '<rect width="18" height="18" x="3" y="3" rx="2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  rotate: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  party: '<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>'
};
const icon = (n, s = 18) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const fillIcons = (root = document) =>
  root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon, +el.dataset.size || 19); });

/* ---------- Données ---------- */
let state = Object.assign(
  { courses: [], cards: [], sessions: [], goal: 60 },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })()
);
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

/* ---------- Outils ---------- */
const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, w) => `${n} ${w}${n > 1 && !w.endsWith('s') ? 's' : ''}`;
const dayKey = (d = new Date()) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
};
const fmtMin = sec => {
  const m = Math.round(sec / 60);
  if (sec > 0 && m === 0) return '< 1 min';
  return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`;
};
const fmtClock = ms => {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return `${h ? String(h).padStart(2, '0') + ':' : ''}${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};
const courseName = id => { const c = state.courses.find(c => c.id === id); return c ? (c.title || 'Sans titre') : 'Sans cours'; };
const wordCount = t => (t.trim().match(/\S+/g) || []).length;

function toast(msg, type = 'ok') {
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'ok' ? '' : ' err');
  el.innerHTML = icon(type === 'ok' ? 'check' : 'x', 16) + `<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2600);
}

/* ---------- Statistiques ---------- */
const secondsOn = day => state.sessions.filter(s => s.day === day).reduce((a, s) => a + s.seconds, 0);
const dueCards = () => state.cards.filter(c => c.due <= Date.now());
function streak() {
  let n = 0;
  const d = new Date();
  if (!secondsOn(dayKey(d))) d.setDate(d.getDate() - 1);
  while (secondsOn(dayKey(d)) > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function last7() {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    out.push({
      label: d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''),
      full: cap(d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' })),
      min: secondsOn(dayKey(d)) / 60,
      today: i === 0
    });
  }
  return out;
}

/* ---------- Graphique (canvas) ---------- */
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function drawChart(canvas, hover = -1) {
  if (!canvas) return;
  const data = last7();
  canvas._data = data;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const css = getComputedStyle(document.documentElement);
  const v = n => css.getPropertyValue(n).trim();
  const padX = 8, top = 24, bottom = 30;
  const max = Math.max(state.goal, ...data.map(d => d.min), 10) * 1.12;
  const ch = h - top - bottom, slot = (w - padX * 2) / data.length, bw = Math.min(38, slot * 0.55);

  ctx.lineWidth = 1; ctx.strokeStyle = v('--border');
  for (let i = 0; i <= 3; i++) {
    const y = Math.round(top + ch - (ch * i) / 3) + .5;
    ctx.beginPath(); ctx.moveTo(padX, y); ctx.lineTo(w - padX, y); ctx.stroke();
  }
  const gy = top + ch - (state.goal / max) * ch;
  ctx.setLineDash([4, 5]); ctx.strokeStyle = v('--warn'); ctx.globalAlpha = .75;
  ctx.beginPath(); ctx.moveTo(padX, gy); ctx.lineTo(w - padX, gy); ctx.stroke();
  ctx.setLineDash([]); ctx.globalAlpha = 1;
  ctx.font = '600 11px system-ui, sans-serif'; ctx.fillStyle = v('--warn'); ctx.textAlign = 'right';
  ctx.fillText(`objectif ${state.goal} min`, w - padX, gy - 6);

  data.forEach((d, i) => {
    const bh = d.min > 0 ? Math.max(6, (d.min / max) * ch) : 0;
    const x = padX + i * slot + (slot - bw) / 2, y = top + ch - bh;
    const met = d.min >= state.goal;
    ctx.globalAlpha = hover < 0 || hover === i ? 1 : .4;
    if (bh) {
      const g = ctx.createLinearGradient(0, y, 0, y + bh);
      g.addColorStop(0, met ? v('--good') : v('--accent-2'));
      g.addColorStop(1, met ? v('--good-2') : v('--accent'));
      ctx.fillStyle = g; rr(ctx, x, y, bw, bh, 9); ctx.fill();
    } else {
      ctx.fillStyle = v('--surface-3'); rr(ctx, x, top + ch - 5, bw, 5, 2.5); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = d.today ? v('--text') : v('--muted');
    ctx.font = `${d.today ? 700 : 500} 12px system-ui, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText(d.label, x + bw / 2, h - 9);
  });
}
function setupChart() {
  const c = $('#chart');
  if (!c) return;
  drawChart(c);
  const tip = $('#chart-tip');
  c.onmousemove = e => {
    const r = c.getBoundingClientRect(), slot = r.width / 7;
    const i = Math.min(6, Math.max(0, Math.floor((e.clientX - r.left) / slot)));
    const d = c._data[i];
    drawChart(c, i);
    tip.innerHTML = `<b>${esc(d.full)}</b><br>${fmtMin(d.min * 60)}`;
    tip.style.left = (i * slot + slot / 2) + 'px';
    tip.style.opacity = 1;
  };
  c.onmouseleave = () => { tip.style.opacity = 0; drawChart(c); };
}

/* ---------- Anneau de progression ---------- */
function ring({ pct, size, stroke, id, done, inner }) {
  const r = (size - stroke) / 2, C = 2 * Math.PI * r, c = size / 2;
  const a = done ? 'var(--good)' : 'var(--accent)', b = done ? 'var(--good-2)' : 'var(--accent-2)';
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></linearGradient></defs>
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--ring-track)" stroke-width="${stroke}"/>
      <circle class="ring-fg" cx="${c}" cy="${c}" r="${r}" fill="none" stroke="url(#${id})" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, pct))}" transform="rotate(-90 ${c} ${c})"/>
    </svg><div class="ring-in">${inner}</div></div>`;
}

/* ---------- Chrono (global : il continue quand on change de page) ---------- */
const timer = { running: false, startedAt: 0, acc: 0, courseId: '' };
const timerMs = () => timer.acc + (timer.running ? Date.now() - timer.startedAt : 0);
const TIMER_C = 2 * Math.PI * ((260 - 12) / 2);
setInterval(() => {
  const ms = timerMs();
  const el = $('#timer-display'); if (el) el.textContent = fmtClock(ms);
  const rg = $('#timer-ring'); if (rg) rg.style.strokeDashoffset = TIMER_C * (1 - (ms % 60000) / 60000);
}, 200);

function stopTimer() {
  const sec = Math.round(timerMs() / 1000);
  let ok = false;
  if (sec >= 5) {
    state.sessions.push({ id: uid(), day: dayKey(), seconds: sec, courseId: timer.courseId });
    save(); ok = true;
  }
  timer.running = false; timer.acc = 0;
  return ok ? sec : 0;
}

/* ---------- Répétition espacée ---------- */
function grade(card, g) {
  if (g === 0) { card.reps = 0; card.interval = 0; card.due = Date.now() + 60 * 1000; return; }
  if (g === 1) card.interval = Math.max(1, Math.round((card.interval || 1) * 1.2));
  else if (g === 2) card.interval = card.reps === 0 ? 1 : card.reps === 1 ? 3 : Math.round(card.interval * card.ease);
  else card.interval = card.reps === 0 ? 3 : Math.round(Math.max(card.interval, 1) * card.ease * 1.3);
  card.reps++;
  card.ease = Math.max(1.3, card.ease + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0));
  card.due = Date.now() + card.interval * DAY;
}
const preview = (card, g) => { const c = { ...card }; grade(c, g); return g === 0 ? '1 min' : `${c.interval} j`; };
function dueLabel(k) {
  if (k.due <= Date.now()) return k.reps === 0 && !k.interval ? '<span class="pill new">Nouvelle</span>' : '<span class="pill due">À réviser</span>';
  return `<span class="pill">Dans ${Math.ceil((k.due - Date.now()) / DAY)} j</span>`;
}

/* ---------- Vues ---------- */
const views = {};
const ui = { courseId: null, cardTab: 'review', queue: null, total: 0, showAnswer: false, prefCourse: '', focusTitle: false };

const tile = (ic, color, label, value, hint) => `
  <div class="card tile" style="--c:${color}">
    <span class="chip">${icon(ic, 22)}</span>
    <div><div class="tile-label">${label}</div><div class="tile-value">${value}</div><div class="small">${hint}</div></div>
  </div>`;

views.accueil = () => {
  const h = new Date().getHours();
  const hello = h < 5 ? 'Bonne nuit' : h < 18 ? 'Bonjour' : 'Bonsoir';
  const dateStr = cap(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
  const today = secondsOn(dayKey()), goalSec = state.goal * 60;
  const pct = today / goalSec, done = pct >= 1;
  const due = dueCards().length, st = streak();
  const week = last7().reduce((a, d) => a + d.min, 0);
  const recent = [...state.courses].sort((a, b) => b.updated - a.updated).slice(0, 4);
  const cta = due
    ? `<a href="#/cartes" class="btn">${icon('layers')} Réviser ${plural(due, 'carte')}</a>`
    : `<a href="#/chrono" class="btn">${icon('play', 16)} Lancer le chrono</a>`;

  return `
    <header class="page-head">
      <div><p class="eyebrow">${dateStr}</p><h2>${hello}, prêt à réviser ?</h2></div>
      ${cta}
    </header>
    <div class="grid dash">
      <section class="card span-5">
        <h3 class="card-title">${icon('target', 16)} Objectif du jour</h3>
        <div class="goal-body">
          ${ring({
            pct, size: 148, stroke: 13, id: 'g-goal', done,
            inner: `<div class="ring-val">${Math.round(Math.min(pct, 1) * 100)}<span style="font-size:1rem">%</span></div><div class="ring-unit">${fmtMin(today)}</div>`
          })}
          <div class="goal-side">
            <div class="stepper">
              <button class="icon-btn" data-goal="-15" aria-label="Réduire l'objectif">${icon('minus', 16)}</button>
              <span><b>${state.goal}</b> min</span>
              <button class="icon-btn" data-goal="15" aria-label="Augmenter l'objectif">${icon('plus', 16)}</button>
            </div>
            <p class="small">${done ? 'Objectif atteint, bravo ! 🎉' : `Encore ${fmtMin(goalSec - today)} pour y arriver.`}</p>
          </div>
        </div>
      </section>
      <div class="tiles span-7">
        ${tile('flame', '#fb923c', 'Série', plural(st, 'jour'), st ? 'Continue comme ça' : 'Révise aujourd\'hui pour démarrer')}
        ${tile('layers', '#a78bfa', 'À réviser', plural(due, 'carte'), `${state.cards.length} au total`)}
        ${tile('file', '#38bdf8', 'Cours', state.courses.length, state.courses.length ? 'dans ta bibliothèque' : 'Crée ton premier cours')}
        ${tile('clock', '#34d399', 'Cette semaine', fmtMin(week * 60), '7 derniers jours')}
      </div>
      <section class="card span-7">
        <h3 class="card-title">${icon('clock', 16)} Temps de révision<span class="right">minutes / jour</span></h3>
        <div class="chart-wrap"><canvas id="chart"></canvas><div class="tip" id="chart-tip"></div></div>
      </section>
      <section class="card span-5">
        <h3 class="card-title">${icon('book-open', 16)} Cours récents</h3>
        ${recent.length ? `<div class="list">${recent.map(c => `
          <a class="item click" href="#/cours" data-open="${c.id}">
            <span class="dot"></span>
            <span class="grow"><span class="t" style="display:block">${esc(c.title || 'Sans titre')}</span></span>
            <span class="meta">${plural(state.cards.filter(k => k.courseId === c.id).length, 'carte')}</span>
          </a>`).join('')}</div>
          <div class="row" style="margin-top:16px"><a href="#/cours" class="btn ghost sm">Tous les cours</a></div>` : `
          <div class="empty"><span class="empty-ic">${icon('file', 28)}</span><b>Aucun cours pour l'instant</b>
            <span>Crée ton premier cours pour commencer.</span>
            <a href="#/cours" class="btn sm" data-new="1">${icon('plus', 16)} Créer un cours</a></div>`}
      </section>
    </div>`;
};

views.cours = () => {
  const cur = state.courses.find(c => c.id === ui.courseId);
  const sorted = [...state.courses].sort((a, b) => b.updated - a.updated);
  return `
    <header class="page-head">
      <div><p class="eyebrow">Bibliothèque</p><h2>Mes cours</h2></div>
      <button class="btn" id="new-course">${icon('plus', 17)} Nouveau cours</button>
    </header>
    <div class="grid two" style="grid-template-columns:minmax(260px,340px) 1fr">
      <section class="card">
        <h3 class="card-title">${icon('file', 16)} ${plural(state.courses.length, 'cours')}</h3>
        ${sorted.length ? `<div class="list">${sorted.map(c => `
          <div class="item click ${c.id === ui.courseId ? 'active' : ''}" data-open="${c.id}">
            <div class="grow"><div class="t">${esc(c.title || 'Sans titre')}</div>
            <div class="small">${plural(wordCount(c.content), 'mot')} · ${plural(state.cards.filter(k => k.courseId === c.id).length, 'carte')}</div></div>
          </div>`).join('')}</div>` : `
          <div class="empty"><span class="empty-ic">${icon('file', 28)}</span><b>Aucun cours</b><span>Clique sur « Nouveau cours » pour écrire le premier.</span></div>`}
      </section>
      <section class="card">
        ${cur ? `
          <input class="title-input" id="c-title" value="${esc(cur.title)}" placeholder="Titre du cours" aria-label="Titre du cours">
          <textarea class="editor-area" id="c-content" placeholder="Écris ton cours ici…" aria-label="Contenu du cours">${esc(cur.content)}</textarea>
          <div class="editor-foot">
            <div class="row" style="gap:16px"><span class="status" id="c-status">Enregistré</span><span class="small" id="c-count">${plural(wordCount(cur.content), 'mot')}</span></div>
            <div class="row">
              <button class="btn ghost sm" id="c-cards">${icon('layers', 16)} Créer une carte</button>
              <button class="btn danger sm" id="c-del">${icon('trash', 16)} Supprimer</button>
            </div>
          </div>` : `
          <div class="empty" style="padding:70px 12px"><span class="empty-ic">${icon('book-open', 28)}</span><b>Sélectionne ou crée un cours</b><span>Ton texte est enregistré automatiquement.</span></div>`}
      </section>
    </div>`;
};

const seg = () => `<div class="seg" role="tablist">
  <button data-tab="review" class="${ui.cardTab === 'review' ? 'on' : ''}">Réviser</button>
  <button data-tab="manage" class="${ui.cardTab === 'manage' ? 'on' : ''}">Gérer les cartes</button></div>`;

const gradeButtons = card => [
  ['0', 'danger', 'À revoir'], ['1', 'warn', 'Difficile'], ['2', 'good', 'Bien'], ['3', '', 'Facile']
].map(([g, cls, label], i) => `<button class="btn grade ${cls}" data-grade="${g}"><span><kbd>${i + 1}</kbd>${label}</span><small>${preview(card, +g)}</small></button>`).join('');

views.cartes = () => {
  const head = `<header class="page-head"><div><p class="eyebrow">Répétition espacée</p><h2>Flashcards</h2></div></header>${seg()}`;

  if (ui.cardTab === 'manage') {
    const cards = [...state.cards].reverse();
    return head + `
      <div class="grid two">
        <section class="card">
          <h3 class="card-title">${icon('plus', 16)} Nouvelle carte</h3>
          <label>Cours</label>
          <select id="k-course">${state.courses.map(c => `<option value="${c.id}" ${c.id === ui.prefCourse ? 'selected' : ''}>${esc(c.title || 'Sans titre')}</option>`).join('')}<option value="">Sans cours</option></select>
          <label>Question</label><textarea id="k-front" style="min-height:90px" placeholder="Ex : Quelle est la capitale de l'Australie ?"></textarea>
          <label>Réponse</label><textarea id="k-back" style="min-height:90px" placeholder="Ex : Canberra"></textarea>
          <div class="row" style="margin-top:18px"><button class="btn" id="k-add">${icon('plus', 16)} Ajouter la carte</button></div>
        </section>
        <section class="card">
          <h3 class="card-title">${icon('layers', 16)} Toutes les cartes<span class="right">${state.cards.length}</span></h3>
          ${cards.length ? `<div class="list">${cards.map(k => `
            <div class="item">
              <div class="grow"><div class="t">${esc(k.front)}</div><div class="small">${esc(courseName(k.courseId))}</div></div>
              ${dueLabel(k)}
              <button class="icon-btn danger" data-delcard="${k.id}" aria-label="Supprimer la carte">${icon('trash', 16)}</button>
            </div>`).join('')}</div>` : `
            <div class="empty"><span class="empty-ic">${icon('layers', 28)}</span><b>Aucune carte</b><span>Ajoute ta première carte avec le formulaire.</span></div>`}
        </section>
      </div>`;
  }

  if (!ui.queue) { ui.queue = dueCards().map(c => c.id); ui.total = ui.queue.length; ui.showAnswer = false; }
  const card = state.cards.find(c => c.id === ui.queue[0]);

  if (!card) {
    const next = state.cards.length ? Math.min(...state.cards.map(c => c.due)) : null;
    const nextTxt = next ? `Prochaine révision dans ${next - Date.now() < DAY ? 'quelques heures' : plural(Math.ceil((next - Date.now()) / DAY), 'jour')}.` : '';
    return head + `<div class="card"><div class="empty" style="padding:56px 12px">
      <span class="empty-ic">${icon(state.cards.length ? 'party' : 'layers', 30)}</span>
      <b>${state.cards.length ? 'Tout est révisé pour le moment !' : 'Tu n\'as pas encore de cartes'}</b>
      <span>${state.cards.length ? nextTxt : 'Crée ta première carte pour démarrer la révision.'}</span>
      <div class="row center" style="margin-top:8px">
        <button class="btn" data-tab="manage">${icon('plus', 16)} ${state.cards.length ? 'Ajouter des cartes' : 'Créer une carte'}</button>
        ${state.cards.length ? '<a href="#/chrono" class="btn ghost">Lancer le chrono</a>' : ''}
      </div></div></div>`;
  }

  const doneCount = Math.max(0, ui.total - ui.queue.length);
  return head + `
    <div class="deck">
      <div class="deck-top">
        <span>${doneCount} / ${ui.total}</span>
        <div class="progress"><div style="width:${ui.total ? (doneCount / ui.total) * 100 : 0}%"></div></div>
        <span class="pill">${esc(courseName(card.courseId))}</span>
      </div>
      <div class="flip ${ui.showAnswer ? 'is-flipped' : ''}" id="flip" data-flip="1">
        <div class="flip-inner">
          <div class="face front"><span class="tag">QUESTION</span><div class="txt">${esc(card.front)}</div><span class="hint">Clique ou appuie sur <kbd>Espace</kbd></span></div>
          <div class="face back"><span class="tag">RÉPONSE</span><div class="txt">${esc(card.back)}</div></div>
        </div>
      </div>
      <div id="fc-actions">${ui.showAnswer ? gradeButtons(card) : `<button class="btn lg" id="show-answer">${icon('rotate', 18)} Montrer la réponse</button>`}</div>
    </div>`;
};

views.chrono = () => {
  const ms = timerMs();
  const todayS = state.sessions.filter(s => s.day === dayKey()).reverse();
  const status = timer.running ? 'En cours' : ms ? 'En pause' : 'Prêt';
  return `
    <header class="page-head"><div><p class="eyebrow">Concentration</p><h2>Chrono de révision</h2></div></header>
    <div class="grid two">
      <section class="card timer-card ${timer.running ? 'running' : ''}">
        <div class="select-wrap">
          <select id="t-course" aria-label="Cours révisé" ${timer.running ? 'disabled' : ''}>
            <option value="">Sans cours</option>
            ${state.courses.map(c => `<option value="${c.id}" ${c.id === timer.courseId ? 'selected' : ''}>${esc(c.title || 'Sans titre')}</option>`).join('')}
          </select>
        </div>
        <div class="timer-ring">
          <svg viewBox="0 0 260 260">
            <defs><linearGradient id="g-timer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient></defs>
            <circle cx="130" cy="130" r="124" fill="none" stroke="var(--ring-track)" stroke-width="12"/>
            <circle id="timer-ring" cx="130" cy="130" r="124" fill="none" stroke="url(#g-timer)" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="${TIMER_C}" stroke-dashoffset="${TIMER_C * (1 - (ms % 60000) / 60000)}" transform="rotate(-90 130 130)"/>
          </svg>
          <div class="timer-in"><div class="timer" id="timer-display">${fmtClock(ms)}</div><div class="small">${status}</div></div>
        </div>
        <div class="row center">
          <button class="btn lg ${timer.running ? 'warn' : ''}" id="t-toggle">${timer.running ? icon('pause', 18) + ' Pause' : icon('play', 18) + (ms ? ' Reprendre' : ' Démarrer')}</button>
          ${(timer.running || ms) ? `<button class="btn lg ghost" id="t-stop">${icon('square', 16)} Terminer</button>` : ''}
        </div>
      </section>
      <div class="grid">
        <section class="card">
          <h3 class="card-title">${icon('clock', 16)} Aujourd'hui<span class="right">${fmtMin(secondsOn(dayKey()))}</span></h3>
          ${todayS.length ? `<div class="list">${todayS.map(s => `
            <div class="item"><span class="dot"></span><span class="grow t">${esc(courseName(s.courseId))}</span><span class="meta">${fmtMin(s.seconds)}</span></div>`).join('')}</div>`
            : `<div class="empty" style="padding:18px 0"><span>Aucune session aujourd'hui.</span></div>`}
        </section>
        <section class="card">
          <h3 class="card-title">${icon('timer', 16)} 7 derniers jours</h3>
          <div class="chart-wrap"><canvas id="chart"></canvas><div class="tip" id="chart-tip"></div></div>
        </section>
      </div>
    </div>`;
};

/* ---------- Rendu et routage ---------- */
function render(animate = false) {
  const route = location.hash.replace('#/', '') || 'accueil';
  const name = views[route] ? route : 'accueil';
  const view = $('#view');
  view.innerHTML = views[name]();
  if (animate) { view.classList.remove('in'); void view.offsetWidth; view.classList.add('in'); }
  document.querySelectorAll('.sidebar nav a').forEach(a => a.classList.toggle('active', a.dataset.route === name));
  setupChart();
  if (ui.focusTitle) { const t = $('#c-title'); if (t) { t.focus(); t.select(); } ui.focusTitle = false; }
}
window.addEventListener('hashchange', () => { ui.queue = null; ui.showAnswer = false; render(true); window.scrollTo(0, 0); });
window.addEventListener('resize', () => setupChart());

/* ---------- Actions ---------- */
function reveal() {
  const f = $('#flip');
  if (!f || ui.showAnswer) return;
  const card = state.cards.find(c => c.id === ui.queue[0]);
  ui.showAnswer = true;
  f.classList.add('is-flipped');
  $('#fc-actions').innerHTML = gradeButtons(card);
}
function answer(g) {
  const card = state.cards.find(c => c.id === ui.queue[0]);
  if (!card || !ui.showAnswer) return;
  grade(card, g);
  ui.queue.shift();
  if (g === 0) ui.queue.push(card.id);
  ui.showAnswer = false;
  save(); render();
}

document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-open], [data-flip], [data-new]');
  if (!t) return;
  const id = t.id, d = t.dataset;

  if (id === 'show-answer' || d.flip) { reveal(); return; }
  if (d.new) { newCourse(); return; }
  if (d.open) { ui.courseId = d.open; if (location.hash === '#/cours') render(); return; }
  if (d.goal) { state.goal = Math.min(600, Math.max(15, state.goal + Number(d.goal))); save(); render(); return; }
  if (id === 'new-course') { newCourse(); return; }
  if (id === 'c-del') {
    const c = state.courses.find(x => x.id === ui.courseId);
    if (c && confirm(`Supprimer « ${c.title || 'Sans titre'} » et ses flashcards ?`)) {
      state.cards = state.cards.filter(k => k.courseId !== ui.courseId);
      state.courses = state.courses.filter(x => x.id !== ui.courseId);
      ui.courseId = null; save(); render(); toast('Cours supprimé');
    }
    return;
  }
  if (id === 'c-cards') { ui.cardTab = 'manage'; ui.prefCourse = ui.courseId; location.hash = '#/cartes'; return; }
  if (d.tab) { ui.cardTab = d.tab; ui.queue = null; render(true); return; }
  if (id === 'k-add') {
    const front = $('#k-front').value.trim(), back = $('#k-back').value.trim();
    if (!front || !back) return toast('Remplis la question et la réponse', 'err');
    ui.prefCourse = $('#k-course').value;
    state.cards.push({ id: uid(), courseId: ui.prefCourse, front, back, ease: 2.5, interval: 0, reps: 0, due: Date.now() });
    save(); render(); $('#k-front').focus(); toast('Carte ajoutée');
    return;
  }
  if (d.delcard) { state.cards = state.cards.filter(k => k.id !== d.delcard); save(); render(); toast('Carte supprimée'); return; }
  if (d.grade !== undefined) { answer(Number(d.grade)); return; }
  if (id === 't-toggle') {
    if (timer.running) { timer.acc += Date.now() - timer.startedAt; timer.running = false; }
    else { timer.courseId = $('#t-course').value; timer.startedAt = Date.now(); timer.running = true; }
    render(); return;
  }
  if (id === 't-stop') {
    const sec = stopTimer();
    render();
    sec ? toast(`Session enregistrée : ${fmtMin(sec)}`) : toast('Session trop courte (moins de 5 s), non enregistrée', 'err');
    return;
  }
  if (id === 'btn-theme') { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); return; }
  if (id === 'btn-export') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = `school-tools-${dayKey()}.json`; a.click();
    toast('Sauvegarde exportée'); return;
  }
  if (id === 'btn-import') { $('#file-import').click(); return; }
});

function newCourse() {
  const c = { id: uid(), title: '', content: '', updated: Date.now() };
  state.courses.push(c); ui.courseId = c.id; ui.focusTitle = true; save();
  if (location.hash === '#/cours') render(); else location.hash = '#/cours';
}

/* Enregistrement automatique des cours */
let saveTimer;
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id !== 'c-title' && id !== 'c-content') return;
  const c = state.courses.find(x => x.id === ui.courseId);
  if (!c) return;
  if (id === 'c-title') c.title = e.target.value; else c.content = e.target.value;
  c.updated = Date.now();
  $('#c-status').textContent = 'Enregistrement…';
  $('#c-count').textContent = plural(wordCount(c.content), 'mot');
  const item = $(`[data-open="${c.id}"] .t`);
  if (item) item.textContent = c.title || 'Sans titre';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { save(); const s = $('#c-status'); if (s) s.textContent = 'Enregistré'; }, 500);
});
document.addEventListener('change', e => { if (e.target.id === 't-course') timer.courseId = e.target.value; });

/* Raccourcis clavier pour les flashcards */
document.addEventListener('keydown', e => {
  if (!$('#flip') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reveal(); }
  else if ('1234'.includes(e.key) && e.key) answer(Number(e.key) - 1);
});

/* Thème */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(THEME_KEY, t); } catch {}
  $('#theme-ic').innerHTML = icon(t === 'dark' ? 'sun' : 'moon', 19);
  $('#theme-lbl').textContent = t === 'dark' ? 'Thème clair' : 'Thème sombre';
  setupChart();
}

/* Import */
$('#file-import').addEventListener('change', async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    state = Object.assign({ courses: [], cards: [], sessions: [], goal: 60 }, data);
    save(); render(); toast('Données importées');
  } catch { toast('Fichier invalide', 'err'); }
  e.target.value = '';
});

/* Démarrage */
fillIcons();
setTheme(document.documentElement.dataset.theme || 'dark');
render(true);
