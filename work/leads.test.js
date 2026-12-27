const assert = require('node:assert').strict, L = require('./leads.js');
const run = (s, ...steps) => steps.reduce((x, [type, d]) => L.next(x, type, d), s);
const lead = (s, id) => s.leads.find((l) => l.id === id), id = 'L-2077';

const s0 = L.start();
assert.equal(s0.chat.length, 1, 'only the lead past 3 days has a reminder');
const s1 = run(s0, ['day']);
assert.equal(L.status(lead(s1, id)), 'late', 'day 5 reaches the manager');
assert.equal(L.status(lead(run(s0, ['call', { id }], ['day']), id)), 'ok', 'a call stops the clock');
assert.equal(run(s0, ['day'], ['day']).history.filter((h) => h.id === id && h.who === 'Bot').length, 1, 'the manager is told once, not every day');
const given = run(s1, ['owner', { id, owner: 'Nok' }]);
assert.deepEqual([lead(given, id).owner, lead(given, id).quiet, given.chat.at(-1).to], ['Nok', 0, 'Nok']);
assert.equal(run(s0, ['call', { id: 'L-2101' }]), s0, 'a lead with no owner cannot be called');
const booked = run(s0, ['book', { id }], ...Array(9).fill(['day']));
assert.equal(L.status(lead(booked, id)), 'booked');
assert.equal(booked.chat.filter((m) => m.lead === id && m.text.includes('manager can see')).length, 0, 'a booked lead is never escalated');
assert.equal(L.status(lead(run(s0, ...Array(5).fill(['day'])), 'L-2101')), 'late', 'a lead with no owner is escalated too');
console.log('lead rules ok');
