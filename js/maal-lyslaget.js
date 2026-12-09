/* =========================================================================
   MÅLFIL – Lyslaget
   -------------------------------------------------------------------------
   Tre deler:
     • Klokka (Spors stasjon): ett mål per stasjon. Målet er nådd når eleven
       har fullført stasjonen i spillet (samme regel som spillet selv).
     • Verkstedet: ett mål per arbeidsordre og nivå.
     • Utrykning: ett mål per fag og nivå. Brum, Sky og Spor har egne fag.
     • Basen: Vennekroken, «Jeg ser» og hverdagstreningen i Bits dronereir.
   I Verkstedet og Utrykning gjelder standardregelen: 8 riktige av de 10 siste
   på første forsøk. Gruppene for Lett og Utfordring vises bare i rapporten
   når eleven har jobbet på det nivået («skjulTom»).
   ========================================================================= */
(function () {
  var NIVAA = [['lett', 'Lett'], ['middels', 'Middels'], ['utfordring', 'Utfordring']];
  var grupper = [
    { id: 'klokka', navn: 'Klokka (Spors stasjon)', ikon: '🕒', maal: [
      { id: 'kl-s1', navn: 'Tallene på klokka' }, { id: 'kl-s2', navn: 'Lilleviseren' }, { id: 'kl-s3', navn: 'Hele timer' },
      { id: 'kl-s4', navn: 'Mellom to tall' }, { id: 'kl-s5', navn: 'Halv' }, { id: 'kl-s6', navn: 'Kvart over' },
      { id: 'kl-s7', navn: 'Kvart på' }, { id: 'kl-s8', navn: 'Hel, halv og kvart' }, { id: 'kl-s9', navn: 'Storeviseren teller fem' },
      { id: 'kl-s10', navn: 'Over og på' }, { id: 'kl-s11', navn: 'Rundt halv' }, { id: 'kl-s12', navn: 'Hele klokka' },
      { id: 'kl-s13', navn: 'Spors rutetabell' } ] }
  ];
  NIVAA.forEach(function (n) {
    grupper.push({ id: 'verksted-' + n[0], navn: 'Verkstedet – ' + n[1], ikon: '🔧', skjulTom: n[0] !== 'middels', maal: [
      { id: 'v-tell-' + n[0], navn: 'Tell og sorter' }, { id: 'v-pluss-' + n[0], navn: 'Pluss' },
      { id: 'v-former-' + n[0], navn: 'Former' }, { id: 'v-minus-' + n[0], navn: 'Minus' } ] });
  });
  NIVAA.forEach(function (n) {
    grupper.push({ id: 'utrykning-' + n[0], navn: 'Utrykning – ' + n[1], ikon: '🚨', skjulTom: n[0] !== 'middels', maal: [
      { id: 'u-matte-' + n[0], navn: 'Matte' }, { id: 'u-lesing-' + n[0], navn: 'Lesing' }, { id: 'u-skriving-' + n[0], navn: 'Skriving' } ] });
  });
  /* Utrykning med Brum, Sky og Spor (utrykning.html?robot=…): hver helt har sitt eget fag i stedet for vanlig matte.
     Lesing og skriving teller i gruppa over. */
  NIVAA.forEach(function (n) {
    grupper.push({ id: 'utrykning-fag-' + n[0], navn: 'Utrykning med Brum, Sky og Spor – ' + n[1], ikon: '🚨', skjulTom: true, maal: [
      { id: 'u-maaling-' + n[0], navn: 'Måling og former (Brum)' }, { id: 'u-tabell-' + n[0], navn: 'Tabeller og tall (Sky)' }, { id: 'u-penger-' + n[0], navn: 'Penger (Spor)' } ] });
  });
  /* Basen (basen.html): Vennekroken og «Jeg ser». */
  grupper.push({ id: 'venner', navn: 'Vennekroken (venner og følelser)', ikon: '💛', skjulTom: true, maal: [
    { id: 'venn-1', navn: 'Kjenn igjen følelser' }, { id: 'venn-2', navn: 'Hva føler Bit nå?' }, { id: 'venn-3', navn: 'Lurt eller ikke lurt?' } ] });
  /* «Jeg ser»: eleven skriver fem setninger til et myldrebilde, og en voksen godkjenner dem.
     Hver godkjente setning teller som én riktig oppgave, så 5 setninger = ett bilde. */
  grupper.push({ id: 'jegser', navn: 'Skrive setninger («Jeg ser»)', ikon: '🔭', skjulTom: true, maal: [
    { id: 'jegser-1', navn: 'Første bilde godkjent (5 setninger)', krav: { oppgaver: 5, andel: 1, dager: 1 } },
    { id: 'jegser-5', navn: 'Fem bilder godkjent', krav: { oppgaver: 20, andel: 1, dager: 1 } },
    { id: 'jegser-10', navn: 'Alle ti bildene godkjent', krav: { oppgaver: 25, andel: 1, dager: 1 } } ] });
  /* Bits dronereir (basen.html): hverdagstrening. Ett mål per tema og nivå. */
  [['hender', 'Vaske hendene', '🧼'], ['rekkefolge', 'Kle på seg i riktig rekkefølge', '👕'], ['klaer', 'Klær som passer', '🌦️'],
   ['lek', 'Invitere til lek', '⚽'], ['hjelp', 'Be om hjelp', '🙋'], ['hverdag', 'Hverdagsproblemer', '💡']].forEach(function (t) {
    grupper.push({ id: 'adl-' + t[0], navn: 'Hverdagstrening – ' + t[1], ikon: t[2], skjulTom: true, maal: [
      { id: 'adl-' + t[0] + '-1', navn: 'Nivå 1 (lett)' }, { id: 'adl-' + t[0] + '-2', navn: 'Nivå 2 (middels)' }, { id: 'adl-' + t[0] + '-3', navn: 'Nivå 3 (vanskelig)' } ] });
  });
  (window.TL_MAAL = window.TL_MAAL || {}).lyslaget = {
    navn: 'Lyslaget',
    nokkel: 'rv-framgang-v1',                  // må starte med et av verdenens prefikser (kl-, rv-, ru-)
    standard: { oppgaver: 10, andel: 0.8, dager: 1 },
    /* Stier (tavleloftet-stier.js): dagsgrense, «neste sti» og dagens oppdrag.
       Med i oppdraget er det eleven faktisk har tilgang til: Klokka (når Spor har flyttet inn), Verkstedet og
       Utrykning på nivået den voksne har valgt, Vennekroken og hverdagstreningen i Bits dronereir (når Bit har
       flyttet inn). «Jeg ser» godkjennes av en voksen og er ikke med. Utrykning og Spors klokkekurs har ingen
       dagsgrense (de er faste løyper som skal kunne gjøres ferdig), men teller i oppdraget. */
    stier: {
      runde: 5, rundeTekst: '5 oppgaver', bonus: 25, valuta: 'skruer', valutaIkon: '🔩',   // 5 skruer per oppgave → bonus = 5 oppgaver
      utelat: ['jegser'],
      ikon: '🤖💤', sliten: 'Robotene trenger en pause fra akkurat denne jobben.',
      hint: { klokka: 'Rutetavla hos Spor', venner: 'Vennekroken i hovedkvarteret' },
      opptatt: function () { return !!document.querySelector('#lag .overlegg, #side.apen'); },
      tilgjengelig: function (g) {
        var S = {}, niv = 'middels';
        try { S = JSON.parse(localStorage.getItem('lysbase-spill')) || {}; } catch (e) {}
        try { var n = JSON.parse(localStorage.getItem('rv-nivaa')); if (n) niv = n; } catch (e) { niv = localStorage.getItem('rv-nivaa') || niv; }
        var eier = function (id) { return id === 'hk' || ((S.omr || {})[id] || 0) >= 1; };
        if (/^verksted-/.test(g)) return g === 'verksted-' + niv;
        if (/^utrykning-fag-/.test(g)) return false;                     // Brum, Sky og Spor: tas med når oppdraget kan sende eleven dit
        if (/^utrykning-/.test(g)) return g === 'utrykning-' + niv && eier('pil');
        if (g === 'klokka') return eier('spor');
        if (/^adl-/.test(g)) return eier('bit');
        return true;
      },
      // ▶ i oppdraget: basen åpner riktig stasjon (også når eleven står inne på en side i basen)
      start: function (g) { var w = window; try { if (window.top.LysStierStart) w = window.top; } catch (e) {} if (w.LysStierStart) w.LysStierStart(g); }
    },
    grupper: grupper
  };
})();
