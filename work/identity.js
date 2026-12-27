// Rules for the Identity checks demo. No page code here, so identity.test.js can run it alone.
(function (root) {
  const PEOPLE = { mali: { name: 'Mali', role: 'Reviewer' }, anan: { name: 'Anan', role: 'Senior reviewer' }, dara: { name: 'Dara', role: 'Compliance' } };
  const CLIENTS = ['Example Bank', 'Example Loans'], SHARP = 70, MARK = 85;
  const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  // The real check-digit rule for Thai ID numbers. Every number here starts with 0, so none can belong to a citizen.
  const checkDigit = (n) => { const d = n.replace(/\D/g, '').slice(0, 12); return (11 - ([...d].reduce((t, x, i) => t + x * (13 - i), 0) % 11)) % 10; };
  const C = (id, card, client, via, came, face, x = {}) => {
    const { idno = '0-1000-00000-00', digit = true, ...rest } = x, right = checkDigit(idno);
    return { id, card, form: card, client, via, came, due: came + 240, face, mark: MARK, live: true, sharp: 88, expired: false, expiry: '14 May 2031', born: '12 Mar 1991', state: 'open', plan: '', reason: '', maker: '', by: '', ended: 0, seen: [], look: Number(id.slice(-3)), ...rest, right, idno: `${idno}-${digit ? right : (right + 3) % 10}` };
  };
  const CASES = [
    C('KY-0182', 'Pimchanok Rattanakul', 0, 'Phone', 402, 91, { idno: '0-2011-04417-09', digit: false, expiry: '21 Nov 2030', born: '3 Oct 1994' }),
    C('KY-0185', 'Thanawat Chaiyo', 0, 'Phone', 431, 78, { idno: '0-4490-22308-31', expiry: '3 Feb 2029', born: '18 Jan 1988' }),
    C('KY-0186', 'Apinya Wongchai', 1, 'Web', 446, 94, { idno: '0-3208-71150-77', expired: true, expiry: '30 Jun 2026', born: '27 Jul 1979' }),
    C('KY-0191', 'Narin Suksay', 0, 'Phone', 497, 89, { idno: '0-1035-60924-42', form: 'Narin Suksai', born: '9 Dec 1996' }),
    C('KY-0193', 'Kanyarat Boonmee', 1, 'Web', 512, 87, { idno: '0-7506-31882-18', sharp: 52, expiry: '8 Aug 2028', born: '15 Apr 1985' }),
    C('KY-0196', 'Somchai Jaidee', 1, 'Phone', 528, 71, { idno: '0-9099-10477-05', live: false, expiry: '19 Sep 2027', born: '2 Feb 1972' }),
    C('KY-0198', 'Rattana Phong', 0, 'Web', 541, 82, { idno: '0-5201-88013-64', expiry: '11 Jan 2030', born: '30 Aug 1990' }),
    C('KY-0179', 'Wipada Srisuk', 0, 'Phone', 371, 80, { idno: '0-6104-55290-11', state: 'second', plan: 'approve', reason: 'Old photo, same person', maker: 'Mali', expiry: '6 Jun 2027', born: '21 May 1983' }),
    C('KY-0176', 'Decha Thongdee', 1, 'Web', 352, 90, { idno: '0-8302-40071-23', state: 'retake', plan: 'retake', reason: 'Photo is unclear', by: 'Mali', ended: 561, sharp: 41, born: '7 Nov 1969' }),
    C('KY-0194', 'Orawan Kaew', 0, 'Phone', 519, 97, { idno: '0-1503-72216-90', state: 'done', plan: 'approve', reason: 'Every check passed', by: 'Automatic', ended: 519, born: '16 Jun 1999' }),
    C('KY-0190', 'Prasit Wongsa', 1, 'Phone', 488, 93, { idno: '0-3306-19954-08', state: 'done', plan: 'approve', reason: 'Every check passed', by: 'Automatic', ended: 488, born: '4 Sep 1981' }),
    C('KY-0171', 'Malee Intha', 1, 'Web', 321, 58, { idno: '0-4107-66038-52', state: 'done', plan: 'reject', reason: 'Different person', by: 'Mali', ended: 548, born: '25 Dec 1987' }),
    C('KY-0168', 'Chai Boonsong', 0, 'Phone', 302, 92, { idno: '0-2208-93107-36', digit: false, state: 'done', plan: 'reject', reason: 'Card cannot be trusted', by: 'Anan', ended: 533, born: '13 Mar 1975' }),
  ];
  const checks = (c) => [
    { key: 'sharp', label: 'Card photo is clear', ok: c.sharp >= SHARP, value: `${c.sharp}, needs ${SHARP}` },
    { key: 'digit', label: 'ID number is valid', ok: Number(c.idno.slice(-1)) === c.right, value: Number(c.idno.slice(-1)) === c.right ? 'Last digit agrees' : `Ends in ${c.idno.slice(-1)}, should be ${c.right}` },
    { key: 'expiry', label: 'Card is in date', ok: !c.expired, value: `${c.expired ? 'Ended' : 'Until'} ${c.expiry}` },
    { key: 'name', label: 'Name matches the form', ok: c.form === c.card, value: c.form === c.card ? 'Same' : `Form says ${c.form}` },
    { key: 'live', label: 'A live person', ok: c.live, value: c.live ? 'Turned and blinked' : 'Did not blink when asked' },
    { key: 'face', label: 'Selfie matches the card', ok: c.face >= c.mark, value: `${c.face}, needs ${c.mark}` },
  ];
  const failed = (c) => checks(c).filter((x) => !x.ok);
  const SHORT = { sharp: 'Unclear photo', digit: 'Invalid ID number', expiry: 'Card out of date', name: 'Name differs', live: 'Not a live person', face: 'Face does not match' };
  const REASONS = {
    approve: ['Checked against a second document', 'Old photo, same person', 'Spelling differs, same person'],
    retake: ['Photo is unclear', 'Card is out of date', 'Details do not match'],
    reject: ['Card cannot be trusted', 'Different person', 'Not a live person'],
  };
  const PLAN = { approve: 'Approve', retake: 'Ask for new photos', reject: 'Reject' };
  const mask = (n) => n.replace(/^(.-....-).....(-..-.)$/, '$1•••••$2');

  // The last 240 selfie scores. The rules page uses them to show what a new pass mark would do.
  const SAMPLE = (() => { let x = 85; const r = () => (x = (x * 48271) % 2147483647) / 2147483647; return Array.from({ length: 240 }, () => { const same = r() > .07, s = same ? 97 - Math.pow(r(), 2.2) * 26 : 42 + r() * 36; return { score: Math.round(s), same, client: r() < .62 ? 0 : 1, wait: 6 + Math.round(r() * r() * 95) }; }); })();
  const effect = (mark) => ({ pass: SAMPLE.filter((s) => s.score >= mark).length, person: SAMPLE.filter((s) => s.score < mark).length, wrong: SAMPLE.filter((s) => s.score >= mark && !s.same).length });

  const log = (s, who, what, ref) => ({ ...s, now: s.now + 3, history: [...s.history, { at: clock(s.now), who, what, ref: ref || '', id: s.history.length }] });
  const start = () => {
    let s = { user: 'mali', now: 605, mark: MARK, change: null, cases: CASES, history: [] };
    [[533, 'Anan', 'rejected. Reason: card cannot be trusted', 'KY-0168'], [548, 'Mali', 'rejected. Reason: different person', 'KY-0171'], [561, 'Mali', 'asked for new photos. Reason: photo is unclear', 'KY-0176'], [574, 'Mali', 'asked to approve. Reason: old photo, same person', 'KY-0179']].forEach(([m, w, t, r]) => { s = { ...log({ ...s, now: m }, w, t, r), now: 605 }; });
    return s;
  };
  const get = (s, id) => s.cases.find((c) => c.id === id);
  const queue = (s) => s.cases.filter((c) => (s.user === 'anan' ? ['open', 'second'] : ['open']).includes(c.state)).sort((a, b) => a.due - b.due);
  const may = (s, type, c) => {
    const u = s.user, me = PEOPLE[u].name;
    if (['decide', 'reveal'].includes(type)) return u === 'dara' ? 'Compliance can read cases but not decide them.' : '';
    if (['confirm', 'return'].includes(type)) return u !== 'anan' ? 'Sign in as Anan to do this.' : c && c.maker === me ? 'You made this decision, so someone else confirms it.' : '';
    if (type === 'propose' || type === 'drop') return u === 'anan' ? '' : 'Sign in as Anan to ask for a new pass mark.';
    if (type === 'okmark') return u === 'dara' ? '' : 'Sign in as Dara to approve a pass mark.';
    return '';
  };
  const PROBLEMS = { none: 'No problem', sharp: 'Blurry card photo', expiry: 'Card is out of date', face: 'Someone else’s selfie', live: 'A printed photo, not a person' };
  const next = (s, type, d = {}) => {
    if (type === 'user') return PEOPLE[d.user] ? { ...s, user: d.user } : s;
    const me = PEOPLE[s.user].name, c = get(s, d.id), set = (p) => ({ ...s, cases: s.cases.map((x) => (x.id === d.id ? { ...x, ...p } : x)) });
    if (type === 'submit') {
      if (!PROBLEMS[d.problem]) return s;
      const id = `KY-0${200 + s.cases.length - CASES.length}`;
      let x = { ...C(id, 'Sample Customer', 0, d.via === 'Web' ? 'Web' : 'Phone', s.now, d.problem === 'face' ? 61 : 95, { idno: '0-1234-50000-10', sharp: d.problem === 'sharp' ? 48 : 90, expired: d.problem === 'expiry', expiry: d.problem === 'expiry' ? '1 Mar 2026' : '9 Sep 2032', live: d.problem !== 'live' }), mark: s.mark };
      if (!failed(x).length) x = { ...x, state: 'done', plan: 'approve', reason: 'Every check passed', by: 'Automatic', ended: s.now };
      return log({ ...s, cases: [...s.cases, x], last: id }, 'System', x.state === 'done' ? 'approved. Every check passed' : `sent to review. ${failed(x).map((f) => SHORT[f.key]).join(', ')}`, id);
    }
    if (may(s, type, c)) return s;
    if (c) {
      if (type === 'reveal' && !c.seen.includes(me)) return log(set({ seen: [...c.seen, me] }), me, 'opened the full ID number', c.id);
      // Approving past a failed check always needs a second person.
      if (type === 'decide' && c.state === 'open' && REASONS[d.plan] && REASONS[d.plan].includes(d.reason)) {
        const second = d.plan === 'approve' && failed(c).length > 0, p = { plan: d.plan, reason: d.reason, note: String(d.note || '').trim(), maker: me };
        return log(set(second ? { ...p, state: 'second' } : { ...p, state: d.plan === 'retake' ? 'retake' : 'done', by: me, ended: s.now }), me, `${second ? 'asked to approve' : { approve: 'approved', reject: 'rejected', retake: 'asked for new photos' }[d.plan]}. Reason: ${d.reason.toLowerCase()}`, c.id);
      }
      if (type === 'confirm' && c.state === 'second') return log(set({ state: 'done', by: me, ended: s.now }), me, `confirmed ${c.maker}’s approval`, c.id);
      if (type === 'return' && c.state === 'second') return log(set({ state: 'open', plan: '', reason: '', maker: '' }), me, `returned the case to ${c.maker}`, c.id);
    }
    if (type === 'propose' && !s.change && Number.isInteger(+d.mark) && +d.mark >= 70 && +d.mark <= 95 && +d.mark !== s.mark && String(d.why || '').trim()) return log({ ...s, change: { mark: +d.mark, by: me, why: d.why.trim() } }, me, `asked to move the selfie pass mark from ${s.mark} to ${d.mark}`);
    if (type === 'drop' && s.change) return log({ ...s, change: null }, me, 'withdrew the pass mark request');
    if (type === 'okmark' && s.change) return d.value === 'yes' ? log({ ...s, mark: s.change.mark, change: null }, me, `approved the selfie pass mark at ${s.change.mark}`) : log({ ...s, change: null }, me, 'refused the new pass mark');
    return s;
  };
  const api = { PEOPLE, CLIENTS, SHARP, MARK, REASONS, PLAN, SHORT, PROBLEMS, SAMPLE, CASES, checkDigit, checks, failed, effect, clock, mask, start, next, may, get, queue };
  if (typeof module !== 'undefined') module.exports = api; else root.Identity = api;
})(this);
