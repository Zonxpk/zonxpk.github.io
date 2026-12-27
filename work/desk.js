// Shared by the three company demos: a clock, a history that only grows, and safe redraws.
(function (root) {
  const time = (n) => { const m = 9 * 60 + 12 + n * 3; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const log = (s, who, what, id) => ({ ...s, history: [...s.history, { at: time(s.history.length), who, what, id }] });
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lines = (items) => `<ol class="log">${items.map((h) => `<li><time>${h.at}</time><span><b>${esc(h.who)}</b> ${esc(h.what)}</span></li>`).join('')}</ol>`;
  // Redraws replace the markup, so put the keyboard focus back on the same control.
  const draw = (el, html) => {
    const key = el.contains(document.activeElement) && document.activeElement.dataset.key;
    el.innerHTML = html;
    if (key) { const next = el.querySelector(`[data-key="${key}"]:not(:disabled)`) || el.querySelector('[data-fallback]'); if (next) next.focus({ preventScroll: true }); }
  };
  const Desk = { log, esc, lines, draw };
  if (typeof module !== 'undefined') module.exports = Desk; else root.Desk = Desk;
})(this);
