const assert = require('node:assert'), I = require('./identity.js');
const run = (s, ...steps) => steps.reduce((t, [type, d]) => I.next(t, type, d), s), as = (user) => ['user', { user }];
const s = I.start(), of = (t, id) => I.get(t, id);

I.CASES.forEach((c) => assert.equal(c.idno[0], '0', 'no number can belong to a citizen'));
assert.equal(I.checkDigit('1-2345-67890-12'), 1);
assert.equal(I.mask('0-2011-04417-09-1'), '0-2011-•••••-09-1');
s.cases.forEach((c) => { if (['open', 'second'].includes(c.state)) assert.ok(I.failed(c).length, `${c.id} has a reason to be here`); if (c.by === 'Automatic') assert.equal(I.failed(c).length, 0); });

const yes = { id: 'KY-0185', plan: 'approve', reason: 'Old photo, same person' };
assert.equal(I.next(s, 'decide', { ...yes, reason: '' }), s);
assert.equal(I.next(s, 'decide', { ...yes, reason: 'Different person' }), s, 'the reason must belong to the decision');
assert.equal(run(s, as('dara'), ['decide', yes]).cases, s.cases);
const asked = I.next(s, 'decide', yes);
assert.equal(of(asked, yes.id).state, 'second');
assert.equal(I.next(asked, 'confirm', yes), asked);
assert.equal(of(run(asked, as('anan'), ['confirm', yes]), yes.id).state, 'done');
assert.equal(of(run(asked, as('anan'), ['return', yes]), yes.id).state, 'open');
const own = run(s, as('anan'), ['decide', yes]);
assert.equal(I.next(own, 'confirm', yes), own, 'a senior cannot confirm their own approval');
assert.equal(of(I.next(s, 'decide', { id: 'KY-0196', plan: 'reject', reason: 'Not a live person' }), 'KY-0196').state, 'done');

const seen = I.next(s, 'reveal', { id: 'KY-0185' });
assert.equal(seen.history.at(-1).what, 'opened the full ID number');
assert.equal(I.next(seen, 'reveal', { id: 'KY-0185' }), seen);

// A customer's check either passes by itself or lands in the queue.
assert.equal(I.next(s, 'submit', { problem: 'none' }).cases.at(-1).by, 'Automatic');
['sharp', 'expiry', 'face', 'live'].forEach((p) => { const c = I.next(s, 'submit', { problem: p }).cases.at(-1); assert.deepEqual([c.state, I.failed(c).map((f) => f.key)], ['open', [p]]); });

// A new pass mark needs Compliance, and never changes a case that is already here.
const want = ['propose', { mark: '90', why: 'Fewer mistakes' }];
assert.equal(I.next(s, ...want), s);
const prop = run(s, as('anan'), want);
assert.equal(I.next(prop, 'okmark', { value: 'yes' }), prop);
const set = run(prop, as('dara'), ['okmark', { value: 'yes' }]);
assert.equal(set.mark, 90); assert.equal(of(set, 'KY-0191').mark, 85);
assert.equal(I.next(set, 'submit', { problem: 'none' }).cases.at(-1).mark, 90);
assert.ok(I.effect(90).person > I.effect(80).person);
console.log('identity rules pass');
