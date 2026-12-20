/* =========================================================================
   LÆRERSIDEN FOR OPPRYKK (lastes av rapport.html)
   -------------------------------------------------------------------------
   Viser et ekstra kort i rapporten når eleven bruker Opprykk:
     1. «Jeg ser»-ark som venter på godkjenning (eleven har trykket «Send til læreren»)
     2. Utskrift: arbeidsark med «Jeg ser»-bildene, og gladmeldinger med merkene
     3. Innstillingene (flyttet hit fra voksenmenyen i verdenen)
   Lagres i elever/<kode>/innst/opprykk som JSON-tekst (se databasereglene):
     { innst:{lesOpp,klosseLes,tastatur,jegser:'ipad'|'ark',jegserHver,lag,av:{stasjon:true}},
       niv:{stasjon:nivå}, nivT:tid, svar:{bildeNr0:{s:'ok'|'nei',t:tid}}, hjem:{merkenøkkel:dato} }
   Verdenen (opprykk/index.html, brukLaerer) henter den ved start og hvert minutt.
   Elevens framgang leses fra elever/<kode>/data/opprykk-spill (samme som verdenen lagrer).
   ========================================================================= */
(function () {
  'use strict';
  function dbUrl() { var C = window.TAVLELOFTET_FIREBASE; return C && C.databaseURL ? C.databaseURL.replace(/\/$/, '') : null; }
  var STASJONER = [
    { id: 'skudd', navn: 'Skuddbanen', fag: 'Pluss og minus med klosser', gruppe: 'matte' },
    { id: 'pasning', navn: 'Pasningsfirkanten', fag: 'Hoderegning', gruppe: 'matte' },
    { id: 'keeper', navn: 'Keeperhjørnet', fag: 'Gangetabellen', gruppe: 'matte' },
    { id: 'kjegler', navn: 'Kjeglebanen', fag: 'Matteord', gruppe: 'matte' },
    { id: 'taktikk', navn: 'Taktikktavla', fag: 'Stor og liten bokstav', gruppe: 'norsk' },
    { id: 'jegser', navn: 'Fotoveggen', fag: '«Jeg ser»-setninger', gruppe: 'norsk' }
  ];
  var BILDER = ['Garderoben', 'Trening på fotballbanen', 'Kamp på stadion', 'Kiosken ved banen', 'Bussen til bortekamp',
    'Vintertrening i snøen', 'Fotball på stranda', 'Løkkefotball i parken', 'Fest i klubbhuset', 'Sportsbutikken',
    'Gjørmekamp i regnet', 'Fotballeir i skogen', 'Kveldstrening under flomlyset', 'Utstyrsboden', 'Høstkamp i løvfall',
    'Friminutt i skolegården', 'Sommercup med telt og grill', 'Fotball på gården', 'Fotball på 17. mai', 'Med ferja til bortekamp'];
  var STD = { lesOpp: true, klosseLes: true, tastatur: false, jegser: 'ipad', jegserHver: 4, lag: 'gutter', av: {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rot = function (sti) { return new URL(sti, location.href).href; };
  var stasjon = function (id) { return STASJONER.filter(function (s) { return s.id === id; })[0] || { navn: id, fag: '' }; };
  function datoTekst(d) { try { return new Date(d + 'T12:00:00').toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }
  function nivaaNavn(id) {   // nivånavnene står i målfila (js/maal-opprykk.js)
    var M = (window.TL_MAAL || {}).opprykk, g = M && M.grupper.filter(function (x) { return x.id === id; })[0];
    return g ? g.maal.map(function (m) { return m.navn; }) : [];
  }
  function spillet(el) { try { return JSON.parse((el.data || {})['opprykk-spill']) || null; } catch (e) { return null; } }
  function laerer(el) {
    if (!el.opprykk) { try { el.opprykk = JSON.parse((el.innst || {}).opprykk) || {}; } catch (e) { el.opprykk = {}; } }
    return el.opprykk;
  }
  function innstNaa(el) {   // det læreren har lagret, ellers det som står i spillet, ellers standard
    var L = laerer(el), S = spillet(el) || {}, I = S.innst || {}, ut = {};
    Object.keys(STD).forEach(function (k) { ut[k] = L.innst && k in L.innst ? L.innst[k] : (k in I ? I[k] : STD[k]); });
    if (!(L.innst && 'jegser' in L.innst) && !I.jegser && I.haandskrift) ut.jegser = 'ark';
    ut.av = ut.av || {};
    return ut;
  }
  function venter(el) {     // ark eleven har sendt, og som læreren ikke har svart på ennå
    var S = spillet(el), L = laerer(el), svar = L.svar || {};
    var v = S && S.ferd && S.ferd.jegser && S.ferd.jegser.venter || [];
    return v.filter(function (x) { var s = svar[x.bilde]; return !(s && s.t >= x.t); });
  }
  function merkeNokkel(m) { return m.dato + '|' + m.st + '|' + m.tekst; }
  function kaptein(S) { return S && S.tropp ? ((S.tropp.filter(function (s) { return s.kaptein; })[0] || {}).navn || '') : ''; }
  function elevNavn(el) { var S = spillet(el); return (el.navn || kaptein(S) || 'Eleven').trim(); }

  /* ---------- lagring ---------- */
  function lagre(el, endre) {
    var gml = laerer(el), L = JSON.parse(JSON.stringify(gml));
    endre(L);
    var DB = dbUrl(); if (!DB) return Promise.reject(new Error('ingen database'));
    el.opprykk = L; el.innst = el.innst || {}; el.innst.opprykk = JSON.stringify(L);   // med en gang, så to lagringer rett etter hverandre ikke overskriver hverandre
    return fetch(DB + '/elever/' + el.kode + '/innst/opprykk.json', { method: 'PUT', body: JSON.stringify(JSON.stringify(L)) })
      .then(function (r) { if (!r.ok) throw new Error('nektet'); })
      .catch(function (e) { if (el.opprykk === L) { el.opprykk = gml; el.innst.opprykk = JSON.stringify(gml); } throw e; });
  }
  function oppdater(el) {   // henter elevens framgang og lærerens svar på nytt
    var DB = dbUrl(); if (!DB) return Promise.reject(new Error('ingen database'));
    return Promise.all([
      fetch(DB + '/elever/' + el.kode + '/data/opprykk-spill.json', { cache: 'no-store' }).then(function (r) { return r.json(); }),
      fetch(DB + '/elever/' + el.kode + '/innst/opprykk.json', { cache: 'no-store' }).then(function (r) { return r.json(); })
    ]).then(function (x) {
      el.data = el.data || {}; if (x[0]) el.data['opprykk-spill'] = x[0];
      el.innst = el.innst || {}; el.innst.opprykk = x[1] || null; el.opprykk = null;
    });
  }

  /* ---------- kortet i rapporten ---------- */
  var fane = 'godkjenn';   // fanen læreren sist valgte (husket mens siden er åpen)
  function kort(el, demo) {
    var S = spillet(el);
    var h = '<section class="tid ikkeprint olaerer" id="oLaerer"><h3>Opprykk – lærersiden</h3>';
    if (!S) return h + '<div>Eleven har ikke startet Opprykk ennå. Innstillingene og utskriftene kommer her når klubben er laget.</div></section>';
    var I = innstNaa(el), v = venter(el), ferdig = (S.ferd && S.ferd.jegser && S.ferd.jegser.ferdig) || [], L = laerer(el), hjem = L.hjem || {};
    var dis = demo ? ' disabled' : '';
    var merker = (S.merker || []).slice().reverse(), ikkeSendt = merker.filter(function (m) { return !hjem[merkeNokkel(m)]; }).length;
    var FANER = [['godkjenn', '📨 Godkjenning', v.length], ['utskrift', '🖨️ Utskrift', ikkeSendt], ['innst', '⚙️ Innstillinger', 0]];
    h += '<div class="ofaner" role="tablist">' + FANER.map(function (f) {
      return '<button role="tab" data-ofane="' + f[0] + '" aria-selected="' + (fane === f[0]) + '">' + f[1] + (f[2] ? ' <span class="otall">' + f[2] + '</span>' : '') + '</button>';
    }).join('') + '</div>';
    var panel = function (id, inn) { return '<div class="opanel" data-opanel="' + id + '"' + (fane === id ? '' : ' hidden') + '>' + inn + '</div>'; };

    /* 1. Godkjenning */
    var g = '<p class="ointro">Ark eleven har sendt med «Send til læreren». Sjekk fem setninger med «Jeg ser», stor J og punktum, og at de passer til bildet.</p>';
    g += v.length ? '<div class="oark">' + v.map(function (x) {
      return '<div class="oarkrad" data-bilde="' + x.bilde + '" data-t="' + x.t + '"><img src="' + rot('opprykk/bilder/jegser-' + String(x.bilde + 1).padStart(2, '0') + '.jpg') + '" alt="">' +
        '<div><b>Arbeidsark nr. ' + (x.bilde + 1) + '</b> · ' + esc(BILDER[x.bilde]) + '<br><span class="liten">Sendt ' + new Date(x.t).toLocaleString('nb-NO', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + '</span></div>' +
        '<div class="oknapper"><button class="ogodkjenn" data-os="ok"' + dis + '>✓ Godkjenn</button><button data-os="nei"' + dis + '>Skriv på nytt</button></div></div>';
    }).join('') + '</div>' : '<div class="otom">Ingen ark venter akkurat nå.' + (I.jegser === 'ark' ? '' : '<br><span class="liten">«Jeg ser» er satt til iPaden. Velg arbeidsark under Innstillinger for å bruke dette.</span>') + '</div>';
    g += '<div class="linje"><span class="liten">' + ferdig.length + ' av ' + BILDER.length + ' bilder godkjent.</span><button data-oa="oppdater">↻ Hent på nytt</button><span class="ok" id="oMld1"></span></div>';
    h += panel('godkjenn', g);

    /* 2. Utskrift */
    var u = '<div class="odel"><h4>Arbeidsark med «Jeg ser»-bildene</h4><div class="liten">Ett A4-ark per bilde, med bildet og fem linjer å skrive på.</div>' +
      '<div class="linje"><label>Bilder: <select id="oArkValg"><option value="igjen">De som ikke er godkjent ennå</option><option value="alle">Alle ' + BILDER.length + '</option>' +
      BILDER.map(function (b, i) { return '<option value="' + i + '">Nr. ' + (i + 1) + ': ' + esc(b) + (ferdig.indexOf(i) >= 0 ? ' ✓' : '') + '</option>'; }).join('') + '</select></label>' +
      '<label><input type="checkbox" id="oSpor" checked> «Jeg ser» står ferdig på linjene</label></div>' +
      '<div class="linje"><button data-oa="ark">Skriv ut arbeidsark</button></div></div>';
    u += '<div class="odel"><h4>Gladmeldinger</h4><div class="liten">En pen lapp på et halvt A4-ark for hvert merke, to på hvert ark. Huk av merkene som skal hjem.</div>';
    u += merker.length ? '<div class="omerker">' + merker.map(function (m) {
      var k = merkeNokkel(m), sendt = hjem[k];
      return '<label class="omerke"><input type="checkbox" data-merke="' + esc(k) + '"' + (sendt ? '' : ' checked') + '> <span><b>' + esc(stasjon(m.st).navn) + '</b>: ' + esc(m.tekst) +
        ' <span class="liten">· ' + datoTekst(m.dato) + (sendt ? ' · sendt hjem ' + datoTekst(sendt) : '') + '</span></span></label>';
    }).join('') + '</div>' : '<div class="otom">Eleven har ingen merker ennå. Et merke kommer hver gang eleven klarer et nytt nivå på en stasjon.</div>';
    if (merker.length) u += '<div class="linje"><label>Elevens navn på lappen: <input id="oLappNavn" maxlength="40" placeholder="Fornavnet til eleven" value="' + esc(L.lappNavn || '') + '"></label></div>' +
      '<div class="linje"><label>Hilsen: <input id="oHilsen" maxlength="40" placeholder="For eksempel Espen" value="' + esc(L.hilsen || '') + '"></label><button data-oa="glad">Skriv ut gladmeldinger</button><span class="ok" id="oMld2"></span></div>';
    u += '</div>';
    h += panel('utskrift', u);

    /* 3. Innstillinger */
    var n = '<p class="ointro">Endringene gjelder i verdenen innen ett minutt.</p>' +
      '<div class="odel"><h4>Stasjoner</h4><div class="liten">Stasjonene som er med i treningsøktene. Minst én mattestasjon må være på.</div><div class="ostasjoner">' +
      STASJONER.map(function (s) { return '<label><input type="checkbox" data-opa="' + s.id + '"' + (I.av[s.id] ? '' : ' checked') + dis + '> <span><b>' + s.navn + '</b><br><span class="liten">' + s.fag + '</span></span></label>'; }).join('') + '</div>' +
      '<details class="onivaa"><summary>Nivåvelger</summary><div class="liten">Eleven går opp et nivå av seg selv med 8 riktige av de 10 siste. Velg et annet nivå bare hvis det er for lett eller for vanskelig.</div><table class="oinn"><tbody>' +
      STASJONER.filter(function (s) { return s.id !== 'jegser'; }).map(function (s) {
        var navn = nivaaNavn(s.id), nv = S.ferd && S.ferd[s.id] ? S.ferd[s.id].niv : 0;
        return '<tr><td><b>' + s.navn + '</b></td><td><select data-oniv="' + s.id + '"' + dis + '>' + navn.map(function (t, i) { return '<option value="' + i + '"' + (i === Math.min(nv, navn.length - 1) ? ' selected' : '') + '>' + (i + 1) + '. ' + esc(t) + '</option>'; }).join('') + '</select></td></tr>';
      }).join('') + '</tbody></table></details></div>' +
      '<div class="odel"><h4>«Jeg ser»</h4>' +
        '<label><input type="radio" name="oJs" value="ipad"' + (I.jegser !== 'ark' ? ' checked' : '') + dis + '> På iPaden – eleven skriver setningene, og en voksen godkjenner på iPaden</label>' +
        '<label><input type="radio" name="oJs" value="ark"' + (I.jegser === 'ark' ? ' checked' : '') + dis + '> På arbeidsark – eleven skriver for hånd, sender arket, og du godkjenner under Godkjenning</label>' +
        '<label>Fotoveggen er med i treningsøkta hver <select id="oHver"' + dis + '>' + [2, 3, 4, 5, 6].map(function (x) { return '<option' + (I.jegserHver === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>. kamp</label></div>' +
      '<div class="odel"><h4>Støtte</h4>' +
        '<label><input type="checkbox" id="oLes"' + (I.lesOpp ? ' checked' : '') + dis + '> Les oppgavene høyt automatisk</label>' +
        '<label><input type="checkbox" id="oKlosse"' + (I.klosseLes ? ' checked' : '') + dis + '> Opplesing i klosseverktøyet (Skuddbanen)</label>' +
        '<label><input type="checkbox" id="oTast"' + (I.tastatur ? ' checked' : '') + dis + '> Talltastatur i stedet for å skrive svarene for hånd</label></div>' +
      '<div class="linje"><button class="hoved" data-oa="innst"' + dis + '>Lagre innstillingene</button><span class="ok" id="oMld3"></span></div>';
    h += panel('innst', n);
    return h + '</section>';
  }

  /* ---------- knappene ---------- */
  function koble(ark, el, tegnPaaNytt) {
    var boks = ark.querySelector('#oLaerer'); if (!boks || boks._koblet) return; boks._koblet = true;
    var mld = function (id, t, feil) { var m = boks.querySelector('#' + id); if (m) { m.textContent = t; m.style.color = feil ? '#b3261e' : ''; } };
    boks.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.ofane) {
        fane = b.dataset.ofane;
        boks.querySelectorAll('[data-ofane]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        boks.querySelectorAll('[data-opanel]').forEach(function (x) { x.hidden = x.dataset.opanel !== fane; });
        return;
      }
      if (b.dataset.os) {
        var rad = b.closest('.oarkrad'), bilde = +rad.dataset.bilde, s = b.dataset.os;
        if (s === 'nei' && !b.dataset.sikker) { b.dataset.sikker = 1; b.textContent = 'Sikker? Trykk igjen'; return; }
        rad.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        lagre(el, function (L) { L.svar = L.svar || {}; L.svar[bilde] = { s: s, t: Date.now() }; })
          .then(function () { rad.querySelector('.oknapper').innerHTML = '<span class="ok">' + (s === 'ok' ? '✓ Godkjent.' : 'Sendt tilbake.') + ' Eleven får beskjed innen ett minutt.</span>'; })
          .catch(function () { rad.querySelectorAll('button').forEach(function (x) { x.disabled = false; }); mld('oMld1', 'Klarte ikke å lagre. Sjekk nettet.', true); });
        return;
      }
      var a = b.dataset.oa;
      if (a === 'oppdater') { mld('oMld1', 'Henter …'); oppdater(el).then(tegnPaaNytt, function () { mld('oMld1', 'Fikk ikke kontakt.', true); }); }
      else if (a === 'ark') skrivArk(el, boks.querySelector('#oArkValg').value, boks.querySelector('#oSpor').checked);
      else if (a === 'glad') {
        var valgt = [].slice.call(boks.querySelectorAll('[data-merke]:checked')).map(function (x) { return x.dataset.merke; });
        if (!valgt.length) return mld('oMld2', 'Huk av minst ett merke.', true);
        var hilsen = boks.querySelector('#oHilsen').value.trim(), lappNavn = boks.querySelector('#oLappNavn').value.trim();
        if (!lappNavn) { boks.querySelector('#oLappNavn').focus(); return mld('oMld2', 'Skriv navnet til eleven først.', true); }
        skrivGlad(el, valgt, hilsen, lappNavn);
        var idag = new Date().toISOString().slice(0, 10);
        lagre(el, function (L) { L.hilsen = hilsen; L.lappNavn = lappNavn; L.hjem = L.hjem || {}; valgt.forEach(function (k) { L.hjem[k] = idag; }); })
          .then(function () { mld('oMld2', 'Merket som sendt hjem i dag.'); }, function () {});
      }
      else if (a === 'innst') {
        var S = spillet(el) || {}, av = {}, niv = {}, endret = false;
        boks.querySelectorAll('[data-opa]').forEach(function (c) { if (!c.checked) av[c.dataset.opa] = true; });
        if (!STASJONER.some(function (s) { return s.gruppe === 'matte' && !av[s.id]; })) return mld('oMld3', 'Minst én mattestasjon må være på.', true);
        boks.querySelectorAll('[data-oniv]').forEach(function (x) { var id = x.dataset.oniv, n = +x.value; niv[id] = n; if (!S.ferd || !S.ferd[id] || S.ferd[id].niv !== n) endret = true; });
        var js = (boks.querySelector('[name="oJs"]:checked') || {}).value || 'ipad';
        lagre(el, function (L) {
          L.innst = { lesOpp: boks.querySelector('#oLes').checked, klosseLes: boks.querySelector('#oKlosse').checked, tastatur: boks.querySelector('#oTast').checked,
            jegser: js, jegserHver: +boks.querySelector('#oHver').value, lag: innstNaa(el).lag, av: av };   // laget velges ikke her (guttelag er standard)
          if (endret) { L.niv = niv; L.nivT = Date.now(); }
        }).then(function () { mld('oMld3', 'Lagret. Gjelder i verdenen innen ett minutt.'); }, function () { mld('oMld3', 'Klarte ikke å lagre. Sjekk nettet.', true); });
      }
    });
    boks.addEventListener('click', function (e) {   // «Skriv på nytt» går tilbake hvis man ikke trykker igjen
      var b = e.target.closest('[data-os="nei"][data-sikker]'); if (b) setTimeout(function () { if (b.isConnected && !b.disabled) { delete b.dataset.sikker; b.textContent = 'Skriv på nytt'; } }, 4000);
    });
  }

  /* ---------- utskrift i et eget vindu ---------- */
  var SKRIFT = ['fredoka-latin-700-normal', 'nunito-latin-400-normal', 'nunito-latin-700-normal', 'nunito-latin-800-normal', 'andika-latin-400-normal'];
  function skrifter() {
    return SKRIFT.map(function (f) { var p = f.split('-'); var fam = { fredoka: 'Fredoka', nunito: 'Nunito', andika: 'Andika' }[p[0]];
      return "@font-face{font-family:'" + fam + "';font-weight:" + p[2] + ";src:url(" + rot('fonts/' + f + '.woff2') + ") format('woff2')}"; }).join('');
  }
  function utskrift(tittel, css, html) {
    var w = window.open('', '_blank');
    if (!w) { alert('Nettleseren stoppet utskriftsvinduet. Tillat sprettoppvinduer for denne siden og prøv igjen.'); return; }
    w.document.open();
    w.document.write('<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>' + esc(tittel) + '</title><style>' + skrifter() + css + '</style></head><body>' + html +
      '<script>(function(){var b=[].slice.call(document.images),n=b.length,f=function(){if(--n<=0)setTimeout(function(){document.fonts&&document.fonts.ready?document.fonts.ready.then(function(){print()}):print()},250)};if(!n){n=1;f()}else b.forEach(function(i){if(i.complete)f();else{i.onload=f;i.onerror=f}})})();<\/script></body></html>');
    w.document.close();
  }

  function skrivArk(el, valg, spor) {
    var S = spillet(el) || {}, ferdig = (S.ferd && S.ferd.jegser && S.ferd.jegser.ferdig) || [];
    var nr = valg === 'alle' ? BILDER.map(function (b, i) { return i; }) : valg === 'igjen' ? BILDER.map(function (b, i) { return i; }).filter(function (i) { return ferdig.indexOf(i) < 0; }) : [+valg];
    if (!nr.length) nr = BILDER.map(function (b, i) { return i; });
    var css = '@page{size:A4 portrait;margin:11mm 13mm}*{box-sizing:border-box}body{margin:0;font-family:Nunito,sans-serif;color:#1f3b2c}' +
      '.side{height:274mm;display:flex;flex-direction:column;page-break-after:always;break-after:page}.side:last-child{page-break-after:auto;break-after:auto}' +
      '.topp{display:flex;align-items:center;gap:10px;border-bottom:3px solid #2f8f46;padding-bottom:6px}.topp img{width:15mm;height:15mm}' +
      '.topp h1{font:700 19pt Fredoka,sans-serif;margin:0;flex:1}.topp h1 small{display:block;font:700 10pt Nunito,sans-serif;color:#5a6b5f;letter-spacing:.04em;text-transform:uppercase}' +
      '.nr{font:700 30pt Fredoka,sans-serif;color:#fff;background:#2f8f46;border-radius:50%;width:19mm;height:19mm;display:flex;align-items:center;justify-content:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.navn{margin:6px 0 5px;font-size:12pt}.navn span{display:inline-block;width:70mm;border-bottom:1.5px solid #1f3b2c}' +
      '.bilde{width:100%;height:98mm;object-fit:cover;border-radius:4mm;border:2px solid #1f3b2c}' +
      '.instr{margin:5px 0 2px;font-size:12.5pt;font-weight:700}' +
      '.linjer{flex:1;display:flex;flex-direction:column;justify-content:space-between;margin-top:2mm}' +
      '.l{position:relative;height:21mm;display:flex;align-items:flex-end}' +
      '.l .t{position:absolute;left:9mm;right:0;top:7mm;border-top:1px solid #b9c7bd}.l .m{position:absolute;left:9mm;right:0;top:10.5mm;border-top:1px dashed #b9c7bd}.l .g{position:absolute;left:9mm;right:0;top:18mm;border-top:1.8px solid #1f3b2c}' +
      '.l b{position:absolute;left:0;top:11mm;font:700 13pt Nunito,sans-serif;color:#2f8f46}' +
      '.l i{position:absolute;left:11mm;bottom:-0.6mm;font:400 40pt/1 Andika,sans-serif;font-style:normal;color:transparent;-webkit-text-stroke:1px #9aa89f;letter-spacing:.06em}' +
      '.fot{display:flex;justify-content:space-between;font-size:9pt;color:#5a6b5f;border-top:1px solid #b9c7bd;padding-top:3px;margin-top:3mm}';
    var html = nr.map(function (i) {
      var linjer = ''; for (var k = 1; k <= 5; k++) linjer += '<div class="l"><b>' + k + '</b><span class="t"></span><span class="m"></span><span class="g"></span>' + (spor ? '<i>Jeg ser</i>' : '') + '</div>';
      return '<section class="side"><div class="topp"><img src="' + rot('opprykk/ikoner/jegser.webp') + '" alt=""><h1><small>Fotoveggen · Opprykk</small>' + esc(BILDER[i]) + '</h1><div class="nr">' + (i + 1) + '</div></div>' +
        '<div class="navn">Navn: <span></span></div>' +
        '<img class="bilde" src="' + rot('opprykk/bilder/jegser-' + String(i + 1).padStart(2, '0') + '.jpg') + '" alt="">' +
        '<div class="instr">Skriv fem setninger om det du ser på bildet. Husk stor J i «Jeg» og punktum til slutt.</div>' +
        '<div class="linjer">' + linjer + '</div>' +
        '<div class="fot"><span>Når du er ferdig: gi arket til læreren og trykk «Send til læreren» på iPaden.</span><span>Arbeidsark nr. ' + (i + 1) + '</span></div></section>';
    }).join('');
    utskrift('Opprykk – arbeidsark Jeg ser', css, html);
  }

  var FORKLAR = {
    skudd: 'regnet stykkene med klosser uten å skrive feil underveis',
    pasning: 'hadde 8 av de 10 siste stykkene riktige i hoderegning',
    keeper: 'hadde 8 av de 10 siste stykkene riktige i gangetabellen',
    kjegler: 'hadde 8 av de 10 siste oppgavene riktige med matteordene',
    taktikk: 'hadde 8 av de 10 siste setningene riktige med stor og liten bokstav',
    jegser: 'skrev fine «Jeg ser»-setninger som ble godkjent'
  };
  function skrivGlad(el, nokler, hilsen, lappNavn) {
    var S = spillet(el) || {}, navn = lappNavn || elevNavn(el), klubb = (S.klubb && S.klubb.navn) || 'klubben';
    var f1 = (S.klubb && S.klubb.f1) || '#d8463b', f2 = (S.klubb && S.klubb.f2) || '#ffffff';
    var merker = (S.merker || []).filter(function (m) { return nokler.indexOf(merkeNokkel(m)) >= 0; });
    var css = '@page{size:A4 portrait;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Nunito,sans-serif;color:#1f2a3a}' +
      '.ark{width:210mm;height:296mm;display:flex;flex-direction:column;page-break-after:always;break-after:page}.ark:last-child{page-break-after:auto;break-after:auto}' +
      '.halv{height:148mm;padding:9mm 11mm;position:relative}.halv+.halv{border-top:1px dashed #9aa3ad}' +
      '.halv+.halv:before{content:"✂";position:absolute;top:-3.3mm;left:6mm;font-size:12pt;color:#9aa3ad;background:#fff;padding:0 1mm}' +
      '.kort{height:100%;border-radius:6mm;border:2.5px solid #1f2a3a;overflow:hidden;display:flex;flex-direction:column;background:#fffdf6;position:relative}' +
      '.band{height:16mm;display:flex;align-items:center;justify-content:space-between;padding:0 7mm;color:#fff;background:' + f1 + ';border-bottom:3mm solid ' + f2 + ';box-shadow:0 1px 0 #1f2a3a}' +
      '.band b{font:700 17pt Fredoka,sans-serif;letter-spacing:.02em;text-shadow:0 1px 0 rgba(0,0,0,.25)}.band span{font-weight:800;font-size:10pt;text-transform:uppercase;letter-spacing:.08em;text-shadow:0 1px 0 rgba(0,0,0,.25)}' +
      '.inn{flex:1;display:flex;gap:8mm;padding:6mm 8mm 4mm;align-items:center}' +
      '.medalje{flex:0 0 50mm;display:flex;flex-direction:column;align-items:center}' +
      '.baand{width:26mm;height:27mm;background:linear-gradient(90deg,#ba0c2f 0 30%,#fff 30% 38%,#00205b 38% 62%,#fff 62% 70%,#ba0c2f 70%);clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)}' +
      '.skive{margin-top:-7mm;width:46mm;height:46mm;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#f2c230 45%,#b8860b 100%);border:2.5px solid #7a5a07;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 2.5mm rgba(255,255,255,.35)}' +
      '.skive img{width:30mm;height:30mm}' +
      '.tekst{flex:1}.tekst .hei{font:700 11pt Nunito,sans-serif;text-transform:uppercase;letter-spacing:.1em;color:#7a5a07;margin:0}' +
      '.tekst h1{font:700 28pt/1.08 Fredoka,sans-serif;margin:1.5mm 0 4mm}.tekst h1 em{font-style:normal;color:' + (f1.toLowerCase() === '#ffffff' ? '#2f8f46' : f1) + '}' +
      '.tekst p{margin:0 0 2.6mm;font-size:13pt;line-height:1.38}.tekst .merke{display:inline-block;background:#f3ecff;border:1.8px solid #7b3fa0;border-radius:3mm;padding:1.5mm 3mm;font-weight:800;font-size:14pt;margin:0 0 4mm}' +
      '.bunn{display:flex;justify-content:space-between;align-items:flex-end;padding:0 8mm 5mm;font-size:10.5pt}.bunn .sign{min-width:62mm;border-top:1.5px solid #1f2a3a;padding-top:1mm;text-align:center}' +
      '.stjerner{position:absolute;right:7mm;top:23mm;font-size:15pt;color:#f2c230;letter-spacing:2mm}';
    var lapp = function (m) {
      var st = stasjon(m.st);
      return '<div class="halv"><div class="kort"><div class="band"><b>Gladmelding</b><span>Opprykk · ' + esc(klubb) + '</span></div><div class="stjerner">★ ★ ★</div>' +
        '<div class="inn"><div class="medalje"><div class="baand"></div><div class="skive"><img src="' + rot('opprykk/ikoner/' + m.st + '.webp') + '" alt=""></div></div>' +
        '<div class="tekst"><p class="hei">Til hjemmet</p><h1><em>' + esc(navn) + '</em> har fått et nytt merke!</h1>' +
        '<div class="merke">' + esc(st.navn) + ': ' + esc(m.tekst) + '</div>' +
        '<p>' + esc(navn) + ' ' + (FORKLAR[m.st] || 'klarte et nytt nivå') + '. Det er derfor merket er vunnet, og det henger nå i pokalrommet til ' + esc(klubb) + '.</p>' +
        '<p>Spør gjerne hvordan det gikk til – og gi en ekstra high five! 🙌</p></div></div>' +
        '<div class="bunn"><span>' + datoTekst(m.dato) + '</span><span class="sign">Hilsen ' + esc(hilsen || 'læreren') + '</span></div></div></div>';
    };
    var html = '';
    for (var i = 0; i < merker.length; i += 2) html += '<section class="ark">' + lapp(merker[i]) + (merker[i + 1] ? lapp(merker[i + 1]) : '') + '</section>';
    utskrift('Opprykk – gladmeldinger', css, html);
  }

  /* ---------- stilen til kortet ---------- */
  var stil = document.createElement('style');
  stil.textContent = '.olaerer h4{margin:0 0 4px;font-size:1rem}.ofaner{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 0;border-bottom:2px solid #dfe3d8}.olaerer .ofaner button{background:transparent;border:0;border-bottom:3px solid transparent;border-radius:8px 8px 0 0;margin-bottom:-2px;padding:9px 14px;color:#4a5a50}.olaerer .ofaner button[aria-selected=true]{background:#fff;border:2px solid #dfe3d8;border-bottom:2px solid #fff;color:#1f2a33}.otall{display:inline-block;min-width:20px;padding:1px 6px;border-radius:10px;background:#d8463b;color:#fff;font-size:.75rem;text-align:center}.opanel{background:#fff;border:2px solid #dfe3d8;border-top:0;border-radius:0 0 10px 10px;padding:12px 14px}.ointro{margin:0 0 8px;color:#4a5a50}.otom{padding:14px;text-align:center;background:#f7f8f4;border-radius:10px;margin:6px 0}.odel{border-bottom:1px solid #eef0ea;padding:4px 0 12px;margin-bottom:10px;display:flex;flex-direction:column;gap:4px}.odel:last-of-type{border-bottom:0}.ostasjoner{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px 12px;margin:6px 0}.ostasjoner label{display:flex;gap:8px;align-items:flex-start}.onivaa{margin-top:6px;border:1.5px solid #dfe3d8;border-radius:10px;padding:8px 12px;background:#f7f8f4}.onivaa summary{cursor:pointer;font-weight:800}.onivaa[open] summary{margin-bottom:6px}.olaerer .liten{color:#5a6b5f}.olaerer input:not([type=checkbox]):not([type=radio]){background:#fff;color:#1f2a33}.oblokk{border-top:1px solid #dfe3d8;margin-top:12px;padding-top:10px}' +
    '.oarkrad{display:grid;grid-template-columns:110px 1fr auto;gap:12px;align-items:center;background:#fff;border:1.5px solid #dfe3d8;border-radius:10px;padding:8px;margin:6px 0}' +
    '.oarkrad img{width:110px;height:76px;object-fit:cover;border-radius:6px}.oknapper{display:flex;flex-direction:column;gap:6px}' +
    '.olaerer .ogodkjenn{background:#2f8f46;color:#fff;border-color:#2f8f46}' +
    '.omerker{display:flex;flex-direction:column;gap:4px;margin:6px 0;max-height:260px;overflow:auto;background:#fff;border:1.5px solid #dfe3d8;border-radius:10px;padding:8px}' +
    '.omerke{display:flex;gap:8px;align-items:flex-start}.oinn{width:100%;margin-top:6px}.oinn td{padding:5px 8px 5px 0;vertical-align:middle}.oinn select{max-width:100%}' +
    '.ovalg{display:flex;flex-direction:column;gap:4px;margin-top:10px}.olaerer input[type=text],.olaerer input:not([type]){padding:8px 10px;border:1.5px solid #dfe3d8;border-radius:8px;font:inherit}' +
    '@media(max-width:600px){.oarkrad{grid-template-columns:80px 1fr}.oarkrad img{width:80px;height:56px}.oknapper{grid-column:1/-1;flex-direction:row}}';
  document.head.appendChild(stil);

  (window.TL_LAERER = window.TL_LAERER || {}).opprykk = { kort: kort, koble: koble };
})();
