const B = require('./bots2.js');
const { M, S, CFG } = B;
for (const k of ['ENEMY_K', 'WALL_K', 'CRATE_K', 'EXO_K', 'N_COUNT', 'N_HP']) if (process.env[k]) CFG[k] = +process.env[k];

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const K = +(process.env.COST_K || 1);
for (const id of M.NODE_ORDER) M.NODES[id].base *= K;
for (const id of M.BLAST_ORDER) M.BLASTS[id].cost *= K;
const PRIORITY = ['start', 'dmg', 'hp', 'dur'];
function pickCard(save, cards) {
  // préfère un blast épique, sinon le nœud le plus utile
  let best = null, bs = -1;
  for (const c of cards) {
    let sc = c.kind === 'blast' ? ((save.loadout || []).length < M.MAX_BLASTS ? 50 : 0) : (4 - PRIORITY.indexOf(c.id)) * 4 * c.n;
    if (sc > bs) { bs = sc; best = c; }
  }
  return best;
}
function spend(save) {
  for (;;) {
    let opts = [];
    for (const id of M.NODE_ORDER) if (save.lv[id] < M.NODES[id].max) opts.push({ id, kind: 'node', cost: M.nodeCost(id, save.lv[id]) });
    for (const id of M.BLAST_ORDER) if (!save.blasts[id] && (save.loadout || []).length < M.MAX_BLASTS) opts.push({ id, kind: 'blast', cost: M.BLASTS[id].cost });
    opts = opts.filter(o => o.cost <= save.pts).sort((a, b) => a.cost - b.cost);
    if (!opts.length) return;
    const o = opts[0];
    if (o.kind === 'node') M.buyNode(save, o.id); else M.buyBlast(save, o.id);
  }
}

function campaign(seed, maxNight, maxAttempts, quick) {
  const save = M.freshSave(), rnd = mulberry32(seed), log = {};
  let attempts = 0;
  while (save.night <= maxNight && attempts < maxAttempts) {
    const n = save.night, meta = M.toMeta(save);
    attempts++;
    const sd = seed * 1000 + attempts;
    const sim = quick
      ? B.run(B.policy(0.7, true), n, sd, 0.25, meta)
      : null;
    const win = sim.over === 'win', flawless = win && sim.leaks === 0;
    const L = log[n] || (log[n] = { tries: 0, flawless: false });
    L.tries++; if (flawless) L.flawless = true;
    L.lv = JSON.stringify(save.lv); L.sh = sim.maxShooters;
    const tot = Object.values(save.lv).reduce((a, b) => a + b, 0) + Object.keys(save.blasts).length;
    L.tot = tot;
    save.pts += M.earn(n, sim.wavesCleared, win, flawless);
    save.runs++;
    if (win) {
      save.night++; save.wins++;
      const cards = M.rollCards(save, rnd);
      if (cards.length) M.applyCard(save, pickCard(save, cards));
    }
    spend(save);
  }
  return { save, log, attempts };
}

const C = +(process.env.C || 6), MAXN = +(process.env.MAXN || 100);
const marks = [1, 3, 5, 10, 20, 30, 50, 75, 100].filter(x => x <= MAXN);
const results = [];
const t0 = Date.now();
for (let c = 1; c <= C; c++) results.push(campaign(c, MAXN, MAXN * 8, true));
console.log(`campagnes ${C} | temps ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (const m of marks) {
  const tries = results.map(r => r.log[m] ? r.log[m].tries : null).filter(x => x !== null);
  const reached = tries.length;
  const avg = tries.reduce((a, b) => a + b, 0) / Math.max(1, reached);
  const fl = results.filter(r => r.log[m] && r.log[m].flawless).length;
  console.log(`nuit ${String(m).padStart(3)} | atteinte ${reached}/${C} | essais moy ${avg.toFixed(1)} | sans dégât ${fl}/${reached}`);
}
const sv = results.map(r => r.save);
for (const m of [10, 20, 30, 50, 75, 90]) if (m <= MAXN) { const v = results.map(r => r.log[m] ? r.log[m].tot : 0); console.log(`niveaux de l'arbre à la nuit ${m} : ${(v.reduce((a, b) => a + b, 0) / C).toFixed(0)} / 170`); }
console.log('nuit finale par campagne', sv.map(s => s.night).join(','), '| niveaux moyens', ['start', 'dmg', 'hp', 'dur'].map(k => k + '=' + (sv.reduce((a, s) => a + s.lv[k], 0) / C).toFixed(1)).join(' '), '| blasts', (sv.reduce((a, s) => a + Object.keys(s.blasts).length, 0) / C).toFixed(1));
