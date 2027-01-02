// One short sound when the visitor enters a company story or Space Twin, made in code. Everything else is silent.
// Sounds stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.42;
  let on = false, ctx, main, last, timer, here = -1;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // Two building blocks. `o` is where the sound goes, `t` is when it starts.
  const note = (o, t, f, v = 0.2, d = 0.35) => {
    for (const [m, g, len] of [[1, 1, d], [4, 0.22, d * 0.3]]) { // a wooden bar: one clear tone and a short knock above it
      const s = o.context.createOscillator(), a = o.context.createGain(); s.frequency.value = f * m;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * g, t + 0.005); a.gain.exponentialRampToValueAtTime(0.0001, t + len);
      s.connect(a).connect(o); s.start(t); s.stop(t + len + 0.02);
    }
  };
  const air = (o, t, f, v, d, to = f, q = 1.2, rise = 0.004) => { // filtered noise: paper, a shutter, something sliding
    const c = o.context, n = Math.ceil(c.sampleRate * (d + 0.05)), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), l = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; l.type = 'bandpass'; l.Q.value = q;
    l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(to, t + d);
    a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(v, t + rise); a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(l).connect(a).connect(o); s.start(t); s.stop(t + d + 0.04);
  };

  const cues = [
    (o, t) => { // Reports: three sheets of paper, a stamp, a bell
      [0, 0.11, 0.22].forEach((d, i) => air(o, t + d, 3200 - i * 500, 0.2, 0.09, 1500, 0.8, 0.02));
      air(o, t + 0.37, 320, 0.4, 0.09, 140); [1047, 1319].forEach((f) => note(o, t + 0.46, f, 0.12, 0.6));
    },
    (o, t) => { // Mall photos: two chat messages, then a camera
      note(o, t, 880, 0.1, 0.1); note(o, t + 0.1, 988, 0.1, 0.1);
      air(o, t + 0.3, 3800, 0.3, 0.025); air(o, t + 0.37, 2400, 0.3, 0.04); note(o, t + 0.46, 1175, 0.12, 0.5);
    },
    (o, t) => { // Floor plans: a pencil, then the bell on a shop door
      [0, 0.13, 0.24].forEach((d) => air(o, t + d, 1700, 0.17, 0.1, 2700, 3, 0.04));
      note(o, t + 0.4, 1319, 0.15, 0.55); note(o, t + 0.6, 1047, 0.15, 0.7);
    },
    (o, t) => [523, 659, 784, 1047].forEach((f, i) => note(o, t + i * 0.09, f, 0.14, 0.8 - i * 0.05)), // Big picture: everything joins in
    (o, t) => { // Space Twin: a wall slides over and clicks into place
      air(o, t, 500, 0.22, 0.3, 1500, 0.9, 0.12); note(o, t + 0.3, 392, 0.2, 0.12); note(o, t + 0.4, 784, 0.16, 0.5);
    },
  ];

  const wake = () => {
    if (!ctx) { ctx = new AudioContext(); main = ctx.createGain(); main.gain.value = LEVEL; main.connect(ctx.createDynamicsCompressor()).connect(ctx.destination); }
    return ctx.state === 'running' ? Promise.resolve() : ctx.resume().catch(() => {});
  };
  const play = (n) => {
    if (!on || ctx?.state !== 'running') return;
    const t = ctx.currentTime; if (last) { last.gain.setValueAtTime(1, t); last.gain.linearRampToValueAtTime(0, t + 0.1); } // never two at once
    last = ctx.createGain(); last.connect(main); cues[n](last, t + 0.01); window.siteSound.heard?.(n); // lets a recording add the same sound
  };

  // Which part covers the middle of the window: a company story (0 to 3), Space Twin (4) or neither (-1).
  const stage = deck.querySelector('.stage'), twin = deck.querySelector('.own');
  const mid = (e) => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; };
  const look = () => {
    const n = mid(twin) ? 4 : mid(stage) ? +deck.querySelector('.txt.now').dataset.i : -1;
    if (n === here) return; here = n; clearTimeout(timer);
    if (n >= 0) timer = setTimeout(play, 160, n); // parts that are only passed on the way stay silent
  };
  deck.addEventListener('scene', look);
  const watch = new IntersectionObserver(look, { rootMargin: '-50% 0px -50% 0px' }); watch.observe(stage); watch.observe(twin);

  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => on && wake(), true); // browsers allow sound only after a first press
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && wake(); });

  const button = document.createElement('button'); button.type = 'button'; button.className = 'sound';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="body" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path class="wave" d="M15.500 9a4.300 4.300 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg><span>Sound</span>';
  const show = () => button.setAttribute('aria-pressed', on); show();
  button.addEventListener('click', () => {
    on = !on; show(); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private window */ }
    if (on) wake().then(() => play(here < 0 ? 3 : here)); else ctx?.suspend(); // one sound, so the visitor knows it works
  });
  window.siteSound = { cues, LEVEL }; nav.append(button);
})();
