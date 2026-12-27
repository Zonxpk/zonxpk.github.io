const assert = require('node:assert').strict, S = require('./shop.js');
const run = (s, ...steps) => steps.reduce((x, [type, detail]) => S.next(x, type, detail), s);
const fresh = S.start(), sort = ['sort', { item: 5, category: 'Sauces and pastes' }];

assert.equal(run(fresh, ['publish']).published, false, 'one item still needs a category');
assert.equal(run(fresh, sort, ['price', { value: NaN }], ['publish']).published, false, 'a missing price blocks publishing');
const live = run(fresh, sort, ['publish']);
assert.equal(live.published, true);
assert.equal(run(fresh, ['hold', { now: 0 }]).heldUntil, null, 'nothing to hold before publishing');
assert.equal(run(live, ['store', { index: 2 }]).store, 0, 'an empty store cannot be picked');
assert.equal(run(live, ['store', { index: 1 }], ['qty', { value: 4 }]).store, 0, 'moves to a store with enough stock');
const held = run(live, ['hold', { now: 1000 }]);
assert.equal(held.heldUntil, 1000 + 7200000);
assert.equal(run(held, ['pick']).picked, false, 'staff must finish first');
const done = run(held, ['check', { index: 0 }], ['check', { index: 1 }], ['check', { index: 2 }], ['pick']);
assert.deepEqual([S.total(done), S.points(done), S.toGold(done)], [120, 24, 496]);
assert.equal(S.points(run(fresh, sort, ['price', { value: 99 }])), 19, 'points round down');
assert.equal(S.ITEMS[5].category, '', 'the sample data is never changed');
console.log('shop rules ok');
