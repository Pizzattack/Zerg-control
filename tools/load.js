// Charge les sections i18n / meta / sim de ../index.html (fichier source unique) pour les outils Node.
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
function section(name) {
  const m = src.match(new RegExp('/\\*#SECTION ' + name + '\\*/([\\s\\S]*?)/\\*#SECTION '));
  if (!m) throw new Error('section ' + name + ' introuvable');
  return m[1];
}
for (const n of ['i18n', 'meta', 'sim']) vm.runInThisContext(section(n), { filename: 'index.html#' + n });
module.exports = { S: globalThis.CreepSim, M: globalThis.CreepMeta, I: globalThis.CreepI18n };
