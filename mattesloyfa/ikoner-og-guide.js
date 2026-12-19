// Legger sløyfeikonene (ikon/) inn i head på Mattesløyfa-sidene og fjerner undertekstene på guidevalget.
// Kjøres i mattesloyfa-mappa: node ikoner-og-guide.js  (trygt å kjøre flere ganger)
const fs = require('fs');
const IKON = '<link rel="icon" href="ikon/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="ikon/favicon-32.png" sizes="32x32" type="image/png">\n<link rel="apple-touch-icon" href="ikon/apple-touch-icon.png">\n<meta name="apple-mobile-web-app-title" content="Mattesløyfa">\n';
function endre(fil, fn) { const før = fs.readFileSync(fil, 'utf8'), etter = fn(før); if (etter !== før) { fs.writeFileSync(fil, etter); console.log('endret', fil); } else console.log('uendret', fil); }
function ett(t, fra, til, fil) { const n = t.split(fra).length - 1; if (n !== 1) throw new Error(fil + ': fant ' + n + 'x ' + fra.slice(0, 50)); return t.replace(fra, () => til); }
for (const fil of ['index.html', 'logginn.html', 'oversikt.html']) endre(fil, t => t.includes('ikon/apple-touch-icon.png') ? t : ett(t, '</head>', IKON + '</head>', fil));
endre('index.html', t => t.includes('Sløyfe i håret') ? ett(t, '<span>${g==="jente"?"Sløyfe i håret":"Sløyfe i halsen"}</span>', '', 'index.html') : t);
endre('klasse.js', t => t.includes('Sløyfe i håret') ? ett(t, " + '</strong><span>' + (g === 'jente' ? 'Sløyfe i håret' : 'Sløyfe i halsen') + '</span></button>'", " + '</strong></button>'", 'klasse.js') : t);
