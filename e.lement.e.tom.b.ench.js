// DATEI: e.lement.e.tom.b.ench.js · Repo: iki1uc / .u.f.o. · nur JS, kein HTML
// ANOMALIE / UFO · e.lement.e.tom.b.ench.js · ELEMENT ATOM BENCH · nur JS
// iki1uc .u.f.o. · 9=3x3 · 81 · 729 · Zeuger nur · max 27KB
// ANFANG: nur BENCH PYRAMIDE · LVL-AUFSTIEG: BENCH WUERFEL · LVL-AUFSTIEG: CYLINDER
// Erloes + Volumen immer entsprechend der Form.
const FORMEN=["PYRAMIDE","WUERFEL","CYLINDER"];
const BENCH={lvl:1,form:"PYRAMIDE"};
// ELEMENT + ATOM: kleinste Einheit, die sich bewegt
const ELEMENT={name:"ELEMENT",atom:1,bewegung:1,energie:1};
const ATOM={name:"ATOM",element:1,bewegung:1,energie:1,volumen:1};
// BEWEGUNG: )auftrieb()immer()nach()vorne()nie()stehen()bleiben()nie()zurueck()
// ENERGIE: Bewegung * Stufe. VOLUMEN: je nach Form.
function bewegung(lvl){return lvl;} // 1,2,3...
function energie(lvl){return lvl*9;} // 9,18,27...
function volumenPyramide(a,h){return (1/3)*a*a*h;} // Grundflaeche a*a, Hoehe h
function volumenWuerfel(a){return a*a*a;}
function volumenCylinder(r,h){return Math.PI*r*r*h;}
function volumen(form,a,h,r){if(form==="PYRAMIDE")return volumenPyramide(a,h);if(form==="WUERFEL")return volumenWuerfel(a);if(form==="CYLINDER")return volumenCylinder(r||a,h);return 0;}
function erloes(vol,lvl){return vol*lvl*3;} // 3 = PVP / 3er. Volumen * Lvl * 3
// BENCH: Anfang nur Pyramide
function benchStart(a,h){BENCH.lvl=1;BENCH.form="PYRAMIDE";const v=volumen("PYRAMIDE",a,h);return {bench:"BENCH",lvl:1,form:"PYRAMIDE",a,h,bewegung:bewegung(1),energie:energie(1),volumen:v,erloes:erloes(v,1)};}
// LVL-AUFSTIEG 1: Bench Wuerfel
function benchLvl2(a){BENCH.lvl=2;BENCH.form="WUERFEL";const v=volumen("WUERFEL",a,0);return {bench:"BENCH",lvl:2,form:"WUERFEL",a,bewegung:bewegung(2),energie:energie(2),volumen:v,erloes:erloes(v,2)};}
// LVL-AUFSTIEG 2: Cylinder
function benchLvl3(r,h){BENCH.lvl=3;BENCH.form="CYLINDER";const v=volumen("CYLINDER",0,h,r);return {bench:"BENCH",lvl:3,form:"CYLINDER",r,h,bewegung:bewegung(3),energie:energie(3),volumen:v,erloes:erloes(v,3)};}
// BEISPIEL: Anfang a=3,h=9 -> Pyramide. Dann Wuerfel a=3. Dann Cylinder r=3,h=9.
// Pyramide: 1/3*9*9=27 · Wuerfel: 27 · Cylinder: PI*9*9=254.46...
// Erloes: Pyramide 27*1*3=81 · Wuerfel 27*2*3=162 · Cylinder 254.46*3*3=2290.2...
function demo(){const p=benchStart(3,9);const w=benchLvl2(3);const c=benchLvl3(3,9);return {p,w,c,regel:"Anfang nur Pyramide. Lvl+ = Wuerfel. Lvl+ = Cylinder. Erloes+Volumen entsprechend."};}
if(typeof module!=="undefined")module.exports={BENCH,ELEMENT,ATOM,volumen,erloes,benchStart,benchLvl2,benchLvl3,demo};

// NAME: e.lement = ELEMENT gesplittet · e.tom = ATOM gesplittet · b.ench = BENCH gesplittet
// Warum gesplittet? Damit der Name selbst Funktion ist: e. + lement + e. + tom + b. + ench
// = Element Atom Bench, aber als 3 Teile, die man einzeln pruefen kann.
