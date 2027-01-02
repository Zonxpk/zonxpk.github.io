// One short pop when the visitor enters a company story or Space Twin, made in code. Everything else is silent.
// Sounds stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.42;
  let on = false, ctx, main, last, timer, here = -1;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // One soft pop: a single hit that starts a little high and settles on its note. Each part sits one step higher than the last.
  // `o` is where the sound goes, `t` is when it starts.
  const pop = (o, t, f) => {
    const s = o.context.createOscillator(), a = o.context.createGain();
    s.frequency.setValueAtTime(f * 1.5, t); s.frequency.exponentialRampToValueAtTime(f, t + 0.035);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(0.3, t + 0.006); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    s.connect(a).connect(o); s.start(t); s.stop(t + 0.32);
  };
  const cues = [392, 440, 523, 587, 659].map((f) => (o, t) => pop(o, t, f)); // Reports, Mall photos, Floor plans, Big picture, Space Twin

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
    if (on) wake().then(() => play(Math.max(0, here))); else ctx?.suspend(); // one sound, so the visitor knows it works
  });
  window.siteSound = { cues, LEVEL }; nav.append(button);
})();
