/* =========================================================================
   TAVLELOFTET – historiebibliotek i læringsverdenene (felles for alle)
   -------------------------------------------------------------------------
   Legges i <head> ETTER tavleloftet-elev.js på sidene i en verden:

     <script src="../js/tavleloftet-historier.js"></script>

   Verdenen lager selv en knapp i sin egen meny (i sin egen stil) som kaller
       TLHistorier.apne()
   Da åpnes Lesebiblioteket i fullskjerm oppå verdenen, med bare de bøkene
   som hører til verdenen (feltet «verden» i verktoy/lesebiblioteket/tekster.js).
   Nye bøker dukker altså opp i verdenen av seg selv.

   Bare lesing – ingen mynter, og ingenting sendes til skyen.

   LESENIVÅ: den voksne velger nivå per elev på rapportsiden (rapport.html).
   Lagres i skyen under elevkoden:  elever/<kode>/innst/lesenivaa  (1, 2 eller 3)
   Mangler det, brukes nivå 1. Eleven ser ikke nivåvelgeren.
   På enheten: tl-lesenivaa-<verden> (sist kjente nivå, så det virker uten nett).
   I «Prøv en verden» kan den som titter velge nivå selv.
   ========================================================================= */
(function () {
  'use strict';
  var TL = window.TL;
  if (!TL || !TL.verden) return;
  var VERDEN = TL.verden, LS = window.localStorage, K = 'tl-lesenivaa-' + VERDEN;
  var CFG = window.TAVLELOFTET_FIREBASE, DB = CFG && CFG.databaseURL ? CFG.databaseURL.replace(/\/$/, '') : null;
  /* Farge på lukkeknappen, så den passer til verdenen */
  var FARGE = { dinoparken: '#1f3b2c', dinoparken2: '#1f3b2c', dinodalen: '#1f3b2c', lyslaget: '#1d2a4a', sakuradalen: '#3a2340', dyrehagen: '#4a3a22', galoppen: '#4a2e1a', opprykk: '#1f3b2c' };

  function lagret() { try { var n = +LS.getItem(K); return n >= 1 && n <= 3 ? n : 1; } catch (e) { return 1; } }
  function hentNiva() {
    if (!DB || !TL.kode || TL.prove) return Promise.resolve(lagret());
    return fetch(DB + '/elever/' + TL.kode + '/innst/lesenivaa.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (n) { if (n >= 1 && n <= 3) { try { LS.setItem(K, n); } catch (e) {} return n; } return lagret(); })
      .catch(function () { return lagret(); });
  }

  var css = document.createElement('style');
  css.textContent =
    '#tlHist{position:fixed;inset:0;z-index:9000;background:#FFF7EA;display:none}' +
    '#tlHist.apen{display:block}' +
    '#tlHist iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '#tlHistLukk{position:absolute;top:14px;right:14px;z-index:2;height:48px;min-width:48px;padding:0 18px;border-radius:14px;border:0;color:#fff;font:700 17px Fredoka,"Atkinson Hyperlegible",sans-serif;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.25)}' +
    'body.tl-hist-apen{overflow:hidden}';
  document.head.appendChild(css);

  var boks = null;
  function lagBoks() {
    boks = document.createElement('div');
    boks.id = 'tlHist';
    boks.setAttribute('role', 'dialog');
    boks.setAttribute('aria-modal', 'true');
    boks.setAttribute('aria-label', 'Historiebiblioteket');
    boks.innerHTML = '<button id="tlHistLukk" type="button">Tilbake til ' + (TL.verdenNavn || 'verdenen') + '</button><iframe title="Historiebiblioteket"></iframe>';
    boks.querySelector('#tlHistLukk').style.background = FARGE[VERDEN] || '#2B2350';
    boks.querySelector('#tlHistLukk').addEventListener('click', lukk);
    document.body.appendChild(boks);
  }
  /* apne() viser hylla. apne('fotball-07') åpner én bok direkte (eleven kan gå tilbake til hylla derfra). */
  function apne(tekst) {
    if (!boks) lagBoks();
    hentNiva().then(function (n) {
      var url = '../verktoy/lesebiblioteket/?verden=' + encodeURIComponent(VERDEN) + '&niva=' + n + (TL.prove ? '' : '&laas=1') + (typeof tekst === 'string' ? '&tekst=' + encodeURIComponent(tekst) : '');
      boks.querySelector('iframe').src = url;
      boks.classList.add('apen');
      document.body.classList.add('tl-hist-apen');
    });
  }
  function lukk() {
    if (!boks) return;
    var f = boks.querySelector('iframe');
    try { var a = f.contentDocument && f.contentDocument.querySelector('audio'); if (a) a.pause(); } catch (e) {}
    f.src = 'about:blank';
    boks.classList.remove('apen');
    document.body.classList.remove('tl-hist-apen');
    if (typeof window.TLHistorier.etterLukk === 'function') { try { window.TLHistorier.etterLukk(); } catch (e) {} }
  }
  /* Stenger åpningstiden verdenen, lukkes boka også (så opplesingen ikke fortsetter bak stengt-skjermen) */
  setInterval(function () { if (boks && boks.classList.contains('apen') && document.querySelector('.tt-stengt')) lukk(); }, 3000);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && boks && boks.classList.contains('apen')) lukk(); });

  window.TLHistorier = { apne: apne, lukk: lukk, erApen: function () { return !!(boks && boks.classList.contains('apen')); } };
})();
