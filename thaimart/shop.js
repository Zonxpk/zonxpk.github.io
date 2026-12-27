// The whole demo runs on this one state. No DOM access.
const SHOP = (() => {
  const CATEGORIES = ['Desserts', 'Dried fruit', 'Snacks', 'Sauces and pastes'];
  const ITEMS = [
    { name: 'Pandan layer cake', price: 45, category: 'Desserts', sure: 98 },
    { name: 'Golden egg sweets', price: 60, category: 'Desserts', sure: 97 },
    { name: 'Dried mango', price: 120, category: 'Dried fruit', sure: 96 },
    { name: 'Coconut crisps', price: 55, category: 'Snacks', sure: 94 },
    { name: 'Toddy palm cake', price: 40, category: 'Desserts', sure: 97 },
    { name: 'Chili shrimp paste', price: 95, category: '', sure: 58 },
  ];
  const MANGO = 2, HOLD_MS = 2 * 60 * 60 * 1000;
  const STORES = [
    { name: 'Riverside store', km: 0.4, stock: 12, bin: 'B12' },
    { name: 'Garden Road store', km: 1.2, stock: 3, bin: 'A04' },
    { name: 'Station store', km: 1.8, stock: 0, bin: '' },
  ];
  const CHECKS = ['Take it from the shelf', 'Check the date on the bag', 'Add the pickup tag'];
  const MEMBER = { points: 2480, gold: 3000 };

  const start = () => ({ items: ITEMS.map(i => ({ ...i })), published: false, qty: 1, store: 0, heldUntil: null, checks: CHECKS.map(() => false), picked: false });
  const unsorted = s => s.items.filter(i => !i.category).length;
  const priced = s => s.items.every(i => Number.isInteger(i.price) && i.price >= 1 && i.price <= 9999);
  const ready = s => s.checks.every(Boolean);
  const total = s => s.items[MANGO].price * s.qty;
  const points = s => Math.floor(total(s) * 0.2);
  const toGold = s => Math.max(0, MEMBER.gold - MEMBER.points - (s.picked ? points(s) : 0));
  const canHold = (s, i) => s.published && STORES[i].stock >= s.qty;

  // Every action checks its own rule, so a wrong click changes nothing.
  const ACTIONS = {
    sort: (s, { item, category }) => s.published ? s : { ...s, items: s.items.map((x, i) => i === item ? { ...x, category, checked: true } : x) },
    price: (s, { value }) => s.published ? s : { ...s, items: s.items.map((x, i) => i === MANGO ? { ...x, price: value } : x) },
    publish: s => unsorted(s) || !priced(s) ? s : { ...s, published: true },
    qty: (s, { value }) => {
      if (s.heldUntil || value < 1 || value > 5) return s;
      const next = { ...s, qty: value };
      return STORES[s.store].stock >= value ? next : { ...next, store: STORES.findIndex(x => x.stock >= value) };
    },
    store: (s, { index }) => s.heldUntil || !canHold(s, index) ? s : { ...s, store: index },
    hold: (s, { now }) => s.heldUntil || !canHold(s, s.store) ? s : { ...s, heldUntil: now + HOLD_MS },
    check: (s, { index }) => !s.heldUntil || s.picked ? s : { ...s, checks: s.checks.map((c, i) => i === index ? !c : c) },
    pick: s => ready(s) ? { ...s, picked: true } : s,
    restart: start,
  };
  const next = (s, type, detail = {}) => ACTIONS[type](s, detail);
  return { CATEGORIES, ITEMS, MANGO, STORES, CHECKS, MEMBER, start, next, unsorted, priced, ready, total, points, toGold, canHold };
})();
if (typeof module !== 'undefined') module.exports = SHOP;
