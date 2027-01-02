(() => {
  // Hero frames leave by the nearest side. Their cards come in from the same side when reached.
  // On laptops every frame is on the first screen, so all leave as soon as scrolling starts. On narrow screens the page is
  // taller than the window, so each frame waits until it has been carried up into the top part of the window.
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const hero = document.getElementById('top'), frames = [...hero.querySelectorAll('.fl')], narrow = matchMedia('(max-width:980px)');
  const seats = [...hero.querySelectorAll('[data-fly]')].map((f) => document.getElementById('card-' + f.dataset.fly).parentElement);
  seats.forEach((s) => s.classList.add('seat'));
  let first = true;
  const look = () => {
    const h = innerHeight;
    // Leaving and returning use different lines, so a small wobble never flips it back and forth.
    frames.forEach((f) => {
      const middle = hero.offsetTop + f.offsetTop + f.offsetHeight / 2, out = narrow.matches ? Math.max(f.offsetHeight / 2, middle - h * 0.4) : h * 0.025;
      if (scrollY > out) f.classList.add('left'); else if (scrollY < out - h * 0.017) f.classList.remove('left');
    });
    const tops = seats.map((s) => [s, s.getBoundingClientRect(), s.hidden]);
    tops.forEach(([s, r, hidden]) => {
      const right = r.left + r.width / 2 > innerWidth / 2 + 4;
      s.style.setProperty('--from', (right ? innerWidth - r.left + 30 : -r.right - 30) + 'px');
      if (hidden || r.top < h * 0.8) s.classList.remove('off');
      else if (r.top > h) s.classList.add('off');
    });
    if (first) { first = false; document.body.getBoundingClientRect(); document.documentElement.classList.add('fly'); }
  };
  addEventListener('scroll', look, { passive: true });
  addEventListener('resize', look);
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', look));
  look();
})();

(() => {
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const deck = document.getElementById('deck'), track = deck.querySelector('.track'), stage = deck.querySelector('.stage'), twin = deck.querySelector('.own'), view = deck.querySelector('.view'), tipBox = view.querySelector('.tip');
  const texts = [...stage.querySelectorAll('.txt')], scenes = [...stage.querySelectorAll('.scn')], parts = [...stage.querySelectorAll('.parts button')], steps = [...stage.querySelectorAll('.step')];
  const last = texts.length - 1, story = (k) => k > last ? parts.length - 1 : +texts[k].dataset.i, old = (k) => k <= last && 'old' in texts[k].dataset, color = (k) => k > last ? '#ffffff' : texts[k].dataset.bg;
  let at = -1, top0 = 0, gap = 1, pile = false; const pos = (k) => pile ? Math.round(stage.getBoundingClientRect().top + scrollY) - nav.offsetHeight : top0 + k * gap, clamp = (k) => Math.max(0, Math.min(last, k)), end = () => pile ? last + 1 : last; // in the pile, Space Twin is one more card at the back

  // On touch screens the stories are a pile of cards in the normal page. A card is thrown to either side to reach the next one.
  const touch = matchMedia('(pointer:coarse),(max-width:820px) and (orientation:portrait),(max-width:560px)'), texts0 = stage.querySelector('.texts');
  const cards = texts.map((t) => { const c = document.createElement('div'), v = document.createElement('div'); c.className = 'pc'; v.className = 'view'; c.style.setProperty('--c', t.dataset.bg); c.append(v); return c; });
  const box = document.createElement('div'); box.className = 'pile'; box.append(...cards);
  const back = twin.parentElement, all = [...cards, back];
  const deal = (k, from, side) => all.forEach((c, n) => {
    if (n === from && k > from) c.style.setProperty('--side', side); // it comes back from the side it left by
    c.classList.toggle('moves', !still && Math.abs(k - from) === 1); c.classList.toggle('gone', n < k); c.classList.toggle('top', n === k); c.classList.toggle('deep', n > k + 2);
    c.classList.toggle('wait', n > k && !old(n)); if (c === back) c.inert = n !== k; c.style.setProperty('--n', Math.max(0, Math.min(2, n - k))); c.style.zIndex = 9 - n; c.style.removeProperty('--dx');
  });

  const host = document.getElementById('hunt'); let ready = false; // Space Twin starts once: when it is reached, or in the pile when only one card still covers it
  const play2 = () => { if (ready) return; ready = true; twin.classList.add('in'); load().then(() => window.SpaceTwinHero?.mount(host)); };
  let turned; // while a card turns, the page color eases to the next one; while scrolling it follows at once
  const show = (k, side = -1) => {
    if (k === at) return; const from = at, i = story(k), far = from < 0 || Math.abs(i - story(from)) > 1 || still; at = k;
    texts.forEach((t, n) => { t.classList.toggle('now', n === k); t.classList.toggle('past', n < k); t.inert = n !== k; });
    if (pile) { deal(k, from, side); stage.classList.toggle('own-top', k > last); if (k >= last) play2(); root.classList.add('turn'); clearTimeout(turned); turned = setTimeout(() => root.classList.remove('turn'), 350); wash(); } [track, stage, nav].forEach((e) => e.style.setProperty('--bg', color(k))); view.classList.toggle('cut', far); tipOff();
    // Going forward to an After (or the big picture) plays it icon by icon. Everything else arrives whole.
    const play = !far && k > from && !old(k) && k <= last;
    scenes.forEach((s, n) => {
      const same = story(n) === i, c = s.classList;
      c.toggle('lv', n === from && !far); c.toggle('left', same && n < k); c.toggle('up', !same && n < k); c.toggle('down', !same && n > k);
      c.toggle('now', n === k); s.inert = n !== k; if (n !== from) c.remove('play');
    });
    if (play) { void view.offsetWidth; scenes[k].classList.add('play'); }
    deck.dispatchEvent(new Event('scene')); // for sound.js
    parts.forEach((b, n) => { b.classList.toggle('done', n <= i); b.classList.toggle('half', n === i && old(k)); b.classList.toggle('cur', n === i); if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    requestAnimationFrame(mark); steps[0].disabled = k === 0; steps[1].querySelector('span').textContent = k > last ? 'All work' : k < last || innerWidth < 561 ? 'Next' : 'My own project'; deck.classList.add('calm');
  };

  // The header marks the section on screen. On a phone the names fold into one button that shows the current one.
  const nav = document.querySelector('.site-nav'), menu = nav.querySelector('.menu'), links = [...nav.querySelectorAll('li a')], spots = links.map((a) => document.querySelector(a.hash)), company = spots.indexOf(deck); let here = -1;
  const fold = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  const mark = () => {
    const line = innerHeight * .45, end = scrollY + innerHeight > root.scrollHeight - 4; let n = end ? links.length - 1 : 0;
    if (!end) spots.forEach((s, k) => { if (k !== company && !(s === twin && back.inert) && s.getBoundingClientRect().top < line) n = k; });
    const r = stage.getBoundingClientRect(); if (!n && r.top < line) n = company;
    nav.classList.toggle('clear', !pile && r.top < 30 && r.bottom > nav.offsetHeight); if (n === here) return;
    here = n; menu.firstElementChild.textContent = links[n].textContent;
    links.forEach((a, k) => (k === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  nav.addEventListener('click', (e) => {
    if (e.target.closest('.menu')) return fold(!nav.classList.contains('open'));
    const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); fold(false);
    const s = document.querySelector(a.hash); if (s === deck) { to(0); jump(pos(0)); deck.focus({ preventScroll: true }); } else if (s === twin) mine(); else jump(a.hash === '#top' ? 0 : s.getBoundingClientRect().top + scrollY - nav.offsetHeight - 28);
  });
  addEventListener('click', (e) => { if (!nav.contains(e.target)) fold(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { fold(false); menu.focus(); } });
  nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) fold(false); });
  addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });

  const jump = (y) => scrollTo({ top: y, behavior: 'instant' }), to = (k) => { show(k); const r = stage.getBoundingClientRect(); if (!pile || r.bottom < innerHeight * .3 || r.top > innerHeight * .6 || (back.inert && r.top < -innerHeight * .2)) jump(pos(k)); };
  const mine = () => { if (pile) { show(last + 1); return jump(pos(0)); } jump(twin.getBoundingClientRect().top + scrollY - nav.offsetHeight - 16); };

  // One scroll gesture moves one stop, however hard the push. The page scrolls normally before and after.
  let used = false, prev = -1, inside = false, wheelAt = 0, wheelBy = 0, stepAt = 0;
  const where = () => scrollY < top0 - 1 ? -1 : scrollY > pos(last) + 1 ? 1 : 0;
  addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const t = performance.now(), by = Math.abs(e.deltaY), notch = by >= 90 && e.wheelDeltaY % 120 === 0;
    if (t - wheelAt > 160 || (t - stepAt > 420 && notch) || (t - stepAt > 600 && by > wheelBy * 1.6 + 12)) used = false;
    wheelAt = t; wheelBy = by;
  }, { passive: true, capture: true });
  track.addEventListener('wheel', (e) => {
    if (pile || !e.cancelable || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const w = where(), way = Math.sign(e.deltaY); let k = at + way;
    if (w) { if (w === way || (w < 0 ? scrollY + e.deltaY < top0 : scrollY + e.deltaY > pos(last))) return; k = w < 0 ? 0 : last; } else if (used) return e.preventDefault(); else if (k < 0 || k > last) return;
    e.preventDefault(); used = true; stepAt = performance.now(); prev = 0; inside = true; to(k);
  }, { passive: false });
  const tint = () => pile ? .45 : 1; // the page behind the pile is a lighter mix of the top card, as in deck.css
  const wash = () => {
    const p = Math.max(0, Math.min(1, scrollY / top0)), on = p < 1, rgb = color(pile ? Math.max(0, at) : 0).match(/\w\w/g).map((c) => parseInt(c, 16));
    const below = pile && !on && stage.getBoundingClientRect().bottom > nav.offsetHeight;
    root.classList.toggle('wash', on); nav.classList.toggle('tint', below); // measured first, so the header goes from one to the other without a white moment
    if (on) root.style.setProperty('--wash', `rgb(${rgb.map((c) => Math.round(255 + (c - 255) * tint() * p * p * (3 - 2 * p))).join()})`);
  };
  const sync = () => {
    wash(); if (pile) return show(Math.max(0, at));
    const w = where(); if (w) { prev = w; inside = false; return show(w < 0 ? 0 : last); }
    const rolling = performance.now() - wheelAt < 200;
    if (!inside && rolling && prev) { used = true; stepAt = performance.now(); show(prev < 0 ? 0 : last); } inside = true;
    if (rolling && used) { if (Math.abs(scrollY - pos(at)) > gap * .3) jump(pos(at)); return; }
    show(clamp(Math.round((scrollY - top0) / gap)));
  };
  addEventListener('scroll', sync, { passive: true });
  addEventListener('keydown', (e) => {
    if (pile) { const r = stage.getBoundingClientRect(); if (!/^Arrow(Left|Right)$/.test(e.key) || r.top > innerHeight / 2 || r.bottom < innerHeight / 2) return; } else if (where()) return;
    if (nav.classList.contains('open') || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    const by = { ArrowDown: 1, PageDown: 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1 }[e.key], k = at + by; if (!by || k < 0 || k > end() || document.activeElement === host) return;
    e.preventDefault(); if (nav.contains(document.activeElement) || (stage.contains(document.activeElement) && !document.activeElement.closest('.deckbar'))) deck.focus({ preventScroll: true }); to(k);
  });
  parts.forEach((b, i) => b.addEventListener('click', () => i < parts.length - 1 ? to(texts.findIndex((t) => +t.dataset.i === i)) : mine()));
  // Space Twin gets its own copy of the bar, with the last dash as the current one.
  const bar = stage.querySelector('.deckbar'), bar2 = bar.cloneNode(true), stops = [...bar2.querySelectorAll('.parts button')], ends = bar2.querySelectorAll('.step');
  stops.forEach((b, i) => { const me = b.matches('.mine-part'); b.classList.add('done'); b.classList.toggle('cur', me); if (me) b.setAttribute('aria-current', 'step'); b.addEventListener('click', () => parts[i].click()); });
  ends[0].addEventListener('click', () => to(last)); ends[1].querySelector('span').textContent = 'All work'; const work = () => links[spots.findIndex((s) => s.id === 'all-work')].click(); ends[1].addEventListener('click', work);
  twin.parentElement.after(bar2);
  const onScreen = new IntersectionObserver((l) => l.forEach((e) => (e.target === stage ? bar : bar2).classList.toggle('here', e.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' }); onScreen.observe(stage); onScreen.observe(twin.parentElement);
  steps[0].addEventListener('click', () => to(Math.max(0, at - 1))); steps[1].addEventListener('click', () => at > last ? work() : at === last && !pile ? mine() : to(at + 1));
  document.querySelector('[data-go]').addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); mine(); });

  // A finger moves the top card sideways. Up and down stays with the browser, so the page never locks.
  let grip = null;
  box.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' && e.isPrimary && at <= last) grip = { id: e.pointerId, x: e.clientX, card: cards[at], dx: 0, seen: [[e.timeStamp, e.clientX]] }; });
  box.addEventListener('pointermove', (e) => {
    if (e.pointerId !== grip?.id) return; const dx = e.clientX - grip.x; if (!grip.on && Math.abs(dx) < 8) return;
    if (!grip.on) { grip.on = true; grip.x += Math.sign(dx) * 8; grip.card.setPointerCapture(e.pointerId); grip.card.classList.add('held'); tipOff(); }
    grip.dx = e.clientX - grip.x; grip.card.style.setProperty('--dx', grip.dx);
    if (at === last) { back.classList.add('held'); back.style.setProperty('--show', Math.min(1, Math.abs(grip.dx) / box.offsetWidth).toFixed(3)); } // Space Twin fades in as the last card leaves
    grip.seen = [...grip.seen.filter(([t]) => e.timeStamp - t < 90), [e.timeStamp, e.clientX]];
  });
  const letGo = (e) => {
    if (e.pointerId !== grip?.id) return; const { card, dx, on, seen } = grip; grip = null; if (!on) return; card.classList.remove('held'); back.classList.remove('held'); back.style.removeProperty('--show');
    const [t, x] = seen[0], speed = (e.clientX - x) / Math.max(1, e.timeStamp - t), way = Math.sign(dx);
    if (e.type === 'pointerup' && (Math.abs(dx) > box.offsetWidth * .28 || (Math.abs(dx) > 24 && speed * way > .25))) show(at + 1, way);
    else { card.classList.add('moves'); card.style.removeProperty('--dx'); }
    box.addEventListener('click', (c) => c.stopPropagation(), { capture: true, once: true }); setTimeout(() => box.dispatchEvent(new Event('click'))); // a throw is not also a tap
  };
  box.addEventListener('pointerup', letGo); box.addEventListener('pointercancel', letGo);

  // Point at, tap or tab to any icon to read the full detail.
  let hot = null;
  function tipOff() { if (!hot) return; hot.removeAttribute('aria-describedby'); hot = null; tipBox.hidden = true; }
  const tipOn = (el) => {
    if (el === hot) return; tipOff(); hot = el; tipBox.textContent = el.dataset.tip; tipBox.hidden = false; tipBox.id = 'deck-tip'; el.setAttribute('aria-describedby', 'deck-tip');
    const home = el.closest('.view'); home.append(tipBox); const v = home.getBoundingClientRect(), r = (el.matches('.k-n') && el.querySelector('.k-d,.k-map') || el).getBoundingClientRect(), w = tipBox.offsetWidth, h = tipBox.offsetHeight, up = r.top - v.top - h - 10, dn = r.bottom - v.top + 10;
    tipBox.style.left = Math.max(0, Math.min(v.width - w, r.left - v.left + r.width / 2 - w / 2)) + 'px'; tipBox.style.top = (up >= 0 ? up : dn + h <= v.height ? dn : 4) + 'px';
  };
  // The pointer is followed on the whole page: Safari reports a move when the page scrolls under a still mouse.
  let mx, my; addEventListener('pointermove', (e) => { if (e.clientX !== mx || e.clientY !== my) deck.classList.remove('calm'); mx = e.clientX; my = e.clientY; }, true);
  const over = (e) => { const el = e.target.closest('.scn.now [data-tip]'); el ? tipOn(el) : tipOff(); };
  stage.addEventListener('pointermove', (e) => { if (!deck.classList.contains('calm') && e.pointerType === 'mouse') over(e); });
  stage.addEventListener('click', over); stage.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') tipOff(); });
  stage.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) over(e); }); stage.addEventListener('focusout', tipOff);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') tipOff(); });

  const lay = () => {
    if (pile === touch.matches) return; pile = touch.matches; root.classList.toggle('piled', pile); nav.classList.remove('clear', 'tint'); tipOff();
    if (pile) { cards.forEach((c, n) => { c.firstChild.append(scenes[n]); c.append(texts[n]); }); back.classList.add('pc'); box.append(back); stage.prepend(box); }
    else { back.className = 'mine'; back.removeAttribute('style'); back.inert = false; bar2.before(back); stage.classList.remove('own-top'); texts0.append(...texts); view.prepend(...scenes); box.remove(); }
  };
  const fit = () => {
    const own = at > last, was = pile; lay(); if (pile !== was) { const k = clamp(at); at = -1; show(own && pile ? last + 1 : k); if (own && !pile) return fit(), mine(); }
     if (pile) { track.style.height = ''; top0 = pos(0); tipOff(); return sync(); }
    const k = at, held = k >= 0 && !where(); gap = Math.round(innerHeight * .85); track.style.height = stage.offsetHeight + last * gap + 'px'; top0 = Math.round(track.getBoundingClientRect().top + scrollY);
    tipOff(); if (held) jump(pos(k)); sync();
  };
  let script; const load = () => script ??= new Promise((ok) => { const s = document.createElement('script'); s.src = 'assets/space-twin/hero.js'; s.onload = ok; document.head.append(s); });
  new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '900px' }).observe(twin.parentElement);
  new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); pile || play2(); } }, { threshold: .18 }).observe(twin.parentElement);
  document.fonts?.load('600 18px "IBM Plex Sans Thai"', 'ก');
  root.classList.add('deck-on'); deck.classList.add('on'); fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit); addEventListener('load', fit); if (pile && location.hash === '#' + twin.id) mine();
})();
