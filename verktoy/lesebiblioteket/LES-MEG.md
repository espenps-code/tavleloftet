# Lesebiblioteket – Tavleloftet

## Begynnertekster (start-01 – start-20)
20 korte tekster som følger bokstavinnlæringen (Lesesenterets eksempel på bokstavprogresjon:
i s o l e v a t b ø m å j r d u g n p y h f k æ, to nye bokstaver per trinn til og med trinn 10).
Trinn 11–20 bruker alle bokstavene og øver på ordstruktur: dobbel konsonant, konsonantforbindelser først og sist,
diftonger (ei, øy, au), ng/nk, kj-lyd, sj-lyd, stumme bokstaver og sammensatte ord.
- Hver tekst bruker bare bokstaver som er lært (sjekket med skriptet sjekk_begynner.py i Claude outputs).
- I de første ti tekstene står o bare for o-lyden (sol, Ole), ikke for å-lyden (opp, sov).
- Ikke-lydrette høyfrekvente ord (er, og, det, de, jeg, han, hun) er helord og markeres med gult.
- Hver begynnerbok har et eget forsidebilde (`bilder/<id>-forside.webp`) som viser figur og sted uten å røpe handlingen. Hovedbildet kommer først på siste oppslag, sammen med spørsmålene (for å unngå gjetting ut fra bildet).
- Opplest med Kristine i tempo 0,85.


100 lesetekster i tre nivåer (nivå 1 = 1.–2. trinn, nivå 2 = 3.–4., nivå 3 = 5.–7.), med 3–4 spørsmål per nivå,
1–2 illustrasjoner per tekst (Higgsfield, nano_banana_2) og opplesing av nivå 1 (ElevenLabs, Kristine, eleven_v4).

## Grunnstoffer og oppdagelser (stoff-01 – stoff-08, lagt ut 4.12.2026)
Åtte korte faktabøker om hvordan grunnstoffer ble oppdaget (fosfor, Ytterby, vanadium, thorium, helium, gallium, Curie, technetium).
**Bare ett nivå** (Espens valg 4.12.2026): den korte teksten på rundt 100 ord, merket 5.–7. trinn (`niva: 3`), med fire spørsmål.
Leseren skjuler nivåvelgeren når en bok bare har ett nivå (`ett` i `tegnLeser`, klassen `ettniva`). Det virker for alle bøker med ett nivå, ikke bare disse.
Samme historier som i Grunnstofflaben (`verktoy/grunnstofflaben/`), som åpner dem herfra med `?verden=grunnstofflaben&tekst=stoff-0X`.
Bildene er de samme Higgsfield-bildene som i Grunnstofflaben (16:9, ikke 4:3 som de andre). Kildene står under «For læreren».
**Opplesing med Terje** (`lyd/stoff-0X-3.mp3`, `lyd: [3]`), lagt ut 4.12.2026 for at Espen skal høre gjennom. Ikke lydsjekket ennå. Tittelen leses først. Stemmen er Terje, ikke Kristine som i resten av biblioteket. Klippene er 128 kbit/s (resten er 64). Kilde: `Claude outputs\grunnstofflaben-lyd` (manus.json, lesinn.py).
Lagt ut på Espens bestilling utenom planen med fem bøker i uka.
Tekstene og spørsmålene ligger i `Tavleloftet/Claude outputs/lesebibliotek/stoffboker.py`. Der ligger også en lett og en lang utgave av hver tekst, som ikke er i bruk.

## Filer
- `index.html` – biblioteket og leseren (alt i én fil, leser data fra `tekster.js`)
- `bilder/<id>-forside.webp` og `-forside-liten.webp` – forsidebilder til de 20 begynnerbøkene (Higgsfield, laget med hovedbildet som referanse)
- `tekster.js` – alle tekstene (window.LESETEKSTER). Riktig svar er alltid første alternativ i dataene (r:0); siden stokker rekkefølgen likt på alle maskiner.
- `bilder/<id>-<n>.webp` (1200 px) og `bilder/<id>-<n>-liten.webp` (480 px, til kortene)
- `lyd/<id>-<nivå>.mp3` – opplesing av alle tre nivåene (320 klipp). Tall og forkortelser er skrevet om til ord i manuset (tallord.py i Claude outputs).
- `lydsjekk.html` – lytteside for alle klippene (ikke lenket fra siden)
- `og-lesebiblioteket.jpg` – delingsbilde 1200×630 (kopier til `img/deling/lesebiblioteket.jpg`)
- `kort-lesebiblioteket.webp` – bilde til kortet på Lærerverktøy

## Bruk i læringsverdener
Lenke rett til én tekst, uten meny:
`/verktoy/lesebiblioteket/?tekst=dino-01&niva=1&enkel=1`
Legg til `&laas=1` for å skjule nivåvelgeren.

### Historiebibliotek i hver verden (fra 3.12.2026)
`/verktoy/lesebiblioteket/?verden=dinoparken&niva=1&laas=1` viser bare bøkene som hører til verdenen
(feltet `verden` i tekster.js), som bokhylle uten Tavleloftet-meny og uten begynnerbøkene.
Kjente verdens-ID-er og hvilke bøker de får: dinoparken / dinoparken2 / dinodalen (Dinoparken + Dinodalen),
lyslaget, sakuradalen, dyrehagen, galoppen (Galoppen gård), fotballverden, fiskeverden, klosseverden, grunnstofflaben (ikke en læringsverden, men Grunnstofflaben bruker samme hylle).
Ny verden: legg den til i `VERDENER` øverst i skriptet i index.html.
**Nye bøker kommer automatisk inn i riktig verden** når `verden` er satt riktig i tekster.js.
Verdenene åpner hylla med `js/tavleloftet-historier.js` (se nettsted/LES-MEG.md). Bare lesing, ingen mynter.
Opprykk (`verden=opprykk`) viser fotballbøkene. Der åpnes også én bok direkte (`TLHistorier.apne('fotball-07')`), og når spørsmålene er besvart, sender leseren `postMessage({tl:'bok-lest', tekst, tittel, niva, riktige, antall})` til verdenen (bare i verdensmodus). Opprykk gir mynter for det. Andre verdener bryr seg ikke om meldingen.
Lesenivået velges per elev på rapportsiden (lagres i `elever/<kode>/innst/lesenivaa`).

## Kildearbeidet
Faktatekstene bygger på Store norske leksikon og offisielle kilder (NASA, Norsk Polarinstitutt, Miljødirektoratet o.l.).
Noen opplysninger er sjekket ekstra mot nettkilder: Norges dinosaurfunn (Snorre/Plateosaurus), fotspor på Svalbard,
VM 2026 (Spania vant), Artemis II (april 2026), hestehold i 1949. Kildene står under «For læreren» på hver tekst.

## Lyd for nivå 2 og 3
Manuset og innlesingsskriptet ligger i `Tavleloftet/Claude outputs/lesebibliotek/` (manus-niva1.json, les_inn.py).
Samme metode kan brukes for nivå 2 og 3 – husk å oppdatere `lyd`-feltet i tekster.js.

## Bokutseendet (fra 29.11.2026)
Biblioteket vises som bøker på hyller (5 per hylle, 3 på nettbrett i høydeformat, 2 på mobil), og leseren er en oppslått bok.
- Teksten måles og fordeles jevnt på sider som passer skjermen. Avsnitt deles bare mellom hele setninger (begynnertekster mellom hele linjer).
- Vanlige bøker: bilde på side 1, så tekstsider, og spørsmålene på et eget oppslag til slutt uten tekst.
- Begynnerbøker: forsidebilde + øveord, teksten delt på to sider, og til slutt hovedbildet + spørsmålene.
- Skriftstørrelsen er låst per nivå og tilpasset iPad (A−/A+ er fjernet). På skjermer under 900 px bredde vises én side om gangen.
- Bla med knappene, piltastene eller ved å sveipe. Under opplesing blar boka selv; tidspunktet beregnes ut fra tekstmengden per side (ingen tidsmerker i lydfilene).
- Den gamle siden uten bokutseende ligger i `Tavleloftet/_backups/lesebiblioteket-gammel-20261129/`.

## Plan for nye bøker (avtalt 29.11.2026)
Fem nye bøker i uka, ikke flere. Tempoet styres av hvor mye Espen rekker å lese, høre og se gjennom – kvalitet foran mengde.
- **Oppstart:** når Espens gjennomgang av de 120 første er ferdig. Feil som går igjen der, rettes i oppskriften før neste pulje lages.
- **Uke 1–6: begynnerbøker.** Fem per uke, slik at hvert trinn i bokstavprogresjonen etter hvert får to–tre bøker. Start på trinn 1–5, der elevene har færrest bokstaver og trenger mest øving.
- **Deretter: verdenstemaene** som er tynne (hest, klosser, dyrehage, eller det gjennomgangen viser mangler).
- **Bestillinger går foran:** trenger en elev eller lærer tekster i et bestemt tema (Skreddersydd), byttes ukas pulje ut med det.
- **Hver pulje leveres komplett:** tekst, forsidebilde (begynnerbøker), hovedbilde og lyd, pluss en kort liste over hva som bør ses og høres gjennom.
- **Kostnad:** rundt 15 Higgsfield-kreditter per pulje på fem begynnerbøker (to bilder per bok), pluss ElevenLabs for lyden.


## Forkortelsen VM i opplesingen (20.12.2026)
Stemmen leste «VM» rart uansett skrivemåte (prøvd: VM, ve-emm, Ve Emm, veæmm, vé-ém, V-M, V. M. m.fl.). Espen valgte at stemmen sier ordet: der teksten har VM, sier manuset «verdensmesterskapet» eller «mesterskapet». Bare definisjonen «VM betyr verdensmesterskap» har «Ve-emm,». Gjelder fotball-02 (alle nivåer) og fotball-01 nivå 3. Gamle klipp: `_backup/2026-12-20-opprykk-laerer/bokklipp-foer-vm/`.
