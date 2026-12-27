// Rules for the Mall Ops demo. No page code here, so mall.test.js can run it alone.
(function (root) {
  const PEOPLE = { nida: { name: 'Nida', role: 'HQ analyst' }, krit: { name: 'Krit', role: 'Regional manager' }, ploy: { name: 'Ploy', role: 'Leasing executive' } };
  const HOME = 'BR-0412';
  const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), WEEK = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ');
  const date = (d, long) => { const x = new Date(Date.UTC(2026, 7, 4 + d)); return `${long ? WEEK[x.getUTCDay()] + ' ' : ''}${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]}`; };

  // Riverside Walk, level 2. Its unit areas are the source for the branch's own monthly figures.
  const U = (id, name, use, area, rent, sales, ends, shape, x, y) => ({ id, name, use, area, rent, sales, ends, shape, x, y });
  const UNITS = [
    U('AN-01', 'Fresh hall', 'Supermarket', 620, 248000, 9860, 940, 'M18 14h140v144H18z', 88, 82),
    U('B2-01', 'Wellpoint', 'Pharmacy', 96, 76800, 7420, 402, 'M158 14h66v144h-66z', 191, 82),
    U('B2-02', 'Leaf tea', 'Drinks', 84, 71400, 6980, 34, 'M224 14h58v144h-58z', 253, 82),
    U('B2-03', 'Phone bay', 'Electronics', 90, 67500, 4310, 515, 'M282 14h62v144h-62z', 313, 82),
    U('B2-04', 'Sweet room', 'Desserts', 96, 81600, 9540, 233, 'M344 14h66v144h-66z', 377, 82),
    U('B2-05', 'Signal shop', 'Telecoms', 180, 126000, 6650, 611, 'M410 14h52l80 80v64H410z', 470, 108),
    U('B2-06', 'Paper books', 'Books', 44, 30800, 3920, 288, 'M18 196h78v66H18z', 57, 229),
    U('B2-07', 'Morning coffee', 'Cafe', 42, 38500, 9420, 239, 'M96 196h76v66H96z', 134, 229),
    U('B2-08', '', '', 42, 36000, 0, null, 'M172 196h76v66h-76z', 210, 229),
    U('B2-09', 'Pixel shop', 'Games', 40, 32000, 5240, 58, 'M296 196h72v72h-72z', 332, 232),
    U('B2-10', 'Quick parcel', 'Services', 38, 26600, 3150, 455, 'M296 268h72v68h-72z', 332, 302),
    U('B2-11', 'Cone house', 'Desserts', 50, 42500, 7110, 176, 'M368 196h90v72h-90z', 413, 232),
    U('B2-12', 'Ring donut', 'Desserts', 46, 39100, 6320, 82, 'M458 196h84v72h-84z', 500, 232),
    U('FH-01', 'Food hall', '12 vendors', 380, 190000, 7880, 700, 'M18 262h230v144H18z', 133, 334),
    U('AN-02', 'Lift fitness', 'Gym', 480, 168000, 2480, 1290, 'M368 268h174v138H368z', 455, 337),
    U('K-01', 'Key and watch', 'Kiosk', 9, 14500, 10150, 145, 'M206 163h26v28h-26z', 219, 177),
    U('K-02', '', 'Kiosk', 9, 15000, 0, null, 'M396 163h26v28h-26z', 409, 177),
  ];
  const SINCE = { 'B2-08': '30 Jun', 'K-02': '12 May' };
  const vacant = (u) => u.ends == null;
  const unit = (id) => UNITS.find((u) => u.id === id);
  const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
  const area = sum(UNITS, (u) => u.area), let_ = sum(UNITS.filter((u) => !vacant(u)), (u) => u.area);

  // Every branch sends four figures a month: leasable sqm, occupied sqm, units leased, units vacant.
  const FIELDS = ['Leasable sqm', 'Occupied sqm', 'Units leased', 'Units vacant'];
  const REGIONS = {
    Bangkok: [137, .93, ['Bangkok']], Central: [584, .902, ['Nonthaburi', 'Pathum Thani', 'Ayutthaya', 'Saraburi', 'Nakhon Pathom', 'Ratchaburi']], North: [279, .883, ['Chiang Mai', 'Chiang Rai', 'Lampang', 'Phitsanulok']],
    Northeast: [469, .871, ['Khon Kaen', 'Nakhon Ratchasima', 'Udon Thani', 'Ubon Ratchathani', 'Roi Et']], East: [334, .917, ['Chonburi', 'Rayong', 'Chanthaburi', 'Trat']], South: [213, .886, ['Phuket', 'Songkhla', 'Surat Thani', 'Krabi']],
  };
  const SPECIAL = {
    'BR-0412': { name: 'Riverside Walk', region: 'Bangkok', place: 'Bangkok', june: [area, let_ + 42, 16, 1], sent: [area, 2925, 15, 2], bad: 1, fix: let_, hint: 'Two digits look swapped. The lease register adds up to 2,295 sqm.' },
    'BR-1840': { name: 'Palm Junction', region: 'South', place: 'Phuket', june: [2760, 2455, 41, 4], sent: [2760, 248, 41, 4], bad: 1, fix: 2480, hint: 'The unit count did not change, so the last digit is probably missing.' },
    'BR-0655': { name: 'Station Yard', region: 'Central', place: 'Ayutthaya', june: [2310, 2040, 38, 4], sent: [2310, 2052, 38, 6], bad: 3, fix: 4, hint: '38 leased plus 6 vacant is 44. The register has 42 units.' },
    'BR-0977': { name: 'Hillside Plaza', region: 'North', place: 'Lampang', june: [1540, 1322, 29, 3], sent: [1540, 1322, 29, 3], reply: [1540, 1368, 30, 2], hint: 'The June file was probably sent again. Only the branch can correct this.' },
    'BR-1203': { name: 'Lotus Pond Court', region: 'Northeast', place: 'Roi Et', june: [1890, 1610, 33, 5], sent: null, reply: [1890, 1655, 34, 4], hint: 'The template was opened on 31 Jul but never sent.' },
    'BR-1588': { name: 'Harbour Lane', region: 'East', place: 'Rayong', june: [1420, 1304, 27, 2], sent: null, reply: [1420, 1291, 26, 3], hint: 'The branch manager changed in July.' },
  };
  const A = 'Amber Autumn Bamboo Banyan Beacon Birch Bridge Canal Cedar Central Clover Coral Corner Cotton Crescent Crown Dawn East Elm Emerald Fern Garden Golden Grand Green Indigo Island Ivory Jade Jasmine Lakeside Maple Market Meadow Mill North Orchid Pearl Pine River Rose Silver South Sunrise Teak Temple Valley West'.split(' ');
  const B = 'Arcade Avenue Bazaar Block Centre Circle Close Commons Corner Court Crossing Depot Drive Exchange Field Gallery Gate Grove Hall Heights House Junction Lane Loft Mall Mews Park Parade Pavilion Place Plaza Point Quarter Rise Row Square Station Terrace Village Walk Wharf Yard'.split(' ');
  const BRANCHES = (() => {
    let seed = 412; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const left = Object.fromEntries(Object.entries(REGIONS).map(([r, v]) => [r, v[0]])); Object.values(SPECIAL).forEach((b) => { left[b.region] -= 1; });
    return Array.from({ length: 2016 }, (_, i) => {
      const id = 'BR-' + String(i + 1).padStart(4, '0');
      if (SPECIAL[id]) return { id, units: SPECIAL[id].june[2] + SPECIAL[id].june[3], ...SPECIAL[id] };
      let at = rnd() * sum(Object.values(left), (x) => x), region = Object.keys(left).find((r) => (at -= left[r]) < 0); left[region] -= 1;
      const [, rate, places] = REGIONS[region], units = 12 + Math.floor(rnd() * 34), sqm = units * (38 + Math.floor(rnd() * 24)), k = (i * 1213) % 2016;
      const month = (r) => { const leased = Math.min(units, Math.round(units * r)); return [sqm, Math.round(sqm * r), leased, units - leased]; };
      const r = Math.min(.985, Math.max(.7, rate + (rnd() - .5) * .16)), june = month(r), sent = month(Math.min(.99, r + (rnd() - .46) * .04));
      if (sent[1] === june[1]) sent[1] -= 6;
      return { id, name: `${A[k % 48]} ${B[Math.floor(k / 48)]}`, region, place: places[Math.floor(rnd() * places.length)], units, june, sent };
    });
  })();
  const info = (id) => BRANCHES.find((b) => b.id === id);
  // The same rules run on every branch. Six fail; the rest never need a person.
  const RULES = [
    ['Report received', (b, d) => !!d, () => 'Nothing sent, due 3 Aug'],
    ['Occupied area fits inside the branch', (b, d) => d[1] <= d[0], () => 'Occupied area is larger than the branch'],
    ['Occupied area moved less than 30% since June', (b, d) => Math.abs(d[1] - b.june[1]) / b.june[1] < .3, (b, d) => `Occupied area ${d[1] < b.june[1] ? 'fell' : 'rose'} ${Math.round(Math.abs(d[1] - b.june[1]) / b.june[1] * 100)}% in a month`],
    ['Leased and vacant units match the register', (b, d) => d[2] + d[3] === b.units, (b, d) => `Units add up to ${d[2] + d[3]}, not ${b.units}`],
    ['Figures differ from June', (b, d) => d.some((v, i) => v !== b.june[i]), () => 'Every figure matches June'],
  ];
  const check = (b, d) => RULES.map(([label, ok, why], i) => (i && !d ? { label, skip: true } : ok(b, d) ? { label, ok: true } : { label, ok: false, why: why(b, d) }));
  const problem = (b, d) => (check(b, d).find((c) => c.ok === false) || {}).why || '';
  const SEEDED = BRANCHES.filter((b) => problem(b, b.sent)).map((b) => b.id);

  const OWNERS = ['Ploy', 'Beam', 'Nok'], REMIND = 3, LIMIT = 5;
  const L = (id, name, wants, min, max, budget, source, owner, quiet, stage, more = {}) => ({ id, name, wants, min, max, budget, source, owner, quiet, stage, ...more });
  const LEADS = [
    L('L-2061', 'Somsak J.', 'Pharmacy', 90, 110, 80000, 'Walk-in', 'Beam', 5, 'Contacted', { erp: 'C-10418' }),
    L('L-2077', 'Siriporn K.', 'Bakery', 35, 50, 40000, 'LINE', 'Beam', 4, 'Contacted'),
    L('L-2085', 'Thida M.', 'Flower shop', 36, 45, 34000, 'Website', 'Nok', 3, 'Contacted'),
    L('L-2094', 'Napat S.', 'Phone repair kiosk', 8, 12, 15000, 'LINE', 'Ploy', 2, 'Contacted', { erp: 'C-10466' }),
    L('L-2098', 'Kittipong T.', 'Plant shop', 38, 48, 36500, 'LINE', 'Ploy', 1, 'Contacted'),
    L('L-2101', 'Waranya P.', 'Dental clinic', 80, 100, 78000, 'Website', '', 0, 'New'),
    L('L-2103', 'Chanida R.', 'Nail bar', 8, 12, 14000, 'LINE', '', 1, 'New'),
    L('L-2069', 'Preecha W.', 'Tutoring room', 40, 60, 38000, 'Referral', 'Nok', 0, 'Viewing booked', { unit: 'B2-08', on: 2, time: '14:00', erp: 'C-10431' }),
    L('L-2058', 'Rungnapa C.', 'Book cafe', 40, 55, 30000, 'Walk-in', 'Ploy', 0, 'Closed', { why: 'Budget too low' }),
  ];
  const WHY = ['Chose another mall', 'Budget too low', 'No space fits', 'Could not reach them'], TIMES = ['10:00', '11:30', '14:00', '16:00'];
  const active = (l) => l.stage === 'New' || l.stage === 'Contacted';
  const late = (l) => active(l) && l.quiet >= LIMIT;
  const signal = (l) => (l.stage === 'Closed' ? ['off', `Closed: ${l.why.toLowerCase()}`] : l.stage === 'Viewing booked' ? ['ok', `Viewing ${date(l.on)}`] : late(l) ? ['bad', `${l.quiet} days quiet, manager told`] : !l.owner ? ['warn', 'Needs an owner'] : l.quiet >= REMIND ? ['warn', `${l.quiet} days quiet, reminded`] : ['ok', l.quiet ? `${l.quiet} day${l.quiet > 1 ? 's' : ''} quiet` : 'Contacted today']);
  const fits = (l) => UNITS.filter((u) => u.area >= l.min && u.area <= l.max && (vacant(u) || u.ends <= 90)).sort((a, b) => (a.ends ?? -1) - (b.ends ?? -1));
  const wanting = (s, u) => (vacant(u) || u.ends <= 90 ? s.leads.filter((l) => l.stage !== 'Closed' && u.area >= l.min && u.area <= l.max) : []);

  const SPACES = [['Main atrium', 60, 9000], ['West concourse', 24, 3600], ['Market walk', 18, 2700], ['Food hall stage', 30, 4000]];
  const E = (id, space, from, days, title, org, by, state) => ({ id, space, from, days, title, org, by, state });
  const BOOKINGS = [
    E('E-118', 'Main atrium', 3, 5, 'Regional craft fair', 'Weavers group', 'Beam', 'confirmed'), E('E-121', 'West concourse', 2, 4, 'Plant market', 'Leaf Friends', 'Ploy', 'confirmed'),
    E('E-115', 'Market walk', -1, 5, 'Card sign-up desk', 'Example Bank', 'Nok', 'confirmed'), E('E-122', 'Food hall stage', 4, 2, 'Kids cooking class', 'Food hall', 'Nok', 'confirmed'),
    E('E-126', 'Main atrium', 6, 3, 'Phone launch', 'Signal shop', 'Ploy', 'requested'), E('E-127', 'Market walk', 8, 1, 'Blood donation day', 'City clinic', 'Beam', 'requested'),
  ];
  const span = (b) => (b.days > 1 ? `${date(b.from)} to ${date(b.from + b.days - 1)}` : date(b.from));
  const clash = (s, b) => s.bookings.find((x) => x.id !== b.id && x.state === 'confirmed' && x.space === b.space && x.from < b.from + b.days && b.from < x.from + x.days);
  const fee = (b) => SPACES.find((x) => x[0] === b.space)[2] * b.days;

  const F = (what, owner, due, fixed = '') => ({ what, owner, due, fixed });
  const CHECKS = ['Entrance and signs', 'Lighting', 'Escalators and lifts', 'Fire exits clear', 'Toilets', 'Vacant units closed off'];
  const VISITS = [
    { id: 'V-311', branch: 'BR-0412', on: -1, by: 'Beam', away: 28, note: 'Asked the branch to recount occupied area. Two units changed hands in July.', bad: { 1: F('Two lamps out above B2-10', 'Facilities', 2), 5: F('B2-08 shutter does not lock', 'Facilities', 1) } },
    { id: 'V-310', branch: 'BR-1840', on: -1, by: 'Nok', away: 41, note: 'New tenant fit-out is on schedule for 12 Aug.', bad: {} },
    { id: 'V-308', branch: 'BR-0655', on: -4, by: 'Beam', away: 19, note: 'Two units were merged in June. The register still counts them apart.', bad: { 2: F('Lift 2 stops short of level 3', 'Lift contractor', -1) } },
    { id: 'V-305', branch: 'BR-0977', on: -5, by: 'Ploy', away: 35, note: 'Quiet weekday. Branch asked for a weekend event.', bad: { 0: F('Car park sign faces the wrong way', 'Branch', -2, 'Turned round and photographed') } },
    { id: 'V-301', branch: 'BR-1588', on: -8, by: 'Nok', away: 640, note: 'Checked in from the car park across the road.', bad: {} },
    { id: 'V-299', branch: 'BR-0118', on: -8, by: 'Beam', away: 52, note: 'Food court tables replaced. Traffic is back to June levels.', bad: {} },
    { id: 'V-296', branch: 'BR-0730', on: -11, by: 'Ploy', away: 12, note: 'Two tenants asked about longer weekend hours.', bad: { 4: F('Level 1 tap leaks', 'Facilities', -4, 'Washer replaced') } },
    { id: 'V-292', branch: 'BR-1402', on: -14, by: 'Nok', away: 77, note: 'Stock boxes were moved off the fire route during the visit.', bad: { 3: F('Boxes in the east stairwell', 'Branch', -13, 'Cleared the same day') } },
  ];
  // What happened before the demo starts.
  const PAST = [
    [-5, '16:20', 'Ploy', 'finished visit V-305', 'Visits', 'V-305'], [-4, '11:05', 'Beam', 'finished visit V-308', 'Visits', 'V-308'], [-4, '13:40', 'Beam', 'called Somsak J.: wants a corner unit, sending the plan', 'Leads', 'L-2061'],
    [-3, '10:15', 'Beam', 'called Siriporn K.: asked for a unit with a drain', 'Leads', 'L-2077'], [-3, '15:32', 'Krit', 'confirmed Regional craft fair', 'Bookings', 'E-118'], [-2, '09:50', 'Nok', 'called Thida M.: comparing two malls', 'Leads', 'L-2085'],
    [-2, '14:18', 'Ploy', 'asked for Main atrium, 10 Aug to 12 Aug', 'Bookings', 'E-126'], [-1, '09:30', 'Nok', 'finished visit V-310', 'Visits', 'V-310'], [-1, '11:46', 'Beam', 'finished visit V-311', 'Visits', 'V-311'], [-1, '14:02', 'Beam', 'asked for Market walk, 12 Aug', 'Bookings', 'E-127'],
    [-1, '16:55', 'Riverside Walk', 'sent the July file', 'Reports', 'BR-0412'], [-1, '17:20', 'Palm Junction', 'sent the July file', 'Reports', 'BR-1840'], [-1, '17:41', 'Station Yard', 'sent the July file', 'Reports', 'BR-0655'], [-1, '17:58', 'Hillside Plaza', 'sent the July file', 'Reports', 'BR-0977'],
  ];

  const clock = (s) => { const m = 552 + (s.history.filter((h) => h.day === s.day).length) * 4; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const log = (s, who, what, area_, ref) => ({ ...s, history: [...s.history, { day: s.day, at: `${date(s.day)} ${clock(s)}`, who, what, area: area_, ref }] });
  const line = (s, to, text, lead, kind = 'bot') => ({ ...s, line: [...s.line, { to, text, lead, kind, at: date(s.day) }] });
  const remind = (s, l) => line(s, l.owner, `${l.name} has heard nothing for ${l.quiet} days. ${LIMIT - l.quiet === 1 ? 'Tomorrow' : `In ${LIMIT - l.quiet} days`} your manager is told.`, l.id);
  const start = (user = 'nida') => {
    let s = { user, day: 0, published: false, history: PAST.map(([d, t, who, what, a, ref]) => ({ day: d, at: `${date(d)} ${t}`, who, what, area: a, ref })), line: [], leads: LEADS, bookings: BOOKINGS, visits: VISITS, reports: SEEDED.map((id) => ({ id, state: 'open', data: info(id).sent, was: null, maker: '', reason: '' })) };
    s = log(s, 'System', `checked ${BRANCHES.length.toLocaleString('en-US')} branches. ${SEEDED.length} need a person.`, 'Reports', '');
    LEADS.forEach((l) => { if (active(l) && l.owner && l.quiet >= REMIND) s = l.quiet >= LIMIT ? line(s, l.owner, `${l.name} has waited ${l.quiet} days. Your manager can see it now.`, l.id) : remind(s, l); });
    return s;
  };
  // A correction that still waits for approval is not in the total.
  const counted = (s, b) => { const r = s.reports.find((x) => x.id === b.id); return !r ? b.sent : r.state === 'done' ? r.data : null; };
  const totals = (s) => Object.keys(REGIONS).map((region) => { const list = BRANCHES.filter((b) => b.region === region), got = list.map((b) => counted(s, b)).filter(Boolean); return { region, all: list.length, got: got.length, sqm: sum(got, (d) => d[0]), occ: sum(got, (d) => d[1]) }; });
  const openReports = (s) => s.reports.filter((r) => r.state !== 'done');
  const pending = (s) => [...s.reports.filter((r) => r.state === 'approval').map((r) => ({ kind: 'Figure', id: r.id, by: r.maker })), ...s.bookings.filter((b) => b.state === 'requested').map((b) => ({ kind: 'Booking', id: b.id, by: b.by }))];
  // One place decides who may do what. The page shows the same answer beside a disabled button.
  const may = (s, type, l) => {
    const u = s.user, me = PEOPLE[u].name;
    if (['correct', 'sendback'].includes(type)) return u === 'nida' ? '' : 'Sign in as Nida to change figures.';
    if (['approve', 'refuse', 'publish', 'okbook', 'nobook', 'assign'].includes(type)) return u === 'krit' ? '' : 'Sign in as Krit to do this.';
    if (['request', 'move'].includes(type)) return u === 'nida' ? 'Sign in as Ploy or Krit to book a space.' : '';
    if (['call', 'view', 'close'].includes(type)) return u === 'krit' || (l && l.owner === me) ? '' : l && !l.owner ? 'Give this lead an owner first.' : `Only ${l ? l.owner : 'the owner'} or Krit can do this.`;
    if (type === 'fix') return u === 'nida' ? 'Sign in as Ploy or Krit to mark this fixed.' : '';
    return '';
  };
  const taken = (s, d) => s.leads.some((l) => l.stage === 'Viewing booked' && l.unit === d.unit && l.on === +d.on && l.time === d.time);
  const next = (s, type, d = {}) => {
    const me = PEOPLE[s.user].name;
    if (type === 'user') return PEOPLE[d.user] ? { ...s, user: d.user } : s;
    if (type === 'day') {
      let t = { ...s, day: s.day + 1, leads: s.leads.map((l) => (active(l) ? { ...l, quiet: l.quiet + 1 } : l)) };
      t = log(t, 'System', 'started a new day', 'System', '');
      t.leads.filter(active).forEach((l) => {
        if (l.quiet === LIMIT) { t = log(t, 'Bot', `told Krit that ${l.name} has waited ${LIMIT} days`, 'Leads', l.id); if (l.owner) t = line(t, l.owner, `${l.name} has waited ${LIMIT} days. Your manager can see it now.`, l.id); }
        else if (l.owner && l.quiet >= REMIND && l.quiet < LIMIT) t = log(remind(t, l), 'Bot', `reminded ${l.owner} about ${l.name}`, 'Leads', l.id);
      });
      t.reports.filter((r) => r.state === 'wait').forEach((r) => {
        const b = info(r.id), data = b.reply || r.data.map((v, i) => (i === b.bad ? b.fix : v));
        t = log({ ...t, reports: t.reports.map((x) => (x.id === r.id ? { ...x, data, state: 'done', reason: 'New file from the branch' } : x)) }, b.name, 'sent a new file. Every rule passed.', 'Reports', b.id);
      });
      return t;
    }
    const lead = s.leads.find((l) => l.id === d.id), rep = s.reports.find((r) => r.id === d.id), book = s.bookings.find((b) => b.id === d.id);
    if (may(s, type, lead)) return s;
    const setR = (p) => ({ ...s, reports: s.reports.map((r) => (r.id === d.id ? { ...r, ...p } : r)) }), setL = (p) => ({ ...s, leads: s.leads.map((l) => (l.id === d.id ? { ...l, ...p } : l)) }), setB = (p) => ({ ...s, bookings: s.bookings.map((b) => (b.id === d.id ? { ...b, ...p } : b)) });
    if (rep && !s.published) {
      const b = info(rep.id);
      if (type === 'correct' && rep.state === 'open' && rep.data && b.bad != null && String(d.reason || '').trim()) {
        const data = rep.data.map((v, i) => (i === b.bad ? Number(d.value) : v));
        if (String(d.value).trim() === '' || !Number.isInteger(Number(d.value)) || Number(d.value) < 0 || problem(b, data)) return s;
        return log(setR({ state: 'approval', was: rep.data, data, maker: me, reason: d.reason.trim() }), me, `changed ${FIELDS[b.bad].toLowerCase()} at ${b.name} from ${rep.data[b.bad].toLocaleString('en-US')} to ${data[b.bad].toLocaleString('en-US')}`, 'Reports', b.id);
      }
      if (type === 'sendback' && rep.state === 'open') return log(setR({ state: 'wait' }), me, `asked ${b.name} for a new file`, 'Reports', b.id);
      if (type === 'approve' && rep.state === 'approval' && rep.maker !== me) return log(setR({ state: 'done' }), me, `approved the change at ${b.name}`, 'Reports', b.id);
      if (type === 'refuse' && rep.state === 'approval' && rep.maker !== me) return log(setR({ state: 'open', data: rep.was, was: null, maker: '', reason: '' }), me, `refused the change at ${b.name}`, 'Reports', b.id);
    }
    if (type === 'publish' && !s.published && !openReports(s).length) return log({ ...s, published: true }, me, 'published the July report', 'Reports', '');
    if (lead) {
      if (type === 'assign' && active(lead) && OWNERS.includes(d.value) && d.value !== lead.owner) return log(line(setL({ owner: d.value, quiet: 0 }), d.value, `${lead.name} is yours now. Wants: ${lead.wants.toLowerCase()}, ${lead.min} to ${lead.max} sqm.`, lead.id), me, `gave ${lead.name} to ${d.value}`, 'Leads', lead.id);
      if (type === 'call' && active(lead) && String(d.note || '').trim()) return log(line(setL({ quiet: 0, stage: 'Contacted' }), lead.owner, 'Saved. Reminders start again from today.', lead.id), me, `called ${lead.name}: ${d.note.trim()}`, 'Leads', lead.id);
      if (type === 'view' && active(lead) && fits(lead).some((u) => u.id === d.unit) && TIMES.includes(d.time) && +d.on > s.day) {
        if (taken(s, d)) return s;
        return log(line(setL({ quiet: 0, stage: 'Viewing booked', unit: d.unit, on: +d.on, time: d.time }), lead.owner, `Viewing saved: ${d.unit}, ${date(+d.on)} at ${d.time}. No more reminders for ${lead.name}.`, lead.id), me, `booked ${lead.name} to see ${d.unit} on ${date(+d.on)}`, 'Leads', lead.id);
      }
      if (type === 'close' && lead.stage !== 'Closed' && WHY.includes(d.why)) return log(setL({ stage: 'Closed', why: d.why, quiet: 0 }), me, `closed ${lead.name}: ${d.why.toLowerCase()}`, 'Leads', lead.id);
    }
    if (type === 'request' && SPACES.some((x) => x[0] === d.space) && String(d.title || '').trim() && String(d.org || '').trim() && +d.days >= 1 && +d.days <= 7 && +d.from >= s.day) {
      const b = { id: `E-${128 + s.bookings.length - BOOKINGS.length}`, space: d.space, from: +d.from, days: +d.days, title: d.title.trim(), org: d.org.trim(), by: me, state: 'requested' };
      return clash(s, b) ? s : log({ ...s, bookings: [...s.bookings, b] }, me, `asked for ${b.space}, ${span(b)}`, 'Bookings', b.id);
    }
    if (book && book.state === 'requested') {
      if (type === 'move' && SPACES.some((x) => x[0] === d.value) && !clash(s, { ...book, space: d.value })) return log(setB({ space: d.value }), me, `moved ${book.title} to ${d.value}`, 'Bookings', book.id);
      if (type === 'okbook' && !clash(s, book) && book.by !== me) return log(setB({ state: 'confirmed' }), me, `confirmed ${book.title}`, 'Bookings', book.id);
      if (type === 'nobook' && book.by !== me) return log(setB({ state: 'declined' }), me, `declined ${book.title}`, 'Bookings', book.id);
    }
    if (type === 'fix' && String(d.note || '').trim()) {
      const v = s.visits.find((x) => x.id === d.id), f = v && v.bad[d.item];
      if (f && !f.fixed) return log({ ...s, visits: s.visits.map((x) => (x === v ? { ...x, bad: { ...x.bad, [d.item]: { ...f, fixed: d.note.trim() } } } : x)) }, me, `marked fixed: ${f.what}`, 'Visits', v.id);
    }
    return s;
  };
  const api = { PEOPLE, HOME, UNITS, SINCE, FIELDS, REGIONS, BRANCHES, OWNERS, SPACES, CHECKS, WHY, TIMES, LIMIT, REMIND, date, unit, vacant, info, check, problem, active, late, signal, fits, wanting, span, clash, fee, start, next, may, taken, totals, counted, openReports, pending, area, let: let_ };
  if (typeof module !== 'undefined') module.exports = api; else root.Mall = api;
})(this);
