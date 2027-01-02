// Small sounds for the home page, made in code. They stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.5;
  let on = false, ctx, main, scene;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // Two building blocks. `o` is where the sound goes, `t` is when it starts.
  const note = (o, t, f, v = 0.2, d = 0.35, type = 'sine') => {
    for (const [m, g, len] of [[1, 1, d], [4, 0.22, d * 0.3]]) { // a wooden bar: one clear tone and a short knock above it
      const s = o.context.createOscillator(), a = o.context.createGain(); s.type = type; s.frequency.value = f * m;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * g, t + 0.005); a.gain.exponentialRampToValueAtTime(0.0001, t + len);
      s.connect(a).connect(o); s.start(t); s.stop(t + len + 0.02);
    }
  };
  const air = (o, t, f, v, d, to = f, q = 1.2, rise = 0.004) => { // filtered noise: paper, shutters, something passing by
    const c = o.context, n = Math.ceil(c.sampleRate * (d + 0.05)), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), l = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; l.type = 'bandpass'; l.Q.value = q;
    l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(to, t + d);
    a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(v, t + rise); a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(l).connect(a).connect(o); s.start(t); s.stop(t + d + 0.04);
  };
  const STEPS = [[523, 659, 784, 1047], [587, 740, 880, 1175], [698, 880, 1047, 1175, 1397], [523, 587, 784]]; // one key per story, always going up

  const cues = {
    click: (o, t) => { air(o, t, 2600, 0.16, 0.03); note(o, t, 740, 0.07, 0.07); },
    open: (o, t) => { note(o, t, 523, 0.12, 0.14); note(o, t + 0.07, 784, 0.12, 0.2); },
    close: (o, t) => { note(o, t, 784, 0.1, 0.12); note(o, t + 0.07, 523, 0.1, 0.18); },
    hello: (o, t) => [523, 659, 784, 1047].forEach((f, i) => note(o, t + i * 0.08, f, 0.14, 0.4)),
    slide: (o, t) => air(o, t, 500, 0.22, 0.34, 1500, 0.9, 0.12),
    back: (o, t) => air(o, t, 1500, 0.2, 0.3, 500, 0.9, 0.1),
    // Before: the work done by hand.
    before: (o, t, story) => {
      if (story === 0) [0, 0.11, 0.22].forEach((d, i) => air(o, t + 0.1 + d, 3200 - i * 500, 0.2, 0.09, 1500, 0.8, 0.02)); // three sheets of paper
      if (story === 1) [0, 0.09, 0.15, 0.27].forEach((d, i) => note(o, t + 0.1 + d, [880, 831, 932, 784][i], 0.1, 0.1)); // messages piling up
      if (story === 2) [0, 0.13, 0.24].forEach((d) => air(o, t + 0.1 + d, 1700, 0.17, 0.1, 2700, 3, 0.04)); // a pencil
      note(o, t + 0.5, 220, 0.15, 0.25, 'triangle'); note(o, t + 0.64, 196, 0.15, 0.4, 'triangle');
    },
    step: (o, t, story, i) => note(o, t, STEPS[story][Math.min(i, STEPS[story].length - 1)], 0.19, 0.4),
    arrow: (o, t) => air(o, t, 2200, 0.16, 0.1, 3600, 2, 0.03),
    // After: how each story ends.
    done: (o, t, story) => {
      if (story === 0) { air(o, t, 320, 0.4, 0.09, 140); [1047, 1319].forEach((f) => note(o, t + 0.09, f, 0.12, 0.7)); } // a stamp, then a bell
      if (story === 1) { air(o, t, 3800, 0.3, 0.025); air(o, t + 0.07, 2400, 0.3, 0.04); note(o, t + 0.16, 1175, 0.12, 0.6); } // a camera
      if (story === 2) { note(o, t + 0.05, 1319, 0.15, 0.7); note(o, t + 0.27, 1047, 0.15, 0.9); } // the bell on a shop door
      if (story === 3) [523, 659, 784, 1047].forEach((f) => note(o, t, f, 0.09, 1)); // everything together
    },
  };

  const bus = () => { const g = ctx.createGain(); g.connect(main); return g; };
  const wake = () => {
    if (!ctx) { ctx = new AudioContext(); main = ctx.createGain(); main.gain.value = LEVEL; const c = ctx.createDynamicsCompressor(); main.connect(c).connect(ctx.destination); }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  };
  const log = (name, at, args) => window.siteSound.heard?.(name, at, args); // lets a recording add the same sounds
  const play = (name, wait = 0, o, ...args) => { if (!on || !ctx || ctx.state !== 'running') return; cues[name](o || main, ctx.currentTime + 0.01 + wait, ...args); log(name, wait, args); };

  const stage = deck.querySelector('.stage'), ready = () => on && ctx?.state === 'running';
  const seen = () => { const r = stage.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; };
  const begin = () => {
    // A quick visitor never hears two scenes at once: the last one fades first.
    if (scene) { const g = scene.gain, t = ctx.currentTime; g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.06); window.siteSound.cut?.(); } scene = bus();
  };
  deck.addEventListener('scene', ({ detail: d }) => {
    if (!ready() || !seen()) return; begin(); // the story also moves while it is off screen: that stays silent
    if (d.back) return play('back', 0, scene);
    if (d.old) { if (d.story) play('slide', 0, scene); return play('before', d.story ? 0.25 : 0, scene, d.story); }
    if (!d.play) return play('done', 0, scene, d.story);
    // The same start times as the icons in deck.css.
    let i = 0, end = 0; d.scene.querySelectorAll('.it').forEach((e) => { const t = 0.28 + getComputedStyle(e).getPropertyValue('--o') * 0.16; if (e.matches('.k-a')) play('arrow', t, scene); else { play('step', t + 0.04, scene, d.story, i++); end = t; } });
    play('done', end + 0.24, scene, d.story);
  });
  // Arriving at the story.
  new IntersectionObserver(([e]) => { const t = deck.querySelector('.txt.now'); if (e.isIntersecting && ready() && t && 'old' in t.dataset) { begin(); play('before', 0, scene, +t.dataset.i); } }, { threshold: 0.6 }).observe(stage);

  const name = (e) => e.composedPath().find((n) => n.matches?.('button,a,[role=button],[data-tip],input,select'));
  addEventListener('click', (e) => {
    const b = name(e); if (!b || b === button || b.closest('.step,.parts') || (b.closest('.site-nav li') && b.hash === '#deck')) return; // the scene answers these
    play(b.matches('[data-open]') ? 'open' : 'click');
  }, true);
  addEventListener('close', (e) => e.target.matches?.('dialog') && play('close'), true);
  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => on && wake(), true); // browsers allow sound only after a first press
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && wake(); });

  const button = document.createElement('button'); button.type = 'button'; button.className = 'sound';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="body" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path class="wave" d="M15.500 9a4.300 4.300 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg><span>Sound</span>';
  const show = () => button.setAttribute('aria-pressed', on); show();
  button.addEventListener('click', () => {
    on = !on; show(); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private window */ }
    if (!on) return ctx?.suspend(); wake(); ctx.resume().then(() => play('hello'));
  });
  window.siteSound = { cues, LEVEL }; nav.append(button);
})();
