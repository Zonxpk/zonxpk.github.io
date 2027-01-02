// Small sounds for the home page, made in code. They stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.5;
  let on = false, ctx, main, scene;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // Everything is one quiet instrument in one key: it swells in, fades out, and no two notes clash.
  // `o` is where the sound goes, `t` is when it starts.
  const note = (o, t, f, v = 0.1, d = 1.1, rise = 0.03) => {
    for (const [m, g, len] of [[1, 1, d], [2, 0.16, d * 0.6]]) {
      const s = o.context.createOscillator(), a = o.context.createGain(); s.frequency.value = f * m;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * g, t + rise); a.gain.setTargetAtTime(0, t + rise, len / 5);
      s.connect(a).connect(o); s.start(t); s.stop(t + rise + len * 1.4);
    }
  };
  const chord = (o, t, notes, v, d = 1.8) => notes.forEach((f, i) => note(o, t + i * 0.05, f, v, d, 0.06));
  const C4 = 262, D4 = 294, E4 = 330, G4 = 392, A4 = 440, C5 = 523, D5 = 587, E5 = 659;
  const STEPS = [[C4, E4, G4, C5], [D4, G4, A4, C5], [E4, G4, A4, C5, D5], [C4, G4, C5]]; // one line per story, always going up
  const ENDS = [[C4, G4, E5], [G4, C5, D5], [A4, C5, E5], [C4, G4, C5, E5]];

  const cues = {
    click: (o, t) => note(o, t, G4, 0.07, 0.22, 0.012),
    open: (o, t) => note(o, t, C5, 0.08, 0.7),
    close: (o, t) => note(o, t, G4, 0.08, 0.7),
    hello: (o, t) => chord(o, t, [C4, G4], 0.1, 1.4),
    back: (o, t) => note(o, t, E4, 0.07, 0.7),
    before: (o, t) => chord(o, t, [196, D4], 0.1, 1.3), // the work done by hand: one low, open sound
    step: (o, t, story, i) => note(o, t, STEPS[story][Math.min(i, STEPS[story].length - 1)]),
    done: (o, t, story) => chord(o, t, ENDS[story], 0.075), // how each story settles
  };
  // A soft filter and a little room around every sound.
  const room = (x, to) => {
    const all = x.createGain(), soft = x.createBiquadFilter(), echo = x.createConvolver(), wet = x.createGain(), n = Math.ceil(x.sampleRate * 1.4), b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3;
    all.gain.value = LEVEL; soft.frequency.value = 1600; soft.Q.value = 0.5; echo.buffer = b; wet.gain.value = 0.35;
    all.connect(soft).connect(to); soft.connect(echo).connect(wet).connect(to); return all;
  };

  const bus = () => { const g = ctx.createGain(); g.connect(main); return g; };
  const wake = () => {
    if (!ctx) { ctx = new AudioContext(); const c = ctx.createDynamicsCompressor(); c.connect(ctx.destination); main = room(ctx, c); }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  };
  const log = (name, at, args) => window.siteSound.heard?.(name, at, args); // lets a recording add the same sounds
  const play = (name, wait = 0, o, ...args) => { if (!on || !ctx || ctx.state !== 'running') return; cues[name](o || main, ctx.currentTime + 0.01 + wait, ...args); log(name, wait, args); };

  const stage = deck.querySelector('.stage'), ready = () => on && ctx?.state === 'running';
  const seen = () => { const r = stage.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; };
  const begin = () => {
    // A quick visitor never hears two scenes at once: the last one fades first.
    if (scene) { const g = scene.gain, t = ctx.currentTime; g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.3); window.siteSound.cut?.(); } scene = bus();
  };
  deck.addEventListener('scene', ({ detail: d }) => {
    if (!ready() || !seen()) return; begin(); // the story also moves while it is off screen: that stays silent
    if (d.back) return play('back', 0, scene);
    if (d.old) return play('before', d.story ? 0.2 : 0, scene, d.story);
    if (!d.play) return play('done', 0, scene, d.story);
    // The same start times as the icons in deck.css.
    let i = 0, end = 0; d.scene.querySelectorAll('.it').forEach((e) => { const t = 0.28 + getComputedStyle(e).getPropertyValue('--o') * 0.16; if (!e.matches('.k-a')) { play('step', t + 0.04, scene, d.story, i++); end = t; } });
    play('done', end + 0.4, scene, d.story);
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
  window.siteSound = { cues, room }; nav.append(button);
})();
