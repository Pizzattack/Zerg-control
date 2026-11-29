const { S, M } = require('./load.js');
const { makeSim, CFG } = S;

function frontUnit(sim) {
  let best = null, by = -1;
  for (const u of sim.units) if (u.y > by) { by = u.y; best = u; }
  return best;
}
function bestX(sim, list) {
  let bx = sim.squad.x, bs = -1;
  for (const c of list) {
    let sc = 0;
    for (const u of list) if (Math.abs(u.x - c.x) <= CFG.TOL * 1.5) sc += u.y > 300 ? 2 : 1;
    sc += c.y / 400;
    if (sc > bs) { bs = sc; bx = c.x; }
  }
  return bx;
}
function danger(sim) {
  const f = frontUnit(sim);
  if (!f) return null;
  let sumHp = 0, ttb = 99;
  for (const u of sim.units) { sumHp += u.hp; ttb = Math.min(ttb, (sim.BASE - u.y) / u.speed); }
  const dps = 3 * sim.nShooters * 0.7 * sim.dmgMul * sim.rateMul * (sim.weapon.id === 'base' ? 1 : 1.6) * 0.55;
  return { f, ratio: (sumHp / dps) / Math.max(ttb, 0.3) };
}
function defendX(sim) {
  const near = sim.units.filter(u => u.y > sim.TOP + 110);
  return sim.units.length ? bestX(sim, near.length ? near : sim.units) : sim.squad.x;
}

const WFOR = { swarm: 'mortar', runner: 'mg', brute: 'lance', leap: 'mg', brood: 'mortar', clone: 'mortar', mixed: 'mg', titan: 'acid' };
function useStock(sim) {
  if (!sim.waveActive || sim.weapon.id !== 'base') return;
  const want = WFOR[sim.waveActive.kind];
  if (sim.stock[want] > 0) sim.useWeapon(want);
  else for (const id of ['mg', 'mortar', 'lance', 'acid']) if (sim.stock[id] > 0 && sim.stock[id] >= 2) return void sim.useWeapon(id);
}
function useBlasts(sim, d) {
  const shield = sim.units.some(u => sim.objs.some(o => o.kind === 'wall' && Math.abs(o.x - u.x) < o.w / 2 && u.y < o.y));
  if (shield && sim.canBlast('breaker')) sim.fireBlast('breaker');
  if (!d || d.ratio < 0.75) return;
  const lane = Math.floor(sim.squad.x / CFG.LANE_W);
  const inLane = sim.units.filter(u => u.x >= lane * CFG.LANE_W && u.x < (lane + 1) * CFG.LANE_W);
  const brutes = sim.units.some(u => u.type === 'brute' || u.type === 'titan');
  if (brutes && sim.canBlast('lance')) return void sim.fireBlast('lance');
  if (inLane.length >= 5 && sim.canBlast('mortar')) return void sim.fireBlast('mortar');
  if (sim.canBlast('mg')) return void sim.fireBlast('mg');
  if (sim.canBlast('box') && sim.weapon.id === 'base') return void sim.fireBlast('box');
}

// politique : défend quand le danger dépasse tol, sinon casse le mur le plus entamé
function policy(tol, blasts) {
  return function (sim) {
    const d = danger(sim);
    useStock(sim);
    if (blasts) useBlasts(sim, d);
    let walls = sim.objs.filter(o => o.kind === 'crate' && !o.heavy); if (!walls.length && !sim.units.length) walls = sim.objs.filter(o => o.kind === 'crate');
    if (d && d.ratio > tol) return defendX(sim);
    // anticipation : on se place dans le couloir annoncé avant l'arrivée de la horde
    if (!sim.waveActive && sim.waveIdx < CFG.WAVES - 1 && sim.nextWaveAt - sim.t < 2.2) return S.laneX(sim.plan[sim.waveIdx + 1].lane);
    if (walls.length) {
      walls.sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp);
      return walls[0].x;
    }
    return defendX(sim);
  };
}
const defender = () => defendX;

function run(botFn, night, seed, every, meta) {
  const sim = makeSim({ night, seed, meta });
  let acc = 0; const dt = 1 / 30;
  while (!sim.over && sim.t < 600) {
    acc += dt;
    if (acc >= every) { acc = 0; sim.setTarget(botFn(sim)); }
    sim.step(dt);
    sim.fx.length = 0;
  }
  return sim;
}

const VARIANTS = [];
for (const tol of [0.4, 0.7, 1.0, 1.5]) for (const every of [0.15, 0.3]) VARIANTS.push({ tol, every });

function bestRun(night, seed, meta, blasts) {
  let best = null;
  for (const v of VARIANTS) {
    const sim = run(policy(v.tol, blasts), night, seed, v.every, meta);
    const r = { win: sim.over === 'win', leaks: sim.leaks, waves: sim.wavesCleared, hp: sim.baseHp, v, sim };
    if (!best || (r.win && !best.win) || (r.win === best.win && r.leaks < best.leaks)) best = r;
    if (best.win && best.leaks === 0) break;
  }
  return best;
}

module.exports = { run, policy, defender, bestRun, VARIANTS, M, S, CFG, defendX };

if (require.main === module) {
  for (const k of ['ENEMY_K','WALL_K','CRATE_K','EXO_K','N_COUNT','N_HP']) if (process.env[k]) CFG[k] = +process.env[k];
  const N = +(process.env.N || 30);
  const nights = (process.argv[2] || '1,2,3,5').split(',').map(Number);
  const metaLv = process.env.META ? JSON.parse(process.env.META) : null;
  const save = M.freshSave();
  if (metaLv) Object.assign(save.lv, metaLv);
  const meta = M.toMeta(save);
  for (const n of nights) {
    let flawless = 0, win = 0, leaksTot = 0, d1 = 0, d2 = 0, gw = 0;
    for (let s = 1; s <= N; s++) {
      const seed = s * 101 + n;
      const b = bestRun(n, seed, meta, false);
      if (b.win) win++;
      if (b.win && b.leaks === 0) flawless++;
      leaksTot += b.leaks;
      const a = run(defender(), n, seed, 0.3, meta); if (a.over === 'win') d1++;
      const g = run(() => { const o = a; return 0; }, n, seed, 99, meta); // inerte
    }
    console.log(`nuit ${String(n).padStart(3)} | meilleur bot : victoire ${Math.round(win / N * 100)}% , SANS DÉGÂT ${Math.round(flawless / N * 100)}% , fuites moy ${(leaksTot / N).toFixed(1)} | défense pure : ${Math.round(d1 / N * 100)}%`);
  }
}
