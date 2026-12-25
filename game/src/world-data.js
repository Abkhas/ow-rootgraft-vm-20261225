// ROOTGRAFT world tables: five Mother Trees, eighteen named clearings,
// harvest contracts and priced routes generated from the clearing graph.
const MOTHER_TREES = [
  { name: 'Mother Ash', x: 0.50, dist: '1.2 km', crown: 'dome', claimed: false },
  { name: 'Split Crown', x: 0.16, dist: '640 m', crown: 'split', claimed: false },
  { name: 'Bell Hollow', x: 0.84, dist: '880 m', crown: 'bell', claimed: false },
  { name: 'Old Comb', x: 0.33, dist: '1.6 km', crown: 'comb', claimed: true },
  { name: 'Lantern Root', x: 0.68, dist: '2.1 km', crown: 'lantern', claimed: true },
];
const CLEARINGS = [
  'Ash Gate', 'Split Crown', 'Bell Hollow', 'Old Comb', 'Lantern Root',
  'Fern Market', 'Seed Hollow', 'Crane Ford', 'Moss Stair', 'Amber Yard',
  'Root Chapel', 'Vine Landing', 'Crate Hollow', 'Dusk Lookout',
  'Pruner Camp', 'Harvest Queue', 'Graft Scar', 'Far Bank',
].map((name, i) => ({ name, x: (i * 37 % 90 + 5) / 100, y: (i * 53 % 80 + 10) / 100 }));
// 54 contracts = ordered pairs of the first nine clearings, generated.
const CONTRACTS = [];
for (let a = 0; a < 9; a++) for (let b = 0; b < 9; b++)
  if (a !== b && CONTRACTS.length < 54)
    CONTRACTS.push({ from: CLEARINGS[a].name, to: CLEARINGS[b].name, crates: 2 + (a * b) % 7 });
// 162 priced routes = every directed clearing pair priced by graph distance.
const ROUTES = [];
for (let a = 0; a < 18; a++) for (let b = 0; b < 18; b++) {
  if (a === b || ROUTES.length >= 162) continue;
  const d = Math.hypot(CLEARINGS[a].x - CLEARINGS[b].x, CLEARINGS[a].y - CLEARINGS[b].y);
  ROUTES.push({ from: a, to: b, minutes: Math.max(2, Math.round(d * 42)), seed: Math.round(d * 30) });
}
const FORKS = [
  { n: 1, label: 'GRAFT', minutes: 6, loss: '-18 seed', color: '#f2a81d' },
  { n: 2, label: 'VINE', minutes: 4, loss: '-6 crates', color: '#e2483d' },
  { n: 3, label: 'ROOT-ROAD', minutes: 11, loss: 'tree claimed', color: '#2e9e5b' },
];
const STATE = {
  treesFree: 3, treesTotal: 5, contractsDone: 17, contractsTotal: CONTRACTS.length,
  grafts: 9, cratesLost: 6, seed: 64, day: 2, dusk: '19:00',
  rivalGapKm: 0.4, cartsAtRisk: 14, routesTotal: ROUTES.length,
  clearingsTotal: CLEARINGS.length, valleyKm2: 6.8,
};
