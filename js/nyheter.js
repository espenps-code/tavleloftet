// «Nytt på loftet» på forsiden.
// Ny ting ut? Legg en linje ØVERST i lista. Forsiden viser de seks nyeste, og merket «Ny» står i 7 dager.
// dato: åååå-mm-dd · tittel · tekst (én kort setning) · lenke · bilde (ekte skjermbilde, helst 16:10) · hvor (hvilken del av loftet)
// jul: true på julespill – da vises linja bare fra 1. til 31. desember.
window.TL_NYHETER = [
  { dato: '2027-01-02', tittel: 'Morgentavla', tekst: 'Elevene drar navnet sitt til en morgenaktivitet på tavla. Med rolig musikk, nedtelling og lås.', lenke: 'verktoy/morgentavla/', bilde: 'img/verktoy-morgentavla.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-27', tittel: 'Tekstoppgaver', tekst: 'Lag matteark om det elevene liker. 20 interesser, 4.–7. trinn, med ruter og fasit.', lenke: 'verktoy/tekstoppgaver/', bilde: 'img/verktoy-tekstoppgaver.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-23', tittel: 'Innstemt', tekst: 'Få klassen inn fra friminuttet med et morsomt dilemma, nedtelling og stemmer på tavla. Seks temaer å velge mellom.', lenke: 'verktoy/innstemt/', bilde: 'img/verktoy-innstemt.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-09', tittel: 'Lyslenka', jul: true, tekst: 'Julespill: vri ledningene på juletreet til alle lysene får strøm.', lenke: 'spill/lyslenka.html', bilde: 'img/spill-lyslenka.webp', hvor: 'Spillrommet' },
  { dato: '2026-12-08', tittel: 'Oppstilling med klosser', tekst: 'Skriv regnestykket, og se klossene vise minnetall, lån og veksling. Pluss, minus, gange og deling.', lenke: 'verktoy/oppstilling/', bilde: 'img/verktoy-oppstilling.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-08', tittel: 'Lucialøp', jul: true, tekst: 'Julespill: løp luciatoget, hold lysene tent og smil når foreldrene tar bilde.', lenke: 'spill/lucialop.html', bilde: 'img/spill-lucialop.webp', hvor: 'Spillrommet' },
  { dato: '2026-12-06', tittel: 'Nisseverkstedet', jul: true, tekst: 'Julespill: lag gaver, pakk dem inn og fyll nissens sekk. Alene eller med opptil tre venner.', lenke: 'spill/nisseverkstedet.html', bilde: 'img/spill-nisseverkstedet.webp', hvor: 'Spillrommet' },
  { dato: '2026-12-04', tittel: 'Åtte bøker om oppdagelser', tekst: 'Historiene om hvordan helium, fosfor, thorium og fem andre grunnstoffer ble funnet. Korte bøker med spørsmål til slutt.', lenke: 'verktoy/lesebiblioteket/?verden=grunnstofflaben', bilde: 'verktoy/lesebiblioteket/bilder/stoff-04-1.webp', hvor: 'Lesebiblioteket' },
  { dato: '2026-12-04', tittel: 'Grunnstofflaben', tekst: 'Simulator for periodesystemet. Dra grunnstoffer inn i kammeret, vri på temperatur og trykk, og se hva som skjer.', lenke: 'verktoy/grunnstofflaben/', bilde: 'img/verktoy-grunnstofflaben.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-02', tittel: 'Lesebiblioteket', tekst: '128 lesetekster i tre nivåer, med illustrasjoner, opplesing og spørsmål.', lenke: 'verktoy/lesebiblioteket/', bilde: 'img/verktoy-lesebiblioteket.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-12-02', tittel: 'Kopirommet', tekst: 'Lag hefter, plakater og bildekort, fjern bakgrunnen på bilder og slå sammen PDF-er.', lenke: 'verktoy/kopirommet/', bilde: 'img/verktoy-kopirommet.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-11-26', tittel: 'Prøv en verden', tekst: 'Test læringsverdenene i et kvarter før du bestiller en til eleven din.', lenke: 'prov.html', bilde: 'img/deling/prov.jpg', hvor: 'Skreddersydd' },
  { dato: '2026-11-26', tittel: 'Lesetrim', tekst: 'Høyfrekvente ord på bokmål og nynorsk, ett ord om gangen på tavla.', lenke: 'verktoy/lesetrim/', bilde: 'img/verktoy-lesetrim.webp', hvor: 'Lærerverktøy' },
  { dato: '2026-11-26', tittel: 'Vaskemester', tekst: 'Gå rundt i 3D og gjør rent, fra hybel via leilighet til enebolig.', lenke: 'spill/vaskemester.html', bilde: 'img/spill-vaskemester.webp', hvor: 'Spillrommet' }
].filter(function (n) { return !n.jul || new Date().getMonth() === 11; }); // måned 11 er desember
