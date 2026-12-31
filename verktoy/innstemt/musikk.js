/* Rolig musikk til Innstemt. Fem låter er lydfiler i musikk/ (laget med ElevenLabs Music via Higgsfield 31.12.2026).
   Bølgene lages i nettleseren. De andre har også en slik utgave, som tar over hvis lydfila ikke lar seg spille.
   Alle går i C-dur/a-moll, samme toneart som stemmelydene i index.html, så de klinger sammen.
   Ny låt: legg til en linje i LAATER med fil og styrke ([sekund, forsterkning], ...), slik at alle låtene er like sterke.
   takt(k, t, n) legger ut toner for takt nummer n, som starter ved tida t. */
window.InnstemtMusikk = (() => {
  const MAPPE = new URL('musikk/', document.currentScript.src).href;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9];
  const rand = a => a[Math.random() * a.length | 0];
  // Nærmeste tone i en gitt samling (tonene regnes innenfor oktaven)
  const naer = (m, toner) => { for (let d = 0; d < 7; d++) for (const x of [m - d, m + d]) if (toner.includes(((x % 12) + 12) % 12)) return x; return m; };

  /* ---------- Klangrom og støy, lages én gang per lydmotor ---------- */
  const lager = new WeakMap();
  function felles(ac) {
    if (lager.has(ac)) return lager.get(ac);
    const sr = ac.sampleRate, rom = ac.createBuffer(2, sr * 2.6, sr), stoy = ac.createBuffer(1, sr * 6, sr);
    for (let c = 0; c < 2; c++) { const d = rom.getChannelData(c); let lp = 0; for (let i = 0; i < d.length; i++) { lp += ((Math.random() * 2 - 1) - lp) * .35; d[i] = lp * (1 - i / d.length) ** 3; } }
    // Støyen tones over i seg selv, så skjøten ikke høres
    const s = stoy.getChannelData(0), x = sr / 2 | 0, raa = new Float32Array(s.length + x); let b = 0;
    for (let i = 0; i < raa.length; i++) { b = (b + .04 * (Math.random() * 2 - 1)) / 1.02; raa[i] = b * 6; }
    for (let i = 0; i < s.length; i++) { const f = i < x ? i / x : 1; s[i] = raa[i] * Math.sqrt(f) + (i < x ? raa[s.length + i] * Math.sqrt(1 - f) : 0); }
    const f = { rom, stoy, strenger: new Map() }; lager.set(ac, f); return f;
  }

  /* ---------- Instrumenter ---------- */
  function osc(k, type, f, t, len, vol, inn = .005, ut = k.toerr) {
    const o = k.ac.createOscillator(), g = k.ac.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + inn); g.gain.exponentialRampToValueAtTime(vol * .001, t + len);
    o.connect(g).connect(ut); o.start(t); o.stop(t + len + .02);
  }
  const klokke = (k, m, t, v = .1) => { const f = hz(m); osc(k, 'sine', f, t, 2.2, v); osc(k, 'sine', f * 2, t, 1.1, v * .3); osc(k, 'sine', f * 4.02, t, .35, v * .12); };
  function piano(k, m, t, v = .12, len = 2.8) {
    const f = hz(m), lp = k.ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(4200, f * 5), t); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.4), t + len * .6); lp.connect(k.toerr);
    osc(k, 'triangle', f, t, len, v, .008, lp); osc(k, 'sine', f * 1.002, t, len, v * .6, .008, lp); osc(k, 'sine', f * 2, t, len * .5, v * .2, .008, lp);
  }
  function streng(k, m, t, v = .3) { // Karplus-Strong: en klimpret streng
    const { ac } = k, sr = ac.sampleRate; let buf = k.f.strenger.get(m);
    if (!buf) {
      const n = Math.round(sr / hz(m) - .5), r = new Float32Array(n), len = sr * 2.4 | 0; let lp = 0, topp = 0, forrige = 0;
      for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * .4; r[i] = lp; }
      const snitt = r.reduce((a, x) => a + x, 0) / n;
      for (let i = 0; i < n; i++) { r[i] -= snitt; topp = Math.max(topp, Math.abs(r[i])); }
      buf = ac.createBuffer(1, len, sr); const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) { const j = i % n, x = r[j]; d[i] = x / topp * Math.min(1, (len - i) / (sr * .3)); r[j] = (x + forrige) * .4985; forrige = x; }
      k.f.strenger.set(m, buf);
    }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = hz(m) * (Math.round(sr / hz(m) - .5) + .5) / sr; g.gain.value = v; s.connect(g).connect(k.toerr); s.start(t);
  }
  function teppe(k, toner, t, len, v = .035, lys = 900) { // lang, myk akkord som glir over i den neste
    const lp = k.ac.createBiquadFilter(), g = k.ac.createGain(), inn = len * .4, ut = len * .5;
    lp.type = 'lowpass'; lp.frequency.value = lys; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + inn); g.gain.setValueAtTime(v, t + len); g.gain.linearRampToValueAtTime(0, t + len + ut);
    lp.connect(g).connect(k.toerr);
    for (const m of toner) for (const skjev of [-5, 5]) { const o = k.ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = skjev; o.connect(lp); o.start(t); o.stop(t + len + ut + .05); }
  }
  function sus(k, t, len, v, hoy, lav = 200) { // kort støy: visper
    const s = k.ac.createBufferSource(), f = k.ac.createBiquadFilter(), g = k.ac.createGain(); s.buffer = k.f.stoy; f.type = 'bandpass'; f.frequency.value = hoy; f.Q.value = hoy / (hoy - lav);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(v * .001, t + len); s.connect(f).connect(g).connect(k.toerr); s.start(t, Math.random() * 4); s.stop(t + len + .02);
  }
  function tromme(k, t, v = .3) { const o = k.ac.createOscillator(), g = k.ac.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + .12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g).connect(k.toerr); o.start(t); o.stop(t + .32); }

  /* ---------- Melodi: et lite motiv som kommer igjen (A A B A), tilpasset akkorden ---------- */
  function motiv(slag) {
    let p = rand([0, 2, 4]); const ut = [];
    for (const s of slag) { ut.push([s, p]); p = Math.max(-2, Math.min(6, p + rand([-2, -1, -1, 1, 1, 2]))); }
    return ut;
  }
  function melodi(k, n, rytmer, grunn, akkord, spill) {
    if (n % 8 === 0 || !k.A) { k.A = motiv(rand(rytmer)); k.B = motiv(rand(rytmer)); }
    const del = (n % 8) >> 1; if (n % 2) { if (del === 1 || del === 3) return; } // en pause i slutten av hver frase
    const m = del === 2 ? k.B : k.A, pk = akkord.map(x => x % 12);
    m.forEach(([slag, trinn], i) => { if (n % 2 && i > 1) return; const o = Math.floor(trinn / 5); let x = grunn + 12 * o + PENTA[trinn - 5 * o]; if (i === 0) x = naer(x, pk); spill(x, slag); });
  }

  const LAATER = {
    spilledaase: { navn: 'Spilledåse', om: 'Små klokker i rolig valsetakt', fil: 'spilledaase.mp3', styrke: [[0, .36]], slag: 60 / 88, antall: 3, rom: .5, nivaa: 1.55,
      akk: [[48, 64, 67], [45, 60, 64], [53, 60, 69], [55, 62, 67], [48, 64, 67], [52, 59, 67], [53, 60, 69], [55, 59, 65]],
      takt(k, t, n) { const a = this.akk[n % 8], s = this.slag; klokke(k, a[0] + 12, t, .07); klokke(k, a[1], t + s, .035); klokke(k, a[2], t + 2 * s, .035);
        melodi(k, n, [[0, 1, 2], [0, 2], [0, 1, 1.5, 2]], 72, a, (m, b) => klokke(k, m, t + b * s, .085)); } },
    piano: { navn: 'Stille piano', om: 'Langsomt og mykt, med god plass', fil: 'piano.mp3', styrke: [[0, 2.05], [18, 2.05], [26, 1.1]], slag: 60 / 66, antall: 4, rom: .45, nivaa: .9,
      akk: [[41, 53, 57, 60, 64], [48, 55, 60, 64, 67], [45, 52, 57, 60, 64], [43, 50, 55, 59, 62], [41, 53, 57, 60, 64], [48, 55, 60, 64, 67], [38, 50, 57, 60, 65], [43, 50, 55, 60, 62]],
      takt(k, t, n) { const a = this.akk[n % 8], s = this.slag; piano(k, a[0], t, .13, 4); [1, 2, 3, 4, 3, 2].forEach((i, j) => piano(k, a[i], t + (j + 1) * s / 2 + Math.random() * .015, .055));
        melodi(k, n, [[0, 1.5, 2], [0, 2, 3], [0, 1, 2.5]], 72, a, (m, b) => piano(k, m, t + b * s, .12, 3.2)); } },
    gitar: { navn: 'Gitar ved bålet', om: 'Fingerspill på gitar, lunt og jevnt', fil: 'gitar.mp3', styrke: [[0, .42]], slag: 60 / 84, antall: 4, rom: .22, nivaa: .8,
      akk: [[48, 55, 60, 64], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [48, 55, 60, 64], [40, 55, 59, 64], [41, 57, 60, 65], [43, 55, 60, 62]],
      takt(k, t, n) { const a = this.akk[n % 8], s = this.slag; [0, 2, 3, 1, 2, 3, 1, 2].forEach((i, j) => streng(k, a[i], t + j * s / 2 + Math.random() * .012, i ? .2 : .34)); streng(k, a[0], t + 2 * s, .2);
        melodi(k, n, [[0, 1, 2], [0, 2, 3], [0, 1.5, 3]], 72, a, (m, b) => streng(k, m, t + b * s, .26)); } },
    lofi: { navn: 'Rolig lo-fi', om: 'Myke akkorder og en dempet rytme', fil: 'lofi.mp3', styrke: [[0, .37]], slag: 60 / 74, antall: 4, rom: .25, nivaa: .8,
      akk: [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [45, 55, 60, 64, 67], [48, 55, 59, 64, 67], [41, 57, 60, 64, 67], [43, 57, 59, 62, 65], [48, 55, 59, 62, 64], [45, 55, 60, 64, 67]],
      takt(k, t, n) { const a = this.akk[n % 8], s = this.slag; piano(k, a[0], t, .17, 1.8); piano(k, a[0], t + 2.5 * s, .11, 1.2);
        for (const m of a.slice(1)) { piano(k, m, t + Math.random() * .02, .05, 2.4); piano(k, m, t + 2.5 * s + Math.random() * .02, .032, 1.6); }
        if (n > 1) { tromme(k, t, .26); tromme(k, t + 2.5 * s, .18); for (const b of [1, 3]) sus(k, t + b * s, .16, .5, 1900, 900); for (let b = 0; b < 4; b++) sus(k, t + (b + .58) * s, .05, .3, 6500, 4000); }
        melodi(k, n, [[0.5, 1.5, 3], [0, 1.5, 2.58], [1, 2, 3.58]], 72, a, (m, b) => klokke(k, m, t + b * s, .045)); } },
    svev: { navn: 'Svevende toner', om: 'Lange klanger uten takt, helt rolig', fil: 'svev.mp3', styrke: [[0, .37]], slag: 1.9, antall: 4, rom: .6, nivaa: 1.45,
      akk: [[48, 55, 64, 67], [45, 57, 60, 67], [41, 57, 60, 67], [43, 55, 62, 67]],
      takt(k, t, n) { const a = this.akk[n % 4]; teppe(k, a, t, 7.6, .03, 760); for (const b of [.8, 2.1, 3.2]) if (Math.random() < .7) klokke(k, naer(72 + rand([0, 2, 4, 7, 9, 12]), PENTA), t + b * this.slag + Math.random() * .5, .035); } },
    boelger: { navn: 'Bølger mot land', om: 'Havet som ruller inn, og nesten ingen musikk', slag: 2, antall: 4, rom: .3, nivaa: 1.0,
      akk: [[48, 55, 64], [41, 57, 60], [45, 52, 60], [43, 55, 62]],
      start(k) { const s = k.ac.createBufferSource(), f = k.ac.createBiquadFilter(), g = k.ac.createGain(); s.buffer = k.f.stoy; s.loop = true; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = .04; s.connect(f).connect(g).connect(k.toerr); s.start(); k.rydd.push(() => s.stop()); },
      takt(k, t, n) { const s = k.ac.createBufferSource(), f = k.ac.createBiquadFilter(), hp = k.ac.createBiquadFilter(), g = k.ac.createGain(), opp = 2.6 + Math.random(), v = .13 + Math.random() * .06; s.buffer = k.f.stoy; s.loop = true; hp.type = 'highpass'; hp.frequency.value = 180;
        f.type = 'lowpass'; f.frequency.setValueAtTime(350, t); f.frequency.linearRampToValueAtTime(2400, t + opp); f.frequency.exponentialRampToValueAtTime(500, t + 8.5);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + opp); g.gain.exponentialRampToValueAtTime(.003, t + 8.6); g.gain.linearRampToValueAtTime(0, t + 9); s.connect(f).connect(hp).connect(g).connect(k.toerr); s.start(t, Math.random() * 5); s.stop(t + 9.1);
        teppe(k, this.akk[n % 4], t, 8, .011, 620); } }
  };

  /* ---------- Avspilling ---------- */
  // Forsterkning ved et tidspunkt i låta: rett linje mellom punktene, og ned mot null de siste sekundene så sløyfa ikke hakker
  function styrkeVed(p, t, slutt) { let i = p.length - 1; while (i > 0 && p[i][0] > t) i--; const [a, x] = p[i], [b, y] = p[i + 1] ?? [a + 1, x]; return (x + (y - x) * Math.min(1, (t - a) / (b - a))) * Math.min(1, Math.max(0, (slutt - 1 - t) / 3)); }
  function filSpor(ac, id, ut) {
    const L = LAATER[id], el = new Audio(MAPPE + L.fil), niv = ac.createGain(), fade = ac.createGain(); let reserve = null, ferdig = false;
    el.loop = true; niv.gain.value = L.styrke[0][1]; fade.gain.value = 0; ac.createMediaElementSource(el).connect(niv).connect(fade); fade.connect(ut);
    const bytt = () => { if (ferdig || reserve) return; reserve = toneSpor(ac, id, fade); reserve.fade.gain.value = 1; };
    el.onerror = bytt; el.play().catch(e => { if (e.name !== 'AbortError') bytt(); });
    return { id, fade, get kilde() { return reserve ? 'reserve' : 'fil'; }, plan(til) { if (reserve) reserve.plan(til); else if (el.duration) niv.gain.setTargetAtTime(styrkeVed(L.styrke, el.currentTime, el.duration), ac.currentTime, .3); },
      rydd() { ferdig = true; el.onerror = null; el.pause(); el.removeAttribute('src'); el.load(); reserve?.rydd(); fade.disconnect(); } };
  }
  // Åpnet rett fra disk (file:) gir nettleseren stum lyd fra filer, så da brukes utgaven fra nettleseren
  const lagSpor = (ac, id, ut) => (LAATER[id].fil && location.protocol !== 'file:' ? filSpor : toneSpor)(ac, id, ut);
  function toneSpor(ac, id, ut) {
    const L = LAATER[id], f = felles(ac), inn = ac.createGain(), vaat = ac.createGain(), rom = ac.createConvolver(), fade = ac.createGain();
    rom.buffer = f.rom; vaat.gain.value = L.rom; inn.gain.value = L.nivaa; fade.gain.value = 0;
    inn.connect(fade); inn.connect(vaat).connect(rom).connect(fade); fade.connect(ut);
    const k = { ac, f, toerr: inn, rydd: [] }; let n = 0, t = ac.currentTime + .15; L.start?.(k);
    return { id, fade, plan(til) { if (t < ac.currentTime) t = ac.currentTime + .05; while (t < til) { L.takt(k, t, n++); t += L.slag * L.antall; } }, rydd() { k.rydd.forEach(x => x()); fade.disconnect(); } };
  }
  function spiller(ac) {
    const hoved = ac.createGain(); hoved.gain.value = 0; hoved.connect(ac.destination); let spor = null, ur = 0;
    const s = {
      get spiller() { return spor?.id ?? null; }, get kilde() { return spor?.kilde ?? 'nettleser'; },
      volum(v) { hoved.gain.setTargetAtTime((v / 100) ** 1.6 * 1.4, ac.currentTime, .05); },
      start(id) { if (spor?.id === id) return; s.stopp(.8); const ny = spor = lagSpor(ac, id, hoved), nu = ac.currentTime; ny.fade.gain.setValueAtTime(0, nu); ny.fade.gain.linearRampToValueAtTime(1, nu + 1.5); const p = () => ny.plan(ac.currentTime + 1.6); p(); ur = setInterval(p, 300); },
      stopp(sek = 2) { if (!spor) return; clearInterval(ur); const g = spor.fade.gain, nu = ac.currentTime, gml = spor; spor = null; const naa = g.value; g.cancelScheduledValues(nu); g.setValueAtTime(naa, nu); g.linearRampToValueAtTime(0, nu + sek); setTimeout(() => gml.rydd(), sek * 1000 + 200); }
    };
    return s;
  }
  return { LAATER, lagSpor, styrkeVed, spiller };
})();
