#!/usr/bin/env node
// Test rapide (CI) : cohérence des langues, des fichiers référencés, du manifest et de la simulation (sans rendu).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const { S, M, I } = require('./load.js');
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.error('ECHEC :', msg); } else console.log('ok     :', msg); };

// 1. langues : mêmes clés en fr et en
const fr = Object.keys(I.LANGS.fr), en = Object.keys(I.LANGS.en);
const missEn = fr.filter(k => !(k in I.LANGS.en)), missFr = en.filter(k => !(k in I.LANGS.fr));
ok(!missEn.length, 'clés fr présentes en en' + (missEn.length ? ' (manque : ' + missEn.slice(0, 8).join(', ') + ')' : ''));
ok(!missFr.length, 'clés en présentes en fr' + (missFr.length ? ' (manque : ' + missFr.slice(0, 8).join(', ') + ')' : ''));

// 2. images : toutes les clés de LIST existent
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const list = JSON.parse(html.match(/var LIST = (\[[^\]]*\]);/)[1]);
const missing = list.filter(k => !fs.existsSync(path.join(ROOT, 'assets', k + '.webp')));
ok(!missing.length, list.length + ' images référencées existent' + (missing.length ? ' (manque : ' + missing.slice(0, 5).join(', ') + ')' : ''));

// 3. PWA
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
ok(man.icons.every(i => fs.existsSync(path.join(ROOT, i.src))), 'icônes du manifest présentes');
ok(fs.existsSync(path.join(ROOT, 'sw.js')) && fs.existsSync(path.join(ROOT, 'version.json')), 'sw.js et version.json générés (python3 tools/make_pwa.py)');

// 4. simulation : quelques nuits avec une politique triviale ne doivent ni planter ni boucler
for (const night of [1, 5, 12, 30]) {
  let err = null, t = 0, sim;
  try {
    sim = S.makeSim({ night, seed: night * 7919 + 13, meta: M.toMeta(M.freshSave()) });
    while (!sim.over && t < 400) { sim.setTarget(120 + 80 * Math.sin(t / 3)); sim.step(1 / 30); sim.fx.length = 0; t += 1 / 30; }
  } catch (e) { err = e; }
  ok(!err && sim && (sim.over || t >= 400), 'nuit ' + night + ' simulée sans erreur' + (err ? ' : ' + err.message : ''));
}
if (fails) { console.error('\n' + fails + ' échec(s)'); process.exit(1); }
console.log('\ntout est bon');
