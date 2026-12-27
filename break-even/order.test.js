const assert = require('node:assert').strict, { STAGES, FIRST, next } = require('./order.js');
const walk = choice => { const seen = [FIRST]; while (!STAGES[seen.at(-1)].end && seen.length < 20) seen.push(next(seen.at(-1), choice)); return seen; };
assert.deepEqual(walk('call'), ['cook', 'nap', 'wrong', 'lost', 'canal']);
assert.deepEqual(walk('wait'), ['cook', 'nap', 'awake', 'canal']);
assert.equal(next('nap'), 'nap', 'the nap waits for an answer');
assert.ok(STAGES.wrong.eta > STAGES.nap.eta, 'calling makes it worse');
console.log('order rules ok');
