(function (root) {
  const REMIND = 3, LIMIT = 5, OWNERS = ['Ploy', 'Beam', 'Nok'];
  const LEADS = [
    { id: 'L-2094', name: 'Napat', want: 'Kiosk near the west door', owner: 'Ploy', quiet: 2 },
    { id: 'L-2077', name: 'Siriporn', want: '60 sqm for a bakery', owner: 'Beam', quiet: 4 },
    { id: 'L-2098', name: 'Kittipong', want: 'Weekend booth, 3 weeks', owner: 'Ploy', quiet: 1 },
    { id: 'L-2101', name: 'Waranya', want: 'Clinic, 90 sqm', owner: '', quiet: 0 },
  ];
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const day = (n) => DAYS[n % 7];
  const late = (l) => !l.booked && l.quiet >= LIMIT;
  // A lead never goes quiet unseen: the bot messages the owner first, then the manager's board lights up.
  const status = (l) => (l.booked ? 'booked' : late(l) ? 'late' : !l.owner ? 'free' : l.quiet >= REMIND ? 'remind' : 'ok');
  const say = (s, to, text, lead, kind = 'bot') => ({ ...s, chat: [...s.chat, { to, text, lead, kind, day: day(s.day) }] });
  const note = (s, who, what, id) => ({ ...s, history: [...s.history, { at: day(s.day).slice(0, 3), who, what, id }] });
  const put = (s, id, patch) => ({ ...s, leads: s.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)) });
  const remind = (s, l) => say(s, l.owner, `${l.name} has heard nothing for ${l.quiet} days. ${LIMIT - l.quiet === 1 ? 'Tomorrow' : `In ${LIMIT - l.quiet} days`} your manager is told.`, l.id);
  const start = () => { const s = { day: 0, pick: 'L-2077', chat: [], history: [], leads: LEADS.map((l) => ({ ...l, booked: false })) }; return s.leads.filter((l) => status(l) === 'remind').reduce(remind, s); };
  const next = (s, type, d = {}) => {
    const l = s.leads.find((x) => x.id === (d.id || s.pick));
    if (type === 'pick') return { ...s, pick: d.id };
    if (type === 'day') {
      let t = { ...s, day: s.day + 1, leads: s.leads.map((x) => (x.booked ? x : { ...x, quiet: x.quiet + 1 })) };
      t.leads.forEach((x) => {
        if (x.booked) return;
        if (x.quiet === LIMIT) { t = note(t, 'Bot', `told the manager about ${x.name}`, x.id); if (x.owner) t = say(t, x.owner, `${x.name} has waited ${LIMIT} days. Your manager can see it now.`, x.id); }
        else if (x.owner && x.quiet >= REMIND && x.quiet < LIMIT) t = note(remind(t, x), 'Bot', `reminded ${x.owner} about ${x.name}`, x.id);
      });
      return t;
    }
    if (l.booked) return s;
    if (type === 'owner' && OWNERS.includes(d.owner) && d.owner !== l.owner) return note(say(put(s, l.id, { owner: d.owner, quiet: 0 }), d.owner, `${l.name} is yours now. They want: ${l.want}.`, l.id), 'Manager', `gave ${l.name} to ${d.owner}`, l.id);
    if (type === 'call' && l.owner) return note(say(put(s, l.id, { quiet: 0 }), l.owner, `Called ${l.name}`, l.id, 'me'), l.owner, `called ${l.name}`, l.id);
    if (type === 'book' && l.owner) return note(say(say(put(s, l.id, { booked: true, quiet: 0 }), l.owner, `Booked a viewing with ${l.name}`, l.id, 'me'), l.owner, `Saved. No more reminders for ${l.name}.`, l.id, 'bot done'), l.owner, `booked a viewing with ${l.name}`, l.id);
    return s;
  };
  const api = { OWNERS, LIMIT, REMIND, start, next, status, day };
  if (typeof module !== 'undefined') module.exports = api; else root.Leads = api;
})(this);
