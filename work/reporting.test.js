const assert = require('node:assert').strict, R = require('./reporting.js');
const run = (s, ...steps) => steps.reduce((x, [type, d]) => R.next(x, type, d), s);
const row = (s, id) => s.rows.find((r) => r.id === id), krit = ['user', { user: 'krit' }], id = 'BR-0412';

const fixed = run(R.start(), ['fix', { id }]);
assert.equal(row(run(fixed, ['approve', { id }]), id).state, 'approve', 'an analyst cannot approve');
assert.equal(row(run(R.start(), krit, ['fix', { id }], ['approve', { id }]), id).state, 'approve', 'the approver cannot approve their own change');
assert.equal(row(run(fixed, krit, ['approve', { id }]), id).state, 'clear');
const refused = run(fixed, krit, ['refuse', { id }]);
assert.deepEqual([row(refused, id).data[1], refused.history.length], [1310, 3], 'a refused change is undone but stays in the history');

const total = (s) => R.report(s).reduce((t, r) => t + r.occupied, 0);
assert.equal(total(fixed), total(R.start()), 'a waiting change does not move the total');
assert.equal(total(run(fixed, krit, ['approve', { id }])) - total(fixed), 1130);

const all = R.BRANCHES.reduce((s, b) => run(s, ['ask', { id: b.id }], ['reply', { id: b.id }]), R.start());
assert.equal(R.left(all), 0);
assert.equal(run(all, ['lock']).locked, false, 'an analyst cannot lock');
assert.equal(run(fixed, krit, ['lock']).locked, false, 'open branches block the lock');
const locked = run(all, krit, ['lock']);
assert.equal(locked.locked, true);
assert.equal(Object.values(R.REGIONS).reduce((t, r) => t + r[0], 0), 2016);
R.BRANCHES.filter((b) => b.reply).forEach((b) => assert.equal(b.reply[2] + b.reply[3], b.june[2] + b.june[3], b.id + ' keeps its unit count'));
const map = require('./thailand.js');
Object.entries(R.REGIONS).forEach(([k, [n]]) => assert.equal(map[k].length / 2, n, k + ' has one dot per branch'));
console.log('reporting rules ok');
