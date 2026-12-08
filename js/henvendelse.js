/* =========================================================================
   TAVLELOFTET – henvendelsesskjema (skreddersydd.html#henvendelse)
   Lagrer henvendelsen i Firebase under «henvendelser/». Bare Espen kan lese
   dem (admin.html → Henvendelser). Etterpå sendes et kort varsel (fast tekst,
   uten innholdet) til kontakt@tavleloftet.no og en bekreftelse til avsenderen,
   via varsel.tavleloftet.no (webhotellet hos Gigahost).
   ========================================================================= */
(function(){
  'use strict';
  var skjema = document.getElementById('henvSkjema'); if (!skjema) return;
  var FB = '10.12.2', CFG = window.TAVLELOFTET_FIREBASE;
  var $ = function(id){ return document.getElementById(id); };
  var mld = function(t, type){ var e = $('henvMld'); e.textContent = t; e.className = 'henv-mld' + (type ? ' ' + type : ''); };
  function last(src){ return new Promise(function(ok, feil){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = feil; document.head.appendChild(s); }); }
  var lastet = null;
  function firebaseKlar(){
    if (lastet) return lastet;
    lastet = last('https://www.gstatic.com/firebasejs/' + FB + '/firebase-app-compat.js')
      .then(function(){ return last('https://www.gstatic.com/firebasejs/' + FB + '/firebase-database-compat.js'); })
      .then(function(){ if (!firebase.apps.length) firebase.initializeApp(CFG); return firebase.database(); });
    return lastet;
  }

  // Vis elevfeltene bare når det gjelder en verden
  function oppdaterType(){
    var t = (skjema.querySelector('input[name="type"]:checked') || {}).value;
    var verden = t === 'niva1' || t === 'niva2';
    $('henvElev').hidden = !verden;
    $('h-liker').required = verden; $('h-ove').required = verden;
    $('h-melding').required = !verden;
    $('h-meldingLbl').textContent = verden ? 'Noe mer du vil fortelle? (valgfritt)' : 'Din melding';
  }
  skjema.addEventListener('change', function(e){ if (e.target.name === 'type') oppdaterType(); });
  // Forhåndsvalg via lenke, f.eks. skreddersydd.html?om=kurs#henvendelse
  var om = new URLSearchParams(location.search).get('om');
  var valgt = om && skjema.querySelector('input[name="type"][value="' + om.replace(/[^a-z0-9]/g, '') + '"]');
  if (valgt) valgt.checked = true;

  // Julegave 2026: banner og avkrysning vises fram til fristen (20. desember kl. 23.59)
  var JUL_SLUTT = new Date('2026-12-21T00:00:00+01:00').getTime();
  var julAktiv = Date.now() < JUL_SLUTT;
  var julBanner = $('julegave'), julBoks = $('henvJul');
  if (!julAktiv) { if (julBanner) julBanner.hidden = true; if (julBoks) julBoks.remove(); }
  function velgJul(){
    var n1 = skjema.querySelector('input[name="type"][value="niva1"]');
    if (n1) n1.checked = true;
    if ($('h-jul')) $('h-jul').checked = true;
    oppdaterType();
  }
  if (julAktiv) {
    if (new URLSearchParams(location.search).get('kampanje') === 'jul') velgJul();
    var julKnapp = $('julMeldPa'); if (julKnapp) julKnapp.addEventListener('click', velgJul);
  }
  oppdaterType();

  // Nyhetsbrev (valgfritt): samme Brevo-skjema som på forsiden, sendt i en skjult ramme.
  // Brevo sender selv en bekreftelses-e-post (dobbel bekreftelse), så ingen blir meldt på uten å bekrefte.
  var BREVO_URL = 'https://b0969130.sibforms.com/serve/MUIFAIcssprLOngsdt2nv-LV59ws1sYEoTJeKbXCtCx7RO9SlMcumcsFvY2WrniU3u4CJfCqJbtynsX1QvZUqplfM1KnXBxFDteRRxFgbrv7V-f3q-GsxWvtRTnlTDRes6zB_RGRBeML2xNzLr5txBX-kMIicsJn2LlVgX8l-nntuiL83s871KSH8PW8MjOKzpZRnW7m34UnYhxmkQ==';
  function meldPaNyhetsbrev(epost){
    try {
      var ramme = document.createElement('iframe'); ramme.name = 'nyhetsbrev-svar-henv'; ramme.hidden = true; ramme.title = 'Nyhetsbrev';
      document.body.appendChild(ramme);
      var f = document.createElement('form'); f.method = 'POST'; f.action = BREVO_URL; f.target = ramme.name; f.hidden = true;
      [['EMAIL', epost], ['email_address_check', ''], ['locale', 'en'], ['html_type', 'simple']].forEach(function(p){
        var i = document.createElement('input'); i.type = 'hidden'; i.name = p[0]; i.value = p[1]; f.appendChild(i);
      });
      document.body.appendChild(f); f.submit();
    } catch (e) {}
  }

  skjema.addEventListener('submit', function(e){
    e.preventDefault();
    if ($('h-nettside').value) { mld('Takk! Henvendelsen er sendt.', 'ok'); skjema.reset(); return; } // honningkrukke mot roboter
    if (!CFG || !CFG.databaseURL) { mld('Skjemaet er ikke koblet til ennå. Prøv igjen senere.', 'feil'); return; }
    var t = (skjema.querySelector('input[name="type"]:checked') || {}).value;
    var verden = t === 'niva1' || t === 'niva2';
    var data = {
      type: t, navn: $('h-navn').value.trim(), epost: $('h-epost').value.trim(),
      rolle: $('h-rolle').value, skole: $('h-skole').value.trim(), melding: $('h-melding').value.trim(),
      status: 'ny'
    };
    if (verden) { data.trinn = $('h-trinn').value; data.liker = $('h-liker').value.trim(); data.ove = $('h-ove').value.trim(); }
    if (verden && $('h-jul') && $('h-jul').checked && Date.now() < JUL_SLUTT) data.kampanje = 'jul2026';
    Object.keys(data).forEach(function(k){ if (data[k] === '') delete data[k]; });
    var knapp = $('henvSend'); knapp.disabled = true; mld('Sender …');
    firebaseKlar().then(function(db){
      data.tid = firebase.database.ServerValue.TIMESTAMP;
      return db.ref('henvendelser').push(data);
    }).then(function(ref){
      // Varsel og bekreftelse – feil her skal aldri stoppe skjemaet
      try {
        fetch('https://varsel.tavleloftet.no/index.php', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
          body: JSON.stringify({ id: ref && ref.key, type: data.type, epost: data.epost || '', kampanje: data.kampanje || '' })
        }).catch(function(){});
      } catch (e) {}
      if ($('henvTakkJul')) $('henvTakkJul').hidden = !data.kampanje;
      var vilHaBrev = $('h-nyhetsbrev') && $('h-nyhetsbrev').checked;
      if (vilHaBrev) meldPaNyhetsbrev(data.epost);
      if ($('henvTakkNyhet')) $('henvTakkNyhet').hidden = !vilHaBrev;
      skjema.reset(); oppdaterType(); skjema.hidden = true; $('henvTakk').hidden = false;
      $('henvTakk').focus();
    }).catch(function(){
      mld('Det gikk ikke å sende. Sjekk nettet og prøv igjen.', 'feil');
    }).then(function(){ knapp.disabled = false; });
  });
})();
