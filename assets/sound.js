// One mechanical knock for each thing the visitor does, made in code. It is the same knock every time, lower or higher by action.
// Pointing at things and plain scrolling stay silent.
// Sounds stay off until the visitor turns them on.
(() => {
  const nav = document.querySelector('.site-nav'), deck = document.getElementById('deck');
  if (!nav || !deck || !window.AudioContext) return;
  const KEY = 'xon-sound', LEVEL = 0.78; // the slide knock peaks near -6 dB, a usual level for interface sounds
  let on = false, ctx, main, last, lastAt = -1, here = -1;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window */ }

  // A mechanical keyboard switch: three short, low tones that die away at once, and a trace of noise for the strike.
  // `o` is where the sound goes, `t` is when it starts.
  const KINDS = { slide: [1, 1], press: [1.5, 0.6], open: [1.25, 0.8], close: [0.84, 0.8], off: [0.7, 0.7] }; // how high, how strong
  const knock = (o, t, kind = 'slide') => {
    const c = o.context, [up, loud] = KINDS[kind];
    for (const [hz, len, vol] of [[205, 0.04, 0.42], [470, 0.022, 0.25], [930, 0.012, 0.13]]) {
      const f = hz * up, d = len / up ** 0.5, v = vol * loud;
      const s = c.createOscillator(), a = c.createGain(); s.frequency.value = f;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + 0.0015); a.gain.setTargetAtTime(0, t + 0.0015, d);
      s.connect(a).connect(o); s.start(t); s.stop(t + d * 8);
    }
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.06), c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    const n = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); n.buffer = b; l.type = 'bandpass'; l.frequency.value = 1500 * up; l.Q.value = 0.8;
    g.gain.setValueAtTime(0.15 * loud, t); g.gain.setTargetAtTime(0, t, 0.01); n.connect(l).connect(g).connect(o); n.start(t);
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
  const play = (kind) => {
    if (!on || ctx?.state !== 'running') return;
    const t = ctx.currentTime, now = performance.now(); if (now - lastAt < 150) return; lastAt = now; // one action is one sound, even when a press also moves a slide
    if (last) { last.gain.setValueAtTime(1, t); last.gain.linearRampToValueAtTime(0, t + 0.1); } // never two at once
    last = ctx.createGain(); last.connect(main); knock(last, t + 0.01, kind); window.siteSound.heard?.(kind); // lets a recording add the same sound
  };

  // Which slide covers the middle of the window: a company slide (0 to 6), Space Twin (7) or none (-1).
  const stage = deck.querySelector('.stage'), twin = deck.querySelector('.own'), slides = [...deck.querySelectorAll('.txt')];
  const mid = (e) => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; };
  const look = () => {
    const n = mid(twin) && !twin.parentElement.inert ? slides.length : mid(stage) ? slides.findIndex((s) => s.matches('.now')) : -1;
    if (n === here) return; here = n; if (n >= 0 && !document.querySelector('dialog[open]')) play('slide'); // an opening card may scroll past slides
  };
  deck.addEventListener('scene', look);
  const watch = new IntersectionObserver(look, { rootMargin: '-50% 0px -50% 0px' }); watch.observe(stage); watch.observe(twin);

  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => on && wake(), true); // browsers allow sound only after a first press
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && wake(); });

  // Cards and the phone menu, whichever way they open and close.
  const doors = new MutationObserver(([m]) => {
    const now = m.target.getAttribute(m.attributeName); if (now === m.oldValue) return; // the menu is also told to close when it already is
    play(now === null || now === 'false' ? 'close' : 'open');
  });
  const door = (e, name) => doors.observe(e, { attributeFilter: [name], attributeOldValue: true });
  document.querySelectorAll('dialog').forEach((d) => door(d, 'open')); door(nav.querySelector('.menu'), 'aria-expanded');
  // Every other press. This runs last, so a press that already made a sound does not make a second one.
  addEventListener('click', (e) => { const b = e.composedPath().find((n) => n.matches?.('button,a,[role=button],[data-tip],.st')); if (b && b !== button) play('press'); });
  // Space Twin redraws while it is being used, so its shops, walls and buttons answer when the pointer is let go instead.
  let held; const hunt = document.getElementById('hunt');
  hunt?.addEventListener('pointerdown', (e) => { held = e.composedPath().some((n) => n.matches?.('button,[role=button]')); }, true);
  addEventListener('pointerup', () => { if (held) play('press'); held = false; }, true); addEventListener('pointercancel', () => { held = false; }, true);

  const button = document.createElement('button'); button.type = 'button'; button.className = 'sound'; button.ariaLabel = button.title = 'Sound';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="body" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path class="wave" d="M15.500 9a4.300 4.300 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';
  const show = () => button.setAttribute('aria-pressed', on); show();
  button.addEventListener('click', () => {
    on = !on; show(); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private window */ }
    if (on) return wake().then(() => play('slide')); // one sound, so the visitor knows it works
    if (ctx) { on = true; play('off'); on = false; setTimeout(() => on || ctx.suspend(), 400); }
  });
  window.siteSound = { knock, room }; nav.append(button);
})();
