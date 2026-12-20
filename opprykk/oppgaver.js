/* Egne ikoner (bilder/ikoner laget i Higgsfield, se LES-MEG) */
window.IK = function (n) { return '<img class="ikon" src="ikoner/' + n + '.webp" alt="" aria-hidden="true">'; };
/* =====================================================================
   OPPRYKK – oppgavene (skreddersydd fotballverden)
   ---------------------------------------------------------------------
   Seks stasjoner på treningsfeltet. Hver stasjon har nivåer som eleven
   jobber seg oppover i, så innholdet skal vare fra januar til sommeren.

     🥅 Skuddbanen        Pluss og minus med 2 og 3 sifre (Oppstilling med klosser)
     👟 Pasningsfirkanten Hoderegning: tierovergang, låning, tiere og hundrere
     🧤 Keeperhjørnet     Gangetabellen, én tabell om gangen
     🚧 Kjeglebanen       Begreper: tilsammen, igjen, det dobbelte, halvparten …
     📋 Taktikktavla      Stor og liten bokstav
     📸 Fotoveggen        «Jeg ser»-setninger til et bilde (en voksen godkjenner)

   VARIASJON: treneren setter opp en økt på tre stasjoner før hver kamp
   (se lagPlan). Alltid én norskstasjon og to ulike mattestasjoner, og den
   som er minst brukt i det siste kommer først. Eleven kan trene ekstra
   hvor som helst, men laget blir bare kampklart av økta.

   NIVÅ: neste nivå åpner når eleven har 8 riktige av de 10 siste på første
   forsøk (som i resten av Tavleloftet). Skuddbanen har egen regel (se SKUDD).
   Hvert nytt nivå gir et merke i pokalrommet og gjør kapteinen bedre.
   Litt repetisjon fra tidligere nivåer blandes inn (REPETISJON).

   Lagring: alt ligger i selve spillet (S.ferd), under nøkkelen opprykk-spill.
   Rapporten: TLFramgang.logg('<stasjon>-<nivå>', riktig). Se js/maal-opprykk.js.
   ===================================================================== */
(function () {
  'use strict';
  var OPPG = window.OPPG = {};

  /* ---------- Tall du kan skru på ---------- */
  var KRAV = { siste: 10, riktige: 8 };
  var REPETISJON = 0.25;            // andel oppgaver fra tidligere nivåer
  var STYKKER = { pasning: 5, keeper: 5, kjegler: 3, taktikk: 3 };   // så mange stykker er «én oppgave»
  var JEGSER_SETNINGER = 5, HOLDTID = 1300;
  var KLOSSER = '../verktoy/oppstilling/oppstilling.html';

  OPPG.STASJONER = [
    { id: 'skudd',   ik: IK('skudd'), navn: 'Skuddbanen',        fag: 'Pluss og minus med klosser', gruppe: 'matte', vekt: 2 },
    { id: 'pasning', ik: IK('pasning'), navn: 'Pasningsfirkanten', fag: 'Hoderegning',                gruppe: 'matte', vekt: 1 },
    { id: 'keeper',  ik: IK('keeper'), navn: 'Keeperhjørnet',     fag: 'Gangetabellen',              gruppe: 'matte', vekt: 1 },
    { id: 'kjegler', ik: IK('kjegler'), navn: 'Kjeglebanen',       fag: 'Matteord',                   gruppe: 'matte', vekt: 1 },
    { id: 'taktikk', ik: IK('taktikk'), navn: 'Taktikktavla',      fag: 'Stor og liten bokstav',      gruppe: 'norsk', vekt: 1 },
    { id: 'jegser',  ik: IK('jegser'), navn: 'Fotoveggen',        fag: '«Jeg ser»-setninger',        gruppe: 'norsk', vekt: 3 }
  ];
  function stasjon(id) { return OPPG.STASJONER.filter(function (s) { return s.id === id; })[0]; }

  /* ---------- Hjelpere ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mellom(a, b) { return a + rnd(b - a + 1); }
  function velg(a) { return a[rnd(a.length)]; }
  function bland(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stor(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function liten(w) { return w.charAt(0).toLowerCase() + w.slice(1); }
  function $(id) { return document.getElementById(id); }
  function lagre() { if (window.lagre) window.lagre(); }
  function logg(maal, riktig) { try { if (window.TLFramgang) window.TLFramgang.logg(maal, riktig); } catch (e) {} }

  /* ---------- Opplesing ----------
     Faste tekster er lest inn av Kristine (ElevenLabs) og ligger i lyd/. lyd/lyd.json kobler
     teksten (som nøkkel, se nokkel()) til en lydfil. Tekster uten innlest klipp leses med
     talesyntesen på enheten. Klipplista med manus ligger i lyd-manus.json. */
  var stemme = null, LYD = null, spiller = null, laast = true;
  function finnStemme() {
    try { var v = speechSynthesis.getVoices(); stemme = v.filter(function (x) { return /^(nb|no|nn)/i.test(x.lang); })[0] || null; } catch (e) {}
  }
  try { finnStemme(); speechSynthesis.onvoiceschanged = finnStemme; } catch (e) {}
  try { fetch('lyd/lyd.json').then(function (r) { return r.json(); }).then(function (d) { LYD = d; }).catch(function () {}); } catch (e) {}
  try { spiller = new Audio(); spiller.preload = 'auto'; } catch (e) {}
  /* iPad spiller bare lyd som er startet av et trykk. Første trykk spiller et lite stille klipp,
     så samme lydspiller kan brukes senere uten trykk (f.eks. når neste oppgave leses opp). */
  function stilleKlipp() {
    var n = 800, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = function (o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  try {
    document.addEventListener('pointerdown', function lås() {
      if (!laast || !spiller) return; laast = false; document.removeEventListener('pointerdown', lås, true);
      try { if (!spiller.src) { spiller.src = stilleKlipp(); var p = spiller.play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    }, true);
  } catch (e) {}
  function rens(tekst) {
    return String(tekst).replace(/<[^>]+>/g, ' ').replace(/☐/g, 'hva').replace(/·/g, ' ganger ').replace(/−/g, ' minus ').replace(/\+/g, ' pluss ').replace(/=/g, ' er ')
      .replace(/[\u{1F000}-\u{1FAFF}☀-➿]/gu, '').replace(/\s+/g, ' ').trim();
  }
  function nokkel(t) { return rens(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
  function tale(t) {
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t); u.lang = 'nb-NO'; u.rate = 0.9; if (stemme) u.voice = stemme;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  var siNr = 0;   // et klipp som blir avbrutt av et nytt, skal ikke leses av PC-stemmen i stedet
  function si(tekst) {
    try {
      var t = rens(tekst); if (!t) return;
      stille();
      var mitt = ++siNr, fil = LYD && LYD[nokkel(t)];
      if (fil && spiller) { spiller.src = 'lyd/' + fil; var p = spiller.play(); if (p && p.catch) p.catch(function (e) { if (mitt === siNr && !(e && e.name === 'AbortError')) tale(t); }); return; }
      tale(t);
    } catch (e) {}
  }
  function stille() { try { speechSynthesis.cancel(); } catch (e) {} try { if (spiller) spiller.pause(); } catch (e) {} }
  function autoLes(S, tekst) { if (S.innst && S.innst.lesOpp) si(tekst); }

  /* =====================================================================
     NIVÅENE
     ===================================================================== */
  var TAB = [2, 10, 5, 3, 4, 6, 9, 8, 7];
  var NIVAA = {
    skudd: ['2 sifre pluss uten minnetall', '2 sifre pluss med minnetall', '2 sifre minus uten lån', '2 sifre minus med lån',
            '3 sifre pluss', '3 sifre minus med lån', '3 sifre minus over null (503 − 247)', 'Blandet pluss og minus opp til 1000'],
    pasning: ['Tiervenner (7 + ☐ = 10)', 'Pluss over tieren (8 + 5)', 'Minus under tieren (13 − 5)', 'Hele tiere (40 + 30)',
              'Over tieren med store tall (47 + 8)', 'Under tieren med store tall (52 − 7)', 'Hele hundrere (300 + 400)',
              'Pluss og minus tiere (46 + 30)', 'To sifre i hodet (36 + 27)'],
    keeper: (function () { var n = []; TAB.forEach(function (t) { n.push(t + '-gangen: tell i hopp', t + '-gangen i rekkefølge', t + '-gangen blandet'); }); n.push('Alle tabellene blandet'); return n; })(),
    kjegler: ['Tilsammen og igjen (opp til 10)', 'Det dobbelte og halvparten (opp til 10)', 'Flere og færre (opp til 20)',
              'Alle ordene, også «hver» (opp til 20)', 'Alle ordene (opp til 100)', 'Alle ordene (opp til 1000)'],
    taktikk: ['Stor bokstav først i setningen', 'Navn på personer', 'Navn på steder og klubber', 'Små bokstaver også',
              'To setninger etter hverandre', 'Skriv setningen riktig selv'],
    jegser: ['Første bilde', 'Fem bilder', 'Ti bilder', 'Alle tjue bilder']
  };
  OPPG.NIVAA = NIVAA;

  OPPG.init = function (S) {
    S.ferd = S.ferd || {};
    OPPG.STASJONER.forEach(function (s) { if (!S.ferd[s.id]) S.ferd[s.id] = { niv: 0, s: '', n: 0 }; });
    if (!S.ferd.kjegler.sett) S.ferd.kjegler.sett = {};
    if (!S.ferd.jegser.ferdig) S.ferd.jegser.ferdig = [];
    if (!S.ferd.jegser.venter) S.ferd.jegser.venter = [];     // ark sendt til læreren: [{bilde, t}]
    S.innst = S.innst || {};
    if (!S.innst.jegser) S.innst.jegser = S.innst.haandskrift ? 'ark' : 'ipad';   // 'ipad' eller 'ark' (arbeidsark, læreren godkjenner på lærersiden)
    delete S.innst.haandskrift;
    var std = { lesOpp: true, klosseLes: true, tastatur: false, av: {}, jegserHver: 4 };
    for (var k in std) if (!(k in S.innst)) S.innst[k] = std[k];
    S.merker = S.merker || [];
    S.brukt = S.brukt || {};              // stasjon → kampnummer den sist var med i økta
    if (!('jegser' in S.brukt)) S.brukt.jegser = 0;   // «Jeg ser» kommer først etter noen kamper
    S.kampNr = S.kampNr || 0;
    if (!S.plan || !S.plan.length) OPPG.lagPlan(S);
  };
  OPPG.nivaaTekst = function (S, id) { var f = S.ferd[id]; return id === 'jegser' ? (f.ferdig.length + ' bilder godkjent') : (NIVAA[id][f.niv] || ''); };
  OPPG.nivaaNr = function (S, id) { return Math.min(S.ferd[id].niv + 1, NIVAA[id].length); };

  /* Registrerer ett svar på nivået eleven står på. Gir beskjed om nytt nivå. */
  function registrer(S, id, niv, riktig, ekstra) {
    logg(id + '-' + (niv + 1), riktig);
    var f = S.ferd[id];
    if (niv !== f.niv) return null;                    // repetisjon teller i rapporten, men ikke for å gå opp
    f.n = (f.n || 0) + 1;
    f.s = ((f.s || '') + (riktig ? '1' : '0')).slice(-KRAV.siste);
    var r = f.s.split('1').length - 1;
    var maks = NIVAA[id].length - 1;
    var opp = (ekstra && ekstra.opp) || (f.s.length >= KRAV.riktige && r >= KRAV.riktige);
    if (opp && f.niv < maks) return nyttNivaa(S, id);
    return null;
  }
  function nyttNivaa(S, id) {
    var f = S.ferd[id], gammel = NIVAA[id][f.niv];
    f.niv++; f.s = ''; f.n = 0;
    var m = { st: id, tekst: gammel, dato: new Date().toISOString().slice(0, 10) };
    S.merker.push(m);
    if (window.kapteinVokser) window.kapteinVokser();
    lagre();
    return m;
  }
  function velgNiv(S, id) {   // nivået for neste stykke: som regel det eleven står på, av og til repetisjon
    var n = S.ferd[id].niv;
    if (n > 0 && Math.random() < REPETISJON) return rnd(n);
    return n;
  }

  /* =====================================================================
     TRENINGSØKTA FØR KAMP (variasjonen)
     ===================================================================== */
  OPPG.lagPlan = function (S) {
    var av = (S.innst && S.innst.av) || {}, nr = S.kampNr || 0;
    var siden = function (id) { return id in S.brukt ? nr - S.brukt[id] : 99; };
    var matte = ['skudd', 'pasning', 'keeper', 'kjegler'].filter(function (id) { return !av[id]; });
    matte.sort(function (a, b) { return siden(b) - siden(a) || Math.random() - 0.5; });
    // Den som har ventet lengst kommer med. Den andre trekkes blant resten, oftere jo lenger den har ventet,
    // så parene blir ulike fra kamp til kamp.
    var valgt = matte.slice(0, 1), rest = matte.slice(1), sum = 0;
    rest.forEach(function (id) { sum += Math.min(siden(id), 6) + 1; });
    var trekk = Math.random() * sum;
    for (var i = 0; i < rest.length; i++) { trekk -= Math.min(siden(rest[i]), 6) + 1; if (trekk < 0) { valgt.push(rest[i]); break; } }
    if (valgt.length < 2 && rest.length) valgt.push(rest[rest.length - 1]);
    if (matte.indexOf('skudd') >= 0 && valgt.indexOf('skudd') < 0 && siden('skudd') >= 2) valgt[1] = 'skudd';   // klossene minst annenhver kamp
    var norsk = 'taktikk';
    if (!av.jegser && (av.taktikk || siden('jegser') >= (S.innst.jegserHver || 4))) norsk = 'jegser';
    if (av.taktikk && av.jegser) norsk = matte[2] || null;
    S.plan = bland(valgt).concat(norsk ? [norsk] : []).filter(Boolean).slice(0, 3)
      .map(function (id) { return { id: id, ok: false }; });
    while (S.plan.length < 3) S.plan.push({ id: valgt[0] || 'pasning', ok: false });
    S.kampklar = 0;
  };
  /* Kalles når en oppgave er løst. Krysser av i økta hvis stasjonen står der. */
  OPPG.kryssAv = function (S, id) {
    var p = S.plan.filter(function (x) { return x.id === id && !x.ok; })[0];
    if (p) { p.ok = true; S.brukt[id] = S.kampNr || 0; }
    S.kampklar = S.plan.filter(function (x) { return x.ok; }).length;
    return !!p;
  };
  OPPG.byttUt = function (S, i) {   // f.eks. når ingen voksen er der til å godkjenne «Jeg ser»
    var p = S.plan[i]; if (!p || p.ok) return;
    var brukt = S.plan.map(function (x) { return x.id; });
    var alt = p.id === 'jegser' ? 'taktikk' : p.id === 'taktikk' ? 'jegser' : null;
    if (!alt || brukt.indexOf(alt) >= 0 || (S.innst.av || {})[alt]) {
      alt = ['pasning', 'keeper', 'kjegler', 'skudd', 'taktikk'].filter(function (id) { return brukt.indexOf(id) < 0 && !(S.innst.av || {})[id]; })[0];
    }
    if (alt) { p.id = alt; lagre(); }
  };

  /* =====================================================================
     FELLES RAMME FOR OPPGAVENE
     ===================================================================== */
  var NA = null;   // aktiv oppgave
  function ramme(id, bred) {
    var st = stasjon(id), S = NA.S;
    $('lag').innerHTML = '<div class="overlegg"><div class="dialog oppg' + (bred ? ' bred' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(st.navn) + '">' +
      '<div class="o-topp"><span class="o-ik" aria-hidden="true">' + st.ik + '</span><span class="o-tittel"><b>' + esc(st.navn) + '</b><small>Nivå ' + (S.ferd[id].niv + 1) + ' · ' + esc(OPPG.nivaaTekst(S, id)) + '</small></span>' +
      '<button class="sek o-lukk" data-o="avbryt" aria-label="Avbryt og gå tilbake">✕</button></div>' +
      '<div id="oProg" class="o-prog"></div><div id="oInn"></div></div></div>';
    $('lag').querySelector('[data-o="avbryt"]').onclick = function () { stille(); NA = null; if (window.lukk) window.lukk(); };
  }
  function prog(antall, gjort, feil) {
    var s = ''; for (var i = 0; i < antall; i++) s += '<span class="' + (i < gjort ? (feil[i] ? 'halv' : 'pa') : '') + '">⚽</span>';
    $('oProg').innerHTML = s;
  }
  function ferdigMed(info) {
    stille();
    var cb = NA && NA.ferdig; NA = null;
    if (cb) cb(info || {});
  }
  function lesKnapp(tekst) { return '<button class="sek o-les" data-les="' + esc(tekst) + '" aria-label="Les opp">🔊</button>'; }
  function koblLes(el) { el.querySelectorAll('[data-les]').forEach(function (b) { b.onclick = function () { si(b.dataset.les); }; }); }

  /* Svarfeltet: skrivefelt der eleven skriver svaret med fingeren eller penn (standard),
     eller talltastatur hvis den voksne har valgt det i innstillingene. */
  function svarfelt(el, onSvar, S) {
    S = S || NA.S;
    if (S.innst.tastatur || !window.SIFFER) tastatur(el, onSvar); else skrivefelt(el, onSvar);
  }

  /* Skrivefelt: sifrene leses med sifferleser.js (samme nevrale nett som Oppstilling med klosser).
     Det maskinen leser, vises over feltet. Leste den feil, trykker eleven på sifferet og velger riktig. */
  function skrivefelt(el, onSvar) {
    var streker = [], cur = null, lest = [], tid = null, pennSett = false;
    el.innerHTML = '<div class="o-lest" id="oTall" aria-live="polite"></div>' +
      '<div class="o-flate"><canvas id="oFlate" aria-label="Skriv svaret her"></canvas><span class="o-flatetekst" id="oFlateTekst">Skriv svaret her ✏️</span></div>' +
      '<div class="o-velg" id="oVelg" hidden></div>' +
      '<div class="rad o-skrivknapper"><button class="sek" data-t="visk">↺ Visk ut</button><button class="gull" data-t="OK">OK ✓</button></div>';
    var cv = $('oFlate'), ok = el.querySelector('[data-t="OK"]'), ctx = cv.getContext('2d');
    var str = function () {
      var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      if (cv.width !== Math.round(r.width * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = ctx.fillStyle = '#1f3b2c';
      streker.concat(cur ? [cur] : []).forEach(function (s) {
        ctx.beginPath(); if (s.length === 1) { ctx.arc(s[0][0], s[0][1], 3, 0, 7); ctx.fill(); return; }
        ctx.moveTo(s[0][0], s[0][1]); s.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.stroke(); });
      $('oFlateTekst').hidden = streker.length > 0 || !!cur;
    };
    var visLest = function () {
      $('oTall').innerHTML = lest.length ? lest.map(function (g, i) { return '<button class="o-siffer" data-i="' + i + '" aria-label="Sifferet ' + g.d + '. Trykk for å rette">' + g.d + '</button>'; }).join('') +
        '<span class="o-lestinfo">Trykk på et siffer hvis det ble lest feil</span>' : '<span class="o-lestinfo">Her ser du det du skriver</span>';
      $('oTall').querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { velgSiffer(+b.dataset.i); }; });
    };
    var velgSiffer = function (i) {
      var v = $('oVelg'), g = lest[i]; v.hidden = false;
      v.innerHTML = '<span class="liten">Hvilket siffer skrev du?</span><div class="o-velgrad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (d) {
        return '<button class="' + (g.alt.indexOf(d) > 0 ? 'alt' : '') + (d === g.d ? ' valgt' : '') + '" data-d="' + d + '">' + d + '</button>'; }).join('') + '</div>';
      v.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { g.d = +b.dataset.d; g.rettet = true; v.hidden = true; visLest(); }; });
    };
    var les = function () {
      clearTimeout(tid); tid = null;
      var nye = streker.length ? window.SIFFER.les(streker) : [];
      lest = nye.map(function (g, i) { return lest[i] && lest[i].rettet && nye.length === lest.length ? lest[i] : g; });   // behold det eleven har rettet
      $('oVelg').hidden = true; visLest();
    };
    var tom = function () { streker = []; cur = null; lest = []; $('oVelg').hidden = true; str(); visLest(); };
    var punkt = function (e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', function (e) {
      if (ok.disabled) return;
      if (e.pointerType === 'pen') pennSett = true; else if (pennSett && e.pointerType === 'touch') return;   // håndflata på skjermen teller ikke når eleven bruker penn
      e.preventDefault(); clearTimeout(tid); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      cur = [punkt(e)]; str();
    });
    cv.addEventListener('pointermove', function (e) { if (!cur) return; e.preventDefault(); var q = punkt(e), l = cur[cur.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 1.5) { cur.push(q); str(); } });
    var slutt = function () { if (!cur) return; streker.push(cur); cur = null; str(); clearTimeout(tid); tid = setTimeout(les, 450); };
    cv.addEventListener('pointerup', slutt); cv.addEventListener('pointercancel', slutt);
    var trykk = function (k) {
      if (ok.disabled) return;
      if (k === 'visk') { tom(); return; }
      if (k === 'OK') {
        if (tid) les();
        if (!lest.length) { si('Skriv svaret i feltet først.'); $('oTall').innerHTML = '<span class="o-lestinfo nei">Skriv svaret i feltet først.</span>'; return; }
        onSvar(+lest.map(function (g) { return g.d; }).join(''), tom);
      }
    };
    el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { trykk(b.dataset.t); }; });
    var tast = function (e) {
      if (!el.isConnected) { document.removeEventListener('keydown', tast); return; }
      if (e.key === 'Enter') trykk('OK'); else if (e.key === 'Escape') trykk('visk');
    };
    document.addEventListener('keydown', tast);
    requestAnimationFrame(function () { str(); visLest(); });
    addEventListener('resize', function rs() { if (!el.isConnected) { removeEventListener('resize', rs); return; } cv.width = 0; str(); });
  }

  /* Talltastatur: valg for elever som ikke skal skrive for hånd */
  function tastatur(el, onSvar) {
    var verdi = '';
    el.innerHTML = '<div class="o-tall" id="oTall" aria-live="polite">&nbsp;</div><div class="o-tast">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(function (k) { return '<button class="' + (k === 'OK' ? 'gull' : 'sek') + '" data-t="' + k + '">' + k + '</button>'; }).join('') + '</div>';
    var vis = function () { $('oTall').innerHTML = verdi || '&nbsp;'; };
    var trykk = function (k) {
      if (k === '⌫') verdi = verdi.slice(0, -1);
      else if (k === 'OK') { if (verdi !== '') onSvar(+verdi, function () { verdi = ''; vis(); }); return; }
      else if (verdi.length < 4) verdi += k;
      vis();
    };
    el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { trykk(b.dataset.t); }; });
    var tast = function (e) {
      if (!el.isConnected) { document.removeEventListener('keydown', tast); return; }
      if (/^[0-9]$/.test(e.key)) trykk(e.key); else if (e.key === 'Backspace') trykk('⌫'); else if (e.key === 'Enter') trykk('OK');
    };
    document.addEventListener('keydown', tast);
  }

  /* Kalkulator i kiosken: eleven taster regnestykket selv, for eksempel 26 + 18 =.
     onSvar(resultat, tom, regnetegn) kalles når eleven trykker på =. Et tall alene uten regnetegn godtas ikke. */
  function kalkulator(el, onSvar) {
    var a = '', op = '', b = '', ferdigVist = false;
    var TEGN = { '+': '+', '−': '−', '×': '×', '÷': '÷' };
    el.innerHTML = '<div class="o-kalk"><div class="o-kalkvindu" id="oTall" aria-live="polite">0</div><div class="o-kalktast">' +
      ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+'].map(function (k) {
        return '<button class="' + (k === '=' ? 'gull' : TEGN[k] ? 'tegn' : k === 'C' ? 'sek slett' : 'sek') + '" data-t="' + k + '" aria-label="' +
          ({ '+': 'pluss', '−': 'minus', '×': 'gange', '÷': 'dele', '=': 'er lik', 'C': 'slett alt' }[k] || k) + '">' + k + '</button>';
      }).join('') + '</div></div>';
    var vis = function (res) { $('oTall').textContent = (a || '0') + (op ? ' ' + op + ' ' : '') + b + (res !== undefined ? ' = ' + String(res).replace('.', ',') : ''); };
    var regn = function () { var x = +a, y = +b; return op === '+' ? x + y : op === '−' ? x - y : op === '×' ? x * y : Math.round(x / y * 100) / 100; };
    var tom = function () { a = ''; op = ''; b = ''; ferdigVist = false; vis(); };
    var trykk = function (k) {
      if (k === 'C') return tom();
      if (ferdigVist) { if (TEGN[k]) { ferdigVist = false; } else { tom(); } }
      if (/^[0-9]$/.test(k)) { if (op) { if (b.length < 4) b = (b === '0' ? '' : b) + k; } else if (a.length < 4) a = (a === '0' ? '' : a) + k; }
      else if (TEGN[k]) { if (!a) return; if (op && b) { a = String(regn()); b = ''; } op = k; }
      else if (k === '=') {
        if (!op || !b) { $('oMld').innerHTML = '<b class="nei">Tast hele regnestykket, for eksempel 26 + 18, og trykk på =.</b>'; return; }
        if (op === '÷' && +b === 0) { $('oMld').innerHTML = '<b class="nei">Vi kan ikke dele på null.</b>'; return; }
        var res = regn(), brukt = op; vis(res); ferdigVist = true; a = String(res); op = ''; b = '';
        return onSvar(res, tom, brukt);
      }
      vis();
    };
    el.querySelectorAll('[data-t]').forEach(function (bt) { bt.onclick = function () { trykk(bt.dataset.t); }; });
    var tast = function (e) {
      if (!el.isConnected) { document.removeEventListener('keydown', tast); return; }
      var m = { '+': '+', '-': '−', '*': '×', 'x': '×', '/': '÷', 'Enter': '=', '=': '=', 'Escape': 'C', 'Backspace': 'C' }[e.key];
      if (/^[0-9]$/.test(e.key)) trykk(e.key); else if (m) { e.preventDefault(); trykk(m); }
    };
    document.addEventListener('keydown', tast);
    vis();
  }
  var KI_TEGN = { tilsammen: ['+'], igjen: ['−'], dobbelt: ['×', '+'], halvparten: ['÷'] };
  var KI_TEGNHINT = { tilsammen: 'Tilsammen betyr pluss. Trykk på +.', igjen: 'Igjen betyr minus. Trykk på −.', dobbelt: 'Det dobbelte er to ganger så mye. Trykk på × og 2.', halvparten: 'Halvparten betyr å dele på to. Trykk på ÷ og 2.' };

  /* Felles løkke for stasjoner med korte stykker (pasning, keeper, kjegler).
     lag(niv) gir { vis, les, svar, hint, bilde? }. */
  function stykkeRunde(id, lag) {
    var S = NA.S, antall = STYKKER[id], nr = 0, feil = [], merke = null;
    var neste = function () {
      if (nr >= antall) return ferdigMed({ merke: merke });
      var niv = velgNiv(S, id), o = lag(niv), forsok = 0;
      prog(antall, nr, feil);
      var inn = $('oInn');
      inn.innerHTML = (o.ordkort || '') + '<div class="o-oppg">' + (niv < S.ferd[id].niv ? '<span class="merke">Repetisjon</span>' : '') +
        '<div class="o-rad"><div class="o-sporsmal ' + (o.lang ? 'lang' : '') + '">' + o.vis + '</div>' + lesKnapp(o.les) + '</div>' +
        '<div id="oHjelp" class="o-hjelp"></div></div><div id="oTast"></div>' +
        '<div class="rad o-under"><button class="sek" id="oVis">💡 Vis meg</button><span class="liten" id="oMld" role="status"></span></div>';
      koblLes(inn);
      $('oVis').onclick = function () { $('oHjelp').innerHTML = o.hint; $('oHjelp').classList.add('apen'); si(o.hintLes || $('oHjelp').innerText); };
      autoLes(S, o.les);
      svarfelt($('oTast'), function (v, tom) {
        if (v === o.svar) {
          var m = registrer(S, id, niv, forsok === 0); if (m) merke = m;
          feil[nr] = forsok > 0; nr++; lagre();
          $('oMld').innerHTML = '<b class="ok">' + velg(id === 'keeper' ? ['Redning! 🧤', 'Strålende redning!', 'Holdt ballen!'] : ['Riktig! ⚽', 'Flott!', 'Supert!', 'Mål!']) + '</b>';
          $('oTast').querySelectorAll('button').forEach(function (b) { b.disabled = true; });
          setTimeout(neste, 900);
          return;
        }
        forsok++; tom();
        if (forsok === 1) { $('oMld').innerHTML = '<b class="nei">Ikke helt. Prøv igjen!</b>'; $('oHjelp').innerHTML = o.hint; $('oHjelp').classList.add('apen'); }
        else {
          registrer(S, id, niv, false); feil[nr] = true; nr++; lagre();
          $('oMld').innerHTML = '<b class="nei">Svaret er ' + o.svar + '.</b> Vi øver mer på det.';
          $('oTast').querySelectorAll('button').forEach(function (b) { b.disabled = true; });
          si('Svaret er ' + o.svar);
          setTimeout(neste, 2600);
        }
      });
    };
    neste();
  }

  /* =====================================================================
     👟 PASNINGSFIRKANTEN – hoderegning
     ===================================================================== */
  /* På nivåene med mange mulige stykker (4, 5, 7 og 8) trekkes stykket fra 50 faste varianter,
     slik at alle stykkene er lest inn med ekte stemme (gruppe «Hoderegning» i lyd-manus.json). */
  var PAS_VAR = 50, PAS_FAST = { 4: 1, 5: 1, 7: 1, 8: 1 };
  function pasning(niv, v) {
    if (!PAS_FAST[niv]) return pasningFri(niv);
    if (v === undefined) v = rnd(PAS_VAR);
    if (!PAS_LISTE[niv]) {   // lag de 50 faste stykkene én gang, alltid i samme rekkefølge
      var kjr = Math.random, liste = [], sett = {}, k = 0;
      try { while (liste.length < PAS_VAR && k < 5000) { Math.random = fro(niv * 7919 + k * 31 + 11); var o = pasningFri(niv); if (!sett[o.les]) { sett[o.les] = 1; liste.push(o); } k++; } }
      finally { Math.random = kjr; }
      PAS_LISTE[niv] = liste;
    }
    var f = PAS_LISTE[niv][v % PAS_LISTE[niv].length], ut = {};
    for (var n in f) ut[n] = f[n];
    return ut;
  }
  var PAS_LISTE = {};
  function pasningFri(niv) {
    var a, b, plus = Math.random() < 0.5, svar, hint, tekst;
    switch (niv) {
      case 0: a = mellom(1, 9); svar = 10 - a; tekst = a + ' + ☐ = 10';
        hint = 'Tell fra ' + a + ' og opp til 10. ' + prikker(a, 10 - a, '⚽', '⚪'); break;
      case 1: do { a = mellom(2, 9); b = mellom(2, 9); } while (a + b < 11);
        svar = a + b; tekst = a + ' + ' + b;
        hint = 'Fyll opp til 10 først: ' + a + ' + ' + (10 - a) + ' = 10. Så ' + (b - (10 - a)) + ' til: 10 + ' + (b - (10 - a)) + ' = ' + svar + '.'; break;
      case 2: do { a = mellom(11, 18); b = mellom(2, 9); } while (a - b >= 10 || a - b < 1);
        svar = a - b; tekst = a + ' − ' + b;
        hint = 'Ta bort ' + (a - 10) + ' først, så er du på 10. Så ' + (b - (a - 10)) + ' til: 10 − ' + (b - (a - 10)) + ' = ' + svar + '.'; break;
      case 3: if (plus) { do { a = mellom(1, 8) * 10; b = mellom(1, 8) * 10; } while (a + b > 100); svar = a + b; }
              else { do { a = mellom(2, 10) * 10; b = mellom(1, 8) * 10; } while (b >= a); svar = a - b; }
        tekst = a + (plus ? ' + ' : ' − ') + b;
        hint = 'Tenk tiere: ' + a / 10 + (plus ? ' + ' : ' − ') + b / 10 + ' = ' + svar / 10 + '. Da blir det ' + svar / 10 + ' tiere = ' + svar + '.'; break;
      case 4: do { a = mellom(11, 89); b = mellom(2, 9); } while (a % 10 + b <= 10 || a % 10 === 0 || a + b >= 100);
        svar = a + b; tekst = a + ' + ' + b;
        hint = 'Fyll opp til neste tier: ' + a + ' + ' + (10 - a % 10) + ' = ' + (a + 10 - a % 10) + '. Så ' + (b - (10 - a % 10)) + ' til.'; break;
      case 5: do { a = mellom(21, 98); b = mellom(2, 9); } while (a % 10 >= b || a % 10 === 0);
        svar = a - b; tekst = a + ' − ' + b;
        hint = 'Ta bort ' + a % 10 + ' først: ' + a + ' − ' + a % 10 + ' = ' + (a - a % 10) + '. Så ' + (b - a % 10) + ' til.'; break;
      case 6: if (Math.random() < 0.33) { a = mellom(1, 9) * 10; svar = 100 - a; tekst = a + ' + ☐ = 100'; hint = 'Tenk tiervenner: ' + a / 10 + ' + ' + svar / 10 + ' = 10. Da er ' + a + ' + ' + svar + ' = 100.'; break; }
        if (plus) { do { a = mellom(1, 8) * 100; b = mellom(1, 8) * 100; } while (a + b > 1000); svar = a + b; }
        else { do { a = mellom(2, 10) * 100; b = mellom(1, 8) * 100; } while (b >= a); svar = a - b; }
        tekst = a + (plus ? ' + ' : ' − ') + b;
        hint = 'Tenk hundrere: ' + a / 100 + (plus ? ' + ' : ' − ') + b / 100 + ' = ' + svar / 100 + '. Da blir det ' + svar + '.'; break;
      case 7: if (plus) { do { a = mellom(11, 89); b = mellom(1, 8) * 10; } while (a + b > 99); svar = a + b; }
              else { do { a = mellom(21, 99); b = mellom(1, 8) * 10; } while (b >= a); svar = a - b; }
        tekst = a + (plus ? ' + ' : ' − ') + b;
        hint = 'Bare tierne endrer seg. Enerne (' + a % 10 + ') står stille. ' + Math.floor(a / 10) + (plus ? ' + ' : ' − ') + b / 10 + ' = ' + Math.floor(svar / 10) + ' tiere.'; break;
      default:
        if (plus) { do { a = mellom(11, 69); b = mellom(11, 39); } while (a % 10 + b % 10 < 10 || a + b >= 100 || a % 10 === 0 || b % 10 === 0); svar = a + b;
          hint = 'Tierne først: ' + a + ' + ' + (b - b % 10) + ' = ' + (a + b - b % 10) + '. Så enerne: + ' + b % 10 + '.'; }
        else { do { a = mellom(31, 98); b = mellom(11, 49); } while (a % 10 >= b % 10 || b >= a - 9 || b % 10 === 0); svar = a - b;
          hint = 'Tierne først: ' + a + ' − ' + (b - b % 10) + ' = ' + (a - b + b % 10) + '. Så enerne: − ' + b % 10 + '.'; }
        tekst = a + (plus ? ' + ' : ' − ') + b;
    }
    var vis = tekst.indexOf('☐') >= 0 ? tekst.replace('☐', '<span class="o-boks">?</span>') : tekst + ' = <span class="o-boks">?</span>';
    return { vis: vis, les: tekst.indexOf('☐') >= 0 ? tekst : tekst + ' er', svar: svar, hint: hint };
  }
  function prikker(a, b, t1, t2) {
    var s = '<span class="o-prikker">'; for (var i = 0; i < a; i++) s += t1; s += ' '; for (var j = 0; j < b; j++) s += t2; return s + '</span>';
  }

  /* =====================================================================
     🧤 KEEPERHJØRNET – gangetabellen
     ===================================================================== */
  function keeper(niv, f) {
    var siste = NIVAA.keeper.length - 1, t, k, fase = niv % 3, tekst, svar, hint;
    if (niv >= siste) { t = velg(TAB.concat([1])); k = mellom(1, 10); fase = 2; }
    else {
      t = TAB[Math.floor(niv / 3)];
      if (fase === 2 && niv >= 3 && Math.random() < 0.3) t = TAB[rnd(Math.floor(niv / 3))];   // litt fra tabeller eleven kan
    }
    if (fase === 0) {
      var start = mellom(1, 7), hull = mellom(1, 3), rekke = [];
      for (var i = 0; i < 4; i++) rekke.push((start + i) * t);
      svar = rekke[hull];
      tekst = rekke.map(function (x, i) { return i === hull ? '<span class="o-boks">?</span>' : x; }).join(', ');
      hint = 'Hopp med ' + t + ' hver gang: ' + rekke[0] + ' + ' + t + ' = ' + rekke[1] + ', og så videre.';
      return { vis: tekst, les: rekke.map(function (x, i) { return i === hull ? 'hva' : x; }).join(', '), svar: svar, hint: hint };
    }
    if (fase === 1) { f.rek = (f.rek || 0) % 10 + 1; k = f.rek; }
    else if (k === undefined) k = mellom(1, 10);
    svar = k * t;
    var hopp = []; for (var j = 1; j <= k; j++) hopp.push(j * t);
    hint = k + ' grupper med ' + t + ' i hver. Tell i hopp: ' + hopp.join(', ') + '.' + (k * t <= 60 ? grupper(k, t) : '');
    return { vis: k + ' · ' + t + ' = <span class="o-boks">?</span>', les: k + ' ganger ' + t + ' er', svar: svar, hint: hint };
  }
  function grupper(k, t) {
    var s = '<span class="o-grupper">';
    for (var i = 0; i < k; i++) { s += '<span>'; for (var j = 0; j < t; j++) s += '⚽'; s += '</span>'; }
    return s + '</span>';
  }

  /* =====================================================================
     🚧 KJEGLEBANEN – matteord (begreper) i fotballoppgaver
     ===================================================================== */
  var NAVN = ['Nora', 'Emil', 'Sara', 'Jonas', 'Ida', 'Oskar', 'Maja', 'Elias', 'Thea', 'Mats', 'Ella', 'Sander', 'Tuva', 'Noah', 'Selma', 'Amir', 'Leah', 'Aisha', 'Isak', 'Vilde'];
  var TING = [ // [entall, flertall, emoji]
    ['ball', 'baller', '⚽'], ['kjegle', 'kjegler', '🔶'], ['vannflaske', 'vannflasker', '🧴'], ['drakt', 'drakter', '👕'],
    ['fotballkort', 'fotballkort', '🃏'], ['medalje', 'medaljer', '🏅'], ['sko', 'sko', '👟'], ['flagg', 'flagg', '🚩']
  ];
  var ORDKORT = {
    tilsammen: { ord: 'tilsammen', forkl: 'Tilsammen betyr at vi legger alt sammen. Vi regner pluss.', eks: '3 baller og 2 baller er 5 baller tilsammen.', bilde: '⚽⚽⚽ + ⚽⚽' },
    igjen: { ord: 'igjen', forkl: 'Igjen betyr det som er til overs når noe er tatt bort. Vi regner minus.', eks: 'Du har 5 baller og gir bort 2. Da har du 3 igjen.', bilde: '⚽⚽⚽<s>⚽⚽</s>' },
    dobbelt: { ord: 'det dobbelte', forkl: 'Det dobbelte betyr to ganger så mange. Vi tar tallet en gang til.', eks: 'Det dobbelte av 3 er 6, fordi 3 + 3 = 6.', bilde: '⚽⚽⚽ ⚽⚽⚽' },
    halvparten: { ord: 'halvparten', forkl: 'Halvparten betyr at vi deler i to like store deler.', eks: 'Halvparten av 6 er 3, fordi 3 + 3 = 6.', bilde: '⚽⚽⚽ | ⚽⚽⚽' },
    flere: { ord: 'flere enn', forkl: '«Hvor mange flere» spør om forskjellen. Vi tar det største tallet minus det minste.', eks: '7 er 2 flere enn 5.', bilde: '⚽⚽⚽⚽⚽<b>⚽⚽</b>' },
    faerre: { ord: 'færre enn', forkl: '«Hvor mange færre» spør også om forskjellen. Vi tar det største tallet minus det minste.', eks: '4 er 3 færre enn 7.', bilde: '⚽⚽⚽⚽ ⚪⚪⚪' },
    hver: { ord: 'hver', forkl: '«Hver» betyr at alle gruppene har like mange. Da kan vi gange.', eks: '3 lag med 4 spillere på hvert lag er 3 · 4 = 12 spillere.', bilde: '👕👕👕👕 👕👕👕👕 👕👕👕👕' }
  };
  var KJ_ORD = [['tilsammen', 'igjen'], ['tilsammen', 'igjen', 'dobbelt', 'halvparten'], ['tilsammen', 'igjen', 'dobbelt', 'halvparten', 'flere', 'faerre'],
                ['tilsammen', 'igjen', 'dobbelt', 'halvparten', 'flere', 'faerre', 'hver']];
  function kjOrdFor(niv) { return niv < 3 ? KJ_ORD[niv] : KJ_ORD[3]; }
  function kjTall(niv, maks) {   // et «pent» tall for nivået, høyst maks
    if (niv <= 1) return mellom(1, Math.min(9, maks));
    if (niv <= 3) return mellom(2, Math.min(19, maks));
    if (niv === 4) return Math.random() < 0.5 ? mellom(1, Math.floor(maks / 10)) * 10 : mellom(11, maks);
    return Math.random() < 0.6 ? mellom(1, Math.floor(maks / 100)) * 100 : mellom(1, Math.floor(maks / 10)) * 10;
  }
  function tak(niv) { return [10, 10, 20, 20, 100, 1000][niv]; }
  function B(o) { return '<b class="ord">' + o + '</b>'; }
  /* Hver kombinasjon av nivå og matteord har KJ_VAR faste varianter (tallene, navnene og tingene
     trekkes med et fast frø). Da kan alle oppgavene være lest inn av Kristine (lyd/kj-*.mp3). */
  var KJ_VAR = 12;
  function fro(n) { return function () { n |= 0; n = n + 0x6D2B79F5 | 0; var t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function kjegler(niv, f, tvingO, tvingV) {
    var ord = kjOrdFor(niv), nye = ord.filter(function (o) { return !f.sett[o]; }), o = tvingO || (nye.length ? nye[0] : velg(ord));
    var kjv = tvingV !== undefined ? tvingV : rnd(KJ_VAR), kjr = Math.random;
    Math.random = fro(niv * 100003 + Object.keys(ORDKORT).indexOf(o) * 1009 + kjv * 17 + 1);
    try {
    var maks = tak(niv), a, b, svar, tekst, n1 = velg(NAVN), n2 = velg(NAVN.filter(function (x) { return x !== n1; })), ting = velg(TING), bilde = '';
    var em = function (n, e) { return n <= 20 ? new Array(n + 1).join(e || ting[2]) : ''; };
    var fl = function (n) { return n === 1 ? ting[0] : ting[1]; };
    switch (o) {
      case 'tilsammen':
        do { a = kjTall(niv, maks); b = kjTall(niv, maks); } while (a + b > maks || a + b < 2);
        svar = a + b;
        tekst = velg([
          'Laget scoret ' + a + ' mål i første omgang og ' + b + ' mål i andre omgang. Hvor mange mål scoret laget ' + B('tilsammen') + '?',
          n1 + ' har ' + a + ' ' + fl(a) + '. ' + n2 + ' har ' + b + ' ' + fl(b) + '. Hvor mange ' + ting[1] + ' har de ' + B('tilsammen') + '?',
          'På lørdag kom ' + a + ' supportere. På søndag kom ' + b + '. Hvor mange supportere kom det ' + B('tilsammen') + '?'
        ]);
        bilde = em(a) + ' + ' + em(b); break;
      case 'igjen':
        do { a = kjTall(niv, maks); b = kjTall(niv, maks); } while (b >= a);
        svar = a - b;
        tekst = velg([
          'Treneren hadde ' + a + ' ' + fl(a) + '. Spillerne tok ' + b + '. Hvor mange ' + ting[1] + ' er ' + B('igjen') + '?',
          'Det var ' + a + ' supportere på tribunen. ' + b + ' gikk hjem i pausen. Hvor mange er ' + B('igjen') + '?',
          n1 + ' hadde ' + a + ' fotballkort og ga bort ' + b + '. Hvor mange kort har ' + n1 + ' ' + B('igjen') + '?'
        ]);
        bilde = em(a - b) + '<s>' + em(b) + '</s>'; break;
      case 'dobbelt':
        a = kjTall(niv, Math.floor(maks / 2)); svar = 2 * a;
        tekst = velg([
          n1 + ' scoret ' + a + ' mål i fjor. I år scoret ' + n1 + ' ' + B('det dobbelte') + '. Hvor mange mål scoret ' + n1 + ' i år?',
          'Laget har ' + a + ' ' + fl(a) + '. Treneren kjøper inn så de får ' + B('det dobbelte') + '. Hvor mange ' + ting[1] + ' får de da?',
          'Hva er ' + B('det dobbelte') + ' av ' + a + '?'
        ]);
        bilde = em(a) + ' ' + em(a); break;
      case 'halvparten':
        do { a = kjTall(niv, maks); } while (a % 2 || a < 2);
        svar = a / 2;
        tekst = velg([
          'Det var ' + a + ' supportere på kampen. ' + stor(B('halvparten')) + ' hadde skjerf. Hvor mange hadde skjerf?',
          n1 + ' og ' + n2 + ' deler ' + a + ' ' + fl(a) + ' likt. Hver får ' + B('halvparten') + '. Hvor mange får ' + n1 + '?',
          'Hva er ' + B('halvparten') + ' av ' + a + '?'
        ]);
        bilde = em(a / 2) + ' | ' + em(a / 2); break;
      case 'flere': case 'faerre':
        do { a = kjTall(niv, maks); b = kjTall(niv, maks); } while (b >= a);
        svar = a - b;
        tekst = o === 'flere'
          ? velg([n1 + ' scoret ' + a + ' mål denne sesongen. ' + n2 + ' scoret ' + b + '. Hvor mange ' + B('flere') + ' mål scoret ' + n1 + ' enn ' + n2 + '?',
                  'Tindevik har ' + a + ' poeng. Rognlia har ' + b + ' poeng. Hvor mange ' + B('flere') + ' poeng har Tindevik?'])
          : velg([n1 + ' har ' + a + ' fotballkort. ' + n2 + ' har ' + b + '. Hvor mange ' + B('færre') + ' kort har ' + n2 + '?',
                  'Det er ' + a + ' baller og ' + b + ' kjegler på banen. Hvor mange ' + B('færre') + ' kjegler enn baller er det?']);
        bilde = em(b) + '<b>' + em(a - b) + '</b>'; break;
      case 'hver':
        a = mellom(2, 5); b = niv >= 5 ? velg([10, 20, 50, 100]) : mellom(2, 10); svar = a * b;
        tekst = velg([
          'Det er ' + a + ' lag. Det er ' + b + ' spillere på ' + B('hvert') + ' lag. Hvor mange spillere er det tilsammen?',
          'Treneren har ' + a + ' poser med ' + b + ' baller i ' + B('hver') + ' pose. Hvor mange baller er det?'
        ]);
        bilde = b <= 10 ? grupper(a, b) : ''; break;
    }
    } finally { Math.random = kjr; }
    var nyttOrd = !f.sett[o];
    var kort = '';
    if (nyttOrd) {
      var K = ORDKORT[o];
      kort = '<div class="o-ordkort"><span class="merke">Nytt matteord</span><h3>«' + K.ord + '»</h3><p>' + K.forkl + '</p><p class="o-prikker">' + K.bilde + '</p><p><i>' + K.eks + '</i></p>' + lesKnapp(K.forkl + ' ' + K.eks) + '</div>';
      f.sett[o] = true; lagre();
    }
    var K2 = ORDKORT[o];
    return { vis: tekst, lang: true, les: tekst, svar: svar, ordkort: kort, hintLes: ORDKORT[o].ord + ': ' + ORDKORT[o].forkl,
             hint: '<b>' + K2.ord + ':</b> ' + K2.forkl + (bilde && niv <= 3 ? '<br><span class="o-prikker">' + bilde + '</span>' : '') };
  }

  /* =====================================================================
     📋 TAKTIKKTAVLA – stor og liten bokstav
     Setningsmalene har plassholdere: {navn} {navn2} {by} {by2} {klubb} {dag} {mnd} {lag}
     ===================================================================== */
  var BYER = ['Kopervik', 'Haugesund', 'Stavanger', 'Bergen', 'Oslo', 'Trondheim', 'Tromsø', 'Ålesund', 'Bodø', 'Molde', 'Skien', 'Drammen'];
  var KLUBBNAVN = ['Tindevik', 'Rognlia', 'Steinsund', 'Havblikk', 'Furumo', 'Lyngholmen', 'Bjørkevoll', 'Nordtangen', 'Kvitsand', 'Vardefjell'];
  var DAGER = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'];
  var MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'august', 'september', 'oktober'];
  var MALER = [
    '{navn} scoret et flott mål.', 'laget spilte kamp i {by}.', 'vi vant kampen mot {klubb}.', 'treneren vår heter {navn}.',
    'kampen startet klokka seks.', '{navn} sendte ballen til {navn2}.', 'på {dag} er det trening.', 'supporterne sang hele kampen.',
    'i {mnd} begynner sesongen.', 'keeperen reddet et straffespark.', 'bussen kjørte fra {by} til {by2}.', '{klubb} er et godt lag.',
    'alle jublet da {navn} scoret.', 'dommeren blåste i fløyta.', 'jeg heier på {lag}.', 'kapteinen {navn} løftet pokalen.',
    '{navn} og {navn2} er bestevenner.', 'ballen gikk rett i mål.', 'neste kamp er i {by} på {dag}.', 'det regnet under kampen i {mnd}.',
    'mamma og pappa så på kampen.', '{navn} fra {by} er ny på laget.', 'i dag skal jeg spille kamp.', '{lag} spiller mot {klubb} på {dag}.',
    'etter kampen spiste vi pizza.', '{navn} fikk gult kort.', 'vi reiste til {by} i {mnd}.', 'i pausen drakk {navn} vann.',
    'banen i {by} er helt ny.', '{navn2} er den raskeste på laget.'
  ];
  function lagSetning(S) {
    var mal = velg(MALER), n1 = velg(NAVN), n2 = velg(NAVN.filter(function (x) { return x !== n1; })),
        b1 = velg(BYER), b2 = velg(BYER.filter(function (x) { return x !== b1; }));
    // Klubbnavnet eleven har valgt, med riktig skrivemåte (FK, IL og SK med store bokstaver)
    var lag = ((S.klubb && S.klubb.navn) || 'Fjordvik FK').trim().split(/\s+/).map(function (w) { return /^(fk|il|sk|bk|if|ik)$/i.test(w) ? w.toUpperCase() : stor(w); }).join(' ');
    var bytt = { navn: [n1, 'navn'], navn2: [n2, 'navn'], by: [b1, 'sted'], by2: [b2, 'sted'], klubb: [velg(KLUBBNAVN), 'klubb'], dag: [velg(DAGER), 'dag'], mnd: [velg(MND), 'dag'], lag: [lag, 'klubb'] };
    var ord = [];
    mal.replace(/\.$/, '').split(' ').forEach(function (w) {
      var m = w.match(/^\{(\w+)\}$/);
      if (m) bytt[m[1]][0].split(' ').forEach(function (d) { ord.push({ rett: d, type: bytt[m[1]][1] }); });
      else ord.push({ rett: w, type: 'vanlig' });
    });
    ord[0].start = true; ord[0].rett = stor(ord[0].rett);
    return ord;
  }
  function kanByttes(o) { return !(o.rett.length > 1 && o.rett === o.rett.toUpperCase()) && /\p{L}/u.test(o.rett.charAt(0)); }
  /* Lager det eleven ser: noen ord med feil forbokstav, alt etter nivå */
  function feilVersjon(ord, niv) {
    var feil = { start: true, navn: niv >= 1, sted: niv >= 2, klubb: niv >= 2 };
    ord.forEach(function (o) { o.vist = o.rett; if (kanByttes(o) && (o.start || feil[o.type])) o.vist = liten(o.rett); });
    if (niv >= 3) {   // feil stor bokstav midt i setningen (ukedager, måneder og vanlige ord)
      var kand = ord.filter(function (o) { return !o.start && (o.type === 'vanlig' || o.type === 'dag') && o.rett.length > 2 && kanByttes(o); });
      bland(kand).slice(0, Math.random() < 0.5 ? 1 : 2).forEach(function (o) { o.vist = stor(o.rett); });
    }
    return ord;
  }
  var TAKTIKK_INSTR = [
    'Hvilket ord skal ha stor forbokstav? Trykk på det.',
    'Første ord og navn på personer skal ha stor forbokstav. Trykk på ordene som er feil.',
    'Navn på personer, steder og klubber skal ha stor forbokstav. Trykk på ordene som er feil.',
    'Noen ord har stor bokstav som skal være liten, og noen har liten som skal være stor. Trykk for å rette.',
    'Her er det to setninger. Husk stor bokstav etter punktum! Trykk på ordene som er feil.',
    'Skriv setningen riktig: stor bokstav der det skal være, og punktum til slutt.'
  ];
  function taktikkStart() {
    var S = NA.S, id = 'taktikk', antall = STYKKER.taktikk, nr = 0, feilA = [], merke = null;
    var neste = function () {
      if (nr >= antall) return ferdigMed({ merke: merke });
      prog(antall, nr, feilA);
      var niv = velgNiv(S, id), forsok = 0;
      var setn = [feilVersjon(lagSetning(S), Math.min(niv, 3))];
      if (niv === 4) setn.push(feilVersjon(lagSetning(S), 3));   // to setninger bare på nivå 5. «Skriv selv» har én, så det ikke blir for mye å skrive
      var alle = []; setn.forEach(function (s) { s.forEach(function (o, i) { o.slutt = i === s.length - 1; alle.push(o); }); });
      var instr = TAKTIKK_INSTR[niv];
      var inn = $('oInn');
      var fasit = setn.map(function (s) { return s.map(function (o) { return o.rett; }).join(' ') + '.'; }).join(' ');
      var skriv = niv >= 5;
      inn.innerHTML = '<div class="o-oppg">' + (niv < S.ferd[id].niv ? '<span class="merke">Repetisjon</span>' : '') +
        '<div class="o-rad"><p class="o-instr">' + instr + '</p>' + lesKnapp(instr) + '</div>' +
        (skriv ? '<p class="o-setning les">' + esc(fasit.toLowerCase()) + '</p><input type="text" id="oSkriv" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Skriv setningen riktig">'
               : '<p class="o-setning" id="oSetn">' + alle.map(function (o, i) { return (kanByttes(o) ? '<button class="o-ord" data-i="' + i + '">' + esc(o.vist) + '</button>' : '<span class="o-fast">' + esc(o.vist) + '</span>') + (o.slutt ? '<span class="o-pkt">.</span>' : ''); }).join(' ') + '</p>') +
        '<div id="oHjelp" class="o-hjelp"></div></div>' +
        '<div class="rad o-under"><button class="gull" id="oSjekk">Ferdig ✓</button><button class="sek" id="oVis">💡 Regelen</button><span class="liten" id="oMld" role="status"></span></div>';
      koblLes(inn);
      autoLes(S, instr);
      $('oVis').onclick = function () {
        $('oHjelp').innerHTML = '<b>Stor forbokstav:</b> først i en setning, og på navn (personer, steder, klubber).<br><b>Liten forbokstav:</b> vanlige ord, ukedager og måneder (lørdag, mai) og «jeg» midt i en setning.';
        $('oHjelp').classList.add('apen'); si($('oHjelp').innerText);
      };
      if (!skriv) inn.querySelectorAll('.o-ord').forEach(function (b) {
        b.onclick = function () { var o = alle[+b.dataset.i]; var c = o.vist.charAt(0); o.vist = (c === c.toUpperCase() ? liten : stor)(o.vist); b.textContent = o.vist; b.classList.remove('feil'); b.classList.add('endret'); };
      });
      else setTimeout(function () { var f = $('oSkriv'); if (f) f.focus(); }, 50);
      var ok = function () {
        var m = registrer(S, id, niv, forsok === 0); if (m) merke = m;
        feilA[nr] = forsok > 0; nr++; lagre();
        $('oMld').innerHTML = '<b class="ok">' + velg(['Riktig! ⚽', 'Helt riktig!', 'Strålende!']) + '</b>';
        $('oSjekk').disabled = true; setTimeout(neste, 1100);
      };
      var feilMed = function (tekst) {
        forsok++;
        if (forsok === 1) { $('oMld').innerHTML = '<b class="nei">' + tekst + '</b>'; return; }
        registrer(S, id, niv, false); feilA[nr] = true; nr++; lagre();
        $('oHjelp').innerHTML = 'Slik skal det være: <b>' + esc(fasit) + '</b>'; $('oHjelp').classList.add('apen');
        $('oMld').innerHTML = '';
        $('oSjekk').textContent = 'Neste ▶'; $('oSjekk').onclick = neste;
      };
      $('oSjekk').onclick = function () {
        if (skriv) {
          var svar = $('oSkriv').value.trim().replace(/\s+/g, ' ');
          if (svar === fasit) return ok();
          var fs = fasit.split(' '), ss = svar.split(' '), galt = [];
          fs.forEach(function (w, i) { if (ss[i] !== w) galt.push(i); });
          var t = !/[.!?]$/.test(svar) ? 'Husk punktum til slutt.' : (ss.length !== fs.length ? 'Sjekk at alle ordene er med.' : 'Sjekk ord nummer ' + galt.map(function (i) { return i + 1; }).join(', ') + '.');
          return feilMed(t);
        }
        var galt2 = 0;
        inn.querySelectorAll('.o-ord').forEach(function (b) { var o = alle[+b.dataset.i]; var g = o.vist !== o.rett; b.classList.toggle('feil', g); if (g) galt2++; });
        if (!galt2) { inn.querySelectorAll('.o-ord').forEach(function (b) { b.classList.add('rett'); }); return ok(); }
        feilMed(galt2 === 1 ? 'Ett ord er feil. Det er merket med rødt.' : galt2 + ' ord er feil. De er merket med rødt.');
      };
    };
    neste();
  }

  /* =====================================================================
     📸 FOTOVEGGEN – «Jeg ser»-setninger
     Bildene: legg nye fotballbilder i BILDER. Ordlista sier hva som finnes i
     bildet (stammer: «ball» dekker ball/ballen/baller). Står ikke ordet på lista,
     får eleven et «sjekk stavingen»-tips, og den voksne ser setningen merket.
     Tjue fotball-myldrebilder i bilder/ (laget i Higgsfield, nano_banana_2: 1–12 17.12.2026, 13–20 20.12.2026).
     ===================================================================== */
  var LB = 'bilder/jegser-';
  function bilde(nr, alt, ord) { return { src: LB + nr + '.jpg', alt: alt, ord: ord.split(' ') }; }
  var BILDER = [
    bilde('01', 'Garderoben', 'garderob benk sko fotballsko støvl sokk leggskinn skinn håndkle håndklær dusj såp flask vannflask bag veske sekk skap klokk ball fotball tavl speil hund banan skall plaster skrin førstehjelp søppel kass bøtt jakk genser caps lue knagg drakt shorts gulv vegg gardin boks'),
    bilde('02', 'Trening på fotballbanen', 'kjegl mål nett ball fotball trener fløyt flask vannflask stig sykkel gjerd tre trær fugl katt hund benk sekk sol sky fly hus busk gress keeper hanske drakt ban'),
    bilde('03', 'Kamp på stadion', 'stadion tribun publikum supporter flagg skjerf tromm dommer fløyt keeper hanske mål nett ball fotball lys lyskaster kamera ballong bjørn bamse maskot due fugl stig pølse vogn pokal bord duk sky tre trær caps lue gjerd'),
    bilde('04', 'Kiosken ved banen', 'kiosk pølse is iskrem popkorn vaffel vafler saft brus flask kaffe kopp kak kasseapparat søppel bord stol parasoll paraply barnevogn vogn baby hund måk fugl epl banan kass frukt ball fotball sykkel mål ban tre sky mann dame'),
    bilde('05', 'Bussen til bortekamp', 'buss sjåfør bag veske sekk ball fotball kart matpakk brødskiv flask fjell sjø vann innsjø båt seilbåt seil ku kyr sau gård låv fjøs silo traktor bru bro tunnel tre trær elg foss kirk vei blomst sky gjerd ratt hjul vindu sete stol helikopter geit lupin'),
    bilde('06', 'Vintertrening i snøen', 'snø snømann skjerf lue vott ball fotball mål nett spad måk traktor brøytebil bil kjelk akebrett ski stav istapp hytt pip røyk gran tre trær termos kopp rev hare kanin snøball lykt lamp benk bord skog fjell sky jakk gulrot nes'),
    bilde('07', 'Fotball på stranda', 'strand sand hav sjø vann bølg mål nett ball fotball sandslott slott bøtt spad parasoll paraply håndkle håndklær båt seilbåt seil fyrtårn tårn måk fugl krabb skjell sjøstjern stjern is iskrem kjølebag boks kass solbrill brill drag sol sky flagg brygg tre trær stein'),
    bilde('08', 'Løkkefotball i parken', 'park sekk ryggsekk skolesekk ball fotball hus vindu dør tak pip huske sklie stig tre trær katt hund and ender dam vann benk bok sykkel sparkesykkel lyktestolp lykt stolp postkass kass blomst tulipan ros roser busk gjerd mur port bestemor barnevogn vogn baby sti vei sky gress'),
    bilde('09', 'Fest i klubbhuset', 'fest pokal medalj ballong konfetti kak pizz saft brus kopp glass bord duk stol gitar høyttaler musikk kamera bild foto flagg girland gave pakk ball fotball hund hatt tallerken lys gardin vindu vegg flask'),
    bilde('10', 'Sportsbutikken', 'butikk sko fotballsko ball fotball drakt skjort genser kleshenger henger hanske keeperhansk leggskinn speil kasseapparat kass pose bag veske sokk caps lue flask dukk gardin forheng plant blomst pott klokk mål nett hyll kurv ekspeditør gulv'),
    bilde('11', 'Gjørmekamp i regnet', 'regn sky dråp regndråp paraply støvl gummistøvl regnjakk jakk sølepytt pytt gjørm søle ball fotball mål nett frosk snegl mark meitemark and regnbue bil vindusvisker termos kopp håndkle telt kirk hus tre trær gjerd'),
    bilde('12', 'Fotballeir i skogen', 'leir telt bål pølse pinn sovepos pose lommelykt lykt gitar måne stjern ugl tre trær pinnsvin hjort rådyr dyr ball fotball mål nett vann sjø kano båt åre årer brygg sekk skumfidus stokk sti skog gress siv blomst keeper flagg'),
    bilde('13', 'Kveldstrening under flomlyset', 'kveld flomlys lys lyskaster mast kunstgress mål nett ball fotball kjegl ballsekk sekk flask vannflask benk bag veske bil frontlys lykt sykkel lamp måne stjern ugl rev gate gatelys lyktestolp hus vindu gjerd tavl resultattavl snømann trener fløyt notatblokk klipptavl drakt'),
    bilde('14', 'Utstyrsboden', 'bod skur hyll ball fotball pump ballpump nett ballnett sekk kjegl vest overtrekksvest knagg gressklipper klipper kritt merkemaskin rive spade trillebår maling boks stig verktøy verktøykass hammer skrutrekker kost bøtt skrin førstehjelp hjørneflagg flagg lommelykt lykt edderkopp spindelvev nett mus vindu trener'),
    bilde('15', 'Høstkamp i løvfall', 'høst løv blad blader haug mål nett ball fotball keeper hanske dommer fløyt støvl gummistøvl rive epl epletre tre trær ekorn nøtt pinnsvin sopp kråk fugl trillebår fugleskremsel drag sky vind sølepytt pytt benk hund bånd paraply termos kopp foreldre'),
    bilde('16', 'Friminutt i skolegården', 'skole skolegård friminutt vindu klokk bjell flagg flaggstang mål ball fotball basketball kurv huske sklie sandkass sand bøtt spade hoppetau paradis kritt benk sekk skolesekk matboks matpakk lærer fløyt kopp kaffe sykkel sykkelstativ sparkesykkel fugl gjerd katt tre trær søppel søppelkass'),
    bilde('17', 'Sommercup med telt og grill', 'sommer cup turnering bane mål nett ball fotball telt grill pølse is iskrem kiosk pokal medalj bord høyttaler stolpe flagg vimpel ballong stol campingstol pledd teppe kurv piknik parasoll kran vann bøtt kors førstehjelp hund baby barnevogn vogn sol sky fugl tre trær bil parkering'),
    bilde('18', 'Fotball på gården', 'gård låv fjøs hus våningshus traktor høyvogn vogn høy høyball rundball ball fotball høne hane kylling gris søle ku kyr sau hest gjerd geit katt stolpe hund høygaffel gaffel melkespann spann trau vann epletre tre epl fugleskremsel trillebår vindfløy dam and ender åker fjell sol sky bonde'),
    bilde('19', 'Fotball på 17. mai', 'syttende mai nasjonaldag tog barnetog flagg bunad korps tromm trompet basun trombone ballong is iskrem pølse barnevogn vogn baby sykkel bånd sløyfe bjørk tre trær flaggstang hus kirk benk hund kamera mål ball fotball sol sky fugl drakt lag'),
    bilde('20', 'Med ferja til bortekamp', 'ferje ferj båt dekk kaptein lue bil buss livbøye bøye redningsvest vest livbåt anker tau skorstein røyk flagg måk fugl ball fotball bag veske sekk kikkert kafé kafe vaffel vafler kakao sjokolade benk fyrtårn tårn fjell foss fiskebåt seilbåt seil sel stein fisk fjord sjø vann sky sol trener')
  ];
  var JS_FELLES = ['barn', 'gutt', 'jent', 'spiller', 'venn', 'lag', 'mann', 'menn', 'dame', 'voksn', 'voksen', 'trener', 'ball', 'fotball'];
  var JS_END = ['', 'e', 'en', 'a', 'er', 'ene', 'et', 'r', 'ne', 'n', 's', 'ar', 'ane', 't', 'te'];
  function jsPasser(w, s) {
    for (var i = 0; i < JS_END.length; i++) { var h = s + JS_END[i]; if (w === h) return true; if (s.length >= 4 && w.length > h.length + 1 && w.slice(-h.length) === h) return true; }
    return false;
  }
  function jsOrdOk(t, b) {
    var ord = String(t || '').toLowerCase().replace(/^\s*jeg\s+ser\s+/, '').split(/[^\p{L}-]+/u), liste = JS_FELLES.concat(b.ord);
    return ord.some(function (w) { return w && liste.some(function (s) { return jsPasser(w, s); }); });
  }
  /* Feilen eleven får beskjed om (null = setningen er i orden) */
  function jsFeil(t) {
    t = String(t || '').trim();
    if (!t) return 'tom';
    if (!/^jeg\s+ser\s+\S+/i.test(t)) return 'jegser';
    if (!/^Jeg/.test(t)) return 'storJ';
    if (!/[.!?]$/.test(t)) return 'punktum';
    return null;
  }
  var JS_MLD = { tom: 'Skriv en setning her.', jegser: 'Setningen skal begynne med «Jeg ser».', storJ: 'Husk stor J i «Jeg». Det er først i setningen!', punktum: 'Husk punktum til slutt.' };
  function holdeknapp(b, ferdig) {
    b.classList.add('o-hold'); b.style.setProperty('--hold', HOLDTID + 'ms');
    b.innerHTML = '<span class="o-holdfyll"></span><span class="o-holdtekst">' + b.innerHTML + '</span>';
    var t = null, slutt = function () { b.classList.remove('holder'); if (t) { clearTimeout(t); t = null; } };
    b.addEventListener('pointerdown', function (e) { if (b.disabled) return; e.preventDefault(); slutt(); b.classList.add('holder'); t = setTimeout(function () { t = null; ferdig(); }, HOLDTID); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, slutt); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ferdig(); } });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  OPPG.holdeknapp = holdeknapp;
  function jegserStart() {
    var S = NA.S, f = S.ferd.jegser;
    if (!f.aktivt) {
      f.aktivt = { bilde: nesteBilde(f), setn: ['', '', '', '', ''], sendt: false };
      lagre();
    }
    if (S.innst.jegser === 'ark') jsArk(); else if (f.aktivt.sendt) jsVoksen(); else jsSkriv();
  }
  function venterPaa(f, n) { return (f.venter || []).some(function (v) { return v.bilde === n; }); }
  function nesteBilde(f) {   // første bilde som ikke er godkjent eller ligger hos læreren
    var igjen = []; for (var n = 0; n < BILDER.length; n++) if (f.ferdig.indexOf(n) < 0 && !venterPaa(f, n)) igjen.push(n);
    if (igjen.length) return igjen[0];
    var ledig = []; for (n = 0; n < BILDER.length; n++) if (!venterPaa(f, n)) ledig.push(n);
    return ledig.length ? velg(ledig) : rnd(BILDER.length);
  }
  /* «Jeg ser» på arbeidsark: eleven skriver på arket (skrives ut fra lærersiden) og sender det til læreren.
     Økta regnes som gjort når arket er sendt. Merket og målet kommer når læreren godkjenner. */
  function jsArk() {
    var S = NA.S, f = S.ferd.jegser, a = f.aktivt, b = BILDER[a.bilde];
    var instr = 'Finn arbeidsarket med bilde nummer ' + TALLORD[a.bilde + 1] + '. Skriv fem setninger som begynner med «Jeg ser». Husk stor J og punktum. Gi arket til læreren, og trykk på «Send til læreren».';
    $('oInn').innerHTML = '<div class="o-js">' + jsBilde(b) + '<div><div class="o-rad"><p class="o-instr">' + instr + '</p>' + lesKnapp(instr) + '</div>' +
      '<p class="o-arknr">📄 Arbeidsark nr. <b>' + (a.bilde + 1) + '</b> · ' + esc(b.alt) + '</p>' +
      ((f.venter || []).length ? '<p class="liten">Hos læreren nå: ' + f.venter.map(function (v) { return 'nr. ' + (v.bilde + 1); }).join(', ') + '</p>' : '') +
      '</div></div><div class="rad o-under"><button class="gull" id="oSend">📨 Send til læreren</button><span class="liten" id="oMld" role="status"></span></div>';
    koblLes($('oInn')); autoLes(S, instr);
    $('oBilde').onclick = function () { jsStort(b); };
    $('oSend').onclick = function () {
      if (!venterPaa(f, a.bilde)) f.venter.push({ bilde: a.bilde, t: Date.now() });
      delete f.aktivt; lagre();
      var t = 'Arket er sendt. Du får beskjed når læreren har godkjent det.';
      $('oInn').innerHTML = '<div class="o-sendt"><div class="o-sendtik">📨</div><p class="o-instr">' + t + '</p>' + lesKnapp(t) + '<div class="rad"><button id="oVidere">Videre ▶</button></div></div>';
      koblLes($('oInn')); si(t);
      $('oVidere').onclick = function () { ferdigMed({ sendt: true }); };
    };
  }
  var TALLORD = ['null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten', 'tjue'];
  /* Bildet er godkjent (på iPaden eller på lærersiden). Gir mål i rapporten og merke. */
  function jegserGodkjent(S, bilde) {
    var f = S.ferd.jegser;
    if (f.ferdig.indexOf(bilde) < 0) f.ferdig.push(bilde);
    var antall = f.ferdig.length, mid = antall <= 1 ? 0 : antall <= 5 ? 1 : antall <= 10 ? 2 : 3;
    for (var i = 0; i < JEGSER_SETNINGER; i++) logg('jegser-' + (mid + 1), true);
    var merke = null;
    if ((antall === 1 && f.niv === 0) || (antall === 5 && f.niv === 1) || (antall === 10 && f.niv === 2) || (antall === 20 && f.niv === 3)) merke = nyttNivaa(S, 'jegser');
    return merke;
  }
  OPPG.BILDER = function () { return BILDER.map(function (b, i) { return { nr: i + 1, navn: b.alt, src: b.src }; }); };
  /* Svar fra lærersiden (elever/<kode>/innst/opprykk). Gir tilbake det eleven skal få beskjed om. */
  OPPG.brukLaerer = function (S, L) {
    OPPG.init(S);
    var ut = [], f = S.ferd.jegser, svar = (L && L.svar) || {};
    f.venter = (f.venter || []).filter(function (v) {
      var x = svar[v.bilde]; if (!x || !(x.t >= v.t)) return true;
      if (x.s === 'ok') ut.push({ type: 'ok', bilde: v.bilde, navn: BILDER[v.bilde].alt, merke: jegserGodkjent(S, v.bilde) });
      else ut.push({ type: 'nei', bilde: v.bilde, navn: BILDER[v.bilde].alt });
      return false;
    });
    return ut;
  };
  function jsBilde(b) { return '<button class="o-jsbilde" id="oBilde" aria-label="Se bildet stort"><img src="' + b.src + '" alt="' + esc(b.alt) + '"><span>🔍 Større</span></button>'; }
  function jsStort(b) { var d = document.createElement('div'); d.className = 'o-jsstor'; d.innerHTML = '<img src="' + b.src + '" alt=""><span>Trykk for å lukke</span>'; d.onclick = function () { d.remove(); }; document.body.appendChild(d); }
  function jsSkriv() {
    var S = NA.S, a = S.ferd.jegser.aktivt, b = BILDER[a.bilde];
    var instr = 'Se godt på bildet. Skriv fem setninger som begynner med «Jeg ser». Husk stor J og punktum.';
    $('oInn').innerHTML = '<div class="o-js">' + jsBilde(b) + '<div><div class="o-rad"><p class="o-instr">' + instr + '</p>' + lesKnapp(instr) + '</div><ol class="o-jsliste">' +
      a.setn.map(function (t, i) { return '<li><input class="o-jsinn" data-i="' + i + '" value="' + esc(t) + '" maxlength="90" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="none" aria-label="Setning ' + (i + 1) + '"></li>'; }).join('') +
      '</ol></div></div><div class="rad o-under"><button class="gull" id="oSjekk">Ferdig – vis til en voksen ▶</button><span class="liten" id="oMld" role="status"></span></div>';
    koblLes($('oInn')); autoLes(S, instr);
    $('oBilde').onclick = function () { jsStort(b); };
    var felt = [].slice.call(document.querySelectorAll('.o-jsinn'));
    var ta = function () { a.setn = felt.map(function (x) { return x.value.trim().replace(/\s+/g, ' '); }); lagre(); };
    var merk = function (x) { var li = x.parentNode, e = jsFeil(x.value); li.classList.toggle('ok', !e && jsOrdOk(x.value, b)); li.classList.toggle('ukjent', !e && !jsOrdOk(x.value, b)); li.classList.remove('feil'); };
    felt.forEach(function (x, i) {
      merk(x);
      x.addEventListener('input', function () { merk(x); $('oMld').textContent = ''; });
      x.addEventListener('change', ta);
      x.addEventListener('blur', function () { var e = jsFeil(x.value); if (e && e !== 'tom') { $('oMld').innerHTML = '<b class="nei">Setning ' + (i + 1) + ': ' + JS_MLD[e] + '</b>'; if (e === 'storJ') si(JS_MLD[e]); } });
      x.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ta(); if (felt[i + 1]) felt[i + 1].focus(); else x.blur(); } });
    });
    var advart = '';
    $('oSjekk').onclick = function () {
      ta();
      var lik = function (i) { return a.setn.map(function (t) { return t.toLowerCase(); }).indexOf(a.setn[i].toLowerCase()) !== i; };
      var forste = null;
      felt.forEach(function (x, i) { var e = jsFeil(a.setn[i]) || (lik(i) ? 'lik' : null); x.parentNode.classList.toggle('feil', !!e); if (e && !forste) forste = [i, e]; });
      if (forste) { var t = forste[1] === 'lik' ? 'To setninger er like. Skriv noe nytt du ser.' : JS_MLD[forste[1]]; $('oMld').innerHTML = '<b class="nei">Setning ' + (forste[0] + 1) + ': ' + t + '</b>'; si(t); return; }
      var ukj = []; a.setn.forEach(function (t, i) { if (!jsOrdOk(t, b)) ukj.push(i + 1); });
      var nokkel = ukj.join(',') + '|' + a.setn.join('|');
      if (ukj.length && advart !== nokkel) { advart = nokkel; $('oMld').innerHTML = '<b class="nei">Sjekk setning ' + ukj.join(' og ') + '.</b> Er ordet skrevet riktig? Er du sikker, trykker du «Ferdig» en gang til.'; return; }
      a.sendt = true; lagre(); jsVoksen();
    };
  }
  function jsVoksen() {
    var S = NA.S, a = S.ferd.jegser.aktivt, b = BILDER[a.bilde], hand = false;
    var instr = hand ? 'Se godt på bildet. Skriv fem setninger på arket ditt. Alle begynner med «Jeg ser». Husk stor J og punktum. Vis arket til en voksen når du er ferdig.' : 'Bra jobba! Vis setningene til en voksen.';
    $('oInn').innerHTML = '<div class="o-js">' + jsBilde(b) + '<div><div class="o-rad"><p class="o-instr">' + instr + '</p>' + lesKnapp(instr) + '</div>' +
      (hand ? '<p class="liten">✏️ Skriv for hånd på et ark. Fem setninger.</p>' : '<ol class="o-jsliste les">' + a.setn.map(function (t) { return '<li' + (jsOrdOk(t, b) ? '' : ' class="ukjent"') + '>' + esc(t) + '</li>'; }).join('') + '</ol>') +
      '</div></div><div class="o-voksen"><small>Til den voksne: Les setningene sammen med eleven. Sjekk stor J i «Jeg», punktum og at setningene passer til bildet. Hold så «Godkjenn» inne.' +
      (!hand && a.setn.some(function (t) { return !jsOrdOk(t, b); }) ? ' <b>Setninger merket med ? har et ord som ikke står på ordlista for bildet.</b>' : '') + '</small>' +
      '<div class="rad">' + (hand ? '' : '<button class="sek" id="oRett">✏️ Må rettes</button>') + '<button id="oGodkjenn">✓ Godkjenn</button></div></div>';
    koblLes($('oInn')); autoLes(S, instr);
    $('oBilde').onclick = function () { jsStort(b); };
    if ($('oRett')) $('oRett').onclick = function () { a.sendt = false; lagre(); jsSkriv(); };
    holdeknapp($('oGodkjenn'), function () {
      var merke = jegserGodkjent(S, a.bilde);
      delete S.ferd.jegser.aktivt;               // setningene slettes når de er godkjent
      lagre();
      ferdigMed({ merke: merke });
    });
  }

  /* =====================================================================
     🥅 SKUDDBANEN – Oppstilling med klosser (verktøyet åpnes inne i verdenen)
     Verktøyet gjør funksjonene sine tilgjengelige i window.__t. Vi velger regneart,
     setter opp vårt eget stykke og venter til eleven har regnet det ut (S.won).
     Nivå opp: 4 av de 5 siste stykkene uten feil, eller 8 stykker på nivået.
     ===================================================================== */
  function dig(x, p) { return Math.floor(x / Math.pow(10, p)) % 10; }
  function mente(a, b) { var k = 0, n = 0; for (var p = 0; p < 4; p++) { k = (dig(a, p) + dig(b, p) + k) >= 10 ? 1 : 0; n += k; } return n; }
  function laan(a, b) { var l = 0, n = 0; for (var p = 0; p < 4; p++) { var e = dig(a, p) - l; l = e < dig(b, p) ? 1 : 0; n += l; } return n; }
  function skuddStykke(niv) {
    var a, b, op = '+';
    if (niv === 7) niv = velg([1, 3, 4, 5, 6]);
    switch (niv) {
      case 0: do { a = mellom(10, 88); b = mellom(10, 88); } while (mente(a, b) || a + b > 99); break;
      case 1: do { a = mellom(12, 79); b = mellom(12, 79); } while (!mente(a, b) || a + b > 99); break;
      case 2: op = '-'; do { a = mellom(25, 99); b = mellom(10, 88); } while (b >= a || laan(a, b)); break;
      case 3: op = '-'; do { a = mellom(30, 99); b = mellom(11, 89); } while (b >= a || !laan(a, b)); break;
      case 4: do { a = mellom(102, 789); b = mellom(102, 789); } while (!mente(a, b) || a + b >= 1000); break;
      case 5: op = '-'; do { a = mellom(300, 999); b = mellom(101, 899); } while (b >= a || !laan(a, b) || dig(a, 1) === 0); break;
      default: op = '-'; do { a = mellom(2, 9) * 100 + mellom(1, 8); b = mellom(101, 899); } while (b >= a || dig(b, 0) <= dig(a, 0)); break;
    }
    return { a: a, b: b, op: op };
  }
  /* Fotballord i klosseverktøyet (stilen står i klosser-fotball.css) */
  function fotballOrd(d) {
    try {
      var t = d.querySelector('.matc > .ttl'); if (t) t.textContent = 'Banen';
      var kc = d.getElementById('keyC'); if (kc) kc.textContent = 'minnetall (vekslet)';
      var hb = d.getElementById('hintB'); if (hb) hb.textContent = 'Treneren viser neste steg';
    } catch (e) {}
  }
  /* Minus: eleven trykker på ballene for å ta dem bort.
     Verktøyet selv tar bare imot trykk oppe blant ballene, og bare når treneren har startet
     «ta bort»-steget. Her gjør vi resten:
     – trykk hvor som helst i kolonnen pila viser (også på «tatt bort»-merket nederst) tar en ball
     – trykk før steget er startet, starter steget, og trykkene tas når steget er klart
     – trykk mens treneren snakker, huskes og tas når steget er klart */
  function trykkBort(w, d, T) {
    var mat = d.getElementById('mat'); if (!mat || mat._trykkBort) return; mat._trykkBort = true;
    var NAVN = ['enere', 'tiere', 'hundrere', 'tusenere'], NAVNE = ['enerne', 'tierne', 'hundrerne', 'tusenerne'];
    var venter = null, vakt = null;
    function taBall(p) {   // tar én ball i kolonne p ved å trykke på den for eleven
      var kol = d.getElementById('mc' + p), sone = kol && kol.querySelector('[data-z=a]'); if (!sone) return false;
      var b = [].slice.call(sone.querySelectorAll('.blk:not(.took)')).pop(); if (!b) return false;
      var r = b.getBoundingClientRect();
      b.dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
      return true;
    }
    function kø(p, n) {   // husk trykk til steget for kolonne p er klart
      if (venter && venter.p === p) venter.n += n; else venter = { p: p, n: n };
      if (vakt) return;
      var runder = 0;
      vakt = setInterval(function () {
        if (++runder > 200 || !venter) { clearInterval(vakt); vakt = null; venter = null; return; }
        if (T.S.tapP !== venter.p) return;
        var v = venter; venter = null; clearInterval(vakt); vakt = null;
        for (var k = 0; k < v.n; k++) taBall(v.p);
      }, 100);
    }
    mat.addEventListener('pointerdown', function (e) {
      var S = T.S; if (!S || S.op !== '-' || S.phase !== 'solve' || S.demo) return;
      var kol = e.target.closest && e.target.closest('[id^="mc"]'); if (!kol) return;
      var p = +kol.id.slice(2);
      if (S.tapP != null) {   // treneren venter på at ballene trykkes bort
        if (p !== S.tapP) { w.say && w.say('Trykk på ballene hos ' + NAVNE[S.tapP] + ', der pila viser.'); return; }
        var sone = kol.querySelector('[data-z=a]');
        if (sone && sone.contains(e.target)) return;   // blant ballene: verktøyet tar trykket selv
        e.preventDefault(); taBall(p); return;
      }
      var neste = -1;
      for (var i = 0; i < S.mcols; i++) if (!S.done[i]) { neste = i; break; }
      if (neste < 0) return;
      var st = S.mat[neste], har = st.t + st.g - st.r;
      if (S.busy) { if (p === neste && st.s && har >= st.s) kø(p, 1); return; }   // treneren snakker: ta trykket når steget er klart
      if (p !== neste) { w.say && w.say('Begynn med ' + NAVNE[neste] + '. Trykk på ballene der.'); return; }
      if (!st.s) return;
      if (har < st.s) { w.say && w.say(['Det er ikke mange nok ' + NAVN[p] + ' til å ta bort ' + st.s + '.', 'Trykk på den grønne knappen for å veksle.']); return; }
      T.step(p); kø(p, 1);
    });
  }
  /* Ballene på banen: så store som det er plass til (CSS-variabelen --b i klosser-fotball.css).
     Verktøyet regner ut plassen for sine egne, mindre klosser (--u og min-height på #mat).
     Her prøver vi oss fram, kolonne for kolonne, til den største ballstørrelsen der alt får plass
     innenfor den høyden. Enerne og tierne regnes med samme ballstørrelse (tierens baller tegnes litt mindre, se CSS).
     Ballene blir ikke større i løpet av et stykke, bare mindre hvis det trengs (f.eks. etter veksling). */
  /* Hvor mange baller hver sone får på det meste i stykket (alle sifrene skrevet, minnetall og veksling med).
     Brukes så ballene har rett størrelse fra første siffer, og ikke krymper når eleven skriver det andre tallet. */
  function ballMaks(T, p) {
    var a = T.S.a || 0, b = T.S.b || 0, z = { a: dig(a, p), b: dig(b, p), c: 0 };
    if (T.S.op === '-') {   // lån: kolonnen kan få 10 til
      var l = 0; for (var q = 0; q <= p; q++) { var e = dig(a, q) - l, lan = e < dig(b, q); if (q === p && lan) z.a += 10; l = lan ? 1 : 0; }
    } else {   // minnetall inn i kolonnen
      var k = 0; for (var q2 = 0; q2 < p; q2++) k = (dig(a, q2) + dig(b, q2) + k) >= 10 ? 1 : 0; z.c = k;
    }
    return z;
  }
  function ballPlass(w, d, T) {
    var mat = d.getElementById('mat'); if (!mat || mat._ballPlass) return; mat._ballPlass = true;
    var maks = {}, venter = false, TAK = 46, obs;
    function fyllOpp() {   // usynlige plassholdere, så målingen gjelder hele stykket
      var lagt = [];
      [].forEach.call(mat.querySelectorAll('.mcol'), function (k) {
        var p = +k.id.slice(2), mx = ballMaks(T, p);
        ['a', 'b', 'c'].forEach(function (zn) {
          var z = k.querySelector('.zone[data-z=' + zn + ']'); if (!z || z.classList.contains('zs')) return;
          for (var n = z.querySelectorAll('.blk').length; n < mx[zn]; n++) {
            var e = d.createElement('div'); e.className = 'blk p' + Math.min(p, 3) + ' ca'; e.style.visibility = 'hidden'; z.appendChild(e); lagt.push(e);
          }
        });
      });
      return lagt;
    }
    function settB(k, b) { k.style.setProperty('--b', b + 'px'); }
    function passer(k, H) {
      if (mat.getBoundingClientRect().height > H + 1) return false;
      return [].every.call(k.querySelectorAll('.zone'), function (z) { return z.scrollWidth <= z.clientWidth + 1; });
    }
    function storst(k, H, lo, hi) {   // største b for kolonne k (de andre står små imens)
      settB(k, hi); if (passer(k, H)) return hi;
      for (var i = 0; i < 8; i++) { var m = (lo + hi) / 2; settB(k, m); if (passer(k, H)) lo = m; else hi = m; }
      settB(k, lo); return lo;
    }
    function tilpass() {
      venter = false;
      var u = parseFloat(mat.style.getPropertyValue('--u')) || 17, H = parseFloat(mat.style.minHeight) || 0;
      var kol = [].slice.call(mat.querySelectorAll('.mcol'));
      if (!H || !kol.length) return;
      var mh = mat.style.minHeight; mat.style.minHeight = '0px';
      var lagt = fyllOpp();
      var lo = Math.floor(u * 0.55);
      kol.forEach(function (k) { settB(k, lo); });
      var b = {};
      kol.forEach(function (k) { b[k.id] = storst(k, H, lo, Math.min(maks[k.id] || TAK, TAK)); settB(k, lo); });
      var et = Math.min(b.mc0 || TAK, b.mc1 || TAK);   // enere og tiere: samme ballstørrelse
      kol.forEach(function (k) {
        var v = (k.id === 'mc0' || k.id === 'mc1') ? et : Math.min(b[k.id], et);
        v = Math.floor(v * 10) / 10; settB(k, v);
        if (!maks[k.id]) maks[k.id] = v;
      });
      lagt.forEach(function (e) { e.remove(); }); if (obs) obs.takeRecords();
      mat.style.minHeight = mh;
    }
    function snart() { if (!venter) { venter = true; w.requestAnimationFrame(tilpass); } }
    obs = new w.MutationObserver(snart); obs.observe(mat, { childList: true, subtree: true });
    w.addEventListener('resize', function () { maks = {}; snart(); });
    mat._nyttStykke = function () { maks = {}; snart(); };   // brukes ved testing
    snart();
  }
  /* iPad: lyden i verktøyet spilles først når eleven har trykket inne i det. Verktøyet sier fra
     (hendelsen «tale-blokkert») og spiller det som ble stoppet ved første trykk. Her vises en knapp å trykke på. */
  function taleKnapp(w, d) {
    w.addEventListener('tale-blokkert', function () {
      if (d.getElementById('fbTale')) return;
      var k = d.createElement('button'); k.id = 'fbTale'; k.type = 'button'; k.textContent = '🔊 Trykk for å høre treneren';
      k.style.cssText = 'position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);z-index:99;font-family:inherit;font-weight:700;font-size:26px;line-height:1.2;padding:22px 34px;border-radius:999px;border:4px solid #1f3b2c;background:#f2c230;color:#1f3b2c;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer';
      k.addEventListener('click', function () { k.remove(); });
      d.body.appendChild(k);
    });
  }
  function skuddStart() {
    var S = NA.S, id = 'skudd', f = S.ferd[id], niv = velgNiv(S, id), st = skuddStykke(niv);
    var stykke = st.a + (st.op === '+' ? ' + ' : ' − ') + st.b;
    $('lag').querySelector('.dialog').classList.add('full');
    $('lag').querySelector('.overlegg').classList.add('helskjerm');   // hele bredden: klosseverktøyet legger arket og klossene side om side fra 980 px
    $('oProg').innerHTML = '<span class="o-stykke">' + stykke + '</span>' + (niv < f.niv ? ' <span class="merke">Repetisjon</span>' : '');
    $('oInn').innerHTML = '<div class="o-iframe"><iframe id="oKl" title="Oppstilling med klosser" src="' + KLOSSER + '"></iframe><div class="o-mal" id="oMal" hidden><p class="stort">⚽ MÅL!</p><button class="gull" id="oVidere">Videre ▶</button></div></div>';
    var ifr = $('oKl'), feil = false, timer = null, startet = false;
    var feilmld = function () { $('oInn').innerHTML = '<p>Klosseverktøyet kunne ikke åpnes her. Prøv en annen stasjon, eller spør en voksen.</p><p class="liten">(Verktøyet må ligge på samme nettsted som verdenen.)</p><button class="sek" data-a="lukk">Tilbake</button>'; };
    ifr.onload = function () {
      var w, T;
      try { w = ifr.contentWindow; T = w.__t; } catch (e) { return feilmld(); }
      if (!T) return feilmld();
      try {
        var d = w.document, css = d.createElement('style');
        css.textContent = '#menuB,#newB,#demoB{display:none!important}';
        d.head.appendChild(css);
        var drakt = d.createElement('link'); drakt.rel = 'stylesheet'; drakt.href = new URL('klosser-fotball.css', location.href).href; d.head.appendChild(drakt);   // fotballdrakt på klossene
        w.__tier25 = true;   // tierne er to rader med fem baller, også når ti enere samles eller en tier deles opp
        T.mGo(T.MOPS[st.op === '+' ? 0 : 1], (String(st.a).length) + ' siffer', 'm' + String(st.a).length);
        /* Lyden slås på uten å trykke på knappen: et trykk leser opp det som står i boblen fra før
           (stykket verktøyet satte opp selv), og da hoppet verktøyet over setninger som var «sagt fra før».
           Boblen tømmes også, så begge setningene i starten blir lest. */
        if (S.innst.klosseLes && !T.S.voice) { T.S.voice = true; var vb = d.getElementById('voiceB'); if (vb) vb.setAttribute('aria-pressed', 'true'); }
        setTimeout(function () { try { var bb = d.getElementById('bub'); if (bb) bb.innerHTML = ''; taleKnapp(w, d); T.setup(st.a, st.b); startet = true; fotballOrd(d); trykkBort(w, d, T); ballPlass(w, d, T); } catch (e) { feilmld(); } }, 120);
      } catch (e) { return feilmld(); }
      timer = setInterval(function () {
        if (!NA || !ifr.isConnected) { clearInterval(timer); return; }
        try {
          if (startet && d.querySelector('#sheet .cell.bad')) feil = true;
          if (startet && T.S.won && T.S.a === st.a && T.S.b === st.b) {
            clearInterval(timer);
            var r = f.s || '';
            var siste5 = (r + (feil ? '0' : '1')).slice(-5), opp = niv === f.niv && ((siste5.length >= 5 && siste5.split('1').length - 1 >= 4) || (f.n || 0) + 1 >= 8);
            var m = registrer(S, id, niv, !feil, { opp: opp });
            lagre();
            setTimeout(function () { $('oMal').hidden = false; $('oVidere').onclick = function () { ferdigMed({ merke: m }); }; $('oVidere').focus(); }, 1600);
          }
        } catch (e) {}
      }, 400);
    };
  }

  /* =====================================================================
     🌭 KIOSKVAKTA og 🎓 TALENTTRENINGA – bonusoppgaver i anleggene
     Fem per treningsøkt i hvert anlegg (telleren ligger i verdenen, S.bonus).
     Kiosken: regnestykker med penger – tilsammen, igjen, det dobbelte og halvparten.
     Akademiet: gangetabellen og hoderegning på nivået eleven står på (teller for nivået).
     Kioskoppgavene har faste varianter (frø), så alle kan være lest inn (lyd/ki-*.mp3).
     ===================================================================== */
  OPPG.BONUS = 5;
  var KI_VAR = 10, KI_TYPER = ['tilsammen', 'igjen', 'dobbelt', 'halvparten'];
  /* Prislista i kiosken. Prisene er faste, så oppgavene bruker alltid de samme prisene.
     Alle prisene er partall, så «halv pris» går opp. */
  var PRISLISTE = [['pølse', 'pølser', 'vare-polse', 26, '🌭'], ['vaffel', 'vafler', 'vare-vaffel', 18, '🧇'], ['bolle', 'boller', 'vare-bolle', 12, '🥯'],
                   ['iskrem', 'iskremer', 'vare-iskrem', 24, '🍦'], ['brus', 'brus', 'vare-brus', 16, '🥤'], ['varm sjokolade', 'varme sjokolader', 'vare-sjokolade', 14, '☕']];
  /* Ikon for en vare. Mangler bildet, vises emojien i stedet. */
  OPPG.vareIk = function (v) { return '<img class="ikon" src="ikoner/' + v[2] + '.webp" alt="" aria-hidden="true" onerror="this.outerHTML=\'' + v[4] + '\'">'; };
  OPPG.PRISLISTE = PRISLISTE;
  function prisliste(merk) {   // tavla som vises over oppgaven. merk = varene oppgaven handler om
    return '<div class="o-prisliste" aria-label="Prisliste"><b>Prisliste</b>' + PRISLISTE.map(function (v) {
      return '<span class="' + (merk.indexOf(v) >= 0 ? 'merk' : '') + '">' + OPPG.vareIk(v) + ' ' + stor(v[0]) + ' <b>' + v[3] + ' kr</b></span>';
    }).join('') + '</div>';
  }
  function kiosk(stor, type, v) {
    var kjr = Math.random; Math.random = fro((stor ? 7919 : 0) + KI_TYPER.indexOf(type) * 1013 + v * 31 + 17);
    try {
      var n1 = velg(NAVN), n2 = velg(NAVN.filter(function (x) { return x !== n1; }));
      var a, b, svar, tekst, hint, ik = '', merk = [];
      var kr = function (x) { return x + ' kroner'; };
      if (!stor) switch (type) {
        case 'tilsammen':
          do { a = velg(PRISLISTE); b = velg(PRISLISTE); } while (a === b || a[3] % 10 + b[3] % 10 < 10);   // med minnetall
          merk = [a, b]; svar = a[3] + b[3];
          tekst = n1 + ' kjøper en ' + a[0] + ' og en ' + b[0] + '. Hvor mye koster det ' + B('tilsammen') + '?';
          hint = 'Se på prislista: en ' + a[0] + ' koster ' + kr(a[3]) + ', og en ' + b[0] + ' koster ' + kr(b[3]) + '. Tilsammen betyr pluss: ' + a[3] + ' + ' + b[3] + '.'; break;
        case 'igjen':
          a = velg(PRISLISTE); b = Math.random() < 0.5 ? 50 : 100; merk = [a]; svar = b - a[3];
          tekst = n1 + ' kjøper en ' + a[0] + ' og betaler med ' + kr(b) + '. Hvor mye får ' + n1 + ' ' + B('igjen') + '?';
          hint = 'Se på prislista: en ' + a[0] + ' koster ' + kr(a[3]) + '. Igjen betyr det som er til overs. Vi regner minus: ' + b + ' − ' + a[3] + '.'; break;
        case 'dobbelt':
          a = velg(PRISLISTE); merk = [a]; svar = 2 * a[3];
          tekst = n1 + ' kjøper to ' + a[1] + '. Det koster ' + B('det dobbelte') + ' av én. Hvor mye må ' + n1 + ' betale?';
          hint = 'Se på prislista: en ' + a[0] + ' koster ' + kr(a[3]) + '. Det dobbelte er to ganger så mye: ' + a[3] + ' + ' + a[3] + '.'; break;
        default:
          a = velg(PRISLISTE); merk = [a]; svar = a[3] / 2;
          tekst = 'Etter kampen er det halv pris i kiosken. Nå koster alt ' + B('halvparten') + ' av vanlig pris. ' + n1 + ' kjøper en ' + a[0] + '. Hvor mye må ' + n1 + ' betale?';
          hint = 'Se på prislista: en ' + a[0] + ' koster ' + kr(a[3]) + '. Halvparten betyr to like store deler. Hvilket tall pluss det samme tallet blir ' + a[3] + '?'; break;
      }
      else switch (type) {
        case 'tilsammen':
          do { a = mellom(120, 680); b = mellom(105, 480); } while (a + b > 999 || !mente(a, b) || a % 10 === 0 || b % 10 === 0);
          svar = a + b; ik = '🌭 🥤';
          tekst = 'Kiosken solgte for ' + kr(a) + ' på lørdag og for ' + kr(b) + ' på søndag. Hvor mye solgte kiosken for ' + B('tilsammen') + '?';
          hint = 'Tilsammen betyr pluss: ' + a + ' + ' + b + '. Still opp og ta enerne først.'; break;
        case 'igjen':
          do { a = mellom(300, 999); b = mellom(101, 899); } while (b >= a || !laan(a, b) || a % 10 === 0);
          svar = a - b; ik = '💰';
          tekst = 'Det er ' + kr(a) + ' i kassa i kiosken. Treneren tar ut ' + kr(b) + ' til nye baller. Hvor mange kroner er ' + B('igjen') + ' i kassa?';
          hint = 'Igjen betyr minus: ' + a + ' − ' + b + '. Still opp og ta enerne først.'; break;
        case 'dobbelt':
          do { a = mellom(105, 480); } while (a % 10 === 0);
          svar = 2 * a; ik = '🧇';
          tekst = 'På lørdag solgte kiosken for ' + kr(a) + '. På søndag var det cup, og kiosken solgte for ' + B('det dobbelte') + '. Hvor mye solgte kiosken for på søndag?';
          hint = 'Det dobbelte er to ganger så mye: ' + a + ' + ' + a + '.'; break;
        default:
          a = 2 * mellom(100, 499); svar = a / 2; ik = '👕';
          tekst = 'Kiosken tjente ' + kr(a) + ' på cupen. ' + B('Halvparten') + ' skal brukes på nye drakter. Hvor mye er halvparten?';
          hint = 'Halvparten betyr to like store deler. Del hundrerne, tierne og enerne hver for seg.'; break;
      }
    } finally { Math.random = kjr; }
    return { vis: (stor ? '<span class="o-varer" aria-hidden="true">' + ik + '</span> ' : prisliste(merk)) + tekst, lang: true, les: tekst, svar: svar, hint: hint, type: type };
  }
  OPPG._kiosk = kiosk; OPPG.KI = { VAR: KI_VAR, TYPER: KI_TYPER };

  /* Rammen og runden for bonusoppgavene. tittel = {navn, ik, under} fra verdenen.
     belonn(riktig) kalles etter hver oppgave og gir tilbake en kort tekst (f.eks. «+9 mynter»). */
  function bonusRunde(type, tittel, antall, belonn) {
    var S = NA.S, nr = 0, feil = [], merke = null, riktige = 0, stor = (S.ferd.skudd ? S.ferd.skudd.niv : 0) >= 4;
    $('lag').innerHTML = '<div class="overlegg"><div class="dialog oppg" role="dialog" aria-modal="true" aria-label="' + esc(tittel.navn) + '">' +
      '<div class="o-topp"><span class="o-ik" aria-hidden="true">' + tittel.ik + '</span><span class="o-tittel"><b>' + esc(tittel.navn) + '</b><small>' + esc(tittel.under) + '</small></span>' +
      '<button class="sek o-lukk" data-o="avbryt" aria-label="Avbryt og gå tilbake">✕</button></div>' +
      '<div id="oProg" class="o-prog"></div><div id="oInn"></div></div></div>';
    $('lag').querySelector('[data-o="avbryt"]').onclick = function () { stille(); var cb = NA && NA.ferdig; NA = null; if (cb) cb({ bonus: type, antall: nr, riktige: riktige, merke: merke, avbrutt: true }); };
    var typer = bland(KI_TYPER), av = (S.innst && S.innst.av) || {};
    var neste = function () {
      if (nr >= antall) return ferdigMed({ bonus: type, antall: nr, riktige: riktige, merke: merke });
      var id = null, niv = 0, o, forsok = 0;
      var kalk = type === 'kiosk' && nr % 2 === 1;   // annenhver kioskoppgave regnes på kalkulatoren
      if (type === 'kiosk') o = kiosk(stor, typer[nr % typer.length], rnd(KI_VAR));
      else {
        id = nr % 2 ? 'pasning' : 'keeper';
        if (av[id] && !av[id === 'keeper' ? 'pasning' : 'keeper']) id = id === 'keeper' ? 'pasning' : 'keeper';
        niv = velgNiv(S, id); o = id === 'keeper' ? keeper(niv, S.ferd.keeper) : pasning(niv);
      }
      prog(antall, nr, feil);
      var inn = $('oInn');
      inn.innerHTML = '<div class="o-oppg"><div class="o-rad"><div class="o-sporsmal ' + (o.lang ? 'lang' : '') + '">' + o.vis + '</div>' + lesKnapp(o.les) + '</div>' +
        '<div id="oHjelp" class="o-hjelp"></div></div>' + (kalk ? '<p class="o-kalkinfo">' + '<img class="ikon" src="ikoner/kalkulator.webp" alt="" aria-hidden="true" onerror="this.outerHTML=\'🧮\'"> <b>Bruk kalkulatoren.</b> Tast regnestykket, og trykk på =.</p>' : '') + '<div id="oTast"></div>' +
        '<div class="rad o-under"><button class="sek" id="oVis">💡 Vis meg</button><span class="liten" id="oMld" role="status"></span></div>';
      koblLes(inn);
      $('oVis').onclick = function () { $('oHjelp').innerHTML = o.hint + (kalk ? ' ' + KI_TEGNHINT[o.type] : ''); $('oHjelp').classList.add('apen'); si(o.hintLes || o.hint); };
      if (kalk && !(S.innst && S.innst.lesOpp === false)) si('Bruk kalkulatoren. Tast regnestykket, og trykk på er lik.');
      autoLes(S, o.les);
      var ferdig = function (riktig, lost, tekst, vent) {   // riktig = løst på første forsøk
        if (id) { var m = registrer(S, id, niv, riktig); if (m) merke = m; }
        if (lost) riktige++;
        feil[nr] = !riktig; nr++;
        var gav = belonn(riktig, lost) || '';
        lagre(); prog(antall, nr, feil);
        $('oMld').innerHTML = tekst + (gav ? ' <b class="o-gav">' + gav + '</b>' : '');
        $('oTast').querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        setTimeout(neste, vent);
      };
      var sjekk = function (v, tom, tegn) {
        if (kalk && v === o.svar && KI_TEGN[o.type].indexOf(tegn) < 0) { v = NaN; }
        if (v === o.svar) return ferdig(forsok === 0, true, '<b class="ok">' + velg(type === 'kiosk' ? ['Riktig! 🌭', 'Flott, kunden er fornøyd!', 'Riktig pris!'] : ['Riktig! 🎓', 'Flott!', 'Supert!']) + '</b>', 1100);
        forsok++;
        var feilTegn = kalk && KI_TEGN[o.type].indexOf(tegn) < 0;
        if (forsok === 1) {
          if (kalk) setTimeout(tom, 1400); else tom();
          $('oMld').innerHTML = '<b class="nei">' + (feilTegn ? 'Sjekk regnetegnet. ' + KI_TEGNHINT[o.type] : 'Ikke helt. Prøv igjen!') + '</b>';
          if (feilTegn) si('Sjekk regnetegnet. ' + KI_TEGNHINT[o.type]);
          $('oHjelp').innerHTML = o.hint + (kalk ? ' ' + KI_TEGNHINT[o.type] : ''); $('oHjelp').classList.add('apen');
        }
        else { si('Svaret er ' + o.svar); ferdig(false, false, '<b class="nei">Svaret er ' + o.svar + '.</b>', 2600); }
      };
      if (kalk) kalkulator($('oTast'), sjekk); else svarfelt($('oTast'), sjekk);
    };
    neste();
  }
  OPPG.bonus = function (type, S, tittel, antall, belonn, ferdig) {
    OPPG.init(S);
    NA = { id: 'bonus-' + type, S: S, ferdig: ferdig };
    bonusRunde(type, tittel, antall, belonn);
  };

  /* =====================================================================
     START – kalles fra verdenen
     ===================================================================== */
  OPPG.start = function (id, S, ferdig) {
    OPPG.init(S);
    NA = { id: id, S: S, ferdig: ferdig };
    ramme(id, id === 'jegser' || id === 'skudd');
    if (id === 'pasning') stykkeRunde(id, pasning);
    else if (id === 'keeper') stykkeRunde(id, function (n) { return keeper(n, S.ferd.keeper); });
    else if (id === 'kjegler') stykkeRunde(id, function (n) { return kjegler(n, S.ferd.kjegler); });
    else if (id === 'taktikk') taktikkStart();
    else if (id === 'jegser') jegserStart();
    else if (id === 'skudd') skuddStart();
  };
  OPPG.aktiv = function () { return !!NA; };
  OPPG.si = si; OPPG.nokkel = nokkel; OPPG.stille = stille;
  OPPG.snakker = function () { return !!(spiller && spiller.src && !spiller.paused && !spiller.ended); };
  /* Til kampen: et stykke fra gangetabellen eller hoderegningen, på nivået eleven står på */
  OPPG.sjanse = function (S, nr) {
    var id = nr % 2 ? 'pasning' : 'keeper', niv = Math.min(S.ferd[id].niv, NIVAA[id].length - 1);
    return id === 'keeper' ? keeper(niv, S.ferd.keeper) : pasning(niv);
  };
  OPPG.svarfelt = function (el, S, onSvar) { svarfelt(el, onSvar, S); };

  /* For testing i node: generatorene uten skjerm */
  OPPG._test = { PAS_VAR: PAS_VAR, PAS_FAST: PAS_FAST, KJ_VAR: KJ_VAR, ORDKORT: ORDKORT, kjOrdFor: kjOrdFor, pasning: pasning, keeper: keeper, kjegler: kjegler, skuddStykke: skuddStykke, lagSetning: lagSetning, feilVersjon: feilVersjon, jsFeil: jsFeil, mente: mente, laan: laan };
})();
