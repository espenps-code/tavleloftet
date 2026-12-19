/* =========================================================================
   MATTESLØYFA – bygger klasseversjonen
   -------------------------------------------------------------------------
   Kjør fra mappa nettsted/mattesloyfa:

       node bygg-klasse.js

   Lager (og overskriver) disse filene ut fra familieversjonen index.html:
     • klasse.html          – elevsiden (samme oppgaver, men klasselaget i klasse.js)
     • klasse-data.js       – ferdigheter og tankefeil som oversikt.html trenger
     • ../js/maal-mattesloyfa.js – målfila som rapport.html leser

   Familieversjonen (index.html) blir ikke endret. Endrer du oppgavene der,
   kjører du bare dette skriptet på nytt.
   Rediger IKKE klasse.html for hånd: endringer går tapt neste gang.
   Klassens egen logikk ligger i klasse.js, lærersiden i oversikt.html.
   ========================================================================= */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const her = __dirname;
const kilde = fs.readFileSync(path.join(her, 'index.html'), 'utf8');

function bytt(tekst, fra, til, navn) {
  const n = tekst.split(fra).length - 1;
  if (n !== 1) throw new Error(`Fant «${navn}» ${n} ganger i index.html (skal være 1). Har familieversjonen endret seg?`);
  return tekst.replace(fra, () => til);
}

/* ---------- 1. hent hovedskriptet og les ut ferdighetene ---------- */
const START = '<script>\n// ---------- små hjelpere ----------';
const s0 = kilde.indexOf(START);
if (s0 < 0) throw new Error('Fant ikke starten på hovedskriptet i index.html');
const s1 = kilde.indexOf('</script>', s0);
const skript = kilde.slice(s0 + '<script>'.length, s1);

const ut = {};
vm.runInNewContext(skript + `
;__ut.ferd = FERD.map(f => ({ id: f.id, navn: f.navn, trinn: parseInt(f.trinn, 10), pre: f.pre, niv: nivaaer(f.id),
  omr: omr(f.id), verden: verden(f.id).navn, farge: verden(f.id).farge, krevende: !!f.krevende }));
__ut.feil = FEIL; __ut.niv = NIV;`, { __ut: ut, console, Math, Date, JSON, location: { search: '' } });
if (!ut.ferd || ut.ferd.length < 50) throw new Error('Fikk ikke lest ferdighetene');

/* ---------- 2. klasse-data.js ---------- */
fs.writeFileSync(path.join(her, 'klasse-data.js'),
  '/* GENERERT av bygg-klasse.js – ikke rediger. Ferdigheter og tankefeil fra Mattesløyfa. */\n' +
  'window.MSK_DATA = ' + JSON.stringify({ laget: new Date().toISOString().slice(0, 10), ferd: ut.ferd, feil: ut.feil, niv: ut.niv }) + ';\n');

/* ---------- 3. målfila til rapport.html ---------- */
const trinn = [...new Set(ut.ferd.map(f => f.trinn))].sort((a, b) => a - b);
const grupper = trinn.map(t => ({
  id: 't' + t, navn: t + '. trinn', ikon: '🎀', skjulTom: t < 5,
  maal: ut.ferd.filter(f => f.trinn === t).map(f => ({ id: f.id, navn: f.navn }))
}));
fs.writeFileSync(path.join(her, '..', 'js', 'maal-mattesloyfa.js'),
`/* =========================================================================
   MÅLFIL – Mattesløyfa for klassen (mattesloyfa/klasse.html)
   GENERERT av mattesloyfa/bygg-klasse.js – ikke rediger for hånd.
   -------------------------------------------------------------------------
   Ett mål per ferdighet i løypa (mål-ID = ferdighetens ID, f.eks. C3).
   Mattesløyfa avgjør selv når en ferdighet er mestret (alle nivåene i trappa),
   og sier fra med TLFramgang.merkNaadd. Standardregelen er derfor satt så
   høyt at den ikke slår inn før appen: 15 oppgaver og 13 riktige av de 15 siste.
   Grupper for 1.–4. trinn vises bare når eleven har jobbet der.
   ========================================================================= */
(window.TL_MAAL = window.TL_MAAL || {}).mattesloyfa = {
  navn: 'Mattesløyfa',
  nokkel: 'msk-framgang-v1',              // må starte med verdenens prefiks («msk-»)
  standard: { oppgaver: 15, andel: 0.85, dager: 2 },
  grupper: ${JSON.stringify(grupper, null, 1).replace(/\n\s*/g, ' ')}
};
`);

/* ---------- 4. klasse.html ---------- */
let side = kilde;
side = bytt(side, '<title>Mattesløyfa</title>',
`<title>Mattesløyfa · klassen</title>
<!-- GENERERT av bygg-klasse.js fra index.html – ikke rediger. Klassens kode ligger i klasse.js. -->
<script src="../js/tavleloftet-firebase.js"></script>
<script src="../js/tavleloftet-elev.js" data-verden="mattesloyfa"></script>
<script src="../js/maal-mattesloyfa.js"></script>
<script src="../js/tavleloftet-framgang.js" data-verden="mattesloyfa"></script>`, 'tittelen');
side = side.replace(/<div class="demobanner"[^]*?<\/div>\n/, m => { if (!m) throw 0; return ''; });
if (side.includes('class="demobanner" role')) throw new Error('Fikk ikke fjernet prøvebanneret');
side = bytt(side, '  hent();visning=startVisning();tegn();', '  /* klassesiden startes av klasse.js */', 'oppstarten');
side = bytt(side, '</script>\n</body>', '</script>\n<script src="klasse-data.js"></script>\n<script src="klasse.js"></script>\n</body>', 'slutten av siden');
fs.writeFileSync(path.join(her, 'klasse.html'), side);

console.log(`Ferdig: ${ut.ferd.length} ferdigheter, ${Object.keys(ut.feil).length} tankefeil med forklaring.`);
console.log('Skrev klasse.html, klasse-data.js og ../js/maal-mattesloyfa.js');
