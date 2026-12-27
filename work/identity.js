(function (root) {
  const D = typeof require !== 'undefined' ? require('./desk.js') : root.Desk;
  const PEOPLE = { mali: { name: 'Mali', role: 'Reviewer' }, anan: { name: 'Anan', role: 'Senior reviewer' } };
  const PASS_FACE = 85;
  const CASES = [
    { id: 'KY-0182', name: 'Pimchanok R.', left: 48, face: 91, live: true, idno: '0-2011-04417-09', digit: false, expiry: '21 Nov 2030', expired: false, form: 'Pimchanok Rattanakul', card: 'Pimchanok Rattanakul' },
    { id: 'KY-0185', name: 'Thanawat C.', left: 65, face: 78, live: true, idno: '0-4490-22308-31', digit: true, expiry: '3 Feb 2029', expired: false, form: 'Thanawat Chaiyo', card: 'Thanawat Chaiyo' },
    { id: 'KY-0186', name: 'Apinya W.', left: 80, face: 94, live: true, idno: '0-3208-71150-77', digit: true, expiry: '30 Jun 2026', expired: true, form: 'Apinya Wongchai', card: 'Apinya Wongchai' },
    { id: 'KY-0191', name: 'Narin S.', left: 131, face: 89, live: true, idno: '0-1035-60924-42', digit: true, expiry: '14 May 2031', expired: false, form: 'Narin Suksai', card: 'Narin Suksay' },
  ];
  // Real check-digit rule, but every number starts with 0 so it cannot be a Thai citizen's.
  const checkDigit = (n) => { const d = n.replace(/\D/g, '').slice(0, 12); return (11 - ([...d].reduce((t, x, i) => t + x * (13 - i), 0) % 11)) % 10; };
  CASES.forEach((c) => { const right = checkDigit(c.idno); c.should = right; c.idno += '-' + (c.digit ? right : (right + 3) % 10); });
  const REASONS = { approve: ['Checked against a second document', 'Old photo, same person', 'Spelling differs, same person'], reject: ['Document cannot be trusted', 'Different person', 'Expired document'], retake: ['Photo is unclear', 'Card is out of date', 'Details do not match'] };
  const WORDS = { approve: 'approve', reject: 'reject', retake: 'ask for new photos' };
  const checks = (c) => [
    { key: 'face', label: c.face >= PASS_FACE ? 'Face matches the card' : 'Face does not match the card', ok: c.face >= PASS_FACE, note: `${c.face} of 100. The pass mark is ${PASS_FACE}.` },
    { key: 'live', label: 'A live person, not a photo', ok: c.live, note: 'Turned left and blinked when asked.' },
    { key: 'digit', label: c.digit ? 'ID number is valid' : 'ID number is not valid', ok: c.digit, note: c.digit ? 'The last digit agrees with the rest.' : `It ends in ${c.idno.slice(-1)}. It should end in ${c.should}.` },
    { key: 'expiry', label: c.expired ? 'Card is out of date' : 'Card is in date', ok: !c.expired, note: `${c.expired ? 'Expired' : 'Valid until'} ${c.expiry}.` },
    { key: 'name', label: c.form === c.card ? 'Name matches the form' : 'Name differs from the form', ok: c.form === c.card, note: c.form === c.card ? c.card : `Form: ${c.form}. Card: ${c.card}.` },
  ];
  const start = () => ({ user: 'mali', pick: 'KY-0182', history: [], rows: CASES.map((c) => ({ id: c.id, state: 'open', plan: null, reason: '', maker: null, seen: [] })) });
  const info = (id) => CASES.find((c) => c.id === id);
  const mask = (n) => n.replace(/^(.-....-).....(-..-.)$/, '$1•••••$2');
  const next = (s, type, d = {}) => {
    const who = PEOPLE[s.user].name, id = d.id || s.pick, row = s.rows.find((r) => r.id === id);
    const set = (patch, what) => D.log({ ...s, rows: s.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)) }, who, what, id);
    if (type === 'user') return { ...s, user: d.user };
    if (type === 'pick') return { ...s, pick: d.id };
    if (type === 'reveal' && !row.seen.includes(s.user)) return set({ seen: [...row.seen, s.user] }, 'opened the full ID number');
    // Every decision needs a reason. Approving past a failed check also needs a senior reviewer.
    if (type === 'decide' && row.state === 'open' && REASONS[d.plan] && REASONS[d.plan].includes(d.reason)) {
      const second = d.plan === 'approve' && checks(info(id)).some((c) => !c.ok);
      return set({ state: second ? 'second' : 'done', plan: d.plan, reason: d.reason, maker: s.user }, `${second ? 'asked to approve' : { approve: 'approved', reject: 'rejected', retake: 'asked for new photos' }[d.plan]}. Reason: ${d.reason}`);
    }
    if (row.state === 'second' && s.user === 'anan' && row.maker !== s.user) {
      if (type === 'confirm') return set({ state: 'done' }, 'confirmed the approval');
      if (type === 'return') return set({ state: 'open', plan: null, reason: '', maker: null }, 'returned the case for another look');
    }
    return s;
  };
  const api = { PASS_FACE, checkDigit, PEOPLE, CASES, REASONS, WORDS, checks, start, next, info, mask };
  if (typeof module !== 'undefined') module.exports = api; else root.Identity = api;
})(this);
