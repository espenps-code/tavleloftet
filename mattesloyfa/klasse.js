/* =========================================================================
   MATTESLØYFA – klasselaget (brukes bare av klasse.html)
   -------------------------------------------------------------------------
   klasse.html er familieversjonen med de samme oppgavene og den samme
   motoren (kartlegging, nivåtrapp, repetisjon). Denne fila legger seg oppå
   og bytter ut det som er laget for familier:

   • Ingen konto, PIN, abonnement eller foreldreside. Eleven logger inn med
     elevkoden sin (tavleloftet-elev.js), og alt under «msk-» i nettleseren
     blir kopiert til skyen av seg selv.
   • Én elev per innlogging. Motoren bruker familiestrukturen med ett «barn»,
     så den går helt som før. Eleven velger bare guide (Mia eller Leo).
     Navn lagres aldri: guiden sier «Hei, du!».
   • Hvert svar logges i «msk-svar» (se KOLONNER under). Det er dette
     lærersiden (oversikt.html) bruker til klasseoversikt, tankefeil og
     oppgaver som er for lette eller for vanskelige.
   • Rapporten (rapport.html) får ett mål per ferdighet via TLFramgang.

   Hovedskriptet i klasse.html er vanlige <script>-deklarasjoner. Derfor kan
   funksjonene byttes ut herfra (registrer, lagre, visTopp …), og motoren
   kaller automatisk den nye utgaven.
   ========================================================================= */
'use strict';
var MSK = (function () {
  var TILSTAND = 'msk-tilstand', SVAR = 'msk-svar', MAKS_SVAR = 2500;
  /* Én rad i svarloggen. q og a fylles bare ut ved feil svar, så loggen holder seg liten. */
  var KOLONNER = ['tid', 'ferdighet', 'niva', 'modus', 'forsok', 'riktig', 'tankefeil', 'sekunder', 'video', 'ordbank', 'oppgave', 'svar'];
  var MODUS = { k: 'kartlegging', n: 'ny', r: 'repetisjon', e: 'ekstra' };
  var LS = window.localStorage;

  function lesJSON(k) { try { return JSON.parse(LS.getItem(k)); } catch (e) { return null; } }
  function ren(html, maks) {
    var t = String(html == null ? '' : html).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
    return t.length > maks ? t.slice(0, maks - 1) + '…' : t;
  }
  function svarlogg() { var l = lesJSON(SVAR); return l && l.v === 1 && Array.isArray(l.r) ? l : { v: 1, k: KOLONNER, r: [] }; }

  /* ---------- lagring: én elev, ingen familiekonto ---------- */
  function klasseKonto() { FAM.konto = { innlogget: true, plan: 'klasse', pin: 'klasse' }; FAM.dagOffset = 0; }
  lagre = function () { try { LS.setItem(TILSTAND, JSON.stringify({ v: 1, barn: FAM.barn, aktiv: FAM.aktiv })); } catch (e) {} };
  hent = function () {
    FAM = tomFam(); klasseKonto();
    var r = lesJSON(TILSTAND);
    if (r && Array.isArray(r.barn) && r.barn.length) {
      FAM.barn = r.barn.slice(0, 1); FAM.barn.forEach(function (b) { normaliser(b.S); });
      FAM.aktiv = FAM.barn[0].id;
    }
    var b = aktivtBarn(); S = b ? b.S : tom();
  };
  startVisning = function () { return aktivtBarn() ? 'barn' : 'nyttbarn'; };

  /* ---------- første gang: velg guide ---------- */
  visNyttBarn = function () {
    $('app').innerHTML = '<section class="card stack smal"><h2>Velkommen til Mattesløyfa!</h2>' + mld() +
      '<p>Her øver du på matte i ditt eget tempo. Først finner guiden ut hva du kan fra før, så du starter på riktig sted.</p>' +
      '<fieldset class="guidevalg"><legend>Hvem vil du ha med på tur?</legend>' + ['jente', 'gutt'].map(function (g) {
        return '<button type="button" class="guideknapp" data-gv="' + g + '" aria-pressed="false"><img src="' + KIMB[g].bust.glad + '" alt=""><strong>' + GUIDENAVN[g] + '</strong></button>';
      }).join('') + '</fieldset>' +
      '<div class="row"><button class="primary" type="button" id="k-start">Start</button></div></section>';
    document.querySelectorAll('[data-gv]').forEach(function (b) { b.onclick = function () { document.querySelectorAll('[data-gv]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
    $('k-start').onclick = function () {
      var gv = document.querySelector('[data-gv][aria-pressed="true"]');
      if (!gv) { feil('Velg om Mia eller Leo skal være med på tur.'); return; }
      FAM.barn = [{ id: 'elev', navn: 'du', trinn: innstTrinn() || 6, farge: 0, guide: gv.dataset.gv, S: tom(), nyKart: +(INNST.nyKart || 0) }];
      velgBarn('elev'); gaaTil('barn');
    };
  };

  /* ---------- lærerens innstillinger: elever/<kode>/innst ----------
     trinn:  hvor kartleggingen skal begynne å lete (1–7). Brukes bare før eleven er kartlagt.
     nyKart: tidspunkt læreren ba om ny kartlegging. Er det nyere enn det eleven har brukt,
             starter løypa på nytt neste gang eleven er utenfor en økt. Svarloggen beholdes.
     Trinnet vises aldri for eleven. */
  var INNST = {};
  function innstTrinn() { var t = +INNST.trinn; return t >= 1 && t <= 7 ? t : 0; }
  function midtIOkt() { return okt && okt.o && !okt.slutt && !okt.kartFerdig; }
  function brukInnst() {
    var b = aktivtBarn(); if (!b) return;
    var endret = false, t = innstTrinn(), nk = +(INNST.nyKart || 0);
    if (nk > (b.nyKart || 0) && !midtIOkt()) {
      b.S = tom(); S = b.S; b.nyKart = nk; okt = null; visning = 'barn'; endret = true;
    }
    if (t && !b.S.kartlagt && b.trinn !== t) { b.trinn = t; endret = true; }
    if (endret) { lagre(); tegn(); }
  }
  function hentInnst() {
    var q = /[?&]testinnst=([^&]*)/.exec(location.search);   // bare for testing uten sky: ?testinnst=trinn:4,nyKart:123
    if (q && window.TL && TL.testmodus) { decodeURIComponent(q[1]).split(',').forEach(function (p) { var kv = p.split(':'); INNST[kv[0]] = +kv[1]; }); brukInnst(); return; }
    if (!window.TL || !TL.hentElev || !TL.kode) return;
    TL.hentElev(TL.kode).then(function (e) { INNST = (e && e.innst) || {}; brukInnst(); }).catch(function () {});
  }
  var tidligereGaaTil = gaaTil;
  gaaTil = function (v) { var r = tidligereGaaTil.apply(this, arguments); if (v === 'barn' && +(INNST.nyKart || 0) > ((aktivtBarn() || {}).nyKart || 0)) brukInnst(); return r; };

  /* ---------- topp og bunn ---------- */
  visTopp = function () {
    var kode = window.TL && TL.kode ? TL.formater(TL.kode) : '';
    var b = aktivtBarn();
    $('topp').innerHTML = '<a class="merke" href="#" id="til-start">' + LOGO + '<span>Mattesløyfa</span></a>' +
      '<nav aria-label="Elev">' + (b ? '<button type="button" id="t-guide">Bytt guide</button>' : '') +
      (window.TL && TL.loggUt && !TL.testmodus ? '<button type="button" id="t-ut">Logg ut' + (kode ? ' <span class="quiet">' + esc(kode) + '</span>' : '') + '</button>' : '') + '</nav>';
    $('til-start').onclick = function (e) { e.preventDefault(); if (okt && !okt.slutt && !okt.kartFerdig) return; okt = null; gaaTil(startVisning()); };
    if ($('t-guide')) $('t-guide').onclick = function () {
      if (okt && !okt.slutt && !okt.kartFerdig) return;
      b.guide = b.guide === 'jente' ? 'gutt' : 'jente'; lagre(); tegn();
    };
    if ($('t-ut')) $('t-ut').onclick = function () {
      if (okt && okt.o && !okt.slutt && !okt.kartFerdig && !confirm('Vil du logge ut? Det du har svart til nå, er lagret.')) return;
      TL.loggUt();
    };
  };
  visBunn = function () {
    $('bunn').innerHTML = '<p>Mattesløyfa for klassen · Tavleloftet</p><p class="quiet">Framgangen lagres under elevkoden din, uten navn.</p>';
  };

  /* ---------- svarloggen ---------- */
  var tidligereSett = settOppgave;
  settOppgave = function () {
    var r = tidligereSett.apply(this, arguments);
    if (okt && okt.o) okt.o.t0 = Date.now();
    return r;
  };
  var tidligereVideo = visVideo;
  visVideo = function () { if (okt && okt.o) okt.o.video = 1; return tidligereVideo.apply(this, arguments); };

  function elevSvar(o) {
    if (o.opp.type === 'valg') { var ix = o.valgt[o.valgt.length - 1]; return ix == null ? '' : ren(o.opp.opts[ix].t, 60); }
    var inn = null; try { inn = lesSvar(o); } catch (e) {}
    if (!inn) return '';
    // lesbart: brøk som 3/4, flere felt som «4, 3», ellers verdiene etter hverandre
    if (inn.t != null && inn.n != null) return inn.t + '/' + inn.n;
    return ren(Object.keys(inn).map(function (k) { var v = inn[k]; return Array.isArray(v) ? v.join(', ') : (v && typeof v === 'object' ? JSON.stringify(v) : v); }).join(' | '), 60);
  }
  var tidligereRegistrer = registrer;
  registrer = function (ok, tag) {
    var o = okt && okt.o;
    if (!o) return tidligereRegistrer.apply(this, arguments);
    var st = S.ferd[o.id], varMestret = st.mestret, forsok = o.forsok + 1, svar = ok ? '' : elevSvar(o);
    var r = tidligereRegistrer.apply(this, arguments);
    try {
      var modus = o.kart ? 'k' : o.ekstra ? 'e' : o.rep ? 'r' : 'n';
      var sek = o.t0 ? Math.min(900, Math.round((Date.now() - o.t0) / 1000)) : null;
      var rad = [Math.round(Date.now() / 1000), o.id, o.niv, modus, forsok, ok ? 1 : 0, tag || '', sek, o.video ? 1 : 0, o.ordBrukt ? 1 : 0,
        ok ? '' : ren(o.opp.q, 110), svar];
      var l = svarlogg(); l.k = KOLONNER; l.r.push(rad);
      if (l.r.length > MAKS_SVAR) l.r = l.r.slice(-MAKS_SVAR);
      LS.setItem(SVAR, JSON.stringify(l));
    } catch (e) { console.warn('Mattesløyfa: fikk ikke logget svaret', e); }
    if (window.TLFramgang) {
      if (!o.kart && forsok === 1) TLFramgang.logg(o.id, ok);
      if (!varMestret && st.mestret) TLFramgang.merkNaadd(o.id);
    }
    return r;
  };

  /* Ordbanken: merk at eleven slo opp et fagord i denne oppgaven.
     Eleven har bare to sider: velg guide (nyttbarn) og løypa (barn). Familiesidene (forside, voksen, pin …) er stengt. */
  var tidligereTegn = tegn;
  tegn = function () {
    if (visning !== 'barn' && visning !== 'nyttbarn') visning = startVisning();
    if (okt && okt.o && okt.o.ord) okt.o.ordBrukt = 1;
    return tidligereTegn.apply(this, arguments);
  };

  /* Trinnøytral hjemside: familieversjonen viser løypa delt inn i «1. trinn», «2. trinn» … .
     Her vises bare delen eleven jobber i nå, under overskriften «Her er du nå», uten trinn. */
  var tidligereHjem = visHjem;
  visHjem = function () {
    var r = tidligereHjem.apply(this, arguments);
    try {
      var deler = document.querySelectorAll('#app details.trinn');
      if (deler.length) {
        var naa = document.querySelector('#app details.trinn[open]');
        deler.forEach(function (d) { if (d !== naa) d.remove(); });
        if (naa) { var del = naa.querySelector('summary .del'); if (del) del.textContent = 'Her er du nå'; }
        else { var sek = deler[0].parentNode; if (sek && sek.parentNode) sek.parentNode.removeChild(sek); }
      }
      // sikkerhetsnett: ingen synlig tekst med «N. trinn» på elevens sider
      var w = document.createTreeWalker($('app'), NodeFilter.SHOW_TEXT), n, ut = [];
      while ((n = w.nextNode())) if (/\b[1-7]\. trinn\b/.test(n.nodeValue)) ut.push(n);
      ut.forEach(function (x) { x.nodeValue = x.nodeValue.replace(/,?\s*\b[1-7]\. trinn\b/g, ''); });
    } catch (e) {}
    return r;
  };

  /* ---------- start ---------- */
  hent(); visning = startVisning(); tegn(); hentInnst();

  return { KOLONNER: KOLONNER, MODUS: MODUS, svarlogg: svarlogg };
})();
