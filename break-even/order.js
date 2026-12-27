// One order, from hope to canal. No DOM access.
const ORDER = (() => {
  const STAGES = {
    cook:   { eta: 14, line: 'Your noodles are on the bike.', road: 'toNap', next: 'nap' },
    nap:    { eta: 45, line: 'The rider is asleep outside a shop.', label: 'nap', choices: { call: 'wrong', wait: 'awake' } },
    wrong:  { eta: 87, line: 'You woke the rider. Now they are going the wrong way.', road: 'wrongWay', label: 'wrong', next: 'lost' },
    lost:   { eta: 87, line: 'The rider says it is a shortcut.', road: 'toCanal', next: 'canal' },
    awake:  { eta: 1, line: 'Awake, rested and one minute away.', road: 'straight', next: 'canal' },
    canal:  { eta: null, line: 'Splash. Your noodles are in the canal. Sorry for the inconvenience.', label: 'canal', end: true },
  };
  const next = (stage, choice) => { const s = STAGES[stage]; return s.choices ? s.choices[choice] ?? stage : s.next ?? stage; };
  return { STAGES, FIRST: 'cook', next };
})();
if (typeof module !== 'undefined') module.exports = ORDER;
