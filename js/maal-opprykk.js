/* =========================================================================
   MÅLFIL – Opprykk (skreddersydd fotballverden)
   -------------------------------------------------------------------------
   Ett mål per nivå på hver stasjon på treningsfeltet (opprykk/oppgaver.js).
   Mål-ID: <stasjon>-<nivå>, for eksempel keeper-4 = «3-gangen: tell i hopp».
   Standardregelen gjelder: 8 riktige av de 10 siste på første forsøk.
   Skuddbanen (klossene) teller ett stykke som én oppgave, og «riktig» betyr
   at eleven regnet det uten å skrive feil underveis. Der holder 5 stykker.
   «Jeg ser»: hver godkjente setning teller som én riktig oppgave.
   ========================================================================= */
(function () {
  var TAB = [2, 10, 5, 3, 4, 6, 9, 8, 7];
  var keeper = []; TAB.forEach(function (t) { keeper.push(t + '-gangen: tell i hopp', t + '-gangen i rekkefølge', t + '-gangen blandet'); }); keeper.push('Alle tabellene blandet');
  var NIVAA = {
    skudd: ['2 sifre pluss uten minnetall', '2 sifre pluss med minnetall', '2 sifre minus uten lån', '2 sifre minus med lån',
            '3 sifre pluss', '3 sifre minus med lån', '3 sifre minus over null (503 − 247)', 'Blandet pluss og minus opp til 1000'],
    pasning: ['Tiervenner (7 + ☐ = 10)', 'Pluss over tieren (8 + 5)', 'Minus under tieren (13 − 5)', 'Hele tiere (40 + 30)',
              'Over tieren med store tall (47 + 8)', 'Under tieren med store tall (52 − 7)', 'Hele hundrere (300 + 400)',
              'Pluss og minus tiere (46 + 30)', 'To sifre i hodet (36 + 27)'],
    keeper: keeper,
    kjegler: ['Tilsammen og igjen (opp til 10)', 'Det dobbelte og halvparten (opp til 10)', 'Flere og færre (opp til 20)',
              'Alle ordene, også «hver» (opp til 20)', 'Alle ordene (opp til 100)', 'Alle ordene (opp til 1000)'],
    taktikk: ['Stor bokstav først i setningen', 'Navn på personer', 'Navn på steder og klubber', 'Små bokstaver også',
              'To setninger etter hverandre', 'Skriv setningen riktig selv']
  };
  var INFO = {
    skudd: ['Skuddbanen – pluss og minus med klosser', '🥅', { oppgaver: 5, andel: 0.8, dager: 1 }],
    pasning: ['Pasningsfirkanten – hoderegning', '👟'],
    keeper: ['Keeperhjørnet – gangetabellen', '🧤'],
    kjegler: ['Kjeglebanen – matteord', '🚧'],
    taktikk: ['Taktikktavla – stor og liten bokstav', '📋']
  };
  var grupper = Object.keys(INFO).map(function (id) {
    return { id: id, navn: INFO[id][0], ikon: INFO[id][1], maal: NIVAA[id].map(function (n, i) {
      var m = { id: id + '-' + (i + 1), navn: n }; if (INFO[id][2]) m.krav = INFO[id][2]; return m; }) };
  });
  grupper.push({ id: 'jegser', navn: 'Fotoveggen – «Jeg ser»-setninger', ikon: '📸', skjulTom: true, maal: [
    { id: 'jegser-1', navn: 'Første bilde godkjent (5 setninger)', krav: { oppgaver: 5, andel: 1, dager: 1 } },
    { id: 'jegser-2', navn: 'Fem bilder godkjent', krav: { oppgaver: 20, andel: 1, dager: 1 } },
    { id: 'jegser-3', navn: 'Ti bilder godkjent', krav: { oppgaver: 25, andel: 1, dager: 1 } },
    { id: 'jegser-4', navn: 'Alle tjue bilder godkjent', krav: { oppgaver: 50, andel: 1, dager: 1 } } ] });
  (window.TL_MAAL = window.TL_MAAL || {}).opprykk = {
    navn: 'Opprykk',
    nokkel: 'opprykk-framgang-v1',              // må starte med verdenens prefiks («opprykk-»)
    standard: { oppgaver: 10, andel: 0.8, dager: 1 },
    grupper: grupper
  };
})();
