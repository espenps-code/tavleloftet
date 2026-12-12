# Tavleloftet – nettstedet (testversjon)

Dette er selve nettsiden til Tavleloftet. Alt ligger i denne mappa, og ingenting hentes fra andre nettsteder
(skrifttypene ligger i `fonts/`, så ingen IP-adresser sendes til Google).

## Hva er hva
- `index.html` – forsiden
- «Nytt på loftet» på forsiden (lagt ut 4.12.2026): stripa rett under stedslinja viser de seks nyeste tingene. Lista ligger i `js/nyheter.js`. Ny ting ut = én ny linje øverst der (dato, tittel, én setning, lenke, ekte skjermbilde, hvilken del av loftet). Merket «Ny» står i sju dager. Stilen og skriptet som tegner kortene, står i `index.html`.
- `spill.html` – spillrommet (lenker til spillene i `spill/`)
- `spill/lyslenka.html` – Lyslenka (lagt ut 9.12.2026): julespill der eleven vrir ledningsbiter på et juletre til hver brikke og lyspære har strøm fra kontakten. Tre størrelser (17, 31 og 49 brikker), nytt tilfeldig tre hver gang, tidtaker og klikkteller. Tittelbilde (Higgsfield, nano_banana_2) og skrifter i `spill/lyslenka/`. Lagrer bare beste tid i nettleseren (`lyslenka-beste-5/7/9`), ingen Firebase og ingen elevdata. Samme fil ligger i Mykje Spill (`lyslenka.html`); forskjellen er `<head>` og lenka tilbake. Delebilde: `img/deling/lyslenka.jpg`. Kortbilde: `img/spill-lyslenka.webp`.
- `spill/nisseverkstedet.html` – Nisseverkstedet (lagt ut 6.12.2026): julespill på samme motor som Kafeen og Pizzabutikken i Mykje Spill. Ønskemaskinen skriver ut ønskelapper, eleven lager gaven på benken, pakker den inn (papir + sløyfe) og legger den i sekken; full sekk gir sledetur og bonus. Nissegrøt, gull-ønskelapper, reinsdyr, 20 mål og «julaften» (ny runde med bonuser). Bilder og ikoner (Higgsfield, nano_banana_2) i `spill/nisseverkstedet/`. Lagrer i nettleseren (`nisseverkstedet_v1`). «Venner» (opptil 3 på samme verksted) bruker Tavleloftets Firebase via `js/tavleloftet-firebase.js`, stien `nisseverkstedet/<romkode>` (regel i `database-regler.json`, publisert 6.12.2026). Kilden er `Skole\Mykje Spill\nisseverkstedet.html`; Tavleloftet-utgaven er lik bortsett fra `<head>`, bunnlenka og Firebase-oppsettet. Delebilde: `img/deling/nisseverkstedet.jpg`. Kortbilde: `img/spill-nisseverkstedet.webp`.
- `spill/vaskemester.html` – Vaskemester (26.11.2026): renholdsspill i 3D førsteperson, hybel → leilighet → enebolig. Kopi fra Mykje Spill (hadde ingen Mykje-referanser). Lyd (Bobla) i `spill/vaskemester/lyd/`, skrifter (Atkinson Hyperlegible, Baloo 2) i `spill/vaskemester/fonts/`. Lagrer i nettleseren (`vaskemester-v1`), ingen Firebase.
- `spill/sjakkloftet.html` – Sjakkloftet (24.11.2026): sjakk mot bot, mot en medelev, sjakknøtter (fra Lichess sin åpne base, CC0), minispill, springerløype og elevdelen av turnering.
  Kopi av Mykje Sjakk fra Mykje Spill uten Mykje-referanser. Bruker Tavleloftets Firebase (stiene `sjakk`, `sjakknokkel`, `sjakkkode`, `sjakkserie`) og anonym pålogging.
  Maskoten Sprett (åtte uttrykk, laget i Higgsfield 24.11.2026) ligger i `spill/sjakkloftet/`. Øvelser: Matt-skolen, Slå alle bøndene, Trygg rute, Rutejakt, og Fischer-sjakk.
- `spill/sjakkloftet-turnering.html` – lærersiden som styrer turneringer (kallenavn med koder, Monrad, klokker, sammenlagt). Ikke lenket fra spillrommet. Må stå åpen mens turneringen går.
- `skreddersydd.html` – skreddersydde verdener (lenker til elevinnloggingen og rapporten; bestillingsskjemaet er ikke laget ennå)
- `prov.html` – «Prøv en verden» (lagt ut 26.11.2026): prøvekort for Dinoparken, Dinodalen, Lyslaget og Sakuradalen,
  pluss fotball- og fiskeverdenen som «kan bygges for din elev» (ingen prøve, bare bilde). Lenket fra `skreddersydd.html`. Delebilde: `img/deling/prov.jpg`.
  Kortene åpner verdenen med `?prove=1`. Da går verdenen i PRØVEMODUS (styres øverst i `js/tavleloftet-elev.js`):
  ingen kode og ingen sky. Framgangen ligger bare i fanen (sessionStorage, nøkler som starter med `prove~`), så den er borte når fanen lukkes
  og blandes aldri med en ekte elev på samme enhet. Prøven varer 15 minutter (`PROVE_MIN`). Da kommer sluttskjermen «Prøven er slutt» med bestilling,
  og det som er gjort slettes. Dette er for at ingen skal bruke prøven som gratis opplegg for en elev. Går man inn på nytt fra `prov.html`, starter den forfra.
  Ingen åpningstid, ekstra startkapital (`PROVE_START` i samme fil: 100 mynter i dinoverdenene, 70 skruer i Lyslaget, 60 mynter i Sakuradalen)
  og et lite bånd med «Bestill en slik verden» og «Avslutt». Båndet står nederst i Lyslaget (`PROVE_NEDE`), øverst ellers.
  Prøven avsluttes også når man trykker «Avslutt» eller åpner en innloggingsside (`elev/` eller `logginn.html`).
  Hver verden har én linje som legger til startkapitalen: `+(window.TL&&TL.proveStart||0)` (i dinoverdenene også i `oppgaver.js`).
  Den linja finnes ikke i de frittstående kildene (`Skole\Dinodalen`, `Skole\Robotmatte`, `maler/monsterverden`). Den gjør ingenting der, men ta den med ved kopiering hit.
  Voksenmenyen i prøven: åpnes uten kode i Lyslaget og Sakuradalen, med 1234 i dinoverdenene.
  Ny verden i prøven: legg den i `PROVE_START` og lag et kort i `prov.html`.
  «Se en eksempelrapport» går til `rapport.html?demo` (oppdiktede tall).
- `elev/` – felles elevinnlogging: eleven skriver koden og sendes til riktig verden (`dinoparken/`, `lyslaget/`)
- `lyslaget/basen.html` – Lyslaget-basen: 3D-verdenen der eleven tjener skruer og bygger ut basen (lagt ut 24.11.2026). Eleven kommer hit etter
  innlogging (`elev/` og `lyslaget/logginn.html` sender til `basen.html`). Den gamle forsiden ligger fortsatt på `lyslaget/index.html`.
  Verden-ID er fortsatt `lyslaget`. Lagring: `lysbase-spill` og `lysbase-jegser-v1` (prefikset `lysbase-` står i `js/tavleloftet-elev.js`).
  Oppgavene i verdenen ligger i `lyslaget/basen-oppgaver.js`: Vennekroken (sosiale ferdigheter med roboten Bit, tre nivåer) og
  «Jeg ser» (fem setninger til et myldrebilde, en voksen holder «Godkjenn» inne). Bilder og lyd: `lyslaget/basen/`. Ikonene i menyene (laget i Higgsfield 24.11.2026, gjennomsiktig bakgrunn) ligger i `lyslaget/basen/ikon/`; originalene og klippeskriptet ligger i `Skole\Robotmatte\basen\ikon\original`. Mangler et ikon, vises emoji-tegnet i stedet.
  Hør gjennom klippene på `lyslaget/lydsjekk-basen.html`. Kilden er `Skole\Robotmatte` (frittstående utgave uten innlogging). Se `maler/lyslagetverden/LES-MEG.md`.
- Lyslaget-basen, 29.11.2026 (lagt ut 29.11.2026): **Bits dronereir** er bygd på en av «Kommer»-tomtene, og **Brum, Sky og Spor har fått egne utrykninger**.
  - Bits dronereir = hverdagstrening (ADL). Fire stasjoner: Vaskerommet (vaske hendene), Garderoben (kle på seg + klær som passer), Lekeplassen (invitere til lek + be om hjelp)
    og Lurekroken (hverdagsproblemer). Tre nivåer per tema, neste nivå åpner med 8 riktige av de 10 siste. Koden ligger i `lyslaget/basen-oppgaver.js` (blokka «HVERDAGSTRENING»).
    Oppgaver, påkledningsfigur, klær og lydklipp er de samme som i Sakuradalen (stemmen Kristine, ikke Terje). Filene ligger i `lyslaget/basen/adl/` (kle, ting, lyd).
    Blokka lages på nytt fra `sakuradalen/oppgaver.js` med `Claude outputs\lyslaget-adl\bygg.js` (se toppen av fila). Mål i rapporten: `adl-<tema>-<nivå>` i `js/maal-lyslaget.js`.
  - Utrykning: `lyslaget/utrykning.html` er Pil som før. `utrykning.html?robot=brum` (sky, spor) er de nye heltene. Tre historier hver, og eget fag i stedet for vanlig matte:
    Brum måling og former, Sky tabeller og tall, Spor penger. Lesing og skriving er med som før. Alt står i `utrykning.html` (HELTER, SCENER, FAG, fagHtml, fagLogikk).
    Stasjonene i basen: Alarmklokka (Brum), Vakttårnet (Sky) og Ekstratoget (Spor). Lagring: `ru-brum-frem-…`, `ru-sky-frem-…`, `ru-spor-frem-…` (Pil har fortsatt `ru-frem-…`).
    Bilder (Higgsfield, nano_banana_2): `media/<helt>/1–6.jpg`, `media/alarm/<id>.jpg`, `media/slutt/<id>.jpg`. Video (Seedance 2.5): `media/<helt>-rykker-ut.mp4`.
    Lyd: 72 nye klipp med Terje i `lyd/u/`. Hør gjennom på `lyslaget/lydsjekk-utrykning.html`. Klipplista og innlesingsskriptet ligger i `Claude outputs\lyslaget-utrykning\`.
    Mål i rapporten: `u-maaling-…`, `u-tabell-…`, `u-penger-…` (egen gruppe som bare vises når eleven har jobbet der).
  - Nye ikoner i `lyslaget/basen/ikon/`: alarm, bit, vask, gard, lekepl, lurt. Originalene ligger i `Skole\Robotmatte\basen\ikon\original`.
  - Kilden `Skole\Robotmatte` har fått de samme endringene. Sikkerhetskopier fra før: `_backups\lyslaget-foer-adl-utrykning-20261129` og `_backups\robotmatte-foer-adl-utrykning-20261129`.
- «Jeg ser» (Lyslaget-basen og Dinodalen, 26.11.2026): en setning får hake først når den slutter med punktum (! og ? godtas også). Mangler tegnet, kommer tipset
  «Husk punktum» når eleven går ut av feltet eller trykker «Ferdig», og feltet blir oransje. Endret i `lyslaget/basen-oppgaver.js` og `dinodalen/oppgaver.js`.
  Tipset leses opp med klippet `js-punktum.mp3` («Husk å sette punktum til slutt.», Terje, lest inn 26.11.2026): `lyslaget/basen/lyd/` og `dinodalen/lyd/dino/`.
  De frittstående kildene (`Skole\\Robotmatte`, `Skole\\Dinodalen`) har samme endring og samme klipp.
- Pengeoppgavene i Dinodalen og Dinoparken (26.11.2026): betaler eleven riktig beløp med flere mynter enn nødvendig, kommer tipset «Visste du at det går med færre mynter?»
  med klippet `lyd/dino/faerre-tips.mp3`. Eleven får full uttelling likevel. Hentet fra kilden `Skole\\Dinodalen`. `dinoparken2/` har ikke fått det.
- `dinoparken2/` – Dinoparken med oppgavepakker (egne oppgaver per elev). Første pakke: lyder, venner og klosser. Se `dinoparken2/LES-MEG.md`
- `dinodalen/` – Dinodalen: Dinoparken i ny drakt (elvedal, seks andre dinoer, samme oppgaver). Verden-ID `dinodalen`, lagring `dinodalen-…`. Kilden til kart og dinoer: `Skole\Dinodalen` (frittstående utgave uten innlogging)
- `sakuradalen/` – Sakuradalen (lagt ut 25.11.2026): monsterverdenen der eleven fanger monstre i bokser, trener dem i dojoen og dyster i arenaen.
  Verden-ID `sakuradalen`, lagring `sakuradalen-spill` og `sakuradalen-framgang-v1`. Ulenket fra forsiden, eleven kommer inn med elevkode via `elev/`.
  `index.html` er hele verdenen, `oppgaver.js` er oppgavepakke 1 (tallinje, klokka, måling, kalkulator, engelsk og hverdagsferdigheter).
  `lyd/` har 643 norske klipp (Kristine) og 77 engelske (Alice), `lyd/klipp.js` er lista. `bilder/` har monstre, klær og ikoner (Higgsfield).
  Målfil: `js/maal-sakuradalen.js` (ett mål per tema og vanskegrad). Kilden er `Tavleloftet\maler\monsterverden` (frittstående utgave uten innlogging).
  De to utgavene er like bortsett fra linjene øverst i `<head>`. Se `maler/monsterverden/LES-MEG.md`.
- `js/tavleloftet-apningstid.js` – åpningstid for alle verdenene (30 min per dag som standard). Styres fra `rapport.html`. Se toppen av fila
- `admin.html` – bare for Espen (het `voksen.html` til 21.11.2026): lager elevkode og voksenkode, og skriver ut innloggingslapp
- `voksen.html` – sender videre til `rapport.html`. «Voksensiden» er nå det kjøperen ser: rapporten, som åpnes med voksenkoden eller fra hengelåsmenyen i verdenen («Se rapporten»)
- `rapport.html` – framgangsrapporten kjøperen åpner med voksenkoden (se `maler/laererrapport/LES-MEG.md`)
- `kroniken/` – Krøniken, KRLE-verktøyet. Mappa er en kopi av `innhold/`, `portal/` og `religionsprove/` fra
  `Tavleloftet\Krøniken` i Dropbox (uten LES-MEG-filene). Kilden er Dropbox-mappa: endringer gjøres der og kopieres hit.
  `kroniken/index.html` sender videre til `kroniken/portal/index.html`. Elevboka: `kroniken/innhold/bok.html`.
  Krøniken bruker Firebase-prosjektet krle-sim og henter Firebase og skrifttyper (portal og prøveportal) fra Google.
- `utskrift.html` – «Til utskrift» (24.11.2026): lenkekort til utskriftsverktøyene på Myntland (Utskriftsmateriell, Oppgavegenerator, Leksegenerator, Regneverkstedet, Ordverkstedet). Kortene er kopier – de står også på `verktoy.html`. Delebilde: `img/deling/utskrift.jpg`
- `verktoy.html` – lærerverktøy-siden (kort med lenke til hvert verktøy i `verktoy/`)
- `verktoy/stasjonstavla/` – Stasjonstavla. Kopi av `stasjoner.html` fra Myntland (24.11.2026), med fagikoner og musikk. Myntland-versjonen ligger fortsatt der.
- `verktoy/spelling-express/` – Spelling Express (elevside, lærerside, veiledning). Kopi fra Myntland (24.11.2026). Bruker fortsatt Firebase-prosjektet spelling-express, så lister laget på Myntland virker her også. PDF-veiledningen nevner fortsatt myntland.no.
- `verktoy/fotostudio/` – Fotostudio. Kopi fra Mykje Ting (24.11.2026), uten Mykje-referanser. «Tilbake» går til `verktoy.html`.
- `verktoy/grunnstofflaben/` – Grunnstofflaben (lagt ut 4.12.2026): simulator for periodesystemet. Eleven drar grunnstoffer inn i et kammer, vrir på temperatur og trykk og bruker vann, fyrstikk og strøm. Alle 118 grunnstoffene, 35 oppdrag i sju temaer, bibliotek, åtte historier om oppdagelser (med kilder og Higgsfield-bilder i `bilder/`), sju forsøk til klasserommet med rapportmal, ordliste, gjettelek og en lærerdel nederst (LK20, NAT01-05). `index.html` er hele verktøyet, `grunnstoffer.js` er alle data og tekster (smelte- og kokepunkt fra Periodic-Table-JSON, salter kontrollert mot Engineering ToolBox 4.12.2026). Ingen innlogging og ingen data sendes noe sted; oppdagelsene huskes i nettleseren (`grunnstofflaben-v1`). Bruker Fredoka og Atkinson fra `fonts/` og IBM Plex Mono fra `verktoy/grunnstofflaben/fonts/`. Delebilde: `img/deling/grunnstofflaben.jpg`. Kortbilde: `img/verktoy-grunnstofflaben.webp`. Historiene åpnes som bøker fra Lesebiblioteket (`stoff-01`–`stoff-08`, ett nivå og fire spørsmål) i et lag oppå laben; koblingen står nederst i skriptet (`BOK`, `apneBok`). Opplesing bruker nettleserens egen stemme. Åtte historier er lest inn med Terje (`Claude outputs\grunnstofflaben-lyd`), men klippene er IKKE lagt ut: de venter på lydsjekk. Ikke kildesjekket ennå: strålingsnivåene i geigertelleren og forsøkene med saltkrystaller og kobbermynter.
- `verktoy/lesetrim/` – Lesetrim (26.11.2026): høyfrekvente ord på bokmål/nynorsk (eller egen liste), ett ord om gangen. Lesemonstrene (åtte, fra `Myntland\lesemonster`, bakgrunnen fjernet) ligger i `bilder/`. De heter det samme som i Myntland (2.12.2026, fra `Myntland\karakterkatalog.md`): m1 Tang, m2 Rosa, m3 Måne, m4 Drage, m5 Bølge, m6 Skog, m7 Rust, m8 Glød. De faste høyfrekvente ordene står øverst i skriptet i `index.html`; ekstra ord og engelsk ligger i `lister-ekstra.js`, temalistene (alfabet, telle, dyr, navn, nonord osv.) i `lister-tema.js`. «Egen tekst» viser en innlimt tekst ord for ord i rekkefølge. Startknapp med nedtelling på leseskjermen, ingen snakkebobler. Ingen opplesing (tatt bort med vilje). Ingen data sendes noe sted; valgene huskes i nettleseren. Bruker Andika fra `fonts/`. Delebilde: `img/deling/lesetrim.jpg`
- `verktoy/kroppsoving/` – vurdering i kroppsøving (ulenket, venter på innlogging)
- `verktoy/oppstilling/` – Oppstilling med klosser (lagt ut ulenket 7.12.2026 for testing, lenket 8.12.2026: kort øverst i `verktoy.html` med kortbilde `img/verktoy-oppstilling.webp`, linje i `js/nyheter.js` og i `sitemap.xml`; reel i `Sosiale medier\Reels\ferdig\oppstilling-reel.mp4`. Sikkerhetskopi fra før: `_backups\foer-oppstilling-lenke-20261208`). `index.html` er landingssiden, `oppstilling.html` er selve verktøyet (bygget fra `Skole\Oppstilling med klosser\kildekode\app.html` med `bygg.py`; Tavleloftet-utgaven har i tillegg ikoner og Cloudflare-beacon i `<head>`). Pluss, minus, gange og deling med klosser, sifferlesing på iPad, demoer og opplesing (Kristine): `audio/` = demoklipp, `lyd/` = hjelpetekstklipp (filnavn = hash av teksten). Ingen data sendes noe sted; valg huskes i nettleseren. Delebilde: `img/deling/oppstilling.jpg`. Eget hjemskjermikon: `ikon-180.png` (iPad), `ikon-192/512.png` + `manifest.webmanifest` (starter rett i verktøyet, fullskjerm). Ikonkilde: `Skole\Oppstilling med klosser\ikon\ikon.svg`. NB: icon-/manifest-taggene legges inn i Tavleloftet-utgaven av oppstilling.html (ikke i kildekoden).
- `verktoy/oppstilling-desimal/` – Oppstilling med desimaltall (laget 11.12.2026, ULENKET – til testing): pluss, minus, gange og deling med desimaltall. Pluss/minus: Tideler, Hundredeler, Ulikt antall desimaler, Skriv selv, og fire demoer. Gange (lagt til 11.12.2026, uten demoer): Tideler · helt tall og Hundredeler · helt tall (bygger på «Gange stilt opp», grupper med ruter), Tidel · tidel (ny modell: fargelegg i hundreruta, koden heter DT), Desimaltall · desimaltall (arealmodellen; regnes som hele tall; til slutt viser buer desimalene i stykket, og eleven trykker selv der kommaet skal stå i svaret – lagt til 12.12.2026). Samme kommastrategi gjelder alle gangenivåene (felles kode: kStart/kTap/kHint): kommaet og plassmerkene er grå under utregningen, stykket regnes som hele tall, eleven setter kommaet i svaret ved å telle desimaler, og etter en kort pause forsvinner buene og dobbeltstreken trekkes. I Tidel · tidel fyller eleven deretter på med 0 (0,06 og 0 foran kommaet). Deling (lagt til 12.12.2026; bare metoden «Flytt ned»): Desimaltall : helt tall, Svar mindre enn 1, Hele tall som ikke går opp (fyller på med 0 bak kommaet) og Dele på desimaltall (eleven trykker «Gang begge tallene med 10», så regnes det som hele tall). Samme kommastrategi som i gange: regnes som om kommaet ikke var der, kommaet settes til slutt ved å telle desimaler. Matta bruker rutemodellen (grupper som soner). Demoer for gange og deling (lagt til 12.12.2026): én per nivå, gd1–gd4 og dd1–dd4 (2,3 · 4, 1,25 · 3, 0,2 · 0,3, 3,9 · 1,2, 7,2 : 3, 2,4 : 4, 7 : 4, 8,4 : 0,4). Tekst og manus står i DEMO2 i byggeskriptet. Alle 84 demoklippene (`audio/`) og 63 hjelpeklipp for deling (`lyd/`) er lest inn med Kristine 12.12.2026 (ikke lyttet gjennom ennå). Grensen på ElevenLabs-nøkkelen «Krøniken-innlesing» ble samtidig hevet fra 300 000 til 363 000 per periode. `index.html` er landingssiden, `desimal.html` er verktøyet. Verktøyet bygges fra `verktoy/oppstilling/oppstilling.html` med `Verktøy\Oppstilling med desimaltall\bygg-desimal.py` (navngitte bytter som stopper hvis originalen har endret seg; kjør på nytt når originalen oppdateres). Tallene regnes som hele tideler/hundredeler, kommaet står fast i rutenettet, rutemodell på matta (endret 11.12.2026 etter ønske): en hel = en fylt rute, tideler = striper i en rute delt i 10, hundredeler = småruter i en hundrerute, tier = kloss merket 10. Lyd (lest inn 11.12.2026, Kristine, eleven_v4, 162 klipp, ca. 10 150 tegn): `audio/` = 55 demoklipp, `lyd/` = 107 nye hjelpetekstklipp (filnavn = hash av teksten); klipp som fantes fra før hentes fra `../oppstilling/lyd/`. Klipplista med manus ligger i `Verktøy\Oppstilling med desimaltall\klipp.json`, innlesing kjøres med `les-inn.py` (arbeidsmappe `innlesing\`), og `lydsjekk.py` lager lyttesiden `lydsjekk.html`. Byggeskriptet leser `lyd/`-mappa og legger hashene inn i `desimal.html`, så bygg på nytt etter ny innlesing. Runde 2 (12.12.2026): 85 nye hjelpeklipp for gangenivåene (ca. 4 600 tegn), så `lyd/` har 192 klipp; i `klipp.json` er de merket «gange 12.12.2026» og står nederst i hjelpelista på lyttesiden. Gange har fortsatt ingen demoer. Klippene er ikke lyttet gjennom ennå. Delebilde: `img/deling/oppstilling-desimal.jpg`. Eget ikon (originalikonet med komma). Ikke lagt i `verktoy.html`, `js/nyheter.js` eller `sitemap.xml` ennå.
- `personvern.html` – midlertidig side til foretaket er registrert
- `css/tavleloftet.css` – utseendet (farger, skrift, knapper) for alle sidene
- `js/tavleloftet.js` – karusellen og den lille bevegelsen i toppbildet
- `img/` – bilder, `fonts/` – skrifttyper (OFL-lisens, se LISENS-skrifttyper.txt)

## Se siden på egen maskin
Dobbeltklikk `index.html`, så åpnes den i nettleseren.

## Før den legges ut ordentlig
- Fjern den gule «Testversjon»-stripa øverst på hver side
- Bytt «Kontakt: [kommer]» med e-postadresse
- Legg inn personvernerklæringen når ENK-en er registrert
- Bestillingsskjemaet («Fortell om eleven») må lages
- Menyen og bunnteksten er like på index, spill, skreddersydd og personvern – endres de ett sted, må de endres på alle fire

## Historiebibliotek i verdenene (3.12.2026)
- `js/tavleloftet-historier.js` legges i `<head>` etter åpningstid-skriptet. Verdenen lager en egen knapp i sin meny som kaller `TLHistorier.apne()`.
- Da åpnes Lesebiblioteket i fullskjerm oppå verdenen med bare verdenens bøker (`?verden=<id>`), og en «Tilbake til …»-knapp øverst til høyre.
- Bare lesing: ingen mynter, ingenting sendes til skyen. Stenger åpningstiden, lukkes boka også.
- Lesenivå: velges per elev på rapportsiden (kortet «Lesenivå i historiebøkene»), lagres i `elever/<kode>/innst/lesenivaa` (1–3, standard 1). Eleven ser ikke nivåvelgeren. I «Prøv en verden» kan den som titter velge selv.
- Knapp «Historiebøker» lagt inn i: Dinoparken, Dinoparken 2, Dinodalen (venstremenyen), Lyslaget-basen og Sakuradalen («Bøker» øverst til høyre), Dyrehagen (nederst, ved Dyrebiblioteket – bare lokalt, Dyrehagen er ikke lagt ut ennå).
- Galoppen gård og malene for fotball, fiske og klosser: bøkene finnes, legg inn skriptet og en knapp når verdenen tas i bruk.
- Krever regelen `lesenivaa` under `elever/$kode/innst` i database-regler.json (publiseres i Firebase-konsollen).


## Stier: dagsgrense, «neste sti» og dagens oppdrag (9.12.2026)
Felles for alle læringsverdenene: `js/tavleloftet-stier.js` (legges etter målfila og `tavleloftet-framgang.js`).
- **Dagsgrense per mål:** 50 oppgaver om dagen før målet er nådd, 15 etter (vedlikehold). Når grensen er nådd, «hviler» målet til i morgen, og eleven får et kort med forslag til noe annet (uløst punkt i oppdraget → mål i gang → nytt emne). En runde som er i gang får bli ferdig. Godkjennes-av-voksen-oppgaver («Jeg ser», «Si lyden») og fangst/dyst i Sakuradalen, Utrykning og Spors klokkekurs har ingen grense.
- **Dagens oppdrag:** tre konkrete punkter (emne + nivå, 1 runde/5 oppgaver). Emnene går på rundgang med stokket rekkefølge (seed = elevkode + øvingsdag nr.), så alle emner brukes før noe gjentas. Emner der alle mål er nådd, kommer bare med når det ikke finnes nok andre. Fast bonus (≈ 5 oppgaver) i verdenens valuta – ingen kister/tilfeldighet. Oppdraget lagres i framgangsloggen (`st`) og følger elevkoden.
- **Telling:** framgangsloggen lagrer nå per mål `dd`/`dn` (oppgaver i dag) og `en` (oppgaver etter nådd mål – telles fra 9.12.2026). Rapporten viser «⚠️ Mye øving på mål som allerede er nådd» fra 30 oppgaver.
- **Innstillinger:** rapportsiden (kortet «Dagsgrense per mål») og voksenmenyen i dinoparkene. Lagres i `elever/<kode>/innst/grenseFoer` og `grenseEtter` (0 = ingen grense) – krever reglene i `database-regler.json`.
- **Per verden** står oppsettet i målfila under `stier` (bonus, valuta, hvilke grupper som er med, hvordan ▶ starter en stasjon). Verdenskoden har én sperre (`TLStier.kanStarte(maalId)`) før en runde/oppgave og `TLStier.koble({ gi })` der bonusen deles ut.
- Sikkerhetskopi av alt før endringen: `_backups/stier-20261209`.
