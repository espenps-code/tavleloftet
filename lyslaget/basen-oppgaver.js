/* =====================================================================
   LYSLAGET-BASEN – oppgavene som hører til selve verdenen
   ---------------------------------------------------------------------
   Lastes av basen.html. To oppgavetyper:

   «venner»  – Vennekroken: sosiale ferdigheter med den lille roboten Bit.
               Nivå 1 Kjenn igjen følelser · Nivå 2 Hva føler Bit nå? ·
               Nivå 3 Lurt eller ikke lurt?
               Neste nivå åpner når eleven har 8 riktige av de 10 siste
               (på første forsøk). Riktig svar på første forsøk gir skruer.

   «jegser»  – Utkikken: eleven ser på et myldrebilde og skriver fem
               setninger som begynner med «Jeg ser». En voksen leser dem og
               holder «Godkjenn» inne. Først da kommer skruene.
               Setningene lagres bare til de er godkjent. Etterpå slettes de.

   «adl»     – Bits dronereir: hverdagstrening (vaske hender, kle på seg, invitere
               til lek, be om hjelp, hverdagsproblemer). Se egen forklaring lenger ned.

   En stasjon i STASJONER (basen.html) får oppgaven med  oppg:'venner',
   oppg:'jegser'  eller  oppg:'adl', tema:[…].

   Filer:  basen/sosial/  fol-…, sc-…, at-… (bilder av Bit)
           basen/jegser/  jegser-01.webp … jegser-10.webp (myldrebilder)
           basen/lyd/     ett klipp per tekst (ElevenLabs, stemmen Terje)
   Lagring: Vennekroken ligger i selve spillet (lysbase-spill → venn).
            «Jeg ser» ligger i lysbase-jegser-v1.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Tall du kan skru på ---------- */
  var ROT = 'basen/';
  var HOLDTID = 1300;                      // så lenge (ms) må den voksne holde «Godkjenn» inne
  var KRAV = { siste: 10, riktige: 8 };    // 8 riktige av de 10 siste åpner neste nivå
  var JEGSER = { antallBilder: 10, setninger: 5, skruer: 15, nokkel: 'lysbase-jegser-v1' };

  /* ---------- Innholdet i Vennekroken ---------- */
  var NIVAANAVN = ['Kjenn igjen følelser', 'Hva føler Bit nå?', 'Lurt eller ikke lurt?'];
  var FOLELSER = [
    { id: 'glad', navn: 'glad', forklar: 'Munnen smiler, og øynene er glade. Bit er glad.' },
    { id: 'lei', navn: 'lei seg', forklar: 'Munnen peker ned, og det kommer tårer. Bit er lei seg.' },
    { id: 'sint', navn: 'sint', forklar: 'Øyenbrynene peker ned, og hendene er knyttet. Bit er sint.' },
    { id: 'redd', navn: 'redd', forklar: 'Øynene er store, og Bit skjelver. Bit er redd.' },
    { id: 'overrasket', navn: 'overrasket', forklar: 'Øynene og munnen er helt åpne. Bit er overrasket.' }
  ];
  /* ikke = følelser som lett kan forveksles med den riktige (brukes ikke som feilsvar) */
  var SCENER = [
    { id: 'batteri', tekst: 'Bit får et helt nytt batteri av en venn.', f: 'glad', ikke: [] },
    { id: 'mistet', tekst: 'Bit mister den fineste skruen sin ned i en kum.', f: 'lei', ikke: ['sint'] },
    { id: 'taarn', tekst: 'Noen river ned klossetårnet til Bit med vilje.', f: 'sint', ikke: ['lei'] },
    { id: 'torden', tekst: 'Det tordner og lyner høyt.', f: 'redd', ikke: ['overrasket'] },
    { id: 'boe', tekst: 'En venn hopper fram bak en kasse og sier «bø!».', f: 'overrasket', ikke: ['redd', 'glad'] },
    { id: 'deler', tekst: 'En venn deler verktøyet sitt med Bit.', f: 'glad', ikke: [] },
    { id: 'alene', tekst: 'Ingen vil leke med Bit i dag.', f: 'lei', ikke: ['sint'] },
    { id: 'tar-ball', tekst: 'Noen tar ballen fra Bit uten å spørre.', f: 'sint', ikke: ['lei'] },
    { id: 'skygge', tekst: 'Bit ser en stor, mørk skygge i garasjen.', f: 'redd', ikke: ['overrasket'] },
    { id: 'gave', tekst: 'Bit åpner en gave. Oppi ligger noe Bit ikke visste om!', f: 'overrasket', ikke: ['glad'] }
  ];
  var ATFERD = [
    { id: 'venter', tekst: 'Bit venter på tur ved ladestasjonen.', lurt: true, f: 'Ja! Når vi venter på tur, får alle lade.' },
    { id: 'sniker', tekst: 'Bit sniker foran de andre i køen.', lurt: false, f: 'Nei. Da blir de andre lei seg. Vi venter på tur.' },
    { id: 'spor', tekst: 'Bit spør: «Kan jeg være med?»', lurt: true, f: 'Ja! Det er lurt å spørre om å få være med.' },
    { id: 'dytter', tekst: 'Bit dytter en venn for å komme først.', lurt: false, f: 'Nei. Å dytte gjør vondt. Vi bruker ord.' },
    { id: 'deler-leker', tekst: 'Bit deler klossene sine med en venn.', lurt: true, f: 'Ja! Når vi deler, kan vi leke sammen.' },
    { id: 'river', tekst: 'Bit tar bilen rett ut av hendene på en venn.', lurt: false, f: 'Nei. Vi spør først: «Kan jeg låne den?»' },
    { id: 'hei', tekst: 'Bit sier «hei» og vinker til en venn.', lurt: true, f: 'Ja! Det er hyggelig å si hei.' },
    { id: 'roper', tekst: 'Bit roper mens en venn prøver å si noe.', lurt: false, f: 'Nei. Vi lytter når andre snakker.' },
    { id: 'hjelper', tekst: 'En venn har falt. Bit hjelper vennen opp.', lurt: true, f: 'Ja! Det er snilt å hjelpe.' },
    { id: 'ler', tekst: 'En venn har falt. Bit ler av vennen.', lurt: false, f: 'Nei. Da blir vennen lei seg. Vi spør: «Gikk det bra?»' },
    { id: 'takk', tekst: 'Bit får en oljekanne og sier «takk».', lurt: true, f: 'Ja! Det er fint å si takk.' },
    { id: 'lytter', tekst: 'Bit ser på vennen sin og lytter når vennen forteller.', lurt: true, f: 'Ja! Da merker vennen at Bit bryr seg.' }
  ];
  /* Hvilke oppgavetyper som trekkes på hvert nivå */
  var TYPER = { 1: ['folelse'], 2: ['hvaFoler', 'hvaFoler', 'folelse'], 3: ['lurt', 'lurt', 'hvaFoler'] };
  /* Hva myldrebildene viser (brukes som bildetekst for skjermlesere) */
  var JS_BILDER = ['', 'Roboter i verkstedet', 'Roboter på stranda', 'Roboter i byen', 'Roboter på lekeplassen', 'Roboter på gården',
    'Roboter i bursdag', 'Roboter i snøen', 'Roboter på togstasjonen', 'Roboter på kjøkkenet', 'Roboter på månen'];

  /* ---------- Små hjelpere ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function velg(a) { return a[rnd(a.length)]; }
  function stokk(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function to(n) { return (n < 10 ? '0' : '') + n; }
  function fol(id) { return FOLELSER.filter(function (x) { return x.id === id; })[0]; }
  function sosBilde(n, kl) { return '<img class="lo-pic ' + (kl || '') + '" src="' + ROT + 'sosial/' + n + '.webp" alt="">'; }
  function logg(maal, riktig) { if (window.TLFramgang) window.TLFramgang.logg(maal, riktig); }

  /* ---------- Opplesing (ferdig innleste klipp) ---------- */
  var lydEl = null, ko = [], lydTimer = null;
  function nesteKlipp() {
    if (!ko.length) return;
    var n = ko.shift();
    if (typeof n === 'number') { lydTimer = setTimeout(nesteKlipp, n); return; }
    if (!lydEl) { lydEl = new Audio(); lydEl.addEventListener('ended', nesteKlipp); lydEl.addEventListener('error', nesteKlipp); }
    lydEl.src = ROT + 'lyd/' + n + '.mp3';
    var p = lydEl.play(); if (p && p.catch) p.catch(function () {});
  }
  function stopp() { ko = []; clearTimeout(lydTimer); if (lydEl) { try { lydEl.pause(); } catch (e) {} } adlStopp(); }
  function spill(liste) { stopp(); ko = (liste || []).slice(); nesteKlipp(); }
  function leggTil(liste) { var gikk = ko.length || (lydEl && !lydEl.paused && !lydEl.ended); ko = ko.concat(liste); if (!gikk) nesteKlipp(); }

  /* ---------- Rammen rundt en oppgave ---------- */
  var NA = null;   // { st, omr, si } mens en oppgave er åpen
  function ramme(tittel, ikon, bred) {
    window.dialog(
      '<div class="lo">' +
        '<div class="lo-topp"><h2>' + ikon + ' ' + esc(tittel) + '</h2><span class="lo-luft"></span>' +
          '<button class="sek lo-rund" data-lo="hor" aria-label="Hør en gang til">🔊</button>' +
          '<button class="sek lo-rund" data-a="lukk" aria-label="Lukk">✕</button></div>' +
        '<div id="loUnder" class="lo-under"></div>' +
        '<p id="loTekst" class="lo-tekst"></p>' +
        '<div id="loBoks"></div>' +
        '<div id="loFot" class="lo-fot"></div>' +
      '</div>',
      function (el) {
        el.classList.add('lo-dlg'); if (bred) el.classList.add('bred');
        el.addEventListener('click', function (e) {
          var b = e.target.closest('[data-lo]'); if (!b || b.disabled) return;
          if (b.dataset.lo === 'hor' && NA && NA.si) spill(NA.si);
          if (b.dataset.lo === 'niva') { var V = venn(); V.niva = +b.dataset.n; window.lagre(); nyVenn(); }
          if (b.dataset.lo === 'neste') nyVenn();
        });
      });
  }
  function $(id) { return document.getElementById(id); }
  function skruetekst(m) { return '<span class="lo-skruer">+' + m + ' 🔩</span>'; }

  /* =====================================================================
     VENNEKROKEN
     ===================================================================== */
  function venn() {
    var S = window.S;
    if (!S.venn) S.venn = { niva: 1, apnet: 1, s: {}, sist: [] };
    return S.venn;
  }
  function riktigeSiste(V, n) { var s = (V.s[n] || '').slice(-KRAV.siste); return s.split('1').length - 1; }
  /* Trekker en ting eleven ikke nettopp har hatt */
  function ny(liste, V, type) {
    var mulige = liste.filter(function (x) { return V.sist.indexOf(type + ':' + x.id) < 0; });
    var x = velg(mulige.length ? mulige : liste);
    V.sist.push(type + ':' + x.id); while (V.sist.length > 4) V.sist.shift();
    return x;
  }
  function nivaKnapper(V) {
    var h = '';
    for (var n = 1; n <= 3; n++) {
      var last = n > V.apnet;
      h += '<button class="lo-niva' + (n === V.niva ? ' valgt' : '') + '" data-lo="niva" data-n="' + n + '"' + (last ? ' disabled' : '') +
        ' aria-label="Nivå ' + n + ': ' + NIVAANAVN[n - 1] + (last ? ' (låst)' : '') + '">' + (last ? '🔒 ' : '') + 'Nivå ' + n + '</button>';
    }
    var r = riktigeSiste(V, V.niva), prikker = '';
    if (V.niva === V.apnet && V.apnet < 3) {
      for (var i = 0; i < KRAV.riktige; i++) prikker += '<i class="' + (i < r ? 'pa' : '') + '"></i>';
      prikker = '<span class="lo-prikker" role="img" aria-label="' + r + ' av ' + KRAV.riktige + ' riktige mot neste nivå">' + prikker + '</span>';
    }
    return '<div class="lo-nivarad">' + h + '</div><div class="lo-navn">' + esc(NIVAANAVN[V.niva - 1]) + prikker + '</div>';
  }
  var LAG = {
    folelse: function (V) {
      var f = ny(FOLELSER, V, 'f'), valg = stokk([f].concat(stokk(FOLELSER.filter(function (x) { return x !== f; })).slice(0, 2)));
      return { tekst: 'Hvem er <b>' + f.navn + '</b>?', si: ['so-hvem-' + f.id],
        tegn: function (boks, svar) { bildeknapper(boks, valg, f, svar, false); },
        forklar: '<div class="lo-forklar">' + sosBilde('fol-' + f.id) + '<p>' + f.forklar + '</p></div>', forklarLyd: ['fol-' + f.id + '-forklar'] };
    },
    hvaFoler: function (V) {
      var s = ny(SCENER, V, 's'), f = fol(s.f);
      var valg = stokk([f].concat(stokk(FOLELSER.filter(function (x) { return x !== f && s.ikke.indexOf(x.id) < 0; })).slice(0, 2)));
      return { tekst: esc(s.tekst) + ' <b>Hvordan har Bit det nå?</b>', si: ['sc-' + s.id, 300, 'so-hvordan-har'],
        tegn: function (boks, svar) { boks.innerHTML = '<div class="lo-midt">' + sosBilde('sc-' + s.id, 'scene') + '</div>'; bildeknapper(boks, valg, f, svar, true); },
        forklar: '<div class="lo-forklar">' + sosBilde('fol-' + f.id) + '<p>' + esc(s.tekst) + '<br>Da blir Bit <b>' + f.navn + '</b>.</p></div>', forklarLyd: ['sc-' + s.id, 250, 'so-blir-' + f.id] };
    },
    lurt: function (V) {
      var a = ny(ATFERD, V, 'a');
      return { tekst: esc(a.tekst) + ' <b>Er det lurt?</b>', si: ['at-' + a.id, 300, 'so-er-det-lurt'],
        tegn: function (boks, svar) {
          boks.innerHTML = '<div class="lo-midt">' + sosBilde('at-' + a.id, 'scene') + '</div>';
          var rad = document.createElement('div'); rad.className = 'lo-valg to';
          [[true, '👍', 'Ja, det er lurt'], [false, '👎', 'Nei, ikke lurt']].forEach(function (v) {
            var b = document.createElement('button'); b.className = 'lo-svar tommel'; b.innerHTML = '<span class="ik">' + v[1] + '</span>' + v[2];
            b.onclick = function () { ferdigValg(rad, b, v[0] === a.lurt, function (x) { return x === (a.lurt ? rad.firstChild : rad.lastChild); }); svar(v[0] === a.lurt); };
            rad.appendChild(b);
          });
          boks.appendChild(rad);
        },
        forklar: '<div class="lo-forklar"><p><b>' + esc(a.f) + '</b></p></div>', forklarLyd: ['at-' + a.id + '-f'] };
    }
  };
  function ferdigValg(rad, trykket, riktig, erRiktig) {
    Array.prototype.forEach.call(rad.querySelectorAll('button'), function (x) { x.disabled = true; if (erRiktig(x)) x.classList.add('rett'); });
    if (!riktig) trykket.classList.add('feil');
  }
  function bildeknapper(boks, valg, riktig, svar, medNavn) {
    var rad = document.createElement('div'); rad.className = 'lo-valg' + (medNavn ? ' smaa' : '');
    valg.forEach(function (x) {
      var b = document.createElement('button'); b.className = 'lo-svar bilde';
      b.innerHTML = sosBilde('fol-' + x.id) + (medNavn ? '<span>' + x.navn + '</span>' : '');
      b.setAttribute('aria-label', medNavn ? x.navn : 'Bilde av Bit');
      b._x = x;
      b.onclick = function () { ferdigValg(rad, b, x === riktig, function (k) { return k._x === riktig; }); svar(x === riktig); };
      rad.appendChild(b);
    });
    boks.appendChild(rad);
  }
  function nyVenn() {
    if (!NA) return;
    var V = venn();
    if (window.TLStier && TLStier.status('venn-' + V.niva).hviler) { NA = null; if (window.lukk) window.lukk(); TLStier.kanStarte('venn-' + V.niva); return; }   // dagsgrensen (tavleloftet-stier.js)
    var o = LAG[velg(TYPER[V.niva])](V), niva = V.niva;
    $('loUnder').innerHTML = nivaKnapper(V);
    $('loTekst').innerHTML = o.tekst;
    $('loFot').innerHTML = '';
    var boks = $('loBoks'); boks.innerHTML = '';
    NA.si = o.si;
    o.tegn(boks, function (riktig) {
      V.s[niva] = ((V.s[niva] || '') + (riktig ? '1' : '0')).slice(-KRAV.siste);
      logg('venn-' + niva, riktig);
      var lyd = [riktig ? 'riktig' : 'ikke-helt', 200].concat(o.forklarLyd), topp;
      if (riktig) { var m = window.belonning(NA.omr); topp = '<p class="lo-dom ok">✅ Riktig! ' + skruetekst(m) + '</p>'; }
      else topp = '<p class="lo-dom">Ikke helt. Se her:</p>';
      var nytt = '';
      if (riktig && niva === V.apnet && V.apnet < 3 && (V.s[niva] || '').length >= KRAV.siste && riktigeSiste(V, niva) >= KRAV.riktige) {
        V.apnet++; V.niva = V.apnet;
        nytt = '<p class="lo-nytt">⭐ Bra jobba! Nivå ' + V.apnet + ' er åpnet: ' + esc(NIVAANAVN[V.apnet - 1]) + '</p>';
        lyd = lyd.concat([300, 'nytt-nivaa']);
      }
      window.lagre(); window.tegnTopp();
      $('loUnder').innerHTML = nivaKnapper(V);
      $('loFot').innerHTML = topp + o.forklar + nytt +
        '<div class="rad lo-knapper"><button data-lo="neste">' + (riktig ? 'En til ▶' : 'Ny oppgave ▶') + '</button><button class="sek" data-a="lukk">Ferdig</button></div>';
      NA.si = o.forklarLyd;
      spill(lyd);
      var k = $('loFot').querySelector('button'); if (k) k.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    spill(o.si);
  }
  function startVenner(st, omrId) {
    NA = { st: st, omr: omrId, si: null };
    ramme(st.navn, st.ik, false);
    nyVenn();
  }

  /* =====================================================================
     «JEG SER» – fem setninger til et myldrebilde
     ===================================================================== */
  function lesJS() { var s = null; try { s = JSON.parse(localStorage.getItem(JEGSER.nokkel)); } catch (e) {} s = s || {}; s.ferdig = s.ferdig || []; return s; }
  function lagreJS(s) { try { localStorage.setItem(JEGSER.nokkel, JSON.stringify(s)); } catch (e) {} }
  /* En setning er ferdig når den begynner med «Jeg ser», har minst ett ord til og slutter med punktum
     (utropstegn og spørsmålstegn godtas også). Uten tegn til slutt er den «nesten», og eleven får et tips. */
  function jsNesten(t) { return /^jeg\s+ser\s+(?:\d+\s+)?\p{L}\S+/iu.test(String(t || '').trim()); }
  function jsGyldig(t) { t = String(t || '').trim(); return jsNesten(t) && /[.!?]$/.test(t); }
  function jsManglerPunktum(t) { return jsNesten(t) && !jsGyldig(t); }

  /* Ordliste per bilde (Lyslaget): hva som faktisk finnes i myldrebildet. Grønn hake bare når setningen
     nevner noe herfra. Ellers blir setningen gul («?»): eleven får sjekke stavingen, og den voksne ser ekstra nøye på den.
     Stammer: «klokk» dekker klokke/klokka/klokker. Stammer på 4+ bokstaver godtas også sist i sammensatte ord (robothund). */
  var JS_ORD = {"felles": ["robot", "maskin", "venn"], "1": ["klokk", "ur", "vindu", "by", "hus", "bygning", "sky", "maling", "spann", "bøtt", "boks", "rull", "pensel", "mal", "vegg", "kost", "fei", "hammer", "hamr", "spiker", "spikr", "skru", "mutter", "mutr", "nøkkel", "nøkl", "skiftenøkkel", "verktøy", "tannhjul", "hjul", "dekk", "hyll", "kass", "esk", "pakk", "tårn", "stig", "lyspær", "pær", "lamp", "lys", "sveis", "gnist", "brill", "blomst", "blomstr", "pott", "kann", "vann", "seng", "sov", "put", "dyn", "bok", "bøker", "les", "hund", "valp", "fjær", "olj", "kopp", "te", "kaffe", "drikk", "tank", "belt", "skrutrekker", "fil", "plank", "bord", "benk", "slang", "ledning", "knapp", "skjerm", "panel", "gulv", "tak", "rydd", "reparer", "fiks", "bygg", "bær", "stabl", "sag", "maler", "sover", "leser", "sveiser", "feier"], "2": ["sol", "sky", "hav", "sjø", "vann", "bølg", "strand", "sand", "slott", "sandslott", "borg", "flagg", "drag", "måk", "fugl", "båt", "seilbåt", "seil", "fyrtårn", "fyr", "tårn", "brygg", "fisk", "fiskestang", "stang", "fisker", "is", "iskrem", "isbil", "bil", "kjølebag", "kjøleboks", "boks", "håndkl", "spad", "bøtt", "ball", "badeball", "brill", "solbrill", "krabb", "sjøstjern", "stjern", "skjell", "snegl", "flask", "flaskepost", "nøkkel", "nøkl", "mynt", "peng", "metalldetektor", "detektor", "kamera", "fotograf", "kikkert", "badering", "ring", "smultring", "svøm", "bad", "sov", "stol", "strandstol", "solseng", "sekk", "ryggsekk", "delfin", "hval", "øy", "parasoll", "paraply", "teppe", "håndklær"], "3": ["hus", "bygning", "vindu", "butikk", "buss", "bil", "sykkel", "sykl", "syklist", "fontene", "vann", "fisk", "katt", "fugl", "tre", "trær", "lyktestolp", "lykt", "lamp", "stig", "ballong", "ballonger", "gangfelt", "fotgjengerfelt", "sebrastrip", "strip", "vei", "gate", "kryss", "trafikk", "politi", "benk", "smørbrød", "brødskiv", "brød", "mat", "spis", "handlevogn", "vogn", "handl", "frukt", "epl", "grønnsak", "hund", "bånd", "luft", "pakk", "post", "postbud", "blomst", "pott", "vask", "markis", "tak", "pipe", "dør", "kass", "esk", "skilt", "by", "fortau", "tavl"], "4": ["tre", "trær", "fugl", "and", "ender", "dam", "vann", "sklie", "skli", "huske", "husk", "disse", "vipp", "vippehusk", "karusell", "hoppetau", "hopp", "tau", "klatr", "klatrestativ", "nett", "klatrenett", "sandkass", "sand", "spad", "bøtt", "ball", "rugbyball", "fotball", "gjerd", "flask", "drikk", "plaster", "skad", "trøst", "trist", "gråt", "lei", "sky", "gress", "busk", "lekehus", "hytt", "tårn", "gjem", "lek", "lekeplass", "dusk", "stige", "trapp"], "5": ["låv", "fjøs", "silo", "traktor", "høy", "høyball", "vogn", "henger", "ku", "kua", "kuer", "kyr", "høn", "høns", "kylling", "hane", "egg", "hønsehus", "kurv", "sau", "sauer", "hatt", "gris", "hest", "ri", "rir", "gulrot", "gulrøtter", "kann", "vann", "gresskar", "trillebår", "epl", "epletre", "tre", "trær", "blomst", "sommerfugl", "gjerd", "høygaffel", "greip", "gaffel", "pensel", "mal", "maling", "stig", "sov", "åker", "jord", "mark", "gård", "bonde", "regnbue"], "6": ["ballong", "ballonger", "kak", "bursdagskak", "lys", "gave", "gaver", "pakk", "presang", "hatt", "bursdagshatt", "partyhatt", "flagg", "girland", "gitar", "spill", "musikk", "sang", "syng", "dans", "lykt", "lamp", "kamera", "fotograf", "cupcake", "muffin", "pølse", "pølser", "frukt", "epl", "bord", "duk", "saft", "jus", "juice", "mugg", "glass", "hund", "tre", "trær", "blomst", "gjerd", "fugl", "bie", "teppe", "piknik", "stig", "tegning", "bind", "bursdag", "fest", "blås", "blåser", "maskin", "tannhjul", "spindel", "edderkopp", "gress", "kopp"], "7": ["snø", "snømann", "gulrot", "skjerf", "lue", "hatt", "ski", "skistav", "stav", "aking", "ake", "akebrett", "kjelk", "spark", "skøyt", "skøyter", "is", "isflate", "dam", "tre", "trær", "jul", "juletre", "lys", "lysslynge", "lyspær", "hytt", "hus", "pipe", "røyk", "fjell", "elv", "vann", "hare", "harer", "kanin", "snøball", "snøballkrig", "iglo", "spad", "bål", "kopp", "kakao", "varm", "sov", "snøengel", "engel", "snøfnugg", "fnugg", "vinter", "kald", "skog", "brett", "skilt", "plakat"], "8": ["tog", "lokomotiv", "damplok", "damp", "røyk", "vogn", "togvogn", "skinn", "spor", "stasjon", "togstasjon", "perrong", "plattform", "klokk", "ur", "tårn", "flagg", "kuffert", "koffert", "bag", "veske", "sekk", "ryggsekk", "avis", "les", "benk", "due", "fugl", "kost", "fei", "bur", "katt", "boller", "bolle", "mat", "vogn", "konduktør", "billett", "luke", "vindu", "hus", "bygning", "klem", "klemm", "løp", "fjell", "konduktørlue", "lue", "tannhjul"], "9": ["kjøkken", "kjøl", "kjøleskap", "komfyr", "ovn", "stekeovn", "gryt", "kjel", "pann", "stekepann", "kniv", "kniver", "bolle", "boller", "brød", "deig", "kjevl", "mel", "egg", "eggeskall", "krukk", "glass", "hyll", "mus", "pott", "plant", "urter", "blomst", "vindu", "vask", "oppvask", "tallerken", "tallerkner", "fat", "bord", "duk", "kopp", "kak", "bursdagskak", "gulrot", "gulrøtter", "skjære", "skjær", "suppe", "rør", "sleiv", "skje", "gaffel", "klokk", "håndkl", "sås", "søl", "mat", "lag", "kokk", "bak", "stek", "steker", "visp"], "10": ["måne", "månebil", "bil", "rakett", "romskip", "satellitt", "planet", "stjern", "jord", "jorda", "jordklode", "flagg", "spad", "teleskop", "kikkert", "parabol", "antenne", "kamera", "fotograf", "drivhus", "plant", "tre", "krater", "stein", "bøtt", "romvesen", "alien", "hul", "hule", "grott", "kuppel", "boble", "verktøy", "verktøykass", "kass", "koffert", "skiftenøkkel", "nøkkel", "tub", "mat", "hopp", "svev", "romdrakt", "astronaut", "rom", "verdensrom"]};
  var JS_END = ['', 'e', 'en', 'a', 'er', 'ene', 'et', 'r', 'ne', 'n', 's', 'ar', 'ane', 't', 'te', 'ens', 'ers'];
  function jsPasser(w, s) {
    for (var i = 0; i < JS_END.length; i++) {
      var h = s + JS_END[i];
      if (w === h) return true;
      if (s.length >= 4 && w.length > h.length + 1 && w.slice(-h.length) === h) return true;
    }
    return false;
  }
  function jsOrdOk(t, n) {
    var ord = String(t || '').toLowerCase().replace(/^\s*jeg\s+ser\s+/, '').split(/[^\p{L}-]+/u);
    var liste = JS_ORD.felles.concat(JS_ORD[String(n)] || []);
    return ord.some(function (w) { return w && liste.some(function (s) { return jsPasser(w, s); }); });
  }
  function jsUkjent(t, n) { return jsGyldig(t) && !jsOrdOk(t, n); }
  function jsBilde(n) { return ROT + 'jegser/jegser-' + to(n) + '.webp'; }
  function jsStatus() { var s = lesJS(); return { godkjent: Math.min(s.ferdig.length, JEGSER.antallBilder), av: JEGSER.antallBilder, venter: !!(s.aktivt && s.aktivt.sendt), paabegynt: !!s.aktivt }; }
  function holdeknapp(b, ferdig) {
    b.classList.add('lo-hold');
    b.innerHTML = '<span class="lo-holdfyll"></span><span class="lo-holdtekst">' + b.innerHTML + '</span>';
    b.style.setProperty('--hold', HOLDTID + 'ms');
    var t = null;
    var slutt = function () { b.classList.remove('holder'); if (t) { clearTimeout(t); t = null; } };
    b.addEventListener('pointerdown', function (e) { if (b.disabled) return; e.preventDefault(); slutt(); b.classList.add('holder'); t = setTimeout(function () { t = null; ferdig(); }, HOLDTID); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, slutt); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!b.disabled) ferdig(); } });   // tastatur
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  function jsBildeknapp(n) {
    return '<button class="lo-jsbilde" id="jsBilde" aria-label="Trykk for å se bildet stort"><img src="' + jsBilde(n) + '" alt="' + esc(JS_BILDER[n] || 'Myldrebilde med roboter') + '"><span>🔍 Større bilde</span></button>';
  }
  function jsStortBilde(n) {
    var d = document.createElement('div'); d.className = 'lo-jsstor'; d.innerHTML = '<img src="' + jsBilde(n) + '" alt=""><span>Trykk for å lukke</span>';
    d.onclick = function () { d.remove(); }; document.body.appendChild(d);
  }
  function startJegSer(st, omrId) {
    NA = { st: st, omr: omrId, si: null };
    var s = lesJS();
    if (!s.aktivt) {
      var igjen = []; for (var n = 1; n <= JEGSER.antallBilder; n++) if (s.ferdig.indexOf(n) < 0) igjen.push(n);   // først alle ti i tur og orden, så tilfeldig
      var tom = []; for (var i = 0; i < JEGSER.setninger; i++) tom.push('');
      s.aktivt = { bilde: igjen.length ? igjen[0] : 1 + rnd(JEGSER.antallBilder), setn: tom, sendt: false };
      lagreJS(s);
    }
    ramme(st.navn, st.ik, true);
    if (s.aktivt.sendt) jsTilVoksen(false); else jsSkriv();
  }
  function jsSkriv() {
    var s = lesJS(), a = s.aktivt;
    $('loUnder').innerHTML = '<div class="lo-navn">Skrive setninger · Bilde ' + a.bilde + ' av ' + JEGSER.antallBilder + '</div>';
    $('loTekst').innerHTML = 'Se godt på bildet. Skriv fem setninger som begynner med <b class="lo-uthev">Jeg ser</b>.';
    NA.si = ['js-intro'];
    var boks = $('loBoks');
    boks.innerHTML = '<div class="lo-js">' + jsBildeknapp(a.bilde) + '<ol class="lo-jsliste">' + a.setn.map(function (t, i) {
      return '<li><input class="lo-jsinn" data-i="' + i + '" value="' + esc(t || '') + '" maxlength="90" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="sentences" enterkeyhint="' +
        (i < a.setn.length - 1 ? 'next' : 'done') + '" aria-label="Setning ' + (i + 1) + '"><span class="lo-jsok" aria-hidden="true"></span></li>'; }).join('') + '</ol></div>';
    $('loFot').innerHTML = '<p class="lo-dom" id="jsMld"></p><div class="rad lo-knapper"><button id="jsFerdig">Ferdig – vis til en voksen ▶</button></div>';
    $('jsBilde').onclick = function () { jsStortBilde(a.bilde); };
    var felt = Array.prototype.slice.call(boks.querySelectorAll('.lo-jsinn'));
    var merk = function (inn) { var li = inn.parentNode, g = jsGyldig(inn.value), kj = g && jsOrdOk(inn.value, a.bilde); li.classList.toggle('ok', kj); li.classList.toggle('ukjent', g && !kj); li.classList.remove('feil'); if (!jsManglerPunktum(inn.value)) li.classList.remove('punktum'); };
    /* Tips om punktum: kommer først når eleven går ut av feltet, ikke mens eleven skriver */
    var tips = function (inn) {
      var mangler = jsManglerPunktum(inn.value), ny = mangler && !inn.parentNode.classList.contains('punktum');
      inn.parentNode.classList.toggle('punktum', mangler);
      if (ny) spill(['js-punktum']);          // leses bare første gang, ikke hver gang eleven er innom feltet
      if (mangler) $('jsMld').innerHTML = '<b>Husk punktum</b> til slutt i setning ' + (+inn.dataset.i + 1) + '.';
      else if (jsUkjent(inn.value, a.bilde)) $('jsMld').innerHTML = '<b>Sjekk setning ' + (+inn.dataset.i + 1) + '.</b> Jeg finner ikke det ordet i bildet. Er det skrevet riktig?';
    };
    var ta = function () { var s2 = lesJS(); if (!s2.aktivt) return; s2.aktivt.setn = felt.map(function (f) { return f.value.trim().toLowerCase() === 'jeg ser' ? '' : f.value.trim(); }); lagreJS(s2); };
    var taTimer = null;
    felt.forEach(function (inn, i) {
      merk(inn);
      inn.addEventListener('input', function () { merk(inn); $('jsMld').textContent = ''; clearTimeout(taTimer); taTimer = setTimeout(ta, 800); });   // lagres underveis, så ingenting blir borte
      inn.addEventListener('change', ta);
      inn.addEventListener('blur', function () { tips(inn); });
      inn.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return; e.preventDefault(); ta();
        if (felt[i + 1]) { felt[i + 1].focus(); var v = felt[i + 1].value; felt[i + 1].setSelectionRange(v.length, v.length); } else inn.blur();
      });
    });
    var jsAdvart = '';   // eleven får beskjed om ukjente ord én gang; trykker eleven «Ferdig» igjen uten endringer, går det videre
    $('jsFerdig').onclick = function () {
      clearTimeout(taTimer); ta();
      var tekster = felt.map(function (f) { return f.value.trim().replace(/\s+/g, ' '); }), feil = 0, barePunktum = 0;
      felt.forEach(function (f, i) {
        var lik = tekster.map(function (t) { return t.toLowerCase(); }).indexOf(tekster[i].toLowerCase()) !== i;
        var ok = jsGyldig(tekster[i]) && !lik, punktum = !lik && jsManglerPunktum(tekster[i]);
        f.parentNode.classList.toggle('feil', !ok && !punktum); f.parentNode.classList.toggle('punktum', punktum);
        if (!ok) feil++; if (punktum) barePunktum++;
      });
      // Mangler det bare punktum, får eleven et tips om det, med eget lydklipp
      if (feil && feil === barePunktum) { $('jsMld').innerHTML = '<b>Nesten!</b> Husk punktum til slutt i ' + (feil === 1 ? 'setningen som er merket.' : 'setningene som er merket.'); spill(['js-punktum']); return; }
      if (feil) { $('jsMld').innerHTML = '<b>Ikke helt ferdig.</b> Alle fem setningene må begynne med «Jeg ser», slutte med punktum og være ulike.'; spill(['js-mangler']); return; }
      // Ord som ikke er på ordlista for bildet: eleven får sjekke stavingen først. Den voksne ser dem merket med «?».
      var ukj = []; tekster.forEach(function (t, i) { var u = jsUkjent(t, a.bilde); felt[i].parentNode.classList.toggle('ukjent', u); if (u) ukj.push(i + 1); });
      var advar = ukj.join(',') + '|' + tekster.join('|');
      if (ukj.length && jsAdvart !== advar) { jsAdvart = advar; $('jsMld').innerHTML = '<b>Sjekk ' + (ukj.length === 1 ? 'setning ' + ukj[0] : 'setning ' + ukj.slice(0, -1).join(', ') + ' og ' + ukj[ukj.length - 1]) + '.</b> Jeg finner ikke ' + (ukj.length === 1 ? 'det ordet' : 'de ordene') + ' i bildet. Er det skrevet riktig? Er du sikker, trykker du «Ferdig» en gang til.'; return; }
      var s2 = lesJS(); s2.aktivt.setn = tekster; s2.aktivt.sendt = true; lagreJS(s2);
      jsTilVoksen(true);
    };
    spill(NA.si);
  }
  function jsTilVoksen(nettopp) {
    var s = lesJS(), a = s.aktivt;
    $('loUnder').innerHTML = '<div class="lo-navn">Venter på en voksen · Bilde ' + a.bilde + ' av ' + JEGSER.antallBilder + '</div>';
    $('loTekst').innerHTML = '<b>Bra jobba!</b> Vis setningene til en voksen.';
    NA.si = ['js-vis-voksen'];
    $('loBoks').innerHTML = '<div class="lo-js">' + jsBildeknapp(a.bilde) + '<ol class="lo-jsliste les">' + a.setn.map(function (t) { return '<li' + (jsUkjent(t, a.bilde) ? ' class="ukjent"' : '') + '>' + esc(t) + '</li>'; }).join('') + '</ol></div>';
    $('loFot').innerHTML = '<div class="lo-voksen"><small>Til den voksne: Les setningene sammen med eleven. Passer de til bildet, holder du «Godkjenn» inne et lite øyeblikk.' + (a.setn.some(function (t) { return jsUkjent(t, a.bilde); }) ? ' <b>Setninger merket med ? har ord som ikke står på ordlista for bildet. Se ekstra nøye på dem.</b>' : '') + '</small>' +
      '<div class="rad lo-knapper"><button class="sek" id="jsRett">✏️ Må rettes</button><button class="gronn" id="jsOk">✓ Godkjenn</button></div></div>';
    $('jsBilde').onclick = function () { jsStortBilde(a.bilde); };
    $('jsRett').onclick = function () { var s2 = lesJS(); s2.aktivt.sendt = false; lagreJS(s2); jsSkriv(); };
    holdeknapp($('jsOk'), jsGodkjenn);
    if (nettopp) spill(NA.si);
  }
  function jsGodkjenn() {
    var s = lesJS(), a = s.aktivt; if (!a || !NA) return;
    var for_ = s.ferdig.length;
    if (s.ferdig.indexOf(a.bilde) < 0) s.ferdig.push(a.bilde);
    delete s.aktivt;                       // setningene slettes når de er godkjent
    lagreJS(s);
    var m = window.belonning(NA.omr, JEGSER.skruer);
    // rapporten: hver godkjente setning teller som én riktig oppgave i målet eleven jobber mot
    var maal = for_ < 1 ? 'jegser-1' : for_ < 5 ? 'jegser-5' : 'jegser-10';
    for (var i = 0; i < JEGSER.setninger; i++) logg(maal, true);
    window.tegnTopp();
    var n = Math.min(s.ferdig.length, JEGSER.antallBilder);
    $('loUnder').innerHTML = '<div class="lo-navn">Skrive setninger</div>';
    $('loTekst').innerHTML = '<b>Setningene er godkjent!</b>';
    NA.si = ['js-godkjent'];
    $('loBoks').innerHTML = '<div class="lo-slutt"><div class="lo-stortall">' + n + ' av ' + JEGSER.antallBilder + '</div><p>bilder ferdig</p><p class="lo-dom ok">' + skruetekst(m) + ' til basen</p></div>';
    $('loFot').innerHTML = '<div class="rad lo-knapper"><button id="jsNytt">Nytt bilde ▶</button><button class="sek" data-a="lukk">Tilbake til basen</button></div>';
    var st = NA.st, omrId = NA.omr;
    $('jsNytt').onclick = function () { startJegSer(st, omrId); };
    spill(NA.si);
  }

  /* =====================================================================
     HVERDAGSTRENING (ADL) – Bits dronereir
     ---------------------------------------------------------------------
     Seks temaer med tre nivåer hver: vaske hendene, invitere til lek, be om hjelp,
     hverdagsproblemer, kle på seg i riktig rekkefølge og klær som passer.
     Oppgavene, påkledningsfiguren, klærne og lydklippene (stemmen Kristine) er de samme
     som i Sakuradalen (sakuradalen/oppgaver.js). Endrer du en tekst her, må klippet leses inn på nytt.

     En stasjon i STASJONER (basen.html) får oppgavene med  oppg:'adl', tema:['hender'] .
     Har stasjonen to temaer, velger eleven selv mellom dem øverst i oppgaven.
     Neste nivå åpner med samme regel som i Vennekroken (KRAV). Riktig på første forsøk gir
     vanlig lønn i skruer. Bommer eleven først og får det til etterpå, gir det ADL_TROST skruer.

     Filer:   basen/adl/kle/  (figur og plagg) · basen/adl/ting/ (små bilder) · basen/adl/lyd/ (klipp)
     Lagring: i selve spillet (lysbase-spill → adl). Rapporten: målene adl-<tema>-<nivå>.
     ===================================================================== */
  var ADL_ROT = ROT + 'adl/', ADL_TROST = 2;
  var ADL_TEMA = {
    hender: { navn: 'Vaske hendene', ik: '🧼' }, rekkefolge: { navn: 'Kle på seg', ik: '👕' }, klaer: { navn: 'Klær som passer', ik: '🌦️' },
    lek: { navn: 'Invitere til lek', ik: '⚽' }, hjelp: { navn: 'Be om hjelp', ik: '🙋' }, hverdag: { navn: 'Hverdagsproblemer', ik: '💡' }
  };
  var ADL_NIVA = ['Lett', 'Middels', 'Vanskelig'];
  var en = velg;
  /* ADL: situasjoner med ett godt valg og to dårlige. */
  var HENDER = [
    {e:'🚽', sp:'Du er ferdig på do. Hva gjør du før du går ut?', ok:'Vasker hendene med såpe', feil:['Går rett ut','Tørker hendene på buksa']},
    {e:'🍽️', sp:'Det er mat. Hva gjør du først?', ok:'Vasker hendene', feil:['Begynner å spise','Tar på maten til de andre']},
    {e:'🧼', sp:'Du vasker hendene. Hva trenger du sammen med vannet?', ok:'Såpe', feil:['Tannkrem','Ingenting']},
    {e:'💦', sp:'Hendene er vasket og våte. Hva gjør du?', ok:'Tørker dem med håndkle eller papir', feil:['Tørker dem på genseren','Rister vannet på de andre']},
    {e:'🤧', sp:'Du har nyst i hendene. Hva gjør du?', ok:'Vasker hendene', feil:['Tar på dørhåndtaket','Tørker dem på bordet']},
    {e:'⛏️', sp:'Du har lekt i sandkassa og skal inn og spise. Hva gjør du?', ok:'Vasker hendene først', feil:['Spiser med en gang','Børster sanden av på buksa']},
    {e:'🚰', sp:'Du er ferdig med å vaske hendene. Hva gjør du med krana?', ok:'Skrur av vannet', feil:['Lar vannet renne','Skrur på mer vann']}
  ];
  var LEK = [
    {e:'⚽', sp:'Du vil leke med Noah i friminuttet. Hva kan du si?', ok:'«Vil du leke med meg?»', feil:['«Flytt deg!»','Ingenting. Du tar ballen hans.']},
    {e:'🧍', sp:'Sara står alene i skolegården. Du vil ha henne med. Hva gjør du?', ok:'Går bort og spør: «Vil du være med?»', feil:['Ser en annen vei','Roper: «Hvorfor står du der?»']},
    {e:'🏃', sp:'Noen leker sisten. Du vil være med. Hva sier du?', ok:'«Kan jeg være med?»', feil:['«Dere leker feil!»','Ingenting. Du løper inn og dytter.']},
    {e:'🙅', sp:'Du spør om Ali vil leke. Han sier: «Ikke nå.» Hva gjør du?', ok:'Sier: «Ok, kanskje senere.»', feil:['Blir sint og roper','Følger etter ham hele friminuttet']},
    {e:'🧱', sp:'Emma bygger med klosser. Du vil bygge sammen med henne. Hva gjør du?', ok:'Spør: «Kan jeg bygge sammen med deg?»', feil:['Tar klossene hennes','Velter tårnet']},
    {e:'🎲', sp:'Du har et spill. Hvordan får du noen med?', ok:'Spør: «Har du lyst til å spille?»', feil:['Venter på at noen skal gjette det','Sier: «Du må spille med meg!»']},
    {e:'👋', sp:'En ny elev vet ikke hva hun skal gjøre i friminuttet. Hva kan du si?', ok:'«Hei! Vil du være med oss?»', feil:['«Du kan ikke være her.»','Ingenting']},
    {e:'🤝', sp:'To venner vil leke hver sin lek. Hva er lurt?', ok:'Leke den ene leken først og den andre etterpå', feil:['Krangle til friminuttet er over','Den som roper høyest bestemmer']}
  ];
  var HJELP = [
    {e:'🧥', sp:'Du får ikke opp glidelåsen på jakka. Hva gjør du?', ok:'Spør en voksen: «Kan du hjelpe meg?»', feil:['Drar så hardt du kan','Går ut uten jakke']},
    {e:'📝', sp:'Du skjønner ikke oppgaven i timen. Hva gjør du?', ok:'Rekker opp hånda og spør', feil:['Sitter stille og venter','Skriver av naboen']},
    {e:'🩹', sp:'Du har falt og slått deg i friminuttet. Hva gjør du?', ok:'Går til en voksen og sier fra', feil:['Gjemmer deg','Sier ingenting til noen']},
    {e:'🥫', sp:'Du får ikke opp lokket på matboksen. Hva sier du?', ok:'«Kan du hjelpe meg med lokket?»', feil:['«Dum boks!»','Ingenting. Du lar være å spise.']},
    {e:'🏪', sp:'Du finner ikke melka i butikken. Hvem kan du spørre?', ok:'En som jobber i butikken', feil:['Ingen. Du går hjem.','Du roper høyt i butikken']},
    {e:'🎒', sp:'Sekken er for tung å løfte opp på knaggen. Hva gjør du?', ok:'Ber om hjelp til å løfte', feil:['Lar den ligge midt i gangen','Sparker til den']},
    {e:'😟', sp:'Noen er slemme mot deg i friminuttet. Hva gjør du?', ok:'Sier fra til en voksen', feil:['Sier det aldri til noen','Er slem tilbake']},
    {e:'🙏', sp:'En voksen har hjulpet deg. Hva sier du?', ok:'«Takk for hjelpen!»', feil:['Ingenting','«Det tok lang tid.»']}
  ];
  var HVERDAG = [
    {e:'🥛', sp:'Du søler melk på bordet. Hva gjør du?', ok:'Henter en klut og tørker opp', feil:['Lar det være','Legger boka over']},
    {e:'🧤', sp:'Du finner ikke vottene dine. Hva gjør du først?', ok:'Leter i sekken og på plassen din', feil:['Tar noen andre sine','Går ut uten votter']},
    {e:'👟', sp:'Skolissa har gått opp. Hva gjør du?', ok:'Stopper og knyter den', feil:['Løper videre','Tar av deg skoen og går i sokkene']},
    {e:'⚽', sp:'Ballen har havnet på taket. Hva gjør du?', ok:'Sier fra til en voksen', feil:['Klatrer opp på taket','Kaster steiner etter den']},
    {e:'✏️', sp:'Blyanten din brakk. Hva gjør du?', ok:'Spisser den eller henter en ny', feil:['Slutter å jobbe','Tar blyanten til naboen']},
    {e:'🥪', sp:'Du mistet brødskiva på gulvet. Hva gjør du?', ok:'Plukker den opp og kaster den i søpla', feil:['Lar den ligge','Sparker den under bordet']},
    {e:'🔋', sp:'Nettbrettet er nesten tomt for strøm. Hva gjør du?', ok:'Setter det til lading', feil:['Legger det i sekken','Trykker hardere på skjermen']},
    {e:'💧', sp:'Du er veldig tørst i timen. Hva gjør du?', ok:'Spør om du kan drikke vann', feil:['Løper ut av klasserommet','Tar flaska til naboen']},
    {e:'🌧️', sp:'Du ble våt på beina i friminuttet. Hva gjør du?', ok:'Bytter til tørre sokker', feil:['Går med våte sokker hele dagen','Tar av sokkene og går barbeint ute']},
    {e:'⏰', sp:'Du kommer for sent til timen. Hva gjør du?', ok:'Går stille inn og setter deg', feil:['Går hjem igjen','Roper «Hei!» til alle']},
    {e:'🧃', sp:'Du har drukket opp juicen. Hva gjør du med kartongen?', ok:'Kaster den i søpla', feil:['Legger den på gulvet','Putter den i sekken til naboen']}
  ];
  /* Rekkefølger. Første steg står først. Listene er laget slik at det bare finnes én riktig rekkefølge. */
  var HENDER_STEG = [null,
    ['🧼 Ta såpe','💦 Skyll av såpa','🧻 Tørk hendene'],
    ['🚰 Skru på vannet','🧼 Ta såpe','💦 Skyll av såpa','🧻 Tørk hendene'],
    ['🚰 Skru på vannet','🧼 Ta såpe','👐 Gni hendene godt','💦 Skyll av såpa','🧻 Tørk hendene']
  ];
  var KLE_PAA = [null,
    [['🩲 Truse','👖 Bukse','👟 Sko'], ['👕 T-skjorte','🧶 Genser','🧥 Jakke'], ['🧦 Sokker','👖 Bukse','👟 Sko'], ['👕 T-skjorte','🧥 Jakke','🎒 Sekk']],
    [['🩲 Truse','🧦 Sokker','👖 Bukse','👟 Sko'], ['👕 T-skjorte','🧶 Genser','🧥 Jakke','🎒 Sekk'], ['🧦 Ullsokker','🧥 Vinterdress','🥾 Vintersko','🧤 Votter'], ['🩲 Truse','👖 Bukse','👕 T-skjorte','🧶 Genser']],
    [['🩲 Truse','🧦 Sokker','👖 Bukse','👕 T-skjorte','🧶 Genser','👟 Sko'], ['🩲 Undertøy','🧦 Ullsokker','🧥 Vinterdress','🥾 Vintersko','🧤 Votter'], ['👕 T-skjorte','🧶 Genser','🧥 Jakke','🦺 Refleksvest','🎒 Sekk'], ['🩲 Truse','🧦 Sokker','👖 Bukse','👕 T-skjorte','🧥 Jakke','👟 Sko','🎒 Sekk']]
  ];
  /* Påkledningsfiguren. Figuren og plaggene ligger i bilder/kle/. Plaggene er tegnet på figuren (Higgsfield) og klipt ut,
     så hvert plagg har sin faste plass: KLE_POS = [venstre, topp, bredde] i prosent av figurbildet (lages sammen med bildene).
     s = plassen på kroppen (to plagg på samme plass bytter med hverandre), z = hvilket lag det ligger i (høyest ligger øverst),
     etter = plagg som må være på FØR dette i «Kle på seg» (gjelder bare de som er med i oppgaven). */
  var KROPP = {
    truse:{s:'under',z:1}, undertoy:{s:'under',z:1},
    sokker:{s:'sokk',z:2,etter:['truse','undertoy']}, ullsokker:{s:'sokk',z:2,etter:['undertoy']},
    bukse:{s:'bein',z:3,etter:['truse','undertoy','sokker']}, shorts:{s:'bein',z:3}, badetoy:{s:'bein',z:3},
    tskjorte:{s:'skjorte',z:4,etter:['truse']}, pentoy:{s:'skjorte',z:4},
    genser:{s:'genser',z:5,etter:['tskjorte']}, gymtoy:{s:'hel',z:5}, pysj:{s:'hel',z:5}, vinterdress:{s:'hel',z:5,etter:['undertoy','ullsokker']}, regnbukse:{s:'ytterbein',z:5},
    sko:{s:'fot',z:6,etter:['sokker','bukse']}, gymsko:{s:'fot',z:6}, pensko:{s:'fot',z:6}, sandaler:{s:'fot',z:6}, tofler:{s:'fot',z:6}, stovler:{s:'fot',z:6},
    vintersko:{s:'fot',z:6,etter:['vinterdress','ullsokker']},
    jakke:{s:'jakke',z:9,etter:['tskjorte','genser']}, regnjakke:{s:'jakke',z:9}, vinterjakke:{s:'jakke',z:9},
    refleksvest:{s:'vest',z:10,etter:['jakke']}, sekk:{s:'rygg',z:11,etter:['jakke','refleksvest','sko']}, skjerf:{s:'hals',z:12},
    lue:{s:'hode',z:13}, caps:{s:'hode',z:13}, solhatt:{s:'hode',z:13}, solbriller:{s:'ansikt',z:13},
    votter:{s:'hand',z:13,etter:['vinterdress','vintersko']}, handkle:{s:'arm',z:13}
  };
  var KLE_FORHOLD = '876/1143';
  var KLE_POS = {
    badetoy:[29.0,54.77,42.12], bukse:[29.45,54.77,41.21], caps:[31.51,4.72,37.1], genser:[5.02,33.86,89.5], gymsko:[25.34,84.08,49.43], gymtoy:[20.09,34.12,59.93],
    handkle:[68.49,39.98,24.77], jakke:[6.16,31.67,87.79], lue:[30.37,1.05,39.27], pensko:[29.45,82.76,41.32], pentoy:[6.51,31.67,87.67], pysj:[8.45,33.95,83.33],
    refleksvest:[29.45,33.51,41.32], regnbukse:[29.57,33.68,40.98], regnjakke:[6.74,28.08,86.76], sandaler:[30.02,86.7,40.07], sekk:[23.29,32.9,53.65], shorts:[29.68,54.86,40.87],
    skjerf:[31.51,28.35,36.87], sko:[29.45,82.76,41.32], sokker:[30.94,81.36,38.24], solbriller:[31.39,15.84,37.33], solhatt:[15.64,4.81,68.95], stovler:[30.37,74.19,39.38],
    tofler:[29.57,88.28,40.98], truse:[29.34,55.38,41.55], tskjorte:[19.18,33.6,61.76], ullsokker:[30.14,74.1,39.84], undertoy:[30.02,34.12,40.07], vinterdress:[10.05,28.43,80.14],
    vinterjakke:[4.45,24.67,91.21], vintersko:[29.22,76.55,41.67], votter:[1.37,44.79,97.37]
  };
  /* Bakgrunnen bak figuren i «Klær som passer». */
  var KLE_SCENE = {'🌧️':'#b9c6d6,#8fa3b8','❄️':'#eaf3fb,#c9dcee','☀️':'#fff3c4,#ffd98a','🏃':'#dff0d8,#b9dcae','🏊':'#cdeffa,#8fd3ee','🌙':'#3d3a66,#2b2440','🎂':'#fde3ee,#f6bcd2','🏖️':'#cdeffa,#f6e3a8','💨':'#e9d9c0,#cdb48e'};
  /* Klær. Brukes i «klær som passer». */
  var PLAGG = {
    regnjakke:'🧥 Regnjakke', regnbukse:'👖 Regnbukse', stovler:'🥾 Gummistøvler', paraply:'☂️ Paraply',
    lue:'🧶 Lue', votter:'🧤 Votter', skjerf:'🧣 Skjerf', vinterjakke:'🧥 Vinterjakke', vintersko:'🥾 Vintersko',
    shorts:'🩳 Shorts', tskjorte:'👕 T-skjorte', sandaler:'🩴 Sandaler', solhatt:'👒 Solhatt', solbriller:'🕶️ Solbriller',
    badetoy:'🩱 Badetøy', handkle:'🟦 Håndkle', gymsko:'👟 Joggesko', gymtoy:'🎽 Gymtøy', pysj:'🛌 Pysjamas', tofler:'🥿 Tøfler',
    pentoy:'👔 Pen skjorte', pensko:'👞 Pene sko', caps:'🧢 Caps'
  };
  var KLAER = [
    {e:'🌧️', sp:'Det regner ute. Hva tar du på deg?', ok:['regnjakke','regnbukse','stovler'], feil:['sandaler','shorts','solhatt','solbriller'], grunn:['truse','sokker','bukse','tskjorte','genser']},
    {e:'❄️', sp:'Det snør og er kaldt. Hva tar du på deg?', ok:['lue','votter','vinterjakke','vintersko','skjerf'], feil:['shorts','sandaler','solhatt','badetoy'], grunn:['truse','ullsokker','bukse','tskjorte','genser']},
    {e:'☀️', sp:'Det er sol og veldig varmt. Hva tar du på deg?', ok:['shorts','tskjorte','sandaler','solhatt'], feil:['vinterjakke','lue','votter','skjerf'], grunn:['truse']},
    {e:'🏃', sp:'Du skal ha gym. Hva trenger du?', ok:['gymtoy','gymsko'], feil:['pysj','stovler','vinterjakke','pentoy'], grunn:['truse','sokker']},
    {e:'🏊', sp:'Du skal i svømmehallen. Hva tar du med?', ok:['badetoy','handkle'], feil:['votter','gymsko','regnbukse','lue'], grunn:[]},
    {e:'🌙', sp:'Det er kveld og du skal legge deg. Hva tar du på deg?', ok:['pysj','tofler'], feil:['regnjakke','gymsko','solbriller','vintersko'], grunn:['truse']},
    {e:'🎂', sp:'Du skal i bursdag. Hva kan passe?', ok:['pentoy','pensko'], feil:['pysj','regnbukse','badetoy','gymtoy'], grunn:['truse','sokker','bukse']},
    {e:'🏖️', sp:'Du skal på stranda en varm sommerdag. Hva tar du med?', ok:['badetoy','handkle','solhatt','solbriller'], feil:['vinterjakke','votter','skjerf','vintersko'], grunn:[]},
    {e:'💨', sp:'Det er høst, kaldt og vått. Hva tar du på deg?', ok:['regnjakke','stovler','lue'], feil:['shorts','sandaler','badetoy','solbriller'], grunn:['truse','sokker','bukse','tskjorte','genser']}
  ];
  /* grunn = det figuren allerede har på seg i «Klær som passer», så den ikke står naken. Passende plagg som ikke er med
     i oppgaven, er også på fra start. Eleven skal bare finne det som mangler for å bli klar. */

  /* «Kle på seg»: det figuren har på seg fra start. Oppgaven kan handle om bare overkroppen (t-skjorte, genser, jakke)
     eller bare underkroppen. Da har figuren resten på fra før, så den er ferdig påkledd når oppgaven er løst. */
  function kleGrunn(ids){
    var har = function(){ return [].some.call(arguments, function(id){return ids.indexOf(id)>=0}) }, g = [];
    if(har('vinterdress')){ if(!har('undertoy','truse')) g.push('undertoy'); return g }
    if(!har('truse','undertoy')) g.push('truse');
    if(!har('bukse')){ if(!har('sokker','ullsokker')) g.push('sokker'); g.push('bukse'); if(har('jakke','sekk') && !har('sko')) g.push('sko') }
    else if(har('sko') && !har('sokker','ullsokker')) g.push('sokker');
    if(!har('tskjorte')) g.push('tskjorte');
    return g;
  }


  var ENERE = ['null','en','to','tre','fire','fem','seks','sju','åtte','ni','ti','elleve','tolv','tretten','fjorten','femten','seksten','sytten','atten','nitten'],
      TIERE = ['','','tjue','tretti','førti','femti','seksti','sytti','åtti','nitti'];
  function tallord(n){return n<20 ? ENERE[n] : n===100 ? 'hundre' : TIERE[Math.floor(n/10)]+(n%10 ? ENERE[n%10] : '')}
  function kt(h){return h===1 ? 'ett' : tallord(h)}   // klokka ett, ikke klokka en
  function ore(t){
    t = String(t).replace(/[«»]/g,'').replace(/[^A-Za-z0-9æøåÆØÅ .,?!:\-]/g,'').replace(/\d+/g,function(d){return tallord(+d)})
      .replace(/\bcm\b/,'centimeter').replace(/\bkg\b/,'kilo').replace(/\ben (kilo|gram)\b/,'ett $1').replace(/\s+/g,' ').trim();
    if(!/[.?!]$/.test(t)) t += '.';
    return t.charAt(0).toUpperCase()+t.slice(1);
  }

  var FEILMELD = {proev:'Prøv en gang til.', rekke:'Ikke den ennå. Hva kommer først?', passet:'Noe passet ikke. Se en gang til.', mangler:'Det mangler noe. Se en gang til.', nesten:'Ikke helt. Prøv en gang til.', kalk:'Kalkulatoren viser ikke riktig svar ennå. Prøv en gang til.'};
  var TING = {'Regnjakke':'regnjakke','Regnbukse':'regnbukse','Gummistøvler':'stovler','Paraply':'paraply','Lue':'lue','Votter':'votter','Skjerf':'skjerf','Vinterjakke':'vinterjakke','Vintersko':'vintersko',
    'Shorts':'shorts','T-skjorte':'tskjorte','Sandaler':'sandaler','Solhatt':'solhatt','Solbriller':'solbriller','Badetøy':'badetoy','Håndkle':'handkle','Joggesko':'gymsko','Gymtøy':'gymtoy','Pysjamas':'pysj',
    'Tøfler':'tofler','Pen skjorte':'pentoy','Pene sko':'pensko','Caps':'caps','Truse':'truse','Bukse':'bukse','Sko':'sko','Genser':'genser','Jakke':'jakke','Sokker':'sokker','Sekk':'sekk','Ullsokker':'ullsokker',
    'Vinterdress':'vinterdress','Undertøy':'undertoy','Refleksvest':'refleksvest','Gå ut':'dor','Ta såpe':'saape'};

  function valgFra(ok, feil, n) { return stokk([{ t: ok, ok: true }].concat(stokk(feil).slice(0, n - 1).map(function (f) { return { t: f, ok: false }; }))); }
  function situasjon(q, niv) { return { sp: q.sp, bilde: q.e, type: 'valg', valg: valgFra(q.ok, q.feil, niv === 1 ? 2 : 3) }; }
  var ADL_LAG = {
    hender: function (niv) {
      if (rnd(3) === 0) return { sp: 'Vask hendene. Trykk på det du gjør først, og så videre.', bilde: '🧼', type: 'rekke', steg: HENDER_STEG[niv] };
      return situasjon(en(HENDER), niv);
    },
    lek: function (niv) { return situasjon(en(LEK), niv); },
    hjelp: function (niv) { return situasjon(en(HJELP), niv); },
    hverdag: function (niv) { return situasjon(en(HVERDAG), niv); },
    rekkefolge: function (niv) {
      var steg = en(KLE_PAA[niv]);
      var plagg = steg.map(function (t) { return { id: TING[t.slice(t.indexOf(' ') + 1)], navn: t.slice(t.indexOf(' ') + 1) }; });
      return { sp: 'Du skal kle på deg. Trykk på det du tar på først, og så videre.', hint: 'Dra klærne bort på figuren, eller trykk på dem.', type: 'kle', modus: 'rekke', steg: steg,
        grunn: kleGrunn(plagg.map(function (p) { return p.id; })), plagg: stokk(plagg) };
    },
    klaer: function (niv) {
      /* Figuren er nesten påkledd og mangler noe: alle plaggene som mangler må på, og ingen av de som ikke passer. Høyere nivå gir flere plagg å velge mellom. */
      var k = en(KLAER), n = Math.min(niv + 1, k.ok.length), ok = stokk(k.ok).slice(0, n), feil = stokk(k.feil).slice(0, niv + 1);
      var grunn = (k.grunn || []).concat(k.ok.filter(function (id) { return ok.indexOf(id) < 0; }));
      var navn = function (id) { var t = PLAGG[id]; return t.slice(t.indexOf(' ') + 1); }, del = k.sp.split('. ');
      return { sp: k.sp, lyd: [del[0] + '.', del[1]], hint: 'Figuren er nesten klar. Dra det som mangler bort på figuren, eller trykk på det. Trykk «Ferdig» når du er klar.', type: 'kle', modus: 'velg', scene: k.e, grunn: grunn,
        ok: ok, plagg: stokk(ok.concat(feil)).map(function (id) { return { id: id, navn: navn(id) }; }) };
    }
  };
  /* Tekstene én oppgave kan lese opp. Brukes også når lista over klipp lages. */
  function adlKlargjor(o) {
    o.lyd = o.lyd || [ore(o.sp)];
    (o.valg || []).forEach(function (v) { v.l = ore(v.t); });
    if (o.type === 'rekke') o.stegLes = o.steg.map(ore);
    return o;
  }
  function adlKlipp(o) { adlKlargjor(o); return o.lyd.concat((o.valg || []).map(function (v) { return v.l; }), o.stegLes || []); }
  function adlNokkel(o) { var r = o.valg && o.valg.filter(function (v) { return v.ok; })[0]; return o.sp + '|' + (r ? r.t : '') + (o.steg ? o.steg.join() : '') + (o.ok ? o.ok.join() : ''); }

  /* Lista over lydklipp: tekst -> fil i basen/adl/lyd/ (uten .mp3). Laget av bygg.js. */
  var ADL_LYD = {
    "Ballen har havnet på taket. Hva gjør du?":"hverdag-ballen-har-havnet-pa-taket-hva-gjor-du",
    "Begynner å spise.":"hender-begynner-a-spise",
    "Ber om hjelp til å løfte.":"hjelp-ber-om-hjelp-til-a-lofte",
    "Blir sint og roper.":"lek-blir-sint-og-roper",
    "Blyanten din brakk. Hva gjør du?":"hverdag-blyanten-din-brakk-hva-gjor-du",
    "Bytter til tørre sokker.":"hverdag-bytter-til-torre-sokker",
    "Børster sanden av på buksa.":"hender-borster-sanden-av-pa-buksa",
    "Den som roper høyest bestemmer.":"lek-den-som-roper-hoyest-bestemmer",
    "Dere leker feil!":"lek-dere-leker-feil",
    "Det er høst, kaldt og vått.":"klaer-det-er-host-kaldt-og-vatt",
    "Det er kveld og du skal legge deg.":"klaer-det-er-kveld-og-du-skal-legge-deg",
    "Det er mat. Hva gjør du først?":"hender-det-er-mat-hva-gjor-du-forst",
    "Det er sol og veldig varmt.":"klaer-det-er-sol-og-veldig-varmt",
    "Det mangler noe. Se en gang til.":"melding-det-mangler-noe-se-en-gang-til",
    "Det regner ute.":"klaer-det-regner-ute",
    "Det snør og er kaldt.":"klaer-det-snor-og-er-kaldt",
    "Det tok lang tid.":"hjelp-det-tok-lang-tid",
    "Drar så hardt du kan.":"hjelp-drar-sa-hardt-du-kan",
    "Du ble våt på beina i friminuttet. Hva gjør du?":"hverdag-du-ble-vat-pa-beina-i-friminuttet-hva-gjor-du",
    "Du er ferdig med å vaske hendene. Hva gjør du med krana?":"hender-du-er-ferdig-med-a-vaske-hendene-hva-gjor-du-med-krana",
    "Du er ferdig på do. Hva gjør du før du går ut?":"hender-du-er-ferdig-pa-do-hva-gjor-du-for-du-gar-ut",
    "Du er veldig tørst i timen. Hva gjør du?":"hverdag-du-er-veldig-torst-i-timen-hva-gjor-du",
    "Du finner ikke melka i butikken. Hvem kan du spørre?":"hjelp-du-finner-ikke-melka-i-butikken-hvem-kan-du-sporre",
    "Du finner ikke vottene dine. Hva gjør du først?":"hverdag-du-finner-ikke-vottene-dine-hva-gjor-du-forst",
    "Du får ikke opp glidelåsen på jakka. Hva gjør du?":"hjelp-du-far-ikke-opp-glidelasen-pa-jakka-hva-gjor-du",
    "Du får ikke opp lokket på matboksen. Hva sier du?":"hjelp-du-far-ikke-opp-lokket-pa-matboksen-hva-sier-du",
    "Du har drukket opp juicen. Hva gjør du med kartongen?":"hverdag-du-har-drukket-opp-juicen-hva-gjor-du-med-kartongen",
    "Du har et spill. Hvordan får du noen med?":"lek-du-har-et-spill-hvordan-far-du-noen-med",
    "Du har falt og slått deg i friminuttet. Hva gjør du?":"hjelp-du-har-falt-og-slatt-deg-i-friminuttet-hva-gjor-du",
    "Du har lekt i sandkassa og skal inn og spise. Hva gjør du?":"hender-du-har-lekt-i-sandkassa-og-skal-inn-og-spise-hva-gjor-du",
    "Du har nyst i hendene. Hva gjør du?":"hender-du-har-nyst-i-hendene-hva-gjor-du",
    "Du kan ikke være her.":"lek-du-kan-ikke-vaere-her",
    "Du kommer for sent til timen. Hva gjør du?":"hverdag-du-kommer-for-sent-til-timen-hva-gjor-du",
    "Du mistet brødskiva på gulvet. Hva gjør du?":"hverdag-du-mistet-brodskiva-pa-gulvet-hva-gjor-du",
    "Du roper høyt i butikken.":"hjelp-du-roper-hoyt-i-butikken",
    "Du skal ha gym.":"klaer-du-skal-ha-gym",
    "Du skal i bursdag.":"klaer-du-skal-i-bursdag",
    "Du skal i svømmehallen.":"klaer-du-skal-i-svommehallen",
    "Du skal kle på deg. Trykk på det du tar på først, og så videre.":"rekkefolge-du-skal-kle-pa-deg-trykk-pa-det-du-tar-pa-forst-og-sa-videre",
    "Du skal på stranda en varm sommerdag.":"klaer-du-skal-pa-stranda-en-varm-sommerdag",
    "Du skjønner ikke oppgaven i timen. Hva gjør du?":"hjelp-du-skjonner-ikke-oppgaven-i-timen-hva-gjor-du",
    "Du spør om Ali vil leke. Han sier: Ikke nå. Hva gjør du?":"lek-du-spor-om-ali-vil-leke-han-sier-ikke-na-hva-gjor-du",
    "Du søler melk på bordet. Hva gjør du?":"hverdag-du-soler-melk-pa-bordet-hva-gjor-du",
    "Du vasker hendene. Hva trenger du sammen med vannet?":"hender-du-vasker-hendene-hva-trenger-du-sammen-med-vannet",
    "Du vil leke med Noah i friminuttet. Hva kan du si?":"lek-du-vil-leke-med-noah-i-friminuttet-hva-kan-du-si",
    "Dum boks!":"hjelp-dum-boks",
    "Emma bygger med klosser. Du vil bygge sammen med henne. Hva gjør du?":"lek-emma-bygger-med-klosser-du-vil-bygge-sammen-med-henne-hva-gj",
    "En ny elev vet ikke hva hun skal gjøre i friminuttet. Hva kan du si?":"lek-en-ny-elev-vet-ikke-hva-hun-skal-gjore-i-friminuttet-hva-kan",
    "En som jobber i butikken.":"hjelp-en-som-jobber-i-butikken",
    "En voksen har hjulpet deg. Hva sier du?":"hjelp-en-voksen-har-hjulpet-deg-hva-sier-du",
    "Er slem tilbake.":"hjelp-er-slem-tilbake",
    "Flytt deg!":"lek-flytt-deg",
    "Følger etter ham hele friminuttet.":"lek-folger-etter-ham-hele-friminuttet",
    "Gjemmer deg.":"hjelp-gjemmer-deg",
    "Gni hendene godt.":"hender-gni-hendene-godt",
    "Går bort og spør: Vil du være med?":"lek-gar-bort-og-spor-vil-du-vaere-med",
    "Går hjem igjen.":"hverdag-gar-hjem-igjen",
    "Går med våte sokker hele dagen.":"hverdag-gar-med-vate-sokker-hele-dagen",
    "Går rett ut.":"hender-gar-rett-ut",
    "Går stille inn og setter deg.":"hverdag-gar-stille-inn-og-setter-deg",
    "Går til en voksen og sier fra.":"hjelp-gar-til-en-voksen-og-sier-fra",
    "Går ut uten jakke.":"hjelp-gar-ut-uten-jakke",
    "Går ut uten votter.":"hverdag-gar-ut-uten-votter",
    "Hei! Vil du være med oss?":"lek-hei-vil-du-vaere-med-oss",
    "Hendene er vasket og våte. Hva gjør du?":"hender-hendene-er-vasket-og-vate-hva-gjor-du",
    "Henter en klut og tørker opp.":"hverdag-henter-en-klut-og-torker-opp",
    "Hva kan passe?":"klaer-hva-kan-passe",
    "Hva tar du med?":"klaer-hva-tar-du-med",
    "Hva tar du på deg?":"klaer-hva-tar-du-pa-deg",
    "Hva trenger du?":"klaer-hva-trenger-du",
    "Ikke den ennå. Hva kommer først?":"melding-ikke-den-enna-hva-kommer-forst",
    "Ikke helt. Prøv en gang til.":"melding-ikke-helt-prov-en-gang-til",
    "Ingen. Du går hjem.":"hjelp-ingen-du-gar-hjem",
    "Ingenting.":"hender-ingenting",
    "Ingenting. Du lar være å spise.":"hjelp-ingenting-du-lar-vaere-a-spise",
    "Ingenting. Du løper inn og dytter.":"lek-ingenting-du-loper-inn-og-dytter",
    "Ingenting. Du tar ballen hans.":"lek-ingenting-du-tar-ballen-hans",
    "Kan du hjelpe meg med lokket?":"hjelp-kan-du-hjelpe-meg-med-lokket",
    "Kan jeg være med?":"lek-kan-jeg-vaere-med",
    "Kaster den i søpla.":"hverdag-kaster-den-i-sopla",
    "Kaster steiner etter den.":"hverdag-kaster-steiner-etter-den",
    "Klatrer opp på taket.":"hverdag-klatrer-opp-pa-taket",
    "Krangle til friminuttet er over.":"lek-krangle-til-friminuttet-er-over",
    "Lar den ligge midt i gangen.":"hjelp-lar-den-ligge-midt-i-gangen",
    "Lar den ligge.":"hverdag-lar-den-ligge",
    "Lar det være.":"hverdag-lar-det-vaere",
    "Lar vannet renne.":"hender-lar-vannet-renne",
    "Legger boka over.":"hverdag-legger-boka-over",
    "Legger den på gulvet.":"hverdag-legger-den-pa-gulvet",
    "Legger det i sekken.":"hverdag-legger-det-i-sekken",
    "Leke den ene leken først og den andre etterpå.":"lek-leke-den-ene-leken-forst-og-den-andre-etterpa",
    "Leter i sekken og på plassen din.":"hverdag-leter-i-sekken-og-pa-plassen-din",
    "Løper ut av klasserommet.":"hverdag-loper-ut-av-klasserommet",
    "Løper videre.":"hverdag-loper-videre",
    "Nettbrettet er nesten tomt for strøm. Hva gjør du?":"hverdag-nettbrettet-er-nesten-tomt-for-strom-hva-gjor-du",
    "Noe passet ikke. Se en gang til.":"melding-noe-passet-ikke-se-en-gang-til",
    "Noen er slemme mot deg i friminuttet. Hva gjør du?":"hjelp-noen-er-slemme-mot-deg-i-friminuttet-hva-gjor-du",
    "Noen leker sisten. Du vil være med. Hva sier du?":"lek-noen-leker-sisten-du-vil-vaere-med-hva-sier-du",
    "Plukker den opp og kaster den i søpla.":"hverdag-plukker-den-opp-og-kaster-den-i-sopla",
    "Prøv en gang til.":"melding-prov-en-gang-til",
    "Putter den i sekken til naboen.":"hverdag-putter-den-i-sekken-til-naboen",
    "Rekker opp hånda og spør.":"hjelp-rekker-opp-handa-og-spor",
    "Rister vannet på de andre.":"hender-rister-vannet-pa-de-andre",
    "Roper Hei! til alle.":"hverdag-roper-hei-til-alle",
    "Roper: Hvorfor står du der?":"lek-roper-hvorfor-star-du-der",
    "Sara står alene i skolegården. Du vil ha henne med. Hva gjør du?":"lek-sara-star-alene-i-skolegarden-du-vil-ha-henne-med-hva-gjor-d",
    "Sekken er for tung å løfte opp på knaggen. Hva gjør du?":"hjelp-sekken-er-for-tung-a-lofte-opp-pa-knaggen-hva-gjor-du",
    "Ser en annen vei.":"lek-ser-en-annen-vei",
    "Setter det til lading.":"hverdag-setter-det-til-lading",
    "Sier det aldri til noen.":"hjelp-sier-det-aldri-til-noen",
    "Sier fra til en voksen.":"hjelp-sier-fra-til-en-voksen",
    "Sier ingenting til noen.":"hjelp-sier-ingenting-til-noen",
    "Sier: Du må spille med meg!":"lek-sier-du-ma-spille-med-meg",
    "Sier: Ok, kanskje senere.":"lek-sier-ok-kanskje-senere",
    "Sitter stille og venter.":"hjelp-sitter-stille-og-venter",
    "Skolissa har gått opp. Hva gjør du?":"hverdag-skolissa-har-gatt-opp-hva-gjor-du",
    "Skriver av naboen.":"hjelp-skriver-av-naboen",
    "Skru på vannet.":"hender-skru-pa-vannet",
    "Skrur av vannet.":"hender-skrur-av-vannet",
    "Skrur på mer vann.":"hender-skrur-pa-mer-vann",
    "Skyll av såpa.":"hender-skyll-av-sapa",
    "Slutter å jobbe.":"hverdag-slutter-a-jobbe",
    "Sparker den under bordet.":"hverdag-sparker-den-under-bordet",
    "Sparker til den.":"hjelp-sparker-til-den",
    "Spiser med en gang.":"hender-spiser-med-en-gang",
    "Spisser den eller henter en ny.":"hverdag-spisser-den-eller-henter-en-ny",
    "Spør en voksen: Kan du hjelpe meg?":"hjelp-spor-en-voksen-kan-du-hjelpe-meg",
    "Spør om du kan drikke vann.":"hverdag-spor-om-du-kan-drikke-vann",
    "Spør: Har du lyst til å spille?":"lek-spor-har-du-lyst-til-a-spille",
    "Spør: Kan jeg bygge sammen med deg?":"lek-spor-kan-jeg-bygge-sammen-med-deg",
    "Stopper og knyter den.":"hverdag-stopper-og-knyter-den",
    "Såpe.":"hender-sape",
    "Ta såpe.":"hender-ta-sape",
    "Takk for hjelpen!":"hjelp-takk-for-hjelpen",
    "Tannkrem.":"hender-tannkrem",
    "Tar av deg skoen og går i sokkene.":"hverdag-tar-av-deg-skoen-og-gar-i-sokkene",
    "Tar av sokkene og går barbeint ute.":"hverdag-tar-av-sokkene-og-gar-barbeint-ute",
    "Tar blyanten til naboen.":"hverdag-tar-blyanten-til-naboen",
    "Tar flaska til naboen.":"hverdag-tar-flaska-til-naboen",
    "Tar klossene hennes.":"lek-tar-klossene-hennes",
    "Tar noen andre sine.":"hverdag-tar-noen-andre-sine",
    "Tar på dørhåndtaket.":"hender-tar-pa-dorhandtaket",
    "Tar på maten til de andre.":"hender-tar-pa-maten-til-de-andre",
    "To venner vil leke hver sin lek. Hva er lurt?":"lek-to-venner-vil-leke-hver-sin-lek-hva-er-lurt",
    "Trykker hardere på skjermen.":"hverdag-trykker-hardere-pa-skjermen",
    "Tørk hendene.":"hender-tork-hendene",
    "Tørker dem med håndkle eller papir.":"hender-torker-dem-med-handkle-eller-papir",
    "Tørker dem på bordet.":"hender-torker-dem-pa-bordet",
    "Tørker dem på genseren.":"hender-torker-dem-pa-genseren",
    "Tørker hendene på buksa.":"hender-torker-hendene-pa-buksa",
    "Vask hendene. Trykk på det du gjør først, og så videre.":"hender-vask-hendene-trykk-pa-det-du-gjor-forst-og-sa-videre",
    "Vasker hendene først.":"hender-vasker-hendene-forst",
    "Vasker hendene med såpe.":"hender-vasker-hendene-med-sape",
    "Vasker hendene.":"hender-vasker-hendene",
    "Velter tårnet.":"lek-velter-tarnet",
    "Venter på at noen skal gjette det.":"lek-venter-pa-at-noen-skal-gjette-det",
    "Vil du leke med meg?":"lek-vil-du-leke-med-meg"
  };

  /* ---------- Opplesing i hverdagstreningen: klippene leses etter tur, og knappen som leses lyser ---------- */
  var adlEl = null, adlRunde = 0, adlLest = null;
  function adlMerk(el) { if (adlLest) adlLest.classList.remove('leses'); adlLest = el || null; if (adlLest) adlLest.classList.add('leses'); }
  function adlStopp() { adlRunde++; if (adlEl) { try { adlEl.pause(); } catch (e) {} } adlMerk(null); }
  function adlSpill(liste) {   // liste = [{ t: tekst, el: knappen som lyser mens den leses }]
    stopp(); var id = adlRunde, i = 0;
    (function neste() {
      if (id !== adlRunde) return; if (i >= liste.length) return adlMerk(null);
      var x = liste[i++], fil = ADL_LYD[x.t], ferdig = false, videre = function () { if (!ferdig) { ferdig = true; setTimeout(neste, 280); } };
      adlMerk(x.el);
      if (!fil) return videre();
      if (!adlEl) adlEl = new Audio();
      adlEl.onended = videre; adlEl.onerror = videre; adlEl.src = ADL_ROT + 'lyd/' + fil + '.mp3';
      var p = adlEl.play(); if (p && p.catch) p.catch(function () {});
    })();
  }

  /* ---------- Lagring og nivåer ---------- */
  function adlT(tema) { var S = window.S; if (!S.adl) S.adl = {}; return S.adl[tema] || (S.adl[tema] = { niva: 1, apnet: 1, s: {} }); }
  function adlRiktige(T, n) { return (T.s[n] || '').slice(-KRAV.siste).split('1').length - 1; }
  function adlTopp(st, tema, T) {
    var h = '';
    if (st.tema.length > 1) h += '<div class="lo-nivarad adl-temaer">' + st.tema.map(function (t) {
      return '<button class="lo-niva' + (t === tema ? ' valgt' : '') + '" data-lo="adltema" data-t="' + t + '">' + ADL_TEMA[t].ik + ' ' + ADL_TEMA[t].navn + '</button>'; }).join('') + '</div>';
    h += '<div class="lo-nivarad">';
    for (var n = 1; n <= 3; n++) { var last = n > T.apnet;
      h += '<button class="lo-niva' + (n === T.niva ? ' valgt' : '') + '" data-lo="adlniva" data-n="' + n + '"' + (last ? ' disabled' : '') +
        ' aria-label="Nivå ' + n + ': ' + ADL_NIVA[n - 1] + (last ? ' (låst)' : '') + '">' + (last ? '🔒 ' : '') + 'Nivå ' + n + '</button>'; }
    var r = adlRiktige(T, T.niva), prikker = '';
    if (T.niva === T.apnet && T.apnet < 3) {
      for (var i = 0; i < KRAV.riktige; i++) prikker += '<i class="' + (i < r ? 'pa' : '') + '"></i>';
      prikker = '<span class="lo-prikker" role="img" aria-label="' + r + ' av ' + KRAV.riktige + ' riktige mot neste nivå">' + prikker + '</span>';
    }
    return h + '</div><div class="lo-navn">' + esc(ADL_TEMA[tema].navn) + ' · ' + ADL_NIVA[T.niva - 1] + prikker + '</div>';
  }
  function adlPynt(t) { var i = t.indexOf(' '), rest = i > 0 ? t.slice(i + 1) : '', fil = TING[rest]; return fil ? '<img class="adl-ting" src="' + ADL_ROT + 'ting/' + fil + '.webp" alt="">' + esc(rest) : esc(t); }
  function adlGrunn(id) {   // fast plagg figuren har på fra start (kan ikke tas av)
    var p = KLE_POS[id];
    return '<img class="kgrunn" data-g="' + id + '" data-s="' + KROPP[id].s + '" src="' + ADL_ROT + 'kle/' + id + '.webp" alt="" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%;z-index:' + KROPP[id].z + '">';
  }
  function adlPaa(id) {
    var p = KLE_POS[id];
    return '<button class="kpaa" data-av="' + id + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%;z-index:' + KROPP[id].z + '" aria-label="Ta av"><img src="' + ADL_ROT + 'kle/' + id + '.webp" alt=""></button>';
  }

  /* ---------- Én oppgave ---------- */
  var adlForrige = {};
  function nyAdl() {
    if (!NA) return;
    if (NA.rydd) { NA.rydd(); NA.rydd = null; }
    var st = NA.st, tema = NA.tema, T = adlT(tema), niv = T.niva, o, f = 0;
    if (window.TLStier && TLStier.status('adl-' + tema + '-' + niv).hviler) {                    // dagsgrensen: prøv det andre temaet på stasjonen først
      var annet = st.tema.filter(function (t) { return t !== tema && !TLStier.status('adl-' + t + '-' + adlT(t).niva).hviler; })[0];
      if (annet) { NA.tema = adlSist[st.id] = annet; return nyAdl(); }
      NA = null; if (window.lukk) window.lukk(); TLStier.kanStarte('adl-' + tema + '-' + niv); return;
    }
    do { o = ADL_LAG[tema](niv); } while (adlNokkel(o) === adlForrige[tema] && f++ < 8);
    adlForrige[tema] = adlNokkel(o); adlKlargjor(o);
    var feilet = false, lost = false, paa = [], lagt = [], dratt = false, kropp = '';
    var alt = function (i, l, inni) { return '<span class="adl-alt"><button class="sek adl-hor" data-hor="' + i + '" aria-label="Hør">🔊</button>' + inni + '</span>'; };
    if (o.type === 'valg') kropp = '<div class="adl-svar">' + o.valg.map(function (v, i) { return alt(i, v.l, '<button data-i="' + i + '">' + esc(v.t) + '</button>'); }).join('') + '</div>';
    if (o.type === 'rekke') kropp = '<ol class="adl-rekke" id="adlLagt"></ol><div class="adl-svar" id="adlValg">' +
      stokk(o.steg.map(function (t, i) { return { t: t, i: i }; })).map(function (v) { return alt(v.i, o.stegLes[v.i], '<button data-i="' + v.i + '">' + adlPynt(v.t) + '</button>'); }).join('') + '</div>';
    if (o.type === 'kle') kropp = '<p class="adl-hint">' + esc(o.hint) + '</p><div class="adl-kle"><div class="adl-kfig" id="adlFig"' + (o.scene ? ' style="background:linear-gradient(' + KLE_SCENE[o.scene] + ')"' : '') + '>' +
      (o.scene ? '<span class="adl-vaer">' + (o.scene === '💨' ? '🍂' : o.scene) + '</span>' : '') +
      '<div class="adl-dukke" style="aspect-ratio:' + KLE_FORHOLD + '"><img class="kbase" src="' + ADL_ROT + 'kle/figur.webp" alt="">' + (o.grunn || []).map(adlGrunn).join('') + '</div></div>' +
      '<div class="adl-skuff" id="adlSkuff">' + o.plagg.map(function (p) { return '<button data-p="' + p.id + '"><img src="' + ADL_ROT + 'kle/' + p.id + '.webp" alt="" draggable="false"><span>' + esc(p.navn) + '</span></button>'; }).join('') + '</div></div>' +
      (o.modus === 'velg' ? '<p class="adl-midt"><button class="gull" data-sjekk>Ferdig</button></p>' : '');
    $('loUnder').innerHTML = adlTopp(st, tema, T);
    $('loTekst').textContent = o.sp;
    $('loFot').innerHTML = '';
    var boks = $('loBoks');
    boks.innerHTML = '<div class="adl">' + (o.bilde ? '<div class="adl-bilde" aria-hidden="true">' + o.bilde + '</div>' : '') + kropp + '<p class="adl-meld" id="adlMeld" aria-live="assertive"></p></div>';
    var meld = $('adlMeld');
    function knapp(i) { return boks.querySelector('[data-i="' + i + '"]'); }
    function lesAlt() {
      var l = o.lyd.map(function (t) { return { t: t }; });
      if (o.type === 'valg') o.valg.forEach(function (v, i) { l.push({ t: v.l, el: knapp(i) }); });   // svarene leses etter tur og lyser opp
      adlSpill(l);
    }
    function bom() { if (feilet) return; feilet = true; T.s[niv] = ((T.s[niv] || '') + '0').slice(-KRAV.siste); logg('adl-' + tema + '-' + niv, false); window.lagre(); }
    function galt(tekst) { bom(); meld.textContent = tekst || FEILMELD.proev; adlSpill([{ t: meld.textContent }]); }
    function rist(k) { if (!k) return; k.classList.add('adl-rist'); setTimeout(function () { k.classList.remove('adl-rist'); }, 400); }
    function riktig() {
      if (lost || !NA) return; lost = true; adlStopp(); NA.klikk = null;
      [].forEach.call(boks.querySelectorAll('button'), function (b) { b.disabled = true; });
      if (!feilet) { T.s[niv] = ((T.s[niv] || '') + '1').slice(-KRAV.siste); logg('adl-' + tema + '-' + niv, true); }
      var m = window.belonning(NA.omr, feilet ? ADL_TROST : undefined), nytt = '', lyd = [];
      if (!feilet && niv === T.apnet && T.apnet < 3 && (T.s[niv] || '').length >= KRAV.siste && adlRiktige(T, niv) >= KRAV.riktige) {
        T.apnet++; T.niva = T.apnet;
        nytt = '<p class="lo-nytt">⭐ Bra jobba! Nivå ' + T.apnet + ' er åpnet.</p>'; lyd = ['nytt-nivaa'];
      }
      window.lagre(); window.tegnTopp();
      $('loUnder').innerHTML = adlTopp(st, tema, T);
      meld.textContent = '';
      $('loFot').innerHTML = '<p class="lo-dom ok">✅ ' + (feilet ? 'Du fikk det til! ' : 'Riktig! ') + skruetekst(m) + '</p>' + nytt +
        '<div class="rad lo-knapper"><button data-lo="adlneste">En til ▶</button><button class="sek" data-a="lukk">Ferdig</button></div>';
      if (lyd.length) spill(lyd);
      var k = $('loFot').querySelector('button'); if (k) { k.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); k.focus({ preventScroll: true }); }
    }
    /* ----- påkledning ----- */
    function med(id) { return o.plagg.some(function (p) { return p.id === id; }); }
    function skuffKnapp(id) { return boks.querySelector('#adlSkuff [data-p="' + id + '"]'); }
    function grunnVis(s, vis) { [].forEach.call(boks.querySelectorAll('#adlFig .kgrunn[data-s="' + s + '"]'), function (g) { g.style.display = vis ? '' : 'none'; }); }
    function taAv(id) {
      var i = paa.indexOf(id); if (i < 0) return; paa.splice(i, 1);
      var b = boks.querySelector('#adlFig [data-av="' + id + '"]'); if (b) b.remove(); var k = skuffKnapp(id); if (k) k.classList.remove('brukt');
      var s = KROPP[id].s; if (!paa.some(function (x) { return KROPP[x].s === s; })) grunnVis(s, true);
    }
    function taPaa(id) {
      var p = KROPP[id], k = skuffKnapp(id); if (!p || paa.indexOf(id) >= 0) return;
      if (o.modus === 'rekke') {
        var mangler = (p.etter || []).filter(function (x) { return med(x) && paa.indexOf(x) < 0; });
        if (mangler.length) { rist(k); mangler.forEach(function (x) { var m = skuffKnapp(x); if (m) { m.classList.add('forst'); setTimeout(function () { m.classList.remove('forst'); }, 1600); } }); return galt(FEILMELD.rekke); }
      }
      paa.filter(function (x) { return KROPP[x].s === p.s; }).forEach(taAv);   // to plagg på samme plass bytter med hverandre
      grunnVis(p.s, false);                                                    // et plagg på samme plass som grunnantrekket erstatter det mens det er på
      paa.push(id); k.classList.add('brukt'); meld.textContent = '';
      boks.querySelector('#adlFig .adl-dukke').insertAdjacentHTML('beforeend', adlPaa(id));
      if (o.modus === 'rekke' && paa.length === o.plagg.length) setTimeout(riktig, 900);
    }
    if (o.type === 'kle') {
      var fig = boks.querySelector('#adlFig'), spok = null, start = null;
      boks.querySelector('#adlSkuff').addEventListener('pointerdown', function (e) {
        var k = e.target.closest('[data-p]'); if (!k || k.disabled || k.classList.contains('brukt')) return;
        start = { k: k, x: e.clientX, y: e.clientY, id: e.pointerId }; dratt = false;
      });
      var flytt = function (e) {
        if (!start || e.pointerId !== start.id) return;
        if (!spok) { if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10) return;
          dratt = true; adlStopp(); spok = start.k.querySelector('img').cloneNode(); spok.className = 'adl-spok'; document.body.appendChild(spok); start.k.classList.add('dras'); }
        spok.style.left = e.clientX + 'px'; spok.style.top = e.clientY + 'px';
        var r = fig.getBoundingClientRect(); fig.classList.toggle('over', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom);
        e.preventDefault();
      };
      var slipp = function (e) {
        if (!start || (e.pointerId !== undefined && e.pointerId !== start.id)) return;
        var k = start.k, traff = fig.classList.contains('over'); start = null; k.classList.remove('dras'); fig.classList.remove('over');
        if (spok) { spok.remove(); spok = null; if (traff && document.body.contains(boks) && !lost) taPaa(k.dataset.p); }
        setTimeout(function () { dratt = false; }, 0);
      };
      window.addEventListener('pointermove', flytt, { passive: false }); window.addEventListener('pointerup', slipp); window.addEventListener('pointercancel', slipp);
      var vakt = null, rydd = function () { if (vakt) vakt.disconnect(); window.removeEventListener('pointermove', flytt); window.removeEventListener('pointerup', slipp); window.removeEventListener('pointercancel', slipp); if (spok) { spok.remove(); spok = null; } };
      vakt = new MutationObserver(function () { if (!document.body.contains(boks)) rydd(); });   // rydder opp når oppgaven lukkes
      vakt.observe(document.getElementById('lag'), { childList: true });
      NA.rydd = rydd;
    }
    NA.les = lesAlt;
    NA.klikk = function (k, d) {
      if (d.hor !== undefined) { var tekst = o.valg ? o.valg[+d.hor].l : o.stegLes[+d.hor]; return adlSpill([{ t: tekst, el: knapp(d.hor) }]); }
      adlStopp();
      if (o.type === 'kle') {
        if (d.p) { if (dratt || k.classList.contains('brukt')) return; return taPaa(d.p); }
        if (d.av) { if (o.modus === 'rekke' && paa.some(function (x) { return (KROPP[x].etter || []).indexOf(d.av) >= 0; })) return rist(k);   // kan ikke ta av noe som ligger under noe annet
          return taAv(d.av); }
        if ('sjekk' in d) {
          var gale = paa.filter(function (x) { return o.ok.indexOf(x) < 0; });
          if (gale.length) { gale.forEach(function (x) { var s = skuffKnapp(x); taAv(x); s.classList.add('feil'); s.disabled = true; }); return galt(FEILMELD.passet); }
          if (o.ok.some(function (x) { return paa.indexOf(x) < 0; })) return galt(FEILMELD.mangler);
          return riktig();
        }
        return;
      }
      if (o.type === 'valg' && d.i !== undefined) { if (o.valg[+d.i].ok) { k.classList.add('rett'); return riktig(); } k.classList.add('feil'); k.disabled = true; return galt(); }
      if (o.type === 'rekke' && d.i !== undefined) {
        if (+d.i !== lagt.length) { rist(k); return galt(FEILMELD.rekke); }
        lagt.push(+d.i); k.disabled = true; (k.closest('.adl-alt') || k).style.display = 'none';
        $('adlLagt').insertAdjacentHTML('beforeend', '<li>' + adlPynt(o.steg[+d.i]) + '</li>'); meld.textContent = '';
        if (lagt.length === o.steg.length) setTimeout(riktig, 500);
      }
    };
    lesAlt();
  }
  function startAdl(st, omrId, tema) {
    NA = { st: st, omr: omrId, si: null, tema: (tema && st.tema.indexOf(tema) >= 0 && tema) || (NA && NA.st === st && NA.tema) || adlSist[st.id] || st.tema[0] };
    ramme(st.navn, st.ik, st.tema.indexOf('rekkefolge') >= 0 || st.tema.indexOf('klaer') >= 0);
    var el = $('loBoks').closest('.dialog');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled || !NA) return; var d = b.dataset;
      if (d.lo === 'hor') { if (NA.les) NA.les(); return; }
      if (d.lo === 'adltema') { NA.tema = adlSist[st.id] = d.t; return nyAdl(); }
      if (d.lo === 'adlniva') { adlT(NA.tema).niva = +d.n; window.lagre(); return nyAdl(); }
      if (d.lo === 'adlneste') return nyAdl();
      if (d.a === 'lukk') return;
      if (NA.klikk) NA.klikk(b, d);
    });
    nyAdl();
  }
  var adlSist = {};
  function adlStatus() { var S = window.S || {}, A = S.adl || {}; return Object.keys(ADL_TEMA).map(function (t) { return { id: t, navn: ADL_TEMA[t].navn, ik: ADL_TEMA[t].ik, apnet: A[t] ? A[t].apnet : 1, startet: !!A[t] }; }); }
  var ADL_STIL =
    '.adl-temaer{margin-bottom:8px}.adl-bilde{text-align:center;font-size:3.4rem;line-height:1.1;margin:0 0 10px}' +
    '.adl-svar{display:grid;gap:10px}.adl-alt{display:flex;gap:8px;align-items:stretch}.adl-alt>[data-i]{flex:1;min-width:0}' +
    '.adl-svar [data-i]{background:#fff;color:var(--ink);border:3px solid var(--kant);border-radius:16px;font-size:1.15rem;min-height:58px;text-align:left;padding:10px 16px;font-weight:700}' +
    '.adl-svar [data-i]:disabled{background:#fff;color:var(--ink);opacity:.55;cursor:default}.adl-svar [data-i].feil{background:#fbe4e1;border-color:#c2453a;opacity:1}.adl-svar [data-i].rett{background:#e3f6e8;border-color:#2e9c5c;opacity:1}' +
    '.adl button.adl-hor{flex:none;width:54px;min-height:0;padding:0;font-size:1.2rem}.adl .leses{border-color:#e0a800!important;box-shadow:0 0 0 4px rgba(255,200,61,.5)}' +
    '.adl-ting{width:52px;height:52px;object-fit:contain;vertical-align:middle;margin:-6px 10px -6px 0}.adl-rekke .adl-ting{width:36px;height:36px}' +
    '.adl-rekke{margin:0 0 10px;padding-left:1.6em;min-height:1em;font-size:1.1rem}.adl-rekke li{background:#e3f6e8;border-radius:12px;padding:8px 12px;margin-bottom:6px;font-weight:700}' +
    '.adl-meld{min-height:1.5em;text-align:center;font-weight:700;color:#8f2a40;margin:10px 0 0;font-size:1.1rem}.adl-midt{text-align:center;margin:12px 0 0}' +
    '.adl-hint{margin:-4px 0 8px;font-size:.95rem;color:var(--dus)}.adl-kle{display:flex;gap:14px;align-items:stretch}' +
    '.adl-kfig{position:relative;flex:0 0 46%;max-width:330px;border-radius:18px;background:linear-gradient(#eef2fb,#dfe6f5);border:3px solid var(--kant);overflow:hidden;align-self:flex-start;padding:8px 6px 4px}' +
    '.adl-kfig.over{border-color:#e0a800;box-shadow:0 0 0 4px rgba(255,200,61,.5)}@media (max-height:820px){.adl-kfig{max-width:min(330px,34vh)}}' +
    '.adl-dukke{position:relative;width:100%}.adl-dukke .kbase{position:absolute;inset:0;width:100%;height:100%;display:block}.adl-vaer{position:absolute;right:6px;top:2px;font-size:2.2rem;line-height:1.2;z-index:1}' +
    '.adl-dukke .kgrunn{position:absolute;display:block;pointer-events:none}.adl-dukke button.kpaa{position:absolute;padding:0;min-height:0;background:none;border:0;border-radius:0}.adl-dukke .kpaa img{display:block;width:100%;pointer-events:none}' +
    '.adl-skuff{flex:1;min-width:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;align-content:start}' +
    '.adl-skuff button{background:#f3f6fc;color:var(--ink);border:3px solid var(--kant);padding:6px 4px;min-height:0;font-size:.9rem;display:flex;flex-direction:column;align-items:center;gap:2px;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '.adl-skuff img{width:66px;height:66px;object-fit:contain;pointer-events:none}.adl-skuff .brukt{opacity:.25}.adl-skuff .dras{opacity:.4}.adl-skuff button.feil{background:#fbe4e1;opacity:.6}.adl-skuff button.forst{border-color:#e0a800;box-shadow:0 0 0 4px rgba(255,200,61,.5)}' +
    '.adl-spok{position:fixed;width:96px;height:96px;object-fit:contain;transform:translate(-50%,-60%);pointer-events:none;z-index:99;filter:drop-shadow(0 6px 6px rgba(28,42,74,.35))}' +
    '@media(max-width:560px){.adl-kle{flex-direction:column;align-items:center}.adl-kfig{flex:none;width:72%;align-self:center}.adl-skuff{width:100%;grid-template-columns:repeat(auto-fill,minmax(78px,1fr))}.adl-skuff img{width:48px;height:48px}}' +
    '@media (prefers-reduced-motion:no-preference){.adl-rist{animation:adl-rist .35s}@keyframes adl-rist{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}}';


  /* ---------- Det basen.html bruker ---------- */
  window.LysOppgaver = {
    har: function (st) { return st.oppg === 'venner' || st.oppg === 'jegser' || (st.oppg === 'adl' && !!st.tema); },
    start: function (st, omrId, tema) { if (st.oppg === 'adl') startAdl(st, omrId, tema); else if (st.oppg === 'jegser') startJegSer(st, omrId); else startVenner(st, omrId); },
    /* Liten tekst under stasjonsknappen */
    under: function (st) {
      if (st.oppg === 'jegser') { var j = jsStatus(); return j.venter ? '⏳ Venter på en voksen' : j.godkjent + ' av ' + j.av + ' bilder ferdig'; }
      if (st.oppg === 'adl' && window.S) { var a = window.S.adl || {}; return st.tema.map(function (t) { return (st.tema.length > 1 ? ADL_TEMA[t].navn + ': ' : '') + 'nivå ' + (a[t] ? a[t].niva : 1); }).join(' · '); }
      if (st.oppg === 'venner' && window.S) { var V = venn(); return 'Nivå ' + V.niva + ': ' + NIVAANAVN[V.niva - 1]; }
      return '';
    },
    /* Til voksenmenyen */
    status: function () { var V = window.S ? venn() : { niva: 1, apnet: 1 }; return { venner: { niva: V.niva, apnet: V.apnet, navn: NIVAANAVN }, jegser: jsStatus(), adl: adlStatus() }; },
    nullstill: function () { try { localStorage.removeItem(JEGSER.nokkel); } catch (e) {} },
    klipp: function () { return { FOLELSER: FOLELSER, SCENER: SCENER, ATFERD: ATFERD }; }
  };
  /* Lukkes oppgaven, stopper opplesingen */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-a="lukk"]'); if (b) { stopp(); if (NA && NA.rydd) NA.rydd(); NA = null; } }, true);

  /* ---------- Utseende ---------- */
  var st = document.createElement('style');
  st.textContent = ADL_STIL +
    '.dialog.lo-dlg{max-width:680px;padding:16px 18px 18px}.dialog.lo-dlg.bred{max-width:1040px}' +
    '.lo-topp{display:flex;align-items:center;gap:8px;margin-bottom:8px}.lo-topp h2{margin:0}.lo-luft{flex:1}' +
    '.lo-rund{width:48px;min-height:48px;padding:0;border-radius:50%;font-size:1.2rem}' +
    '.lo-nivarad{display:flex;gap:8px;flex-wrap:wrap}' +
    '.lo-niva{background:#e4e9f5;color:var(--ink);padding:6px 14px;min-height:40px;border-radius:999px;font-size:.95rem}' +
    '.lo-niva.valgt{background:var(--hoved);color:#fff}.lo-niva:disabled{background:#eef0f5;color:#8b94a8}' +
    '.lo-navn{font-size:.95rem;color:var(--dus);margin:8px 0 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}' +
    '.lo-prikker{display:inline-flex;gap:4px}.lo-prikker i{width:13px;height:13px;border-radius:50%;background:#dbe1ee}.lo-prikker i.pa{background:#2e9c5c}' +
    '.lo-tekst{font-size:1.35rem;line-height:1.35;margin:12px 0}.lo-uthev{background:#fff0b8;border-radius:8px;padding:0 6px}' +
    '.lo-midt{display:grid;place-items:center;margin-bottom:12px}' +
    '.lo-pic{display:block;width:100%;height:auto;border-radius:16px;background:#f7efd8}' +
    '.lo-pic.scene{width:min(300px,62vw,34vh);border:3px solid var(--ink)}' +
    '@media (max-height:820px){.lo-valg.smaa .lo-svar.bilde .lo-pic{width:min(100%,16vh);margin:0 auto}}' +
    '.lo-valg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.lo-valg.to{grid-template-columns:1fr 1fr}' +
    '.lo-valg.smaa{max-width:480px;margin:0 auto}' +
    '.lo-svar{background:#fff;color:var(--ink);border:3px solid var(--kant);border-radius:18px;padding:8px;min-height:64px;font-size:1.05rem;display:flex;flex-direction:column;align-items:center;gap:6px}' +
    '.lo-svar.tommel{font-size:1.15rem;padding:12px 8px}.lo-svar .ik{font-size:2.2rem;line-height:1}' +
    '.lo-svar:disabled{background:#fff;color:var(--ink);cursor:default;opacity:.55}' +
    '.lo-svar.rett{border-color:#2e9c5c;background:#e3f6e8;opacity:1}.lo-svar.feil{border-color:#c2453a;background:#fbe4e1;opacity:1}' +
    '.lo-fot{margin-top:14px}.lo-dom{font-family:Fredoka,sans-serif;font-size:1.25rem;font-weight:600;margin:0 0 8px}.lo-dom:empty{display:none}.lo-dom.ok{color:#1d7a35}' +
    '.lo-skruer{display:inline-block;background:var(--gull);color:#3a2a00;border-radius:999px;padding:1px 12px}' +
    '.lo-forklar{display:flex;gap:14px;align-items:center;background:#f3f6fc;border-radius:16px;padding:10px 14px;margin-bottom:12px}' +
    '.lo-forklar .lo-pic{width:96px;flex:none}.lo-forklar p{margin:0;font-size:1.15rem}' +
    '.lo-nytt{background:#fff6d6;border:2px solid #c99700;border-radius:14px;padding:10px 14px;font-weight:700}' +
    '.lo-knapper{margin-top:4px}.lo-knapper button{font-size:1.1rem}' +
    'button.gronn{background:#2e9c5c;color:#fff}' +
    '.lo-js{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;align-items:start}' +
    '@media (max-width:760px){.lo-js{grid-template-columns:1fr}}' +
    '.lo-jsbilde{position:relative;padding:0;border:3px solid var(--ink);border-radius:18px;overflow:hidden;background:#fff;cursor:zoom-in;display:block;width:100%;min-height:0}' +
    '.lo-jsbilde img{display:block;width:100%;height:auto}' +
    '.lo-jsbilde span{position:absolute;right:8px;bottom:8px;background:rgba(255,255,255,.94);border:2px solid var(--ink);border-radius:999px;padding:2px 12px;font:600 15px Fredoka,sans-serif;color:var(--ink)}' +
    '.lo-jsliste{margin:0;padding-left:30px;font:600 22px Fredoka,sans-serif;display:grid;gap:10px}.lo-jsliste li{position:relative}' +
    '.lo-jsinn{width:100%;font:400 20px "Atkinson Hyperlegible",system-ui,sans-serif;padding:9px 40px 9px 12px;border:2px solid var(--ink);border-radius:12px;color:var(--ink);background:#fff}' +
    '.lo-jsinn:focus{outline:4px solid #ffb300;outline-offset:1px}' +
    '.lo-jsok{position:absolute;right:12px;top:50%;transform:translateY(-50%);font:700 22px Fredoka,sans-serif;color:#1d7a35}' +
    '.lo-jsliste li.ok .lo-jsok::before{content:"✓"}.lo-jsliste li.feil .lo-jsinn{border-color:#c2453a;background:#fff3ee}' +
    '.lo-jsliste li.punktum .lo-jsinn{border-color:#c77d0a;background:#fff8e6}.lo-jsliste li.punktum .lo-jsok{color:#8a5500}.lo-jsliste li.punktum .lo-jsok::before{content:"."}' +
    '.lo-jsliste li.ukjent .lo-jsinn{border-color:#c99a0a;background:#fffbe6}.lo-jsliste li.ukjent .lo-jsok{color:#8a6a00}.lo-jsliste li.ukjent .lo-jsok::before{content:"?"}.lo-jsliste.les li.ukjent{background:#fff6d6;border-radius:8px}.lo-jsliste.les li.ukjent::after{content:" ?";font-weight:700;color:#8a6a00}' +
    '.lo-jsliste.les li{font:400 22px "Atkinson Hyperlegible",system-ui,sans-serif;line-height:1.35;border-bottom:2px dashed var(--kant);padding:4px 2px 8px}' +
    '.lo-jsstor{position:fixed;inset:0;z-index:70;background:rgba(15,23,45,.94);display:grid;place-items:center;padding:10px;cursor:zoom-out}' +
    '.lo-jsstor img{max-width:100%;max-height:100%;border-radius:12px;display:block}' +
    '.lo-jsstor span{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(255,255,255,.94);border:2px solid var(--ink);border-radius:999px;padding:4px 16px;font:600 16px Fredoka,sans-serif;color:var(--ink)}' +
    '.lo-voksen{background:#f3f6fc;border-radius:16px;padding:12px 14px}.lo-voksen small{display:block;margin-bottom:10px;color:var(--dus);font-size:.95rem}' +
    '.lo-hold{position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none}' +
    '.lo-holdfyll{position:absolute;inset:0;background:#1d7a35;transform:scaleX(0);transform-origin:left;transition:transform .15s}' +
    '.lo-hold.holder .lo-holdfyll{transform:scaleX(1);transition:transform var(--hold,1300ms) linear}.lo-holdtekst{position:relative}' +
    '.lo-slutt{text-align:center;padding:10px 0}.lo-stortall{font:700 3rem Fredoka,sans-serif;line-height:1.1}.lo-slutt p{margin:0 0 8px}';
  document.head.appendChild(st);
})();
