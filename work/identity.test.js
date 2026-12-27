const assert = require('node:assert').strict, I = require('./identity.js');
const run = (s, ...steps) => steps.reduce((x, [type, d]) => I.next(x, type, d), s);
const row = (s, id) => s.rows.find((r) => r.id === id), id = 'KY-0185', reason = I.REASONS.approve[1];
I.CASES.forEach((c) => assert.equal(I.checks(c).filter((x) => !x.ok).length, 1, c.id + ' has one failed check'));

assert.equal(row(run(I.start(), ['decide', { id, plan: 'approve' }]), id).state, 'open', 'no reason, no decision');
const asked = run(I.start(), ['decide', { id, plan: 'approve', reason }]);
assert.equal(row(asked, id).state, 'second', 'approving past a failed check needs a second person');
assert.equal(row(run(asked, ['confirm', { id }]), id).state, 'second', 'the reviewer cannot confirm it');
assert.equal(row(run(asked, ['user', { user: 'anan' }], ['confirm', { id }]), id).state, 'done');
const own = run(I.start(), ['user', { user: 'anan' }], ['decide', { id, plan: 'approve', reason }], ['confirm', { id }]);
assert.equal(row(own, id).state, 'second', 'a senior reviewer cannot confirm their own approval');
assert.equal(row(run(I.start(), ['decide', { id, plan: 'reject', reason: 'Different person' }]), id).state, 'done');

const seen = run(I.start(), ['reveal', { id }], ['reveal', { id }]);
assert.equal(seen.history.length, 1, 'opening the full number is recorded once per person');
assert.equal(I.mask('1-4490-22308-31-6'), '1-4490-•••••-31-6');
I.CASES.forEach((c) => assert.equal(I.checkDigit(c.idno) === Number(c.idno.slice(-1)), c.digit, c.id + ' check digit'));
I.CASES.forEach((c) => assert.equal(c.idno[0], '0', 'never a real citizen number'));
console.log('identity rules ok');
