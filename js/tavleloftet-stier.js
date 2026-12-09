/* =========================================================================
   TAVLELOFTET – stier: dagsgrense, «neste sti» og dagens oppdrag
   (felles for alle læringsverdener · 9.12.2026)
   -------------------------------------------------------------------------
   Legges i <head> ETTER målfila og tavleloftet-framgang.js:

     <script src="../js/maal-dinodalen.js"></script>
     <script src="../js/tavleloftet-framgang.js" data-verden="dinodalen"></script>
     <script src="../js/tavleloftet-stier.js" data-verden="dinodalen"></script>

   Hvorfor? En elev kan bli sittende med ett lett emne i hundrevis av
   oppgaver og aldri prøve resten. Denne fila gjør tre ting:

   1. DAGSGRENSE PER MÅL. Hvert mål teller oppgavene i dag (tallet ligger i
      framgangsloggen, se tavleloftet-framgang.js). Er grensen nådd, «hviler»
      målet til i morgen:
        • før målet er nådd:  GRENSE_FOER  (standard 50 oppgaver om dagen)
        • etter at det er nådd: GRENSE_ETTER (standard 15 – vedlikehold)
      Verdenen spør før en ny runde starter:
        if (window.TLStier && !TLStier.kanStarte('klokke-2')) return;
      En runde som er i gang, får alltid bli ferdig.

   2. NESTE STI. Når et mål hviler, viser kortet en knapp til det som er
      nærmest: et uløst punkt i dagens oppdrag, så et mål eleven er i gang
      med, så et emne eleven ikke har prøvd.

   3. DAGENS OPPDRAG. Tre konkrete punkter, f.eks. «Klokka · Hele timer –
      1 runde (5 oppgaver)». Emnene går på rundgang (alle emnene brukes før
      noe kommer igjen), og rekkefølgen stokkes på nytt for hver runde.
      Nivået er det laveste eleven ikke har nådd. Oppdraget regnes ut fra
      elevkoden og hvilken øvingsdag det er, så det blir det samme på alle
      enheter. Er alle tre ferdige, gir verdenen en fast, liten bonus i sin
      egen valuta – ingen kister, ingen tilfeldighet.

   Hva verdenen må si fra om (i målfila, under «stier»):
     runde      oppgaver per punkt i oppdraget (standard 5)
     bonus      hvor mye bonusen er, valuta/valutaIkon = navnet og ikonet
     utelat     grupper som ikke skal med (f.eks. «Jeg ser» – godkjennes av voksen)
     nivaa(g)   (valgfri) hvilket mål en runde i gruppe g treffer nå
     start(g)   (valgfri) starter en runde i gruppe g (knappene ▶)
     tilgjengelig(g) (valgfri) false = emnet er låst i verdenen nå
     sliten     setningen på hvilekortet, ikon = figuren
     hint       (valgfri) { gruppe: 'Tren fart i dojoen' } – vises i stedet for nivået
     rundeTekst (valgfri) hva ett punkt er, standard «1 runde (5 oppgaver)»
   Og i koden der valutaen deles ut:
     TLStier.koble({ gi: function (n) { … gi n mynter … } });

   Grensene styres på rapportsiden (elever/<kode>/innst: grenseFoer,
   grenseEtter, 0 = ingen grense). «Prøv en verden» har ingen grenser.
   ========================================================================= */
(function () {
  'use strict';
  var me = document.currentScript;
  var TL = window.TL || {};
  var verden = (me && me.getAttribute('data-verden')) || TL.verden;
  var F = window.TLFramgang, MAAL = window.TL_MAAL || {}, V = MAAL[verden];
  if (!F || !V || !V.nokkel) return;                               // ingen målfil = ingenting å gjøre
  var iRamme = false; try { iRamme = window.top !== window.self; } catch (e) { iRamme = true; }

  var C = V.stier || {};
  var GRENSE_FOER = 50, GRENSE_ETTER = 15, PER_DAG = 3;
  var VALG_FOER = [20, 30, 50, 80, 0], VALG_ETTER = [5, 10, 15, 20, 30, 0];
  var RUNDE = C.runde || 5, RUNDE_TXT = C.rundeTekst || ('1 runde (' + RUNDE + ' oppgaver)');
  var LS = window.localStorage, K_INNST = 'tl-stierinnst-' + verden;
  var CFG = window.TAVLELOFTET_FIREBASE, DB = CFG && CFG.databaseURL ? CFG.databaseURL.replace(/\/$/, '') : null;
  var SKY = !!(DB && TL.kode && !TL.prove);
  var koblet = {};

  /* ---------- små hjelpere ---------- */
  function idag() { return F.idag(); }
  function lesJ(k) { try { return JSON.parse(LS.getItem(k)) || {}; } catch (e) { return {}; } }
  function skrivJ(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lagre(logg) { try { LS.setItem(V.nokkel, JSON.stringify(logg)); } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function tilfeldig(frø) { var a = frø || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function stokk(liste, frø) { var r = tilfeldig(frø), a = liste.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function si(txt) { try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(txt); u.lang = 'nb-NO'; u.rate = .95; speechSynthesis.speak(u); } catch (e) {} }

  var GRUPPER = {}, MAALINFO = {};
  (V.grupper || []).forEach(function (g) { GRUPPER[g.id] = g; (g.maal || []).forEach(function (m, i) { MAALINFO[m.id] = { gruppe: g, maal: m, nr: i }; }); });
  var UTELAT = C.utelat || [];
  function aktuelleGrupper() {
    return (V.grupper || []).filter(function (g) {
      if (UTELAT.indexOf(g.id) >= 0 || g.voksen) return false;
      if (C.tilgjengelig) { try { if (C.tilgjengelig(g.id) === false) return false; } catch (e) {} }
      return true;
    });
  }

  /* ---------- innstillinger (grenser) ---------- */
  function innst() {
    var i = lesJ(K_INNST);
    return { foer: typeof i.grenseFoer === 'number' ? i.grenseFoer : GRENSE_FOER, etter: typeof i.grenseEtter === 'number' ? i.grenseEtter : GRENSE_ETTER };
  }
  function hentInnst() {
    if (!SKY) return;
    fetch(DB + '/elever/' + TL.kode + '/innst.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (i) { if (i) skrivJ(K_INNST, { grenseFoer: i.grenseFoer, grenseEtter: i.grenseEtter }); }).catch(function () {});
  }
  function settInnst(endring) {
    var i = lesJ(K_INNST); for (var k in endring) i[k] = endring[k]; skrivJ(K_INNST, i);
    if (SKY) fetch(DB + '/elever/' + TL.kode + '/innst.json', { method: 'PATCH', body: JSON.stringify(endring) }).catch(function () {});
  }

  /* ---------- status for ett mål ---------- */
  function maalStatus(maalId, logg) {
    logg = logg || F.les();
    var m = logg.m[maalId] || {}, i = innst(), naadd = !!m.nd;
    var grense = naadd ? i.etter : i.foer, iDag = m.dd === idag() ? (m.dn || 0) : 0;
    return { naadd: naadd, iDag: iDag, grense: grense, hviler: !TL.prove && grense > 0 && iDag >= grense };
  }
  /* Hvilket mål treffer en runde i gruppa nå? Verdenen kan si det selv (nivaa), ellers: laveste mål som ikke er nådd. */
  function maalFor(gid, logg) {
    if (C.nivaa) { try { var x = C.nivaa(gid); if (x && MAALINFO[x]) return x; } catch (e) {} }
    var g = GRUPPER[gid]; if (!g) return null;
    logg = logg || F.les();
    for (var i = 0; i < g.maal.length; i++) { var m = logg.m[g.maal[i].id]; if (!(m && m.nd)) return g.maal[i].id; }
    return g.maal[g.maal.length - 1].id;
  }
  function iDagGruppe(gid, logg) {
    var g = GRUPPER[gid], n = 0, d = idag(); if (!g) return 0;
    g.maal.forEach(function (x) { var m = logg.m[x.id]; if (m && m.dd === d) n += m.dn || 0; });
    return n;
  }
  function igjenTekst(maalId, logg) {
    var m = logg.m[maalId];
    if (!m || !m.n) return 'ny sti!';
    var k = F.krav(verden, maalId), v = F.vurder(m, k);
    if (v.oppfylt || m.nd) return 'repetisjon';
    if (v.antall < k.oppgaver) { var a = k.oppgaver - v.antall; return 'bare ' + a + (a === 1 ? ' oppgave' : ' oppgaver') + ' igjen!'; }
    if (v.riktigeSiste < k.riktige) { var b = k.riktige - v.riktigeSiste; return b + (b === 1 ? ' riktig' : ' riktige') + ' til'; }
    return '';
  }

  /* ---------- dagens oppdrag ---------- */
  function oppdrag(logg) {
    logg = logg || F.les();
    var st = logg.st || {};
    if (st.dag === idag() && st.liste) return st;
    // Emner der eleven har nådd ALLE målene, er med bare når det ikke finnes nok andre (de repeteres ellers i verdenen selv).
    var alle = aktuelleGrupper().map(function (g) { return g.id; });
    var kanAlt = function (gid) { return GRUPPER[gid].maal.every(function (x) { var m = logg.m[x.id]; return m && m.nd; }); };
    var grupper = alle.filter(function (gid) { return !kanAlt(gid); });
    if (grupper.length < Math.min(PER_DAG, alle.length)) grupper = grupper.concat(alle.filter(kanAlt).slice(0, Math.min(PER_DAG, alle.length) - grupper.length));
    var k = Math.min(PER_DAG, grupper.length), nr = (st.nr || 0) + 1, valgt = [];
    var frø = 'tl:' + verden + ':' + (TL.kode || 'lokal');
    // Rundgang: øvingsdag nr 1 tar plass 0–2 i rekka, dag 2 tar 3–5 … Rekka er stokkede runder med alle emnene.
    for (var p = (nr - 1) * k; valgt.length < k && grupper.length; p++) {
      var runde = Math.floor(p / grupper.length), rekke = stokk(grupper, hash(frø + ':' + runde));
      var gid = rekke[p % grupper.length];
      if (valgt.indexOf(gid) < 0) valgt.push(gid);
      if (p > (nr - 1) * k + grupper.length * 3) break;            // vakt mot evig løkke
    }
    var liste = valgt.map(function (gid) { return { g: gid, m: maalFor(gid, logg) }; });
    logg.st = { dag: idag(), nr: nr, liste: liste, ferdig: [], bonus: false, vist: false };
    lagre(logg);
    return logg.st;
  }
  function punktStatus(p, logg) { var n = iDagGruppe(p.g, logg); return { n: Math.min(n, RUNDE), ferdig: n >= RUNDE }; }

  /* ---------- utseende ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.ts-chip{position:fixed;left:16px;bottom:16px;z-index:6;display:flex;align-items:center;gap:8px;background:rgba(255,253,246,.96);border:3px solid #1f3b2c;border-radius:999px;padding:7px 16px 7px 10px;font:600 17px Fredoka,system-ui,sans-serif;color:#1f3b2c;box-shadow:0 4px 0 rgba(31,59,44,.18);cursor:pointer;touch-action:manipulation}' +
    '.ts-chip.ferdig{background:#e3f4d2}.ts-chip .ts-prikk{display:inline-flex;gap:4px}.ts-chip .ts-prikk i{width:11px;height:11px;border-radius:50%;border:2px solid #1f3b2c;background:#fff}.ts-chip .ts-prikk i.ok{background:#6cbf4a}' +
    '@media (max-width:640px){.ts-chip{bottom:70px;font-size:15px}}' +
    '.ts-lag{position:fixed;inset:0;z-index:9990;display:grid;place-items:center;padding:16px;overflow:auto;background:rgba(20,31,30,.55);font-family:"Atkinson Hyperlegible",system-ui,sans-serif}' +
    '.ts-kort{background:#fffdf6;border:4px solid #1f3b2c;border-radius:28px;box-shadow:0 10px 0 rgba(0,0,0,.3);width:min(600px,100%);padding:22px 24px 20px;color:#1f3b2c;text-align:center}' +
    '.ts-kort h2{font:700 clamp(24px,4.6vw,32px) Fredoka,system-ui,sans-serif;margin:6px 0 6px}' +
    '.ts-kort p{font-size:clamp(17px,2.8vw,20px);line-height:1.4;margin:0 0 12px}' +
    '.ts-figur{font-size:64px;line-height:1}' +
    '.ts-punkter{list-style:none;margin:14px 0 12px;padding:0;display:grid;gap:10px;text-align:left}' +
    '.ts-punkt{display:flex;align-items:center;gap:12px;background:#f3efe2;border:3px solid #1f3b2c;border-radius:18px;padding:10px 12px}' +
    '.ts-punkt.ok{background:#e3f4d2}.ts-punkt .ik{font-size:30px;flex:none;width:40px;text-align:center}' +
    '.ts-punkt .tx{flex:1;min-width:0}.ts-punkt .tx b{font:600 19px Fredoka,system-ui,sans-serif;display:block}.ts-punkt .tx span{font-size:16px;color:#3c5a4a}' +
    '.ts-bar{height:10px;border-radius:6px;background:#fff;border:2px solid #1f3b2c;margin-top:6px;overflow:hidden}.ts-bar i{display:block;height:100%;background:#6cbf4a}' +
    '.ts-hake{font-size:30px;flex:none}' +
    '.ts-knapp{min-height:52px;padding:8px 18px;border:3px solid #1f3b2c;border-radius:16px;background:#f2a33a;font:600 19px Fredoka,system-ui,sans-serif;color:#1f3b2c;cursor:pointer;box-shadow:0 4px 0 rgba(31,59,44,.22);touch-action:manipulation}' +
    '.ts-knapp.liten{min-height:44px;font-size:17px;padding:6px 14px;flex:none}.ts-knapp.lys{background:#fff}' +
    '.ts-rad{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px}' +
    '.ts-bonus{font:600 18px Fredoka,system-ui,sans-serif;background:#fff3cf;border:3px dashed #e0a21f;border-radius:16px;padding:8px 12px;margin:4px 0 6px}' +
    '.ts-forslag{display:grid;gap:10px;margin:14px 0 6px}' +
    '.ts-forslag button{display:flex;align-items:center;gap:12px;text-align:left;width:100%;min-height:64px;padding:10px 14px;border:3px solid #1f3b2c;border-radius:18px;background:#9fd46b;font:600 20px Fredoka,system-ui,sans-serif;color:#1f3b2c;cursor:pointer;box-shadow:0 4px 0 rgba(31,59,44,.22)}' +
    '.ts-forslag button:nth-child(2){background:#fff}.ts-forslag button span.ik{font-size:30px}.ts-forslag button small{display:block;font:400 16px "Atkinson Hyperlegible",system-ui,sans-serif}' +
    '.ts-toast{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:9995;background:#e3f4d2;border:3px solid #1f3b2c;border-radius:20px;padding:12px 22px;font:600 20px Fredoka,system-ui,sans-serif;color:#1f3b2c;box-shadow:0 6px 0 rgba(31,59,44,.18);text-align:center;max-width:90vw;transition:opacity .4s}' +
    '.ts-toast.stor{background:#fff3cf;font-size:24px;padding:16px 26px}' +
    '.ts-panel{margin:12px 0;padding:12px 14px;background:#f3efe2;border-radius:16px;text-align:left;font:400 16px "Atkinson Hyperlegible",system-ui,sans-serif;color:#1f3b2c}' +
    '.ts-panel b.t{font:600 18px Fredoka,system-ui,sans-serif;display:block;margin-bottom:4px}.ts-panel .rad{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:8px}' +
    '.ts-panel select{font:600 16px Fredoka,system-ui,sans-serif;color:#1f3b2c;border:2px solid #1f3b2c;border-radius:12px;padding:8px 12px;background:#fff;min-height:44px}';
  document.head.appendChild(st);

  function toast(txt, stor) {
    if (iRamme) { try { if (window.parent.TLStier) return window.parent.TLStier._toast(txt, stor); } catch (e) {} }
    var m = document.createElement('div'); m.className = 'ts-toast' + (stor ? ' stor' : ''); m.setAttribute('role', 'status'); m.textContent = txt; document.body.appendChild(m);
    setTimeout(function () { m.style.opacity = '0'; }, stor ? 6000 : 4000); setTimeout(function () { m.remove(); }, stor ? 6500 : 4500);
  }
  var lag = null;
  function lukk() { if (lag) { lag.remove(); lag = null; } try { speechSynthesis.cancel(); } catch (e) {} }
  function visLag(html) {
    lukk();
    lag = document.createElement('div'); lag.className = 'ts-lag'; lag.setAttribute('role', 'dialog'); lag.setAttribute('aria-modal', 'true');
    lag.innerHTML = '<div class="ts-kort">' + html + '</div>';
    lag.addEventListener('click', function (e) { if (e.target === lag) lukk(); });
    document.body.appendChild(lag);
    return lag;
  }
  function navn(maalId) { var x = MAALINFO[maalId]; return x ? x.maal.navn : maalId; }
  function hint(gid) { return C.hint && C.hint[gid] || ''; }
  function tittel(gid, mid) { var g = GRUPPER[gid] || {}; return hint(gid) ? g.navn : g.navn + ' · ' + navn(mid); }
  function startGruppe(gid) {
    lukk();
    if (C.start) { try { C.start(gid); } catch (e) { console.warn('Tavleloftet: kunne ikke starte', gid, e); } }
  }

  /* ---------- oppdragskortet ---------- */
  function visOppdrag() {
    var logg = F.les(), o = oppdrag(logg), antFerdig = 0;
    var rader = o.liste.map(function (p) {
      var g = GRUPPER[p.g] || {}, s = punktStatus(p, logg); if (s.ferdig) antFerdig++;
      return '<li class="ts-punkt' + (s.ferdig ? ' ok' : '') + '"><span class="ik">' + (g.ikon || '⭐') + '</span>' +
        '<span class="tx"><b>' + esc(tittel(p.g, p.m)) + '</b><span>' + (hint(p.g) ? esc(hint(p.g)) + ' · ' : '') + (s.ferdig ? 'Ferdig! ' : esc(RUNDE_TXT) + ' · ' + s.n + ' av ' + RUNDE) + '</span>' +
        '<div class="ts-bar"><i style="width:' + Math.round(s.n / RUNDE * 100) + '%"></i></div></span>' +
        (s.ferdig ? '<span class="ts-hake" aria-label="Ferdig">✅</span>' : (C.start ? '<button class="ts-knapp liten" data-g="' + esc(p.g) + '" aria-label="Start ' + esc(g.navn) + '">▶</button>' : '')) + '</li>';
    }).join('');
    var alle = antFerdig === o.liste.length, bonus = C.bonus || 0, valuta = (C.valutaIkon ? C.valutaIkon + ' ' : '') + (C.valuta || '');
    var bonusTxt = !bonus ? '' : o.bonus ? 'Du fikk +' + bonus + ' ' + valuta + ' for oppdraget. Bra jobba!' : alle ? 'Alle ferdige! Bonusen på +' + bonus + ' ' + valuta + ' kommer.' : (o.liste.length === 1 ? 'Klarer du det i dag' : 'Klarer du alle ' + o.liste.length + ' i dag') + ', får du +' + bonus + ' ' + valuta + '.';
    var dag = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'][new Date().getDay()];
    var el = visLag('<div class="ts-figur">🎯</div><h2>Dagens oppdrag</h2><p style="margin:0">' + dag[0].toUpperCase() + dag.slice(1) + ' · ' + antFerdig + ' av ' + o.liste.length + ' ferdig</p>' +
      '<ul class="ts-punkter">' + rader + '</ul>' + (bonusTxt ? '<div class="ts-bonus">' + esc(bonusTxt) + '</div>' : '') +
      '<div class="ts-rad"><button class="ts-knapp lys" data-les>🔊 Les for meg</button><button class="ts-knapp" data-lukk>' + (alle ? 'Lukk' : 'Sett i gang!') + '</button></div>');
    el.querySelector('[data-lukk]').onclick = lukk;
    [].forEach.call(el.querySelectorAll('[data-g]'), function (b) { b.onclick = function () { startGruppe(b.getAttribute('data-g')); }; });
    var lesTxt = 'Dagens oppdrag. ' + o.liste.map(function (p, i) { var g = GRUPPER[p.g] || {}; return (i + 1) + '. ' + g.navn + ', ' + (hint(p.g) || navn(p.m)) + '.'; }).join(' ') + (bonus && !o.bonus ? ' Klarer du alle, får du ' + bonus + ' ' + (C.valuta || '') + ' i bonus.' : '');
    el.querySelector('[data-les]').onclick = function () { si(lesTxt); };
  }

  /* ---------- hvilekortet + neste sti ---------- */
  function forslag(utenMaal) {
    var logg = F.les(), o = oppdrag(logg), ut = [], brukt = {};
    function legg(gid, hvorfor) {
      if (brukt[gid] || ut.length >= 2) return;
      var mid = maalFor(gid, logg); if (!mid || mid === utenMaal || maalStatus(mid, logg).hviler) return;
      brukt[gid] = 1; ut.push({ g: gid, m: mid, hvorfor: hvorfor || igjenTekst(mid, logg) });
    }
    o.liste.forEach(function (p) { if (!punktStatus(p, logg).ferdig) legg(p.g, 'i dagens oppdrag'); });
    var grupper = aktuelleGrupper(), iGang = [], nye = [];
    grupper.forEach(function (g) {
      var mid = maalFor(g.id, logg), m = mid && logg.m[mid];
      if (m && m.n && !m.nd) iGang.push({ g: g.id, andel: F.vurder(m, F.krav(verden, mid)).andel });
      else if (!m || !m.n) nye.push(g.id);
    });
    iGang.sort(function (a, b) { return b.andel - a.andel; }).forEach(function (x) { legg(x.g); });
    nye.forEach(function (gid) { legg(gid, 'ny sti!'); });
    grupper.forEach(function (g) { legg(g.id); });
    return ut;
  }
  function visHviler(maalId) {
    var s = maalStatus(maalId), x = MAALINFO[maalId] || { gruppe: {}, maal: { navn: maalId } };
    var forsl = forslag(maalId);
    var tekst = s.naadd
      ? 'Du kan dette allerede! Du har øvd ' + s.iDag + ' oppgaver på det i dag. Nå er det lurt å øve på noe annet.'
      : 'Du har øvd ' + s.iDag + ' oppgaver på dette i dag – kjempeinnsats! Hjernen trenger en pause fra det. Prøv noe annet, så kan du komme tilbake i morgen.';
    var el = visLag('<div class="ts-figur">' + (C.ikon || '💤') + '</div><h2>' + esc(x.maal.navn) + ' hviler for i dag</h2>' +
      (C.sliten ? '<p><b>' + esc(C.sliten) + '</b></p>' : '') + '<p>' + esc(tekst) + '</p>' +
      (forsl.length ? '<p style="margin:10px 0 0"><b>Prøv dette i stedet:</b></p><div class="ts-forslag">' + forsl.map(function (f) {
        var g = GRUPPER[f.g] || {};
        return '<button data-g="' + esc(f.g) + '"' + (C.start ? '' : ' disabled') + '><span class="ik">' + (g.ikon || '⭐') + '</span><span><b>' + esc(tittel(f.g, f.m)) + '</b><small>' + esc(hint(f.g) ? hint(f.g) + ' · ' + f.hvorfor : f.hvorfor) + '</small></span></button>';
      }).join('') + '</div>' : '<p>Du har øvd masse i dag. Kom tilbake i morgen!</p>') +
      '<div class="ts-rad"><button class="ts-knapp lys" data-les>🔊 Les for meg</button><button class="ts-knapp lys" data-lukk>Tilbake</button></div>');
    el.querySelector('[data-lukk]').onclick = lukk;
    [].forEach.call(el.querySelectorAll('[data-g]'), function (b) { b.onclick = function () { startGruppe(b.getAttribute('data-g')); }; });
    var lesTxt = x.maal.navn + ' hviler for i dag. ' + (C.sliten ? C.sliten + ' ' : '') + tekst + (forsl.length ? ' Prøv ' + forsl.map(function (f) { return (GRUPPER[f.g] || {}).navn + ', ' + (hint(f.g) || navn(f.m)); }).join(', eller ') + '.' : '');
    el.querySelector('[data-les]').onclick = function () { si(lesTxt); };
    si(lesTxt);
  }

  /* ---------- merket i hjørnet ---------- */
  var chip = null;
  function visChip() {
    if (iRamme || C.chip === false || !document.body) return;
    if (!chip) {
      chip = document.createElement('button'); chip.type = 'button'; chip.className = 'ts-chip'; chip.onclick = visOppdrag;
      if (C.chipStil) for (var k in C.chipStil) chip.style[k] = C.chipStil[k];
      document.body.appendChild(chip);
    }
    var logg = F.les(), o = oppdrag(logg), n = 0;
    var prikker = o.liste.map(function (p) { var f = punktStatus(p, logg).ferdig; if (f) n++; return '<i class="' + (f ? 'ok' : '') + '"></i>'; }).join('');
    var alle = n === o.liste.length;
    chip.classList.toggle('ferdig', alle);
    chip.innerHTML = '<span aria-hidden="true">🎯</span><span>' + (alle ? 'Oppdrag fullført!' : 'Dagens oppdrag') + '</span><span class="ts-prikk" aria-hidden="true">' + prikker + '</span>';
    chip.setAttribute('aria-label', 'Dagens oppdrag: ' + n + ' av ' + o.liste.length + ' ferdig');
  }

  /* ---------- etter hvert svar: hak av og del ut bonus ---------- */
  function sjekkOppdrag() {
    var logg = F.les(), o = oppdrag(logg), endret = false, nyFerdig = null;
    o.ferdig = o.ferdig || [];
    o.liste.forEach(function (p) { if (punktStatus(p, logg).ferdig && o.ferdig.indexOf(p.g) < 0) { o.ferdig.push(p.g); endret = true; nyFerdig = p; } });
    var alle = o.liste.length && o.ferdig.length >= o.liste.length;
    var gitt = false;
    if (alle && !o.bonus && koblet.gi) {
      o.bonus = true; endret = true; gitt = true;
    }
    if (endret) { logg.st = o; lagre(logg); }
    if (gitt) {
      try { koblet.gi(C.bonus || 0); } catch (e) {}
      var b = C.bonus ? ' +' + C.bonus + ' ' + (C.valutaIkon || '') + ' ' + (C.valuta || '') : '';
      toast('🎉 Dagens oppdrag er fullført!' + b, true);
      si('Dagens oppdrag er fullført! ' + (C.bonus ? 'Du får ' + C.bonus + ' ' + (C.valuta || '') + ' i bonus.' : ''));
    } else if (nyFerdig) {
      var g = GRUPPER[nyFerdig.g] || {};
      toast('✅ ' + g.navn + ' er ferdig i dagens oppdrag! (' + o.ferdig.length + ' av ' + o.liste.length + ')');
    }
    visChip();
    try { if (iRamme && window.parent.TLStier) window.parent.TLStier.oppdater(); } catch (e) {}
  }
  // Tell med: hver gang verdenen logger et svar, sjekkes oppdraget.
  var opprLogg = F.logg;
  F.logg = function (maalId, riktig) { opprLogg.apply(F, arguments); try { sjekkOppdrag(); } catch (e) {} };

  /* ---------- for voksenmenyen i verdenen (som TLTid.panel) ---------- */
  function innstPanel(el) {
    if (!el) return;
    var tegn = function () {
      var i = innst(), opt = function (liste, v) { if (liste.indexOf(v) < 0) liste = liste.concat([v]); return liste.map(function (x) { return '<option value="' + x + '"' + (x === v ? ' selected' : '') + '>' + (x ? x + ' oppgaver' : 'Ingen grense') + '</option>'; }).join(''); };
      el.innerHTML = '<div class="ts-panel"><b class="t">Dagsgrense per mål</b><span>Når grensen er nådd, hviler målet til i morgen, og eleven får forslag til noe annet.</span>' +
        '<div class="rad"><label>Før målet er nådd: <select data-k="grenseFoer">' + opt(VALG_FOER, i.foer) + '</select></label></div>' +
        '<div class="rad"><label>Etter at målet er nådd: <select data-k="grenseEtter">' + opt(VALG_ETTER, i.etter) + '</select></label></div></div>';
      [].forEach.call(el.querySelectorAll('select'), function (s) { s.onchange = function () { var e = {}; e[s.getAttribute('data-k')] = +s.value; settInnst(e); tegn(); }; });
    };
    tegn();
  }

  window.TLStier = {
    kanStarte: function (maalId) {
      if (!maalId || !MAALINFO[maalId]) return true;
      if (UTELAT.indexOf(MAALINFO[maalId].gruppe.id) >= 0 || MAALINFO[maalId].gruppe.voksen) return true;   // godkjennes av voksen: ingen grense
      if (!maalStatus(maalId).hviler) return true;
      visHviler(maalId); return false;
    },
    status: function (maalId) { return maalStatus(maalId); },
    oppdrag: function () { var l = F.les(); var o = oppdrag(l); return o.liste.map(function (p) { var s = punktStatus(p, l); return { gruppe: p.g, maal: p.m, n: s.n, ferdig: s.ferdig }; }); },
    vis: visOppdrag,
    koble: function (k) { for (var n in k) koblet[n] = k[n]; try { sjekkOppdrag(); } catch (e) {} },
    oppdater: function () { try { sjekkOppdrag(); } catch (e) { visChip(); } },   // kalles fra sider i en ramme: bonusen deles ut her
    /* Blant flere mål som en stasjon kan gi: det som står uløst i dagens oppdrag og ikke hviler (eller null). */
    velg: function (maalIder) {
      var l = F.les(), o = oppdrag(l), ut = null;
      o.liste.forEach(function (p) { if (ut || punktStatus(p, l).ferdig) return; maalIder.forEach(function (mid) { if (!ut && MAALINFO[mid] && MAALINFO[mid].gruppe.id === p.g && !maalStatus(mid, l).hviler) ut = mid; }); });
      return ut;
    },
    innstPanel: innstPanel,
    lukk: lukk,
    _toast: toast
  };

  function start() {
    hentInnst();
    oppdrag();
    visChip();
    if (iRamme || C.visAuto === false) return;
    // Første gang i dag: vis oppdraget av seg selv – men ikke midt i en oppgave eller en velkomstdialog.
    // Er eleven opptatt, prøver vi igjen hvert 3. sekund (i opptil 10 minutter).
    var forsok = 0;
    var prov = function () {
      var logg = F.les(), o = oppdrag(logg);
      if (o.vist || lag) return;
      var opptatt = !!document.querySelector('.tt-stengt');           // stengt for i dag (åpningstid)
      try { if (C.opptatt && C.opptatt()) opptatt = true; } catch (e) {}
      if (opptatt) { if (++forsok < 200) setTimeout(prov, 3000); return; }
      o.vist = true; logg.st = o; lagre(logg);
      visOppdrag();
    };
    setTimeout(prov, 1800);
  }
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
})();
