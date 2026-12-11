// Sound: one period track per page (local audio/ MP3s or Commons streams from data/media.js), short animal sounds
// for map critters, and effects synthesized with WebAudio.
const Sound = (() => {
  let ctx = null, sfxOut = null, noise = null;
  const pref = (() => { try { return JSON.parse(localStorage.getItem('ww-sound') || '{}'); } catch (e) { return {}; } })();
  let musicOn = pref.music !== false, sfxOn = pref.sfx !== false;
  let cur = { key: null, el: null };
  const MUSIC_VOL = 0.32;
  const save = () => { try { localStorage.setItem('ww-sound', JSON.stringify({ music: musicOn, sfx: sfxOn })); } catch (e) { /* ignore */ } };

  function unlock() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        sfxOut = ctx.createGain(); sfxOut.gain.value = 0.55; sfxOut.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) { ctx = null; }
    }
    ctx?.resume();
    if (cur.el) wire(cur.el);
    if (musicOn && cur.el && cur.el.paused) cur.el.play().catch(() => {});
  }
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture: true }));

  // ---------- music ----------
  // iOS Safari ignores HTMLMediaElement.volume, so once the AudioContext exists every <audio> is routed through a
  // GainNode and fades drive that instead (all audio is same-origin, which createMediaElementSource requires)
  function wire(el) {
    if (!ctx || el._g) return;
    try {
      const g = ctx.createGain(); g.gain.value = el.volume;
      ctx.createMediaElementSource(el).connect(g).connect(ctx.destination);
      el._g = g; el.volume = 1;
    } catch (e) { /* keep plain element volume */ }
  }
  const getVol = el => el._g ? el._g.gain.value : el.volume;
  const setVol = (el, v) => { if (el._g) el._g.gain.value = v; else el.volume = v; };
  function fade(el, to, ms, done) {
    const from = getVol(el), t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / ms);
      setVol(el, Math.max(0, Math.min(1, from + (to - from) * p)));
      p < 1 ? requestAnimationFrame(step) : done && done();
    };
    requestAnimationFrame(step);
  }
  // one track per scene: every page change fades the current track out; no looping
  // local files get the release tag: re-encoded tracks keep their name but must not come from a week-old cache
  const vsrc = s => s.startsWith('audio/') ? `${s}?v=${window.WW_V || ''}` : s;
  function music(key) {
    const old = cur.el;
    if (old) fade(old, 0, 1200, () => old.pause());
    cur = { key, el: null };
    const m = key && ((window.MEDIA || {})[key] || (window.AUDIO || {})[key]);
    if (!m) return;
    const el = new Audio(vsrc(m.src));
    el.loop = false; el.volume = 0; el.preload = 'auto';
    wire(el);
    el.onended = () => { if (cur.el === el) cur = { key: null, el: null }; };
    cur.el = el;
    if (musicOn) el.play().then(() => fade(el, MUSIC_VOL, 1500)).catch(() => {});
    // never let a track run on: fade out after 90 s even if the reader stays on the page
    setTimeout(() => { if (cur.el === el) { fade(el, 0, 4000, () => el.pause()); cur = { key: null, el: null }; } }, 90000);
  }
  function toggleMusic() {
    musicOn = !musicOn; save();
    if (cur.el) musicOn ? cur.el.play().then(() => fade(cur.el, MUSIC_VOL, 800)).catch(() => {}) : fade(cur.el, 0, 400, () => cur.el.pause());
    return musicOn;
  }
  function toggleSfx() { sfxOn = !sfxOn; save(); return sfxOn; }

  // short recorded sound (animal calls etc.); one at a time, max 8 s, stopped on page change
  let sampleEl = null;
  function sample(key) {
    if (!sfxOn) return;
    if (key && key.startsWith('fx:')) { const f = fx[key.slice(3)]; if (f) f(); return; }
    const m = key && (window.MEDIA || {})[key];
    if (!m) return;
    stopSample();
    const el = sampleEl = new Audio(vsrc(m.src));
    el.volume = 0.8; wire(el);
    el.play().catch(() => {});
    setTimeout(() => { if (sampleEl === el) fade(el, 0, 800, () => el.pause()); }, 8000);
  }
  function stopSample() { if (sampleEl) { sampleEl.pause(); sampleEl = null; } }
  // pause the page's track (e.g. when the reader starts a YouTube video)
  function hush() { if (cur.el) { const el = cur.el; fade(el, 0, 500, () => el.pause()); cur = { key: null, el: null }; } }

  // cut all running/scheduled effects (called on page change)
  function cut() {
    stopSample();
    if (!ctx || !sfxOut) return;
    const old = sfxOut;
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    setTimeout(() => old.disconnect(), 400);
    sfxOut = ctx.createGain(); sfxOut.gain.value = 0.55; sfxOut.connect(ctx.destination);
  }

  // ---------- synth building blocks ----------
  const ok = () => sfxOn && ctx && ctx.state === 'running';
  const now = () => ctx.currentTime;
  function env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function noiseHit(t, { type = 'lowpass', freq = 800, q = 1, peak = 0.8, a = 0.005, d = 0.3 } = {}) {
    const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); env(g, t, a, peak, d);
    s.connect(f).connect(g).connect(sfxOut);
    s.start(t, Math.random()); s.stop(t + a + d + 0.05);
  }
  function tone(t, { type = 'sine', f0 = 440, f1 = null, peak = 0.3, a = 0.01, d = 0.5 } = {}) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + a + d);
    const g = ctx.createGain(); env(g, t, a, peak, d);
    o.connect(g).connect(sfxOut); o.start(t); o.stop(t + a + d + 0.05);
  }

  // ---------- effects ----------
  const fx = {
    surf() {
      if (!ok()) return;
      const start = now();
      noiseHit(start, { freq: 850, peak: .22, a: .5, d: 1.2 });
      noiseHit(start + .34, { type: 'bandpass', freq: 1800, peak: .09, a: .3, d: .8 });
    },
    boom(t = 0) { if (!ok()) return; const s = now() + t; noiseHit(s, { freq: 320, peak: 1, d: 1.6 }); tone(s, { f0: 70, f1: 28, peak: 0.9, d: 1.2 }); },
    shot(t = 0) { if (!ok()) return; const s = now() + t; noiseHit(s, { type: 'highpass', freq: 900, peak: 0.7, a: 0.002, d: 0.18 }); noiseHit(s, { freq: 500, peak: 0.4, d: 0.35 }); },
    volley(n = 6, spread = 0.6) { for (let i = 0; i < n; i++) fx.shot(Math.random() * spread); },
    gallop(sec = 2) {
      if (!ok()) return; const s = now();
      for (let t = 0; t < sec; t += 0.42) [0, 0.09, 0.19].forEach((o, k) => noiseHit(s + t + o, { type: 'bandpass', freq: 260 + k * 60, q: 3, peak: 0.6, a: 0.003, d: 0.07 }));
    },
    whistle() {
      if (!ok()) return; const s = now();
      [440, 554, 659].forEach(f => tone(s, { type: 'triangle', f0: f, peak: 0.12, a: 0.08, d: 1.3 }));
    },
    chug(sec = 3) { if (!ok()) return; const s = now(); for (let t = 0, i = 0; t < sec; t += 0.22, i++) noiseHit(s + t, { type: 'bandpass', freq: 700, q: 1.5, peak: i % 2 ? 0.25 : 0.45, a: 0.01, d: 0.13 }); },
    engine(sec = 3, base = 70) {
      if (!ok()) return; const s = now();
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base * 0.8, s); o.frequency.linearRampToValueAtTime(base, s + 1);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.18, s + 0.6);
      g.gain.setValueAtTime(0.18, s + sec - 0.8); g.gain.exponentialRampToValueAtTime(0.0001, s + sec);
      o.connect(f).connect(g).connect(sfxOut); o.start(s); o.stop(s + sec + 0.1);
    },
    shiphorn() { if (!ok()) return; const s = now(); [98, 147].forEach(f => tone(s, { type: 'sawtooth', f0: f, f1: f, peak: 0.06, a: 0.15, d: 1.8 })); },
    horn() { if (!ok()) return; const s = now(); [349, 440].forEach(f => tone(s, { type: 'square', f0: f, peak: 0.07, a: 0.02, d: 0.45 })); },
    plane(sec = 4) {
      if (!ok()) return; const s = now();
      const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(250, s);
      f.frequency.exponentialRampToValueAtTime(1400, s + sec * 0.4); f.frequency.exponentialRampToValueAtTime(500, s + sec);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.5, s + sec * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, s + sec);
      src.connect(f).connect(g).connect(sfxOut); src.start(s); src.stop(s + sec + 0.1);
    },
    bell(base = 220) { if (!ok()) return; const s = now(); [1, 2, 2.4, 3, 4.2, 5.4].forEach((m, i) => tone(s, { f0: base * m, peak: 0.25 / (i + 1), a: 0.003, d: 3.5 - i * 0.4 })); },
    ding() { if (!ok()) return; const s = now(); tone(s, { f0: 880, peak: 0.2, d: 0.35 }); tone(s + 0.09, { f0: 1320, peak: 0.18, d: 0.45 }); },
    buzz() { if (!ok()) return; tone(now(), { type: 'square', f0: 150, peak: 0.08, d: 0.3 }); },
    stamp() { if (!ok()) return; const s = now(); noiseHit(s, { freq: 220, peak: 0.9, d: 0.18 }); tone(s, { f0: 110, f1: 60, peak: 0.5, d: 0.2 }); },
    crackle(sec = 4) { if (!ok()) return; const s = now(); for (let t = 0; t < sec; t += 0.03 + Math.random() * 0.12) noiseHit(s + t, { type: 'highpass', freq: 1800 + Math.random() * 2000, peak: 0.15 + Math.random() * 0.25, a: 0.001, d: 0.03 }); noiseHit(s, { freq: 300, peak: 0.25, a: 0.5, d: sec }); },
    hiss(sec = 3) { if (!ok()) return; noiseHit(now(), { type: 'bandpass', freq: 2500, q: 0.7, peak: 0.5, a: sec * 0.3, d: sec * 0.7 }); },
    firework(t = 0) { if (!ok()) return; const s = now() + t; tone(s, { f0: 700, f1: 2200, peak: 0.08, d: 0.7 }); noiseHit(s + 0.75, { freq: 600, peak: 0.8, d: 0.9 }); for (let i = 0; i < 14; i++) noiseHit(s + 0.9 + Math.random() * 0.8, { type: 'highpass', freq: 3000, peak: 0.12, a: 0.001, d: 0.04 }); },
    rumble(sec = 4) { if (!ok()) return; noiseHit(now(), { freq: 160, peak: 0.9, a: 0.8, d: sec }); },
    cablebell() { fx.bell(880); setTimeout(() => fx.bell(880), 350); },
    rustle() { if (!ok()) return; const s = now(); for (let t = 0; t < 0.9; t += 0.05 + Math.random() * 0.08) noiseHit(s + t, { type: 'bandpass', freq: 3000 + Math.random() * 2500, q: 0.8, peak: 0.12, a: 0.004, d: 0.06 }); },
  };

  // travel sound for a leg, lasting about `ms`
  function travel(mode, ms) {
    const sec = ms / 1000;
    if (mode === 'train') { fx.whistle(); fx.chug(sec); }
    else if (mode === 'car') fx.engine(sec, 75);
    else if (mode === 'bus') { fx.horn(); fx.engine(sec, 48); }
    else if (mode === 'ferry') { fx.shiphorn(); fx.engine(sec, 32); }
    else fx.plane(sec);
  }

  return { get playing() { return cur.el && !cur.el.paused ? cur.key : null; }, unlock, music, sample, hush, cut, toggleMusic, toggleSfx, travel, fx, get musicOn() { return musicOn; }, get sfxOn() { return sfxOn; } };
})();
