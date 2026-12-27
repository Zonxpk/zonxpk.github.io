(function (root) {
  const D = typeof require !== 'undefined' ? require('./desk.js') : root.Desk;
  const PEOPLE = { nida: { name: 'Nida', role: 'HQ analyst' }, krit: { name: 'Krit', role: 'Approver' } };
  // Clean branches are already summed per region: [branches, leasable sqm, occupied sqm].
  const REGIONS = { Bangkok: [137, 205500, 190490], Central: [584, 759200, 684800], North: [279, 334800, 295630], Northeast: [469, 562800, 490200], East: [334, 434200, 398160], South: [213, 276900, 245330] };
  const BRANCHES = [
    { id: 'BR-0412', name: 'Riverside Walk', region: 'Bangkok', spot: 60, june: [1180, 1131, 24, 2], sent: [1180, 1310, 24, 2], bad: 1, problem: 'Occupied area is larger than the branch', hint: 'Two digits look swapped: 1,310 should be 1,130.', fix: 1130 },
    { id: 'BR-1840', name: 'Palm Junction', region: 'South', spot: 120, june: [2760, 2480, 41, 4], sent: [2760, 248, 41, 4], bad: 1, problem: 'Occupied area fell 90% in a month', hint: 'The unit count did not change, so a digit is probably missing.', fix: 2480 },
    { id: 'BR-0655', name: 'Station Yard', region: 'Central', spot: 300, june: [2310, 2040, 38, 4], sent: [2310, 2040, 38, 6], bad: 3, problem: 'Units do not add up to 42', hint: '38 leased plus 6 vacant is 44. This branch has 42 units.', fix: 4 },
    { id: 'BR-0977', name: 'Hillside Plaza', region: 'North', spot: 90, june: [1540, 1322, 29, 3], sent: [1540, 1322, 29, 3], bad: -1, problem: 'Every figure matches June', hint: 'The June file was probably sent again. Only the branch can fix this.', reply: [1540, 1368, 30, 2] },
    { id: 'BR-1203', name: 'Lotus Pond Court', region: 'Northeast', spot: 250, june: [1890, 1610, 33, 5], sent: null, bad: -1, problem: 'Nothing sent, 2 days late', hint: 'The template was opened on 29 July but not sent.', reply: [1890, 1655, 34, 4] },
    { id: 'BR-1588', name: 'Harbour Lane', region: 'East', spot: 200, june: [1420, 1304, 27, 2], sent: null, bad: -1, problem: 'Nothing sent, 1 day late', hint: 'The branch manager changed in July.', reply: [1420, 1291, 26, 3] },
  ];
  const FIELDS = ['Leasable sqm', 'Occupied sqm', 'Units leased', 'Units vacant'];
  const start = () => ({ user: 'nida', pick: 'BR-0412', locked: false, history: [{ at: '09:12', who: 'System', what: 'checked 2,014 files. 4 failed a rule and 2 are missing.', id: '' }], rows: BRANCHES.map((b) => ({ id: b.id, state: 'open', data: b.sent, maker: null })) });
  const info = (id) => BRANCHES.find((b) => b.id === id);
  const left = (s) => s.rows.filter((r) => r.state !== 'clear').length;
  const fixed = (b) => b.sent.map((v, i) => (i === b.bad ? b.fix : v));
  const next = (s, type, d = {}) => {
    const who = PEOPLE[s.user], id = d.id || s.pick, b = info(id), row = s.rows.find((r) => r.id === id);
    const set = (patch, what, by = who.name) => D.log({ ...s, rows: s.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)) }, by, `${what} (${id})`, id);
    if (type === 'user') return { ...s, user: d.user };
    if (type === 'pick') return { ...s, pick: d.id };
    if (s.locked) return s;
    if (type === 'fix' && row.state === 'open' && b.fix !== undefined) return set({ state: 'approve', maker: s.user, data: fixed(b) }, `changed ${FIELDS[b.bad].toLowerCase()} from ${b.sent[b.bad].toLocaleString('en')} to ${b.fix.toLocaleString('en')}`);
    if (type === 'ask' && row.state === 'open') return set({ state: 'branch' }, b.sent ? 'sent the file back to the branch' : 'sent a reminder to the branch');
    if (type === 'reply' && row.state === 'branch') return set({ state: 'clear', data: b.reply || fixed(b) }, 'sent a new file. It passed every rule', 'Branch');
    // The person who made a change can never approve it.
    if (type === 'approve' && row.state === 'approve' && s.user === 'krit' && row.maker !== s.user) return set({ state: 'clear' }, 'approved the change');
    if (type === 'refuse' && row.state === 'approve' && s.user === 'krit' && row.maker !== s.user) return set({ state: 'open', maker: null, data: b.sent }, 'refused the change');
    if (type === 'lock' && s.user === 'krit' && left(s) === 0) return D.log({ ...s, locked: true }, who.name, 'locked the July report', '');
    return s;
  };
  // Only cleared branches count, so a wrong file can never move the total.
  const report = (s) => Object.entries(REGIONS).map(([name, [n, leasable, occupied]]) => {
    const mine = BRANCHES.filter((b) => b.region === name), ok = mine.filter((b) => s.rows.find((r) => r.id === b.id).state === 'clear').map((b) => s.rows.find((r) => r.id === b.id).data);
    return { name, branches: n, counted: n - mine.length + ok.length, leasable: ok.reduce((t, r) => t + r[0], leasable), occupied: ok.reduce((t, r) => t + r[1], occupied) };
  });
  const api = { PEOPLE, REGIONS, BRANCHES, FIELDS, start, next, info, left, report };
  if (typeof module !== 'undefined') module.exports = api; else root.Reporting = api;
})(this);
