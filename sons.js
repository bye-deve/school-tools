/* School Tools – effets sonores.
   Les sons sont générés par le navigateur (Web Audio) : aucun fichier audio,
   aucune dépendance. Ils sont courts, doux et à faible volume. */
(() => {
  'use strict';

  const KEY = 'school-tools-sound';
  let enabled = true;
  try { enabled = localStorage.getItem(KEY) !== 'off'; } catch (e) {}

  let ctx = null, master = null;

  /* ---------- Moteur audio ---------- */
  function impulse(seconds, decay) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0.9;

    const soft = ctx.createBiquadFilter();            // adoucit les aigus
    soft.type = 'lowpass'; soft.frequency.value = 5200; soft.Q.value = 0.3;

    const comp = ctx.createDynamicsCompressor();      // évite toute saturation
    comp.threshold.value = -14; comp.ratio.value = 4;

    master.connect(soft); soft.connect(comp); comp.connect(ctx.destination);

    const room = ctx.createConvolver();               // très légère résonance
    room.buffer = impulse(0.45, 2.6);
    const wet = ctx.createGain(); wet.gain.value = 0.16;
    master.connect(room); room.connect(wet); wet.connect(comp);

    return ctx;
  }

  /* Une note douce : attaque courte, extinction progressive */
  function tone(freq, o = {}) {
    const t0 = ctx.currentTime + (o.t || 0);
    const dur = o.dur || 0.14;
    const gain = o.gain == null ? 0.07 : o.gain;
    const attack = o.attack || 0.007;

    const osc = ctx.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(env); env.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.04);

    if (!o.noWarm) {                                  // petite harmonique pour la rondeur
      tone(freq * 2, { t: o.t, dur: dur * 0.55, gain: gain * 0.16, to: o.to ? o.to * 2 : 0, noWarm: true });
    }
  }

  /* Un souffle filtré (pour le retournement des cartes) */
  function swish(o = {}) {
    const t0 = ctx.currentTime + (o.t || 0), dur = o.dur || 0.16;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(700, t0);
    bp.frequency.exponentialRampToValueAtTime(2600, t0 + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(o.gain || 0.07, t0 + dur * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(bp); bp.connect(env); env.connect(master);
    src.start(t0); src.stop(t0 + dur + 0.02);
  }

  /* ---------- Catalogue des sons ---------- */
  const SOUNDS = {
    click:  () => tone(560, { dur: 0.09, to: 450, gain: 0.07 }),
    nav:    () => { tone(660, { dur: 0.09, gain: 0.05 }); tone(880, { t: 0.05, dur: 0.11, gain: 0.04 }); },
    tab:    () => tone(500, { dur: 0.1, to: 620, gain: 0.055 }),
    up:     () => tone(640, { dur: 0.09, to: 760, gain: 0.06 }),
    down:   () => tone(560, { dur: 0.09, to: 460, gain: 0.06 }),
    toggle: () => { tone(600, { dur: 0.09, gain: 0.05 }); tone(900, { t: 0.06, dur: 0.12, gain: 0.045 }); },
    add:    () => { tone(523, { dur: 0.13, gain: 0.06 }); tone(659, { t: 0.06, dur: 0.14, gain: 0.06 }); tone(784, { t: 0.12, dur: 0.22, gain: 0.055 }); },
    del:    () => tone(430, { dur: 0.22, to: 270, gain: 0.06 }),
    flip:   () => { swish({ gain: 0.06 }); tone(330, { dur: 0.14, to: 540, gain: 0.035 }); },
    g0:     () => tone(330, { dur: 0.24, to: 255, gain: 0.07 }),
    g1:     () => { tone(392, { dur: 0.16, gain: 0.06 }); tone(440, { t: 0.08, dur: 0.16, gain: 0.04 }); },
    g2:     () => { tone(523, { dur: 0.14, gain: 0.06 }); tone(659, { t: 0.07, dur: 0.22, gain: 0.06 }); },
    g3:     () => { tone(659, { dur: 0.12, gain: 0.055 }); tone(784, { t: 0.06, dur: 0.12, gain: 0.055 }); tone(988, { t: 0.12, dur: 0.28, gain: 0.05 }); },
    start:  () => { tone(440, { dur: 0.12, gain: 0.06 }); tone(660, { t: 0.09, dur: 0.22, gain: 0.06 }); },
    pause:  () => { tone(660, { dur: 0.12, gain: 0.055 }); tone(440, { t: 0.09, dur: 0.2, gain: 0.055 }); },
    stop:   () => { [523, 659, 784].forEach((f, i) => tone(f, { t: i * 0.035, dur: 0.55, gain: 0.045, attack: 0.012 })); },
    err:    () => { tone(300, { dur: 0.13, gain: 0.06 }); tone(250, { t: 0.1, dur: 0.2, gain: 0.06 }); }
  };

  function play(name) {
    if (!enabled || !name || !SOUNDS[name]) return;
    try { if (init()) SOUNDS[name](); } catch (e) {}
  }

  /* ---------- Quel son pour quel élément ? ---------- */
  function secondsOnTimer() {
    const el = document.getElementById('timer-display');
    if (!el) return 99;
    return el.textContent.split(':').reverse().reduce((a, v, i) => a + (parseInt(v, 10) || 0) * Math.pow(60, i), 0);
  }

  function pick(e) {
    const el = e.target.closest('button, a, [data-flip], [data-open]');
    if (!el || el.disabled) return null;
    const d = el.dataset, id = el.id;

    if (id === 'btn-sound') return null;                        // géré à part
    if (d.grade !== undefined) return 'g' + d.grade;
    if (d.flip !== undefined) return el.classList.contains('is-flipped') ? null : 'flip';
    if (id === 'show-answer') return 'flip';
    if (id === 't-toggle') return /pause/i.test(el.textContent) ? 'pause' : 'start';
    if (id === 't-stop') return secondsOnTimer() < 5 ? null : 'stop';
    if (id === 'c-del' || d.delcard) return 'del';
    if (id === 'k-add') {
      const f = document.getElementById('k-front'), b = document.getElementById('k-back');
      return f && b && f.value.trim() && b.value.trim() ? 'add' : null;
    }
    if (id === 'new-course' || d.new !== undefined) return 'add';
    if (d.goal) return Number(d.goal) > 0 ? 'up' : 'down';
    if (id === 'btn-theme') return 'toggle';
    if (d.tab) return 'tab';
    if (el.closest('.sidebar nav')) return 'nav';
    return 'click';
  }

  /* Capture : on lit l'élément avant que l'application ne redessine la page */
  document.addEventListener('click', e => play(pick(e)), true);

  /* Raccourcis clavier des flashcards (Espace puis 1 à 4) */
  document.addEventListener('keydown', e => {
    const flip = document.querySelector('.flip');
    if (!flip || e.metaKey || e.ctrlKey || e.repeat) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const flipped = flip.classList.contains('is-flipped');
    if ((e.key === ' ' || e.key === 'Enter') && !flipped) play('flip');
    else if (flipped && '1234'.includes(e.key) && e.key.length === 1) play('g' + (Number(e.key) - 1));
  }, true);

  /* Son d'erreur quand une notification rouge apparaît */
  const box = document.getElementById('toasts');
  if (box) {
    new MutationObserver(list => list.forEach(r => r.addedNodes.forEach(n => {
      if (n.classList && n.classList.contains('err')) play('err');
    }))).observe(box, { childList: true });
  }

  /* ---------- Bouton « Sons » dans la barre latérale ---------- */
  const SPEAKER = '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>';
  const ON = SPEAKER + '<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>';
  const OFF = SPEAKER + '<line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>';

  function paint(btn) {
    btn.innerHTML =
      '<span><svg class="ic" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (enabled ? ON : OFF) + '</svg></span><span>' + (enabled ? 'Sons activés' : 'Sons coupés') + '</span>';
    btn.setAttribute('aria-pressed', String(enabled));
  }

  const foot = document.querySelector('.sidebar-foot');
  if (foot) {
    const btn = document.createElement('button');
    btn.id = 'btn-sound'; btn.className = 'side-btn';
    paint(btn);
    foot.insertBefore(btn, foot.firstChild);
    btn.addEventListener('click', () => {
      enabled = !enabled;
      try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) {}
      paint(btn);
      play('toggle');
    });
  }
})();
