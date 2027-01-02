// One very quiet mechanical knock each time a slide moves, Before, After and Space Twin alike, made in code. Everything else is silent.
// Sounds stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.14; // LEVEL is the volume
  let on = false, ctx, main, last, lastAt = -1, here = -1;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // A mechanical keyboard switch: three short, low tones that die away at once, and a trace of noise for the strike.
  // `o` is where the sound goes, `t` is when it starts.
  const knock = (o, t) => {
    const c = o.context;
    for (const [f, d, v] of [[205, 0.04, 0.42], [470, 0.022, 0.25], [930, 0.012, 0.13]]) {
      const s = c.createOscillator(), a = c.createGain(); s.frequency.value = f;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + 0.0015); a.gain.setTargetAtTime(0, t + 0.0015, d);
      s.connect(a).connect(o); s.start(t); s.stop(t + d * 8);
    }
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.06), c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    const n = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); n.buffer = b; l.type = 'bandpass'; l.frequency.value = 1500; l.Q.value = 0.8;
    g.gain.setValueAtTime(0.15, t); g.gain.setTargetAtTime(0, t, 0.01); n.connect(l).connect(g).connect(o); n.start(t);
  };
  // A small, soft room, so the knock is not dry.
  const room = (c, to) => {
    const all = c.createGain(), echo = c.createConvolver(), dark = c.createBiquadFilter(), wet = c.createGain(), b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.35), c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 4;
    all.gain.value = LEVEL; echo.buffer = b; dark.frequency.value = 2200; wet.gain.value = 0.3;
    all.connect(to); all.connect(echo).connect(dark).connect(wet).connect(to); return all;
  };

  const wake = () => {
    if (!ctx) { ctx = new AudioContext(); main = room(ctx, ctx.destination); }
    return ctx.state === 'running' ? Promise.resolve() : ctx.resume().catch(() => {});
  };
  const play = () => {
    if (!on || ctx?.state !== 'running') return;
    const t = ctx.currentTime; if (t - lastAt < 0.2) return; lastAt = t; // hurrying through slides is one sound, not many
    if (last) { last.gain.setValueAtTime(1, t); last.gain.linearRampToValueAtTime(0, t + 0.1); } // never two at once
    last = ctx.createGain(); last.connect(main); knock(last, t + 0.01); window.siteSound.heard?.(); // lets a recording add the same sound
  };

  // Which slide covers the middle of the window: a company slide (0 to 6), Space Twin (7) or none (-1).
  const stage = deck.querySelector('.stage'), twin = deck.querySelector('.own'), slides = [...deck.querySelectorAll('.txt')];
  const mid = (e) => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; };
  const look = () => {
    const n = mid(twin) ? slides.length : mid(stage) ? slides.findIndex((s) => s.matches('.now')) : -1;
    if (n === here) return; here = n; if (n >= 0) play();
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
    if (on) wake().then(() => play()); else ctx?.suspend(); // one sound, so the visitor knows it works
  });
  window.siteSound = { knock, room }; nav.append(button);
})();
