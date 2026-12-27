const assert = require('node:assert'), M = require('./mall.js');
const run = (s, ...steps) => steps.reduce((t, [type, d]) => M.next(t, type, d), s), as = (user) => ['user', { user }];
const total = (s) => M.totals(s).reduce((a, r) => [a[0] + r.got, a[1] + r.occ], [0, 0]);
const s = M.start();

// The rules, not a list of names, decide which branches need a person.
assert.equal(M.BRANCHES.length, 2016);
assert.equal(new Set(M.BRANCHES.map((b) => b.name)).size, 2016);
assert.equal(M.BRANCHES.filter((b) => M.problem(b, b.sent)).length, 6);
Object.entries(M.REGIONS).forEach(([r, v]) => assert.equal(M.BRANCHES.filter((b) => b.region === r).length, v[0]));
const home = M.info(M.HOME);
assert.deepEqual([home.june[0], home.fix, home.units], [M.area, M.let, M.UNITS.length], 'the floor plan and the monthly figures agree');

// A correction needs a valid figure, a reason and a second person.
const fix = { id: M.HOME, value: '2295', reason: 'Lease register' };
assert.equal(M.next(s, 'correct', { ...fix, reason: ' ' }), s);
assert.equal(M.next(s, 'correct', { ...fix, value: '9999' }), s);
assert.equal(M.next(s, 'correct', { ...fix, value: '' }), s);
assert.equal(run(s, as('krit'), ['correct', fix]).reports.find((r) => r.id === M.HOME).state, 'open');
const asked = M.next(s, 'correct', fix);
assert.deepEqual(total(asked), total(s), 'waiting changes stay out of the total');
assert.equal(M.next(asked, 'approve', { id: M.HOME }), asked, 'the person who asked cannot approve');
const ok = run(asked, as('krit'), ['approve', { id: M.HOME }]);
assert.deepEqual(total(ok), [total(s)[0] + 1, total(s)[1] + 2295]);
assert.deepEqual(run(asked, as('krit'), ['refuse', { id: M.HOME }]).reports.find((r) => r.id === M.HOME).data, home.sent);

// Publishing waits for every branch, then fixes the figures.
assert.equal(run(s, as('krit'), ['publish']).published, false);
const all = run(s, ...s.reports.map((r) => ['sendback', { id: r.id }]), ['day'], as('krit'), ['publish']);
assert.equal(total(all)[0], 2016); assert.equal(all.published, true);

// Reminders on day 3 and 4, the manager on day 5, and a call starts the count again.
const lead = (t, id) => t.leads.find((l) => l.id === id), sent = (t, id) => t.line.filter((x) => x.lead === id).length;
const d1 = M.next(s, 'day');
assert.equal(lead(d1, 'L-2094').quiet, M.REMIND); assert.equal(sent(d1, 'L-2094'), 1);
assert.ok(M.late(lead(d1, 'L-2077'))); assert.ok(d1.history.some((h) => h.who === 'Bot' && h.ref === 'L-2077'));
assert.equal(run(d1, as('ploy'), ['call', { id: 'L-2077', note: 'x' }]).leads, d1.leads, 'only the owner or a manager');
assert.equal(lead(run(d1, as('krit'), ['call', { id: 'L-2077', note: 'Coming on Friday' }]), 'L-2077').quiet, 0);
const own = run(s, as('krit'), ['assign', { id: 'L-2103', value: 'Ploy' }], as('ploy'), ['view', { id: 'L-2103', unit: 'K-02', on: '3', time: '10:00' }]);
assert.equal(lead(own, 'L-2103').unit, 'K-02'); assert.equal(lead(M.next(own, 'day'), 'L-2103').quiet, 0);
assert.equal(lead(run(s, as('ploy'), ['view', { id: 'L-2098', unit: 'AN-02', on: '3', time: '10:00' }]), 'L-2098').stage, 'Contacted', 'the unit must fit');
assert.equal(lead(run(s, as('ploy'), ['view', { id: 'L-2098', unit: 'B2-08', on: '2', time: '14:00' }]), 'L-2098').stage, 'Contacted', 'one viewing per unit and time');

// Two events never hold the same space on the same day.
const book = (t, id) => t.bookings.find((b) => b.id === id);
assert.equal(book(run(s, as('krit'), ['okbook', { id: 'E-126' }]), 'E-126').state, 'requested');
assert.equal(book(run(s, as('ploy'), ['move', { id: 'E-126', value: 'West concourse' }], as('krit'), ['okbook', { id: 'E-126' }]), 'E-126').state, 'confirmed');
const ask = { space: 'Main atrium', from: '5', days: '1', title: 'Show', org: 'Band' };
assert.equal(run(s, as('ploy'), ['request', ask]).bookings.length, s.bookings.length);
const mine = run(s, as('krit'), ['request', { ...ask, from: '9' }]), id = mine.bookings.at(-1).id;
assert.equal(book(M.next(mine, 'okbook', { id }), id).state, 'requested', 'nobody confirms their own request');

const fixer = run(s, as('ploy'));
assert.equal(M.next(s, 'fix', { id: 'V-311', item: '1', note: 'New lamps' }), s, 'not the HQ analyst');
assert.equal(M.next(fixer, 'fix', { id: 'V-311', item: '1', note: '' }), fixer);
assert.equal(M.next(fixer, 'fix', { id: 'V-311', item: '1', note: 'New lamps' }).visits[0].bad[1].fixed, 'New lamps');
console.log('mall rules pass');
