# Opprykk – skreddersydd fotballverden (17. desember 2026)

Laget fra malen `maler/fotballverden` for én elev: rettskriving (stor/liten forbokstav),
pluss og minus opp til 1000 med tierovergang og låning, gangetabellen og matteord
(tilsammen, det dobbelte, halvparten). Eleven strever med å skrive for hånd og trenger
støtte og motivasjon. Det skal vare fra januar til sommeren.

## Filene
- `index.html` – verdenen (regler, sider og 3D). Balansen står øverst.
- `sifferleser.js` – kjenner igjen håndskrevne siffer (fra Oppstilling med klosser).
- `oppgaver.js` – alle oppgavene, nivåene og treningsøkta. Forklaring øverst i fila.
- `logginn.html` – innlogging med elevkode.
- `bilder/jegser-01..20.jpg` – tjue fotball-myldrebilder til Fotoveggen (Higgsfield, nano_banana_2: 1–12 17.12.2026, 13–20 20.12.2026). Merker ved 1, 5, 10 og 20 godkjente bilder.
  Ordlista til hvert bilde står i `BILDER` i oppgaver.js. Nye bilder: legg til en linje der.
- `../js/maal-opprykk.js` – målene til lærerrapporten.

## Slik virker det
- **Seks stasjoner:** 🥅 Skuddbanen (Oppstilling med klosser, 2 og 3 sifre), 👟 Pasningsfirkanten
  (hoderegning), 🧤 Keeperhjørnet (gangetabellen), 🚧 Kjeglebanen (matteord), 📋 Taktikktavla
  (stor og liten bokstav), 📸 Fotoveggen («Jeg ser», voksen godkjenner).
- **Variasjon:** før hver kamp velger treneren tre stasjoner: alltid én norsk og to ulike matte.
  Den som har ventet lengst kommer først. Bare økta gjør laget kampklart. Annen trening gir mynter.
- **Nivå:** 8 riktige av de 10 siste på første forsøk gir neste nivå, et merke og en bedre kaptein
  (kapteinen er eleven selv). Skuddbanen: 4 av 5 uten feil, eller 8 stykker. 25 % repetisjon.
  Til sammen 8 + 9 + 28 + 6 + 6 nivåer.
- **Balanse:** en bot som spiller optimalt når toppligaen (liga 8) etter 420–510 oppgaver.
  En elev bruker lenger tid. Med 8–10 oppgaver om dagen, 3–4 dager i uka, blir det mai–juni.
- **Voksenmeny:** tannhjulet, hold inne. Viser nå bare at innstillingene ligger på lærersiden (rapport.html), og «Nullstill».

## Kartet (17.12.2026, kveld)
Øya har ujevn kyst med klipper (`kyst(a)` i 3D-delen av index.html), fjell (`fjell()`: ujevn kjegle med gress, stein og snø etter høyden) og foss ned i et
fiskevann med ender, fyrtårn ytterst på et nes, havn med brygge, sjøbod og båter, fire småøyer,
to seilbåter og måker. Det som beveger seg ligger i `KLOKKE` og står stille ved «redusert bevegelse».
Trær og pynt strøs bare innenfor kysten og utenfor `FRITT`-sonene. Kopi fra før: `_backup/2026-12-17-opprykk/opprykk-index-foer-kart.html`.

## Tekstur og båter (19.12.2026)
- Gresset og veiene har tekstur: `tekstur('gress'|'grus')` tegner et lyst mønster på et lerret som
  materialfargen farger. Bruker Math.random, så det faste frøet for kartet (trær osv.) ikke flytter seg.
  Veibåndene har uv langs veien, så grusen følger svingene.
- Brygga er 19 lang, og båtene ligger ved 12,5 og 16,5, utenfor sandgrunnen (som går 7,5 ut fra kysten).
- Seilbåtene ute på havet peker baugen dit de seiler.
- Kampen: lagene bytter side i pausen (`K.vend`, `retning(s)`). Spillerne jogger over til den nye
  banehalvdelen, og angrep, skudd og dødballer går mot det andre målet i andre omgang.

## Stemmen i kampen (19.12.2026)
- Når et klipp blir avbrutt av et nytt, leser ikke PC-stemmen det avbrutte lenger (`siNr` i `si()`).
  Før skjedde det ved «Spol fram», og da kom «Riktig! Et kjempeskudd, men keeperen reddet.» med PC-stemme.
- Kampklokka venter til kommentatoren har snakket ferdig (`OPPG.snakker()`).
- «keeper» ble feil også som «kiper». Kommentarene sier nå «målvakten» (KOM i index.html).
- Stum t: «svaret» og «skuddet» skrives «svare» og «skudde» i manuset (lydliste.js). 237 klipp lest inn på nytt.
- «Kampen er slutt» og «Pause!» leses ferdig før neste kommentar (`etterTale` i visKamp).

## Egne ikoner (19.12.2026)
- `ikoner/*.webp` (128 px, gjennomsiktig): 22 ikoner laget i Higgsfield (nano_banana_2, ca. 35 kreditter),
  i samme low-poly-stil som kartet. `IK('navn')` (øverst i oppgaver.js) gir en `<img class="ikon">`.
- Brukes for områdene, stasjonene, mynter, treningspoeng, kampklar, lås, pokal, merker m.m.
  Tellebilder i oppgavene (⚽, 👕) er fortsatt emoji med vilje. ⚙️, 🔊, ⏩ og ✕ er også emoji.
- Minus i Skuddbanen: verktøyet tar bare imot trykk på klossene etter at treneren har startet «ta bort»-steget.
  `trykkBort()` i oppgaver.js starter steget ved første trykk på riktig kolonne, teller trykk mens treneren
  snakker, og sier fra hvis det ikke er nok (veksle) eller eleven trykker i feil kolonne. Verktøyet selv er uendret.
- Fotballene på klossene i Skuddbanen er `ikoner/fotball.webp` (Higgsfield, sett rett forfra så den er
  tydelig også veldig liten). klosser-fotball.css peker på den med full sti: `/opprykk/ikoner/fotball.webp`.
- Råbilder, prompter (`liste.json`) og `frilegg.py` (fjerner hvit bakgrunn) ligger i
  `_backup/2026-12-17-opprykk/ikoner-raa/`. Nye ikoner: bruk ball.png og stadion.png som stilreferanse.

## Kampen spilles på stadion (17.12.2026, sen kveld)
- «Spill kamp» spiller kampen ut på 3D-stadion: klokke 0–90, resultattavle, kommentarer lest av
  Kristine (`KOM` i index.html, klipp `lyd/kamp-*.mp3`), og «Spol fram».
- 2–3 sjanser per kamp (frispark, straffe, corner, alene med keeperen): eleven løser et stykke fra
  gangetabellen (keeper) eller hoderegningen (pasning) på sitt nivå. Riktig svar gir mål i 3 av 4
  tilfeller. To forsøk, ingen tidsfrist, feil gir bare «utenfor».
- Grunnmålene trekkes litt lavere enn før (−0,6 i snitt) fordi sjansene legger til mål.
- `startKamp()` lagrer kampen i `S.kamp`; lukkes siden midt i kampen, føres den ved neste åpning.
- Kopi fra før: `_backup/.../opprykk-index-foer-kamp.html` og `oppgaver-foer-kamp.js`.
- 19.12: Ingen selvmål lenger. I angrep fører en spiller fra laget som angriper ballen fram og skyter;
  forsvarerne holder minst 1,8 unna (`K.angriper`, `K.flyr` i `kampSteg`). «Redning» og «frispark»
  ble lest svorsk og er skrevet om: «Keeperen fanget ballen!» og «Nå får vi frispark! …».

## Kjeglebanen med stemme og nye veier (17.12.2026, kveld)
- Kjeglebanen trekker fra faste varianter: KJ_VAR = 12 per nivå og matteord (tall, navn og ting
  trekkes med et fast frø i `kjegler()`). Alle 362 er lest inn (`lyd/kj-*.mp3`). Endres tekstene
  eller KJ_VAR, må `lydliste.js` kjøres og klippene leses inn på nytt.
- Kartet: svingete veier (CatmullRom-bånd) fra stadion til hvert bygg, en ringvei mellom byggene og
  stier til vannet, fyret og havna. `bue()` finner en bue som ikke går gjennom vann, fjell eller bygg.
  Trær holder seg unna veiene via `VEIPKT`. Kopi fra før: `_backup/.../opprykk-index-foer-veier.html`.

## Fotballdrakt på klossene (17.12.2026, kveld)
`klosser-fotball.css` legges inn i klosseverktøyet av oppgaver.js når Skuddbanen åpnes: gressbane med
kritstreker, enere som baller, tiere som ballrekker, hundrere som ballnett, treneren i hjelpeboksen og
resultattavle for stykket. `fotballOrd()` bytter noen ord (Banen, Treneren viser neste steg).
Verktøyet selv (verktoy/oppstilling) er ikke endret. Designforslaget ligger på claude.ai-lerretet
«Klosseoppgaver med fotballpreg». Minnetallet beholder verktøyets grønne farge, fordi hjelpetekstene
sier «den grønne ruta».

## Opplesing med Kristine (17.12.2026, kveld)
817 klipp i `lyd/`, lest inn med ElevenLabs (Kristine, eleven_v4, language_code no), alle som hele
setninger med tall skrevet som ord. `lyd/lyd.json` kobler teksten (nøkkel fra `nokkel()` i oppgaver.js)
til fila. Tekster uten klipp (regnefortellinger i Kjeglebanen, hjelpetekster med tall, de store
hoderegningsnivåene) leses med talesyntesen på enheten. `lyd-manus.json` er klipplista med manus,
og `lydsjekk.html` er lyttesiden. Skriptene `lydliste.js` (lager lista) og `innles.py` (leser inn)
ligger i `_backup/2026-12-17-opprykk/`. «Nytt nivå!» sier nå «Du har fått et nytt merke» i stedet
for navnet på nivået.

## Skrivefelt i stedet for talltastatur (17.12.2026, kveld)
Pasningsfirkanten, Keeperhjørnet og Kjeglebanen har et skrivefelt der eleven skriver svaret med
finger eller penn. `sifferleser.js` er det samme nevrale nettet som i Oppstilling med klosser (kopiert
uendret derfra). Det maskinen leser, vises over feltet. Leste den feil, trykker eleven på sifferet og
velger riktig. Den voksne kan slå på talltastaturet igjen i innstillingene («Talltastatur i stedet for
å skrive svarene for hånd»). Kopier fra før: `_backup/2026-12-17-opprykk/*-foer-skrivefelt.*`.

## Klossene inne i verdenen
Skuddbanen åpner `../verktoy/oppstilling/oppstilling.html` i en ramme og styrer den med
`window.__t` (mGo, setup, S.won). Verktøyet er ikke endret. Endres navnene i `__t`, må
`skuddStart()` i `oppgaver.js` følge med. Virker bare når begge ligger på samme nettsted.

## Ikke gjort ennå
- Opplesingen bruker talesyntesen på enheten, ikke innleste klipp.
- Ikke testet på ekte iPad, og ikke testet med en ekte elevkode.

## Publisert 17.12.2026
- Databasereglene er lagt ut i Firebase (`firebase deploy --only database`, prosjekt tavleloftet).
- Pushet til espenps-code/tavleloftet (commit 62363b4) og ute på tavleloftet.no/opprykk/.
- Kart, fjell og skrivefelt pushet samme kveld (commit 52dee26).
- Opplesing med Kristine og lytteside pushet samme kveld (commit d856643).
- Fotballdrakt på klossene (72cf276) og fem nye klipp (1416695) pushet samme kveld.
- Stemme i Kjeglebanen og svingete veinett pushet samme kveld (f47bc31).
- NB: I de fem felles filene (admin.html, elev/index.html, rapport.html, js/tavleloftet-elev.js,
  js/tavleloftet-apningstid.js) ble BARE Opprykk-linjene lagt inn i GitHub-versjonen. Dropbox-versjonene
  har i tillegg Galoppen og Dyrehagen, som ikke er publisert. Dropbox og GitHub er derfor ulike for disse filene.

## Pokalrommet (19.12)
- Panelet får klassen `hall`: mørk lilla vegg med gullkant. Én hylle med en plass per liga i LIGAER
  (vunnet = gullpokal med messingskilt og sesong, ikke vunnet = mørk silhuett), merkene som medaljer med
  norsk bånd (nyeste først, med dato), og nivåene som gullstolper.
- «Nytt nivå!» etter en oppgave viser medaljen i samme stil (`.o-ordkort.seremoni`).

## Fart, teknikk og styrke (20.12)
- Hver spiller har `e = {f, t, s}` (1–10). `st` er samlet verdi, regnet ut av `regnUt()` med vekt etter plass
  (VEKT: keeper styrke/teknikk, forsvar styrke, midtbane teknikk, angrep fart/teknikk). Kortet viser verdien med én desimal.
- Trening: én ferdighet +1 koster (verdi+1)×10 treningspoeng. Treningsfeltet gir 3/6/9 poeng per oppgave
  (før 1/2/3), så tempoet er omtrent som før. Kaptein og talenter vokser i den svakeste ferdigheten (`voks()`).
- Fart gjør spilleren litt raskere i 3D-kampen (0,88–1,15). Teknikken i startelleveren gir litt større sjanse for tre mattesjanser.
- Lagring v3 gjøres om til v4 ved lasting (`oppgrader()`): samme verdi som før, fordelt på tre, og treningspoengene ganges med 3.
- Avatarer (Higgsfield, 128 px): `avatarer/00–49.webp` er gutter, `avatarer/jenter/00–24.webp` er jenter.
  Kapteinen kan bytte ansikt i garderoben.
- Guttelag er standard (GUTTENAVN). I voksenmenyen under «Laget» kan det byttes til jentelag (JENTENAVN og jenteansikter).
  `tilpassLag()` kjører ved lasting og ved bytte: spillere med navn fra feil liste får nytt fornavn (ikke et som er i bruk),
  og ansiktet byttes. Kapteinen beholder navnet eleven skrev.
- «Jeg ser»-bildene 01 (garderoben), 02 (trening) og 05 (bussen) ble laget på nytt 20.12 med bare gutter på laget.
  De gamle ligger i `_backup/2026-12-17-opprykk/jegser-foer-guttelag/`. På bussen var et engelsk skilt («Away Match») som er malt over.
  Bilder med publikum, familier og lek (kiosk, strand, park, fest osv.) har både gutter og jenter. Råbilder og prompter: `_backup/2026-12-17-opprykk/avatarer-raa/`.

## Lærersiden (20.12)
- Innstillingene er flyttet fra voksenmenyen til lærersiden: `rapport.html` (voksenkoden) får et eget kort for Opprykk,
  laget i `../js/laerer-opprykk.js`. rapport.html har bare tre kroker (laster fila, `data` på eleven, `TL_LAERER[verden].kort/koble`).
  Krokene er lagt inn både i GitHub-versjonen og Dropbox-versjonen av rapport.html.
  Kortet har tre faner: Godkjenning, Utskrift og Innstillinger. Nivåvelgeren ligger i en lukket meny («Nivåvelger»).
  Guttelag/jentelag velges ikke på lærersiden (Espen ordner det). Lagringen tar med lagvalget som allerede står.
- Lagring: `elever/<kode>/innst/opprykk` (JSON-tekst, ny regel i database-regler.json). Inneholder innstillinger, nivå (`niv` + `nivT`,
  brukes bare når nivT er nyere enn sist), svar på ark (`svar[bilde] = {s:'ok'|'nei', t}`), merker sendt hjem (`hjem`) og hilsenen.
  Verdenen henter den ved start, hvert minutt og når fanen blir synlig (`hentLaerer`/`brukLaerer` i index.html).
- «Jeg ser» på iPad eller ark (`S.innst.jegser`). Ark: eleven ser bildet og nummeret, skriver på arbeidsarket og trykker
  «Send til læreren» (`S.ferd.jegser.venter`). Økta regnes som gjort med en gang. Når læreren godkjenner, kommer målet og merket
  med en melding (`S.beskjeder`). «Skriv på nytt» gir bildet tilbake. Gammel innstilling `haandskrift` blir til `jegser:'ark'`.
- Utskrift fra lærersiden (eget vindu): arbeidsark (A4, bildet + fem skrivelinjer, «Jeg ser» som sporeskrift i Andika om ønsket),
  og gladmeldinger (halvt A4, to per ark, klubbfargene, medalje med stasjonsikonet, hilsen fra læreren).
- 16 nye klipp: `lyd/jegser-ark-*.mp3` (Kristine, manus med «arke» og «bilde» uten stum t).

## Bonusoppgaver i kiosken og akademiet (20.12)
- Hvert anlegg har fem bonusoppgaver per treningsøkt. Telleren ligger i `S.bonus` og nullstilles når `S.kampNr` endres, altså etter hver kamp.
- **Kioskvakta** (`OPPG.bonus('kiosk', …)`): regnestykker med penger, med tilsammen, igjen, det dobbelte og halvparten.
  - Fast prisliste (`OPPG.PRISLISTE`): pølse 26, vaffel 18, bolle 12, iskrem 24, brus 16 og varm sjokolade 14 kr. Prisene er partall, så halv pris går opp.
  - Oppgave 2 og 4 regnes på kalkulatoren (`kalkulator()` i oppgaver.js). Regnetegnet sjekkes: tilsammen +, igjen −, det dobbelte × eller +, halvparten ÷. Klipp: `kalk-*.mp3`, hint: `ki-hint-*.mp3`.
  - Vareikonene ligger i `ikoner/vare-*.webp` og `ikoner/kalkulator.webp`. Mangler et ikon, vises emojien.
  - Prislista vises over hver tosifret oppgave, og varene oppgaven handler om, er markert. De tresifrede oppgavene handler om kassa og salget, ikke om enkeltpriser.
  - Tosifret når Skuddbanen står under nivå 5, ellers tresifret.
  - 2 × 4 × 10 faste varianter (frø), lest inn som `lyd/ki-*.mp3` (gruppe «Kioskvakta» i lyd-manus.json).
  - Gir `mynterPerOppgave + 2 × kiosknivå` mynter per riktig svar, og halvparten hvis svaret var riktig på andre forsøk.
- **Talenttreninga** (`OPPG.bonus('akademi', …)`): gangetabellen og hoderegning på nivået eleven står på. Svarene teller for nivåene.
  - Gir `2 + 2 × akademinivå` treningspoeng per riktig svar.
  - Er alle fem riktige, blir et tilfeldig talent +1 (én gang per økt).
- NB: `scratchpad/lydliste.js` lager ikke kioskklippene, og den kjenner heller ikke rettingene «Svar'e» og «stor bokstav først». Ikke kjør den på nytt over lyd-manus.json.

## Faste stykker i hoderegningen (20.12)
- Pasningsfirkanten nivå 5, 6, 8 og 9 (`niv` 4, 5, 7, 8) hadde nesten 3000 mulige tilfeldige stykker, og de ble lest med PC-stemmen.
- Nå trekkes stykket fra 50 faste varianter per nivå (`PAS_VAR`, `PAS_FAST` og `PAS_LISTE` i oppgaver.js). Alle 194 nye stykker er lest inn (`pas-<a>p<b>.mp3` / `pas-<a>m<b>.mp3`).
- Sjekk: `scratchpad/mangler2.js` lister stykker, hint og svar uten klipp. Stykker og svar er dekket. Hintene («Vis meg») i hoderegning og gangetabell er lest inn: `hint-pas-*.mp3` (464) og `hint-kee-*.mp3` (163).

## Klubbens bibliotek i pokalrommet (20.12)
- Pokalrommet viser fotballbøkene fra Lesebiblioteket (alle bøker med `verden: 'Fotballverden'` i `verktoy/lesebiblioteket/tekster.js`). Nye fotballbøker kommer med av seg selv.
- Et trykk på en bok åpner den direkte med `TLHistorier.apne('<id>')` (js/tavleloftet-historier.js). «Se hele hylla» åpner hylla. Lesenivået velges på rapportsiden (Lesenivå i historiebøkene).
- Når eleven har svart på alle flervalgsspørsmålene, sender biblioteket `postMessage({tl:'bok-lest', …})` til verdenen. Første gang en bok blir lest, får klubben `BOK_MYNT` (25) mynter. Lagres i `S.lest[<id>] = {d, niva, r, a}`.
- Dialogen med belønningen vises når eleven går tilbake fra boka (`TLHistorier.etterLukk`).


## Skuddbanen: lyd i starten og større baller (20.12.2026)
- Første setning («Skriv … på første linje») ble ikke lest. Årsak: verdenen slo på lyden ved å trykke på lydknappen i verktøyet. Da leste verktøyet opp det som sto i boblen fra før (et stykke det hadde satt opp selv), og hoppet deretter over setninger som var «sagt fra før». Nå slås lyden på uten knappetrykk, og boblen tømmes før stykket settes opp.
- Ballene er så store som banen har plass til: `ballPlass()` i oppgaver.js prøver seg fram per kolonne og setter CSS-variabelen `--b` (klosser-fotball.css). Enere og tiere får alltid like store baller.
- En tier er ti baller i to kolonner med fem, litt mindre enn enerne (snudd og krympet 20.12). Verdenen setter `window.__tier25 = true` i verktøyet. Da samles ti enere i to kolonner med fem ved veksling, og en tier deles opp på samme måte ved lån. Bryteren ligger i `verktoy/oppstilling/oppstilling.html`; uten den virker verktøyet som før.
- Første instruks på iPad (20.12): iPaden lar ikke verktøyet spille lyd før eleven har trykket inne i det. Verktøyet husker da det som ble stoppet (`tVent`), sender hendelsen `tale-blokkert` og spiller det av ved første trykk. Opprykk viser knappen «🔊 Trykk for å høre treneren» (`taleKnapp`).
- Ballstørrelsen regnes for hele stykket fra start: `ballMaks()` legger inn usynlige plassholdere for alle sifrene (og minnetall/lån) før målingen, så tierne passer også mens eleven skriver det første tallet.
