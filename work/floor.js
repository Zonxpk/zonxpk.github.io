// Data and rules for the floor plan demo. No page code here, so floor.test.js can run it alone.
(function (root) {
  const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  // Day 0 is 4 Aug 2026.
  const date = (d) => { const x = new Date(Date.UTC(2026, 7, 4 + d)); return `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]}${x.getUTCFullYear() === 2026 ? '' : ' ' + x.getUTCFullYear()}`; };
  const U = (id, name, use, area, rent, sales, ends, shape, x, y, since) => ({ id, name, use, area, rent, sales, ends, shape, x, y, since });
  const UNITS = [
    U('AN-01', 'Fresh hall', 'Supermarket', 620, 248000, 9860, 940, 'M18 14h140v144H18z', 88, 82),
    U('B2-01', 'Wellpoint', 'Pharmacy', 96, 76800, 7420, 402, 'M158 14h66v144h-66z', 191, 82),
    U('B2-02', 'Leaf tea', 'Drinks', 84, 71400, 6980, 34, 'M224 14h58v144h-58z', 253, 82),
    U('B2-03', 'Phone bay', 'Electronics', 90, 67500, 4310, 515, 'M282 14h62v144h-62z', 313, 82),
    U('B2-04', 'Sweet room', 'Desserts', 96, 81600, 9540, 233, 'M344 14h66v144h-66z', 377, 82),
    U('B2-05', 'Signal shop', 'Telecoms', 180, 126000, 6650, 611, 'M410 14h52l80 80v64H410z', 470, 108),
    U('B2-06', 'Paper books', 'Books', 44, 30800, 3920, 288, 'M18 196h78v66H18z', 57, 229),
    U('B2-07', 'Morning coffee', 'Cafe', 42, 38500, 9420, 239, 'M96 196h76v66H96z', 134, 229),
    U('B2-08', '', 'Shop', 42, 36000, 0, null, 'M172 196h76v66h-76z', 210, 229, '30 Jun'),
    U('B2-09', 'Pixel shop', 'Games', 40, 32000, 5240, 58, 'M296 196h72v72h-72z', 332, 232),
    U('B2-10', 'Quick parcel', 'Services', 38, 26600, 3150, 455, 'M296 268h72v68h-72z', 332, 302),
    U('B2-11', 'Cone house', 'Desserts', 50, 42500, 7110, 176, 'M368 196h90v72h-90z', 413, 232),
    U('B2-12', 'Ring donut', 'Desserts', 46, 39100, 6320, 82, 'M458 196h84v72h-84z', 500, 232),
    U('FH-01', 'Food hall', '12 vendors', 380, 190000, 7880, 700, 'M18 262h230v144H18z', 133, 312),
    U('AN-02', 'Lift fitness', 'Gym', 480, 168000, 2480, 1290, 'M368 268h174v138H368z', 455, 337),
    U('K-01', 'Key and watch', 'Kiosk', 9, 14500, 10150, 145, 'M206 163h26v28h-26z', 219, 177),
    U('K-02', '', 'Kiosk', 9, 15000, 0, null, 'M396 163h26v28h-26z', 409, 177, '12 May'),
  ];
  const E = (from, days, title, sure = true) => ({ from, days, title, sure });
  // Places that can be booked for events. They are not leased, so they stay out of the occupancy figures.
  const SPACES = [
    { id: 'EV-1', name: 'Market walk', area: 18, rate: 2700, shape: 'M62 164h128v26H62z', x: 126, y: 177, events: [E(-1, 5, 'Card sign-up desk'), E(8, 1, 'Blood donation day', false)] },
    { id: 'EV-2', name: 'Atrium', area: 60, rate: 9000, shape: 'M250 200h44v92h-44z', x: 272, y: 246, events: [E(3, 5, 'Regional craft fair'), E(9, 3, 'Phone launch', false)] },
    { id: 'EV-3', name: 'Entrance', area: 24, rate: 3600, shape: 'M250 316h44v84h-44z', x: 272, y: 358, events: [E(2, 4, 'Plant market')] },
    { id: 'EV-4', name: 'Stage', area: 30, rate: 4000, shape: 'M84 344h98v48H84z', x: 133, y: 368, events: [E(4, 2, 'Kids cooking class')] },
  ];
  const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
  const lease = (u) => (u.ends == null ? 'vacant' : u.ends <= 90 ? 'ending' : 'leased');
  const leased = UNITS.filter((u) => u.ends != null), of = (k) => UNITS.filter((u) => lease(u) === k);
  const area = sum(UNITS, (u) => u.area), occupied = sum(leased, (u) => u.area);
  const totals = { area, occupied, share: occupied / area, rent: sum(leased, (u) => u.rent), vacant: of('vacant'), ending: of('ending'), average: sum(leased, (u) => u.sales * u.area) / occupied };
  const perSqm = (u) => Math.round(u.rent / u.area);
  const span = (e) => (e.days > 1 ? `${date(e.from)} to ${date(e.from + e.days - 1)}` : date(e.from));
  const busy = (sp, d) => sp.events.find((e) => d >= e.from && d < e.from + e.days);
  const nextFree = (sp) => { let d = 0; while (busy(sp, d)) d += 1; return d; };
  const find = (id) => UNITS.find((u) => u.id === id) || SPACES.find((s) => s.id === id);
  const api = { UNITS, SPACES, totals, date, lease, perSqm, span, busy, nextFree, find };
  if (typeof module !== 'undefined') module.exports = api; else root.Floor = api;
})(this);
