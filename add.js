// add.js · iki1uc / .u.f.o. · Go to file · t / T
// Nur JS. HTML bleibt klein (max 27KB). JS darf so gross sein wie es will.
// Diese Datei macht nur eins: e.lement.e.tom.b.ench.js laden und laufen lassen.
const m = require('./e.lement.e.tom.b.ench.js');

console.log('RECHT:', m.RECHT);
console.log('MINIMAL:', m.MINIMAL, 'DOPPELT:', m.DOPPELT);

const p = m.benchStart(3,9);              // Pyramide
console.log('PYRAMIDE:', p);

const w = m.benchLvl2(3);                 // Wuerfel
console.log('WUERFEL:', w);

const c = m.benchLvl3(3,9,true,true);     // Cylinder + Spiel + bench.en
console.log('CYLINDER:', c);

const r21 = m.benchRecht(21);             // 21% minimal
console.log('21%:', r21);

const r42 = m.benchRecht(42,true,true);   // 42% Spiel + bench.en
console.log('42%:', r42);

module.exports = { p, w, c, r21, r42 };
