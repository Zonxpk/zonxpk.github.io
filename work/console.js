// Shared by the two internal tools: page addresses, tables, dialogs and safe redraws.
(function (root) {
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const n = (v) => Number(v).toLocaleString('en-US');
  const icons = {
    home: 'M2.5 7 8 2.5 13.5 7v6.5h-4V10h-3v3.5h-4z', plan: 'M2.5 2.5h11v11h-11zM8 2.5v5M2.5 7.5h11M10.5 7.5v6', shop: 'M2.5 6.5h11v7h-11zM2.5 6.5l1-4h9l1 4M6.5 13.5v-4h3v4', cal: 'M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3',
    sheet: 'M3.5 2.5h9v11h-9zM5.5 5.5h5M5.5 8h5M5.5 10.5h3', tick: 'M2.5 8.5 6 12l7.5-8', people: 'M6 7.5a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM1.8 13.5c0-2.6 1.8-4 4.2-4s4.2 1.4 4.2 4M10.5 3.2a2.2 2.2 0 0 1 0 4.2M12 9.8c1.4.5 2.2 1.800 2.200 3.700', pin: 'M8 14s4.500-4 4.500-7.500a4.500 4.500 0 0 0-9 0C3.500 10 8 14 8 14zM8 8a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z', log: 'M8 4.500V8l2.500 1.500M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z',
    phone: 'M4.500 1.500h7v13h-7zM7 12.500h2', rule: 'M2.500 4.500h11M2.500 11.500h11M5.500 2.500v4M10.500 9.500v4', chart: 'M2.500 13.500h11M4.500 11V8M8 11V3.500M11.500 11V6', menu: 'M2.500 4.500h11M2.500 8h11M2.500 11.500h11', card: 'M1.500 3.500h13v9h-13zM4 9.500c0-1.200.8-1.800 1.800-1.800s1.800.6 1.800 1.800M9.500 6.500h3M9.500 9h3',
  };
  const icon = (k) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
  const st = (kind, text) => `<span class="st ${kind}">${esc(text)}</span>`;
  const opts = (list, now) => list.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(now) ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
  const kv = (rows) => `<dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const log = (items) => (items.length ? `<ol class="log">${[...items].reverse().map((h) => `<li><time>${h.at}</time><span><b>${esc(h.who)}</b> ${esc(h.what)}</span></li>`).join('')}</ol>` : '<p class="soft">Nothing recorded yet.</p>');

  const ui = {};
  // cols: { h: heading, v: value used to sort, html: cell, num, m: place on a phone }
  const table = (key, cols, rows, o = {}) => {
    const t = ui[key] || (ui[key] = { sort: o.sort ?? null, up: o.up ?? true, page: 0 });
    let list = rows;
    if (t.sort != null) { const v = cols[t.sort].v; list = [...rows].sort((a, b) => { const x = v(a), y = v(b); return (x < y ? -1 : x > y ? 1 : 0) * (t.up ? 1 : -1); }); }
    const size = o.size || 1e9, pages = Math.max(1, Math.ceil(list.length / size)); t.page = Math.min(t.page, pages - 1);
    const from = t.page * size, shown = list.slice(from, from + size);
    if (!rows.length) return `<p class="empty">${o.empty || 'Nothing matches these filters.'}</p>`;
    return `<table class="data"><caption class="sr">${o.label || ''}</caption><thead><tr>${cols.map((c, i) => `<th scope="col" class="${c.num ? 'num' : ''}${c.m ? '' : ' x'}"${t.sort === i ? ` aria-sort="${t.up ? 'ascending' : 'descending'}"` : ''}>${c.v ? `<button type="button" data-sort="${key}:${i}" data-key="s-${key}-${i}">${c.h}</button>` : c.h}</th>`).join('')}</tr></thead><tbody>${shown.map((r) => `<tr${o.sel && o.sel(r) ? ' aria-selected="true"' : ''}>${cols.map((c, i) => { const cell = c.html ? c.html(r) : esc(c.v(r)); return `<td class="${c.num ? 'num ' : ''}${c.m ? 'm' + c.m : 'x'}"${c.l ? ` data-l="${c.l}"` : ''}>${i === 0 && o.href ? `<a class="row" href="${o.href(r)}" data-key="r-${key}-${esc(o.id ? o.id(r) : r.id)}">${cell}</a>` : cell}</td>`; }).join('')}</tr>`).join('')}</tbody></table>${pages > 1 ? `<div class="pager"><span>${n(from + 1)} to ${n(from + shown.length)} of ${n(rows.length)}</span><button class="btn" type="button" data-page="${key}:-1" data-key="pb-${key}"${t.page ? '' : ' disabled'}>Previous</button><button class="btn" type="button" data-page="${key}:1" data-key="pn-${key}"${t.page < pages - 1 ? '' : ' disabled'}>Next</button></div>` : ''}`;
  };

  const run = (app) => {
    const el = document.getElementById('app'), toast = document.getElementById('toast');
    let state = app.start(), timer, last = '';
    let clicked = false;
    const kept = {};
    const say = (t) => { toast.textContent = t; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 3200); };
    const route = () => (location.hash.slice(2) || app.home).split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    const draw = () => {
      const a = document.activeElement, key = el.contains(a) && a.dataset.key, caret = key && a.selectionStart != null && a.type !== 'number' ? a.selectionStart : null;
      const path = route(), here = path.join('/'), was = last.split('/')[0], small = innerWidth <= 900;
      if (last) kept[last] = [...el.querySelectorAll('[data-scroll]')].map((x) => [x.dataset.scroll, x.scrollTop, x.scrollLeft]).concat([['page', scrollY, 0]]);
      // Choosing another row keeps the list where it was. The Back button returns to the same place.
      const scroll = here === last ? kept[last] : was === path[0] && el.querySelector('.split') ? kept[last].filter(([k]) => k !== 'pane') : clicked ? [] : kept[here] || [];
      const back2 = !clicked && kept[here]; clicked = false;
      const page = (app.pages[path[0]] || app.pages[app.home])(state, path.slice(1));
      document.title = `${page.title} · ${app.name}`;
      const nav = app.nav(state).map((g) => (typeof g === 'string' ? `<p class="grp">${g}</p>` : `<a href="#/${g[0]}" data-key="nav-${g[0]}"${path[0] === g[0] ? ' aria-current="page"' : ''}>${icon(g[2])}${g[1]}${g[3] ? `<span class="n">${g[3]}</span>` : ''}</a>`)).join('');
      const q = (ui.q || '').trim().toLowerCase(), hits = q ? app.search(state, q).slice(0, 7) : [];
      el.innerHTML = `<nav class="side${ui.menu ? ' open' : ''}" aria-label="${app.name}" data-scroll="side"><div class="brand">${icon(app.icon)}${app.name}</div>${nav}<div class="end"><p class="small soft" style="padding:0 8px 6px">Rebuilt with invented data</p><button type="button" data-dlg="about" data-key="about">About this demo</button><a href="../index.html">Back to portfolio</a></div></nav>
      <header class="top"><button class="btn menu" type="button" data-menu data-key="menu" aria-expanded="${!!ui.menu}" aria-label="Menu">${icon('menu')}</button><div class="crumb">${(page.crumb || []).map(([t, h]) => `<a href="#/${h}">${t}</a><i>/</i>`).join('')}<b>${esc(page.title)}</b></div>
      <div class="find" role="search"><input type="search" data-ui="q" data-key="q" placeholder="${app.find}" aria-label="${app.find}" value="${esc(ui.q || '')}" autocomplete="off">${q ? `<ul>${hits.length ? hits.map(([t, s, h], i) => `<li><a href="#/${h}" data-key="hit-${i}"><span>${esc(t)}</span><span class="soft">${esc(s)}</span></a></li>`).join('') : '<li><p>No match.</p></li>'}</ul>` : ''}</div>
      ${app.tools ? app.tools(state) : ''}<label class="who"><span class="soft small">Signed in as </span><select data-user data-key="user" aria-label="Signed in as">${opts(Object.entries(app.people).map(([k, p]) => [k, `${p.name}, ${p.role}`]), state.user)}</select></label></header>
      <main class="main${page.fix ? ' fix' : ''}" data-scroll="main" id="main" tabindex="-1">${page.html}<p class="made">Rebuilt with invented data. Not a real company system.</p></main>${ui.dlg ? `<dialog aria-labelledby="dt">${app.dialogs[ui.dlg.type](state, ui.dlg)}</dialog>` : ''}`;
      if (here !== last) { if (last) { const m = el.querySelector('#main'); m.focus({ preventScroll: true }); if (small) { const pane = path[1] && was === path[0] && el.querySelector('.split .pane'); scrollTo(0, back2 ? back2[back2.length - 1][1] : pane && page.follow !== false ? pane.getBoundingClientRect().top + scrollY - 52 : 0); } } last = here; }
      scroll.forEach(([k, y, x]) => { const s = el.querySelector(`[data-scroll="${k}"]`); if (s) { s.scrollTop = y; s.scrollLeft = x; } });
      const d = el.querySelector('dialog');
      if (d) { d.showModal(); d.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); d.addEventListener('mousedown', (e) => { if (e.target === d) close(); }); }
      if (key) { const f = el.querySelector(`[data-key="${CSS.escape(key)}"]:not(:disabled)`); if (f && (!d || d.contains(f))) { f.focus({ preventScroll: true }); if (caret != null) try { f.setSelectionRange(caret, caret); } catch { /* not a text box */ } } }
      if (app.after) app.after(el, state, path);
    };
    let back = null;
    const close = () => { ui.dlg = null; draw(); const f = back && el.querySelector(`[data-key="${CSS.escape(back)}"]:not(:disabled)`); if (f) f.focus({ preventScroll: true }); };
    const send = (type, d) => { const before = state; state = app.next(state, type, d); draw(); if (state !== before && state.history.length > before.history.length) { const h = state.history[state.history.length - 1]; say(`${h.who} ${h.what}`); } return state !== before; };
    el.addEventListener('click', (e) => {
      const t = e.target.closest('button,a'); if (!t) return;
      const d = t.dataset;
      if (t.tagName === 'A') { clicked = t.getAttribute('href') !== location.hash; if (d.set) { const i = d.set.indexOf('='); ui[d.set.slice(0, i)] = d.set.slice(i + 1); Object.values(ui).forEach((v) => { if (v && v.page) v.page = 0; }); } ui.q = ''; ui.menu = false; if (t.getAttribute('href') === location.hash) draw(); return; }
      if ('menu' in d) { ui.menu = !ui.menu; draw(); }
      else if (d.sort) { const [k, i] = d.sort.split(':'); const s = ui[k]; if (s.sort === +i) s.up = !s.up; else { s.sort = +i; s.up = true; } draw(); }
      else if (d.page) { const [k, i] = d.page.split(':'); ui[k].page += +i; draw(); const p = el.querySelector('[data-scroll=list]') || el.querySelector('#main'); p.scrollTop = 0; if (innerWidth <= 900) scrollTo(0, 0); }
      else if (d.set) { const i = d.set.indexOf('='); ui[d.set.slice(0, i)] = d.set.slice(i + 1); draw(); }
      else if (d.dlg) { back = d.key; ui.menu = false; ui.dlg = { ...d, type: d.dlg }; draw(); }
      else if ('close' in d) close();
      else if ('reset' in d) { state = { ...app.start(), user: state.user }; Object.keys(ui).forEach((k) => delete ui[k]); close(); say('Demo set back to the start'); }
      else if (d.act) { const done = send(d.act, d); if (done && d.then) location.hash = d.then; }
    });
    const typed = (e) => {
      const t = e.target;
      if ('user' in t.dataset) return send('user', { user: t.value });
      if (t.dataset.act && t.tagName === 'SELECT') return e.type === 'change' && t.value ? send(t.dataset.act, { ...t.dataset, value: t.value }) : 0;
      if (t.dataset.ui) { ui[t.dataset.ui] = t.type === 'checkbox' ? t.checked : t.value; Object.values(ui).forEach((v) => { if (v && v.page) v.page = 0; }); draw(); }
      if (t.dataset.dui) { ui.dlg[t.dataset.dui] = t.value; draw(); }
    };
    el.addEventListener('input', (e) => { if (e.target.tagName !== 'SELECT' && !('user' in e.target.dataset)) typed(e); });
    el.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') typed(e); });
    el.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target, d = { ...f.dataset, ...Object.fromEntries(new FormData(f)) }; const was = ui.dlg; ui.dlg = null; if (!send(f.dataset.form, d) && was) { ui.dlg = was; draw(); } });
    addEventListener('hashchange', () => { ui.dlg = null; ui.menu = false; ui.q = ''; draw(); });
    addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const q = el.querySelector('[data-key=q]'); if (q && q.offsetParent) { e.preventDefault(); q.focus(); } } if (e.key === 'Escape' && !ui.dlg && (ui.q || ui.menu)) { ui.q = ''; ui.menu = false; draw(); } });
    draw();
  };
  root.Console = { esc, n, icon, st, opts, kv, log, table, ui, run };
})(this);
