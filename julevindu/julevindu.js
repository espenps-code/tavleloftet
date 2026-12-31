/* Julevinduet øverst på spillsiden. Samme fil på Mykje Spill og Tavleloftet.
   24.–30. november: nedtelling til 1. desember, spillene er stengt.
   1.–31. desember:  spillene er åpne.
   Resten av året:   vinduet er skjult.
   Nytt julespill? Legg en linje i SPILL og et skjermbilde (4:3) ved siden av de andre. */
(function () {
  var SPILL = [
    { fil: 'lyslenka', tittel: 'Lyslenka', tekst: 'Vri ledningsbitene på juletreet til hver eneste lyspære får strøm.' },
    { fil: 'lucialop', tittel: 'Lucialøp', tekst: 'Løp luciatoget gjennom skolen, og hold lysene i kransen tent.' },
    { fil: 'nisseverkstedet', tittel: 'Nisseverkstedet', tekst: 'Lag gaver, pakk dem inn og fyll sekken før sleden drar.' }
  ];
  var FORSTE_DAG = 24; // nedtellingen starter 24. november

  var boks = document.getElementById('julevindu');
  if (!boks) return;
  var spillmappe = boks.dataset.spill || '', bilder = boks.dataset.bilder || '';
  var vist = null, klokke = null;

  function fase(d) {
    if (d.getMonth() === 11) return 'apen';
    if (d.getMonth() === 10 && d.getDate() >= FORSTE_DAG) return 'nedtelling';
    return 'skjult';
  }

  function kort(s, apen) {
    var bilde = '<img src="' + bilder + s.fil + '.webp" alt="" width="400" height="300">';
    var tekst = '<div class="jv-tekst"><h3>' + s.tittel + '</h3><p>' + s.tekst + '</p>' +
      (apen ? '<span class="jv-knapp">Spill nå</span>' : '<span class="jv-stengt">Åpner 1. desember</span>') + '</div>';
    return '<li>' + (apen
      ? '<a class="jv-kort" href="' + spillmappe + s.fil + '.html">' + bilde + tekst + '</a>'
      : '<div class="jv-kort stengt">' + bilde + tekst + '</div>') + '</li>';
  }

  function tegn(f) {
    vist = f;
    boks.hidden = f === 'skjult';
    if (f === 'skjult') { boks.innerHTML = ''; return; }
    var apen = f === 'apen';
    boks.innerHTML =
      '<div class="jv-topp"><div><h2 id="jv-tittel">' + (apen ? 'Julespillene er åpne' : 'Snart åpner julespillene') + '</h2>' +
      '<p>' + (apen ? 'Du kan spille dem til og med 31. desember.' : 'Du kan spille dem fra 1. til 31. desember.') + '</p></div>' +
      (apen ? '' : '<div class="jv-tid" role="timer" aria-label="Tid igjen til julespillene åpner">' +
        ['d', 't', 'm', 's'].map(function (k) { return '<div><b data-tall="' + k + '"></b><span data-ord="' + k + '"></span></div>'; }).join('') + '</div>') +
      '</div><ul class="jv-liste">' + SPILL.map(function (s) { return kort(s, apen); }).join('') + '</ul>';
  }

  function tell(naa) {
    var igjen = Math.max(0, Math.ceil((new Date(naa.getFullYear(), 11, 1) - naa) / 1000));
    var tall = { d: Math.floor(igjen / 86400), t: Math.floor(igjen / 3600) % 24, m: Math.floor(igjen / 60) % 60, s: igjen % 60 };
    var ord = { d: ['dag', 'dager'], t: ['time', 'timer'], m: ['minutt', 'minutter'], s: ['sekund', 'sekunder'] };
    Object.keys(tall).forEach(function (k) {
      boks.querySelector('[data-tall="' + k + '"]').textContent = tall[k];
      boks.querySelector('[data-ord="' + k + '"]').textContent = ord[k][tall[k] === 1 ? 0 : 1];
    });
  }

  function oppdater() {
    var naa = new Date(), f = fase(naa);
    if (f !== vist) tegn(f);
    if (f === 'nedtelling') { tell(naa); if (!klokke) klokke = setInterval(oppdater, 1000); }
    else if (klokke) { clearInterval(klokke); klokke = null; }
  }
  oppdater();
})();
