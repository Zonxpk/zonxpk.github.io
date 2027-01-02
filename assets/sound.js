// One soft slide sound each time a slide moves, Before, After and Space Twin alike, made in code. Everything else is silent.
// Sounds stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.5;
  let on = false, ctx, main, last, lastAt = -1, here = -1;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // A sheet sliding past: soft noise with no note and no click. It swells and fades with the slide on screen, which is quick at first and slow at the end.
  // `o` is where the sound goes, `t` is when it starts, and the tone moves from `from` to `to`.
  const SWELL = Float32Array.from({ length: 64 }, (_, i) => Math.sin(Math.PI * (i / 63) ** 0.55) ** 2);
  const slide = (from, to) => (o, t) => {
    const c = o.context, d = 0.55, b = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), x = b.getChannelData(0); let y = 0;
    for (let i = 0; i < x.length; i++) { y = 0.9 * y + 0.1 * (Math.random() * 2 - 1); x[i] = y * 4; } // rounder than plain hiss
    const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.5;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + d * 0.6);
    a.gain.setValueAtTime(0, t); a.gain.setValueCurveAtTime(SWELL.map((v) => v * 0.16), t, d);
    s.connect(f).connect(a).connect(o); s.start(t);
  };
  const cues = [slide(600, 1700), slide(1700, 600)]; // onward, back

  const wake = () => {
    if (!ctx) { ctx = new AudioContext(); main = ctx.createGain(); main.gain.value = LEVEL; main.connect(ctx.createDynamicsCompressor()).connect(ctx.destination); }
    return ctx.state === 'running' ? Promise.resolve() : ctx.resume().catch(() => {});
  };
  const play = (n) => {
    if (!on || ctx?.state !== 'running') return;
    const t = ctx.currentTime; if (t - lastAt < 0.2) return; lastAt = t; // hurrying through slides is one sound, not many
    if (last) { last.gain.setValueAtTime(1, t); last.gain.linearRampToValueAtTime(0, t + 0.1); } // never two at once
    last = ctx.createGain(); last.connect(main); cues[n](last, t + 0.01); window.siteSound.heard?.(n); // lets a recording add the same sound
  };

  // Which slide covers the middle of the window: a company slide (0 to 6), Space Twin (7) or none (-1).
  const stage = deck.querySelector('.stage'), twin = deck.querySelector('.own'), slides = [...deck.querySelectorAll('.txt')];
  const mid = (e) => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; };
  const look = () => {
    const n = mid(twin) ? slides.length : mid(stage) ? slides.findIndex((s) => s.matches('.now')) : -1;
    if (n === here) return; const back = n < here; here = n;
    if (n >= 0) play(back ? 1 : 0);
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
    if (on) wake().then(() => play(0)); else ctx?.suspend(); // one sound, so the visitor knows it works
  });
  window.siteSound = { cues, LEVEL }; nav.append(button);
})();
