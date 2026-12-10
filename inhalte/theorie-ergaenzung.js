// Musterantworten – Format: tools/inhalte-format.md
// Ergänzung: BIBO-Tabelle, Regelungsarten, PT1 aus Messung, Testsignale, PID umrechnen,
// Steuerung/Regelung im Alltag, Wurzelortskurve grob, Bode-Grundlagen.
// Skizzen aus kleinen Hilfsfunktionen (nur currentColor, kein Skript, kein Link).

// ---------- Hilfsfunktionen für Skizzen ----------
const n1 = (x) => (Math.round(x * 10) / 10).toString();
const txt = (x, y, s, anker = 'start', gr = 12) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${gr}" text-anchor="${anker}" fill="currentColor">${s}</text>`;
const lin = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="currentColor" stroke-width="1.5" ${extra}/>`;
const gestr = (x1, y1, x2, y2) => lin(x1, y1, x2, y2, 'stroke-dasharray="4 3" stroke-width="1"');
const pfeil = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
  const px = -Math.sin(a) * 3, py = Math.cos(a) * 3;
  return lin(x1, y1, bx, by) +
    `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx + px)},${n1(by + py)} ${n1(bx - px)},${n1(by - py)}" fill="currentColor"/>`;
};
const kurve = (pts, breite = 2) =>
  `<polyline points="${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="${breite}"/>`;
const punkt = (cx, cy) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="3" fill="currentColor"/>`;
const kreuz = (cx, cy) => lin(cx - 5, cy - 5, cx + 5, cy + 5, 'stroke-width="2"') + lin(cx - 5, cy + 5, cx + 5, cy - 5, 'stroke-width="2"');
const SVG = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

// ---------- 1: s-Ebene mit Stabilitätsbereichen ----------
const svgSEbene = SVG('0 0 340 210',
  pfeil(10, 105, 330, 105) + pfeil(170, 200, 170, 8) +
  txt(326, 120, 'Re', 'end', 12) + txt(176, 16, 'Im', 'start', 12) +
  txt(20, 36, 'stabil', 'start', 13) + txt(20, 52, 'Re{s} < 0', 'start', 12) +
  txt(250, 36, 'instabil', 'start', 13) + txt(250, 52, 'Re{s} > 0', 'start', 12) +
  txt(176, 202, 'Im-Achse: grenzstabil', 'start', 11) +
  kreuz(90, 105) + txt(90, 124, 'PT1', 'middle', 11) +
  kreuz(170, 105) + txt(176, 124, 'I', 'start', 11) +
  kreuz(170, 62) + kreuz(170, 148) + txt(176, 66, 'PT2, d = 0', 'start', 11) +
  kreuz(255, 105) + txt(255, 124, 'Mitkopplung', 'middle', 11));

// ---------- 3: PT1-Sprungantwort mit Ablesewerten ----------
const T1 = 50, X0 = 40, Y0 = 170, KH = 130;
const svgPT1Mess = SVG('0 0 380 200',
  pfeil(X0, Y0, 368, Y0) + pfeil(X0, Y0, X0, 10) +
  txt(366, Y0 + 14, 't', 'end', 12) + txt(X0 + 6, 14, 'x_a(t)', 'start', 12) +
  gestr(X0, Y0 - KH, 340, Y0 - KH) + txt(X0 - 4, Y0 - KH + 4, 'K·Δx_e', 'end', 11) +
  kurve(Array.from({ length: 61 }, (_, i) => { const tau = i / 10; return [X0 + T1 * tau, Y0 - KH * (1 - Math.exp(-tau))]; })) +
  gestr(X0, Y0, X0 + T1, Y0 - KH) + gestr(X0 + T1, Y0 - KH, X0 + T1, Y0) + txt(X0 + T1, Y0 + 14, 'T', 'middle', 12) +
  gestr(X0, Y0 - 0.632 * KH, X0 + T1, Y0 - 0.632 * KH) + txt(X0 + T1 + 6, Y0 - 0.632 * KH + 14, '63 %', 'start', 11) +
  gestr(X0 + 3 * T1, Y0 - 0.95 * KH, X0 + 3 * T1, Y0) + punkt(X0 + 3 * T1, Y0 - 0.95 * KH) +
  txt(X0 + 3 * T1, Y0 + 14, '3T', 'middle', 11) + txt(X0 + 3 * T1 + 4, Y0 - 0.95 * KH + 14, '95 %', 'start', 11) +
  gestr(X0 + 5 * T1, Y0 - 0.993 * KH, X0 + 5 * T1, Y0) + punkt(X0 + 5 * T1, Y0 - 0.993 * KH) +
  txt(X0 + 5 * T1, Y0 + 14, '5T', 'middle', 11) + txt(X0 + 5 * T1 - 2, Y0 - 0.993 * KH + 14, '99 %', 'end', 11) +
  txt(60, 100, 'Tangente bei t = 0', 'start', 10));

// ---------- 4: Testsignale ----------
const panel = (i, titel, form, unten) => {
  const ox = 22 + 128 * i, oy = 100;
  return pfeil(ox, oy, ox + 108, oy) + pfeil(ox, oy, ox, 12) + txt(ox + 106, oy + 14, 't', 'end', 11) +
    form(ox, oy) + txt(ox + 6, 22, titel, 'start', 13) + txt(ox + 54, oy + 34, unten, 'middle', 13);
};
const svgTestsignale = SVG('0 0 540 150',
  panel(0, 'σ(t)', (ox, oy) => kurve([[ox - 12, oy], [ox, oy], [ox, oy - 60], [ox + 100, oy - 60]]) + txt(ox - 4, oy - 56, '1', 'end', 11), '1/s') +
  panel(1, 't', (ox, oy) => kurve([[ox, oy], [ox + 100, oy - 72]]), '1/s²') +
  panel(2, 't²/2', (ox, oy) => kurve(Array.from({ length: 21 }, (_, k) => [ox + 5 * k, oy - 72 * (k / 20) ** 2])), '1/s³') +
  panel(3, 'δ(t)', (ox, oy) => pfeil(ox, oy, ox, 30) + txt(ox + 8, 44, 'Fläche 1', 'start', 11), '1'));

const svgRechteck = SVG('0 0 300 130',
  pfeil(40, 100, 285, 100) + pfeil(40, 100, 40, 10) + txt(283, 114, 't', 'end', 12) + txt(46, 16, 'x(t)', 'start', 12) +
  kurve([[20, 100], [40, 100], [40, 40], [160, 40], [160, 100], [260, 100]]) +
  txt(36, 44, 'A', 'end', 12) + txt(160, 114, 'T₀', 'middle', 12) +
  txt(100, 32, 'x(t) = A·(σ(t) − σ(t − T₀))', 'middle', 11));

// ---------- 5: PID-Sprungantwort mit Ablesewerten ----------
const svgPidAblesen = SVG('0 0 420 160',
  pfeil(20, 125, 410, 125) + pfeil(150, 140, 150, 6) + txt(408, 140, 't', 'end', 12) +
  pfeil(150, 125, 150, 14) + txt(156, 22, 'K_D·δ(t)', 'start', 11) +
  kurve([[150, 125], [150, 95], [390, 35]]) +
  gestr(30, 125, 150, 95) + txt(30, 143, '−T_N', 'middle', 11) +
  gestr(148, 95, 150, 95) + txt(144, 99, 'K_P', 'end', 12) +
  txt(250, 78, 'I-Rampe, Steigung K_P/T_N', 'start', 11) +
  txt(300, 120, 'ideal PID', 'start', 11));

// ---------- 7: Wurzelortskurve (s+1)³ + K = 0 ----------
const svgWok = SVG('0 0 300 240',
  pfeil(10, 120, 290, 120) + pfeil(200, 232, 200, 8) + txt(288, 136, 'Re', 'end', 12) + txt(206, 16, 'Im', 'start', 12) +
  pfeil(150, 120, 215, 8) + pfeil(150, 120, 215, 232) + pfeil(150, 120, 20, 120) +
  kreuz(150, 120) + txt(150, 140, '−1 (3-fach)', 'middle', 11) +
  punkt(200, 33.4) + punkt(200, 206.6) +
  txt(208, 40, 'K = 8: ±j√3', 'start', 11) + txt(208, 214, 'K = 8', 'start', 11) +
  txt(60, 108, 'K ↑', 'middle', 11) + txt(150, 76, '60°', 'middle', 11) +
  txt(20, 36, 'links: stabil', 'start', 12) + txt(222, 150, 'rechts: instabil', 'start', 11));

// ---------- 8: Bode-Diagramm PT1 (K = 1) ----------
const BX = (x) => 50 + 70 * (Math.log10(x) + 2); // x = ω·T, 0,01 … 100
const BM = (db) => 45 - 1.75 * db;
const BP = (grad) => 160 - grad; // grad ≤ 0 → nach unten
const logPunkte = (f) => Array.from({ length: 81 }, (_, i) => { const x = Math.pow(10, -2 + i * 0.05); return [BX(x), f(x)]; });
const svgBode = SVG('0 0 380 285',
  // Betrag
  pfeil(50, BM(0), 350, BM(0)) + pfeil(50, 20, 50, 130) + txt(56, 14, '20·lg|G| in dB', 'start', 11) +
  txt(46, BM(0) + 4, '0', 'end', 11) + txt(46, BM(-20) + 4, '−20', 'end', 11) + txt(46, BM(-40) + 4, '−40', 'end', 11) +
  kurve([[50, BM(0)], [BX(1), BM(0)], [BX(100), BM(-40)]], 1.2) +
  kurve(logPunkte((x) => BM(-10 * Math.log10(1 + x * x)))) +
  punkt(BX(1), BM(-3.01)) + txt(BX(1) + 8, BM(-3.01) + 14, '−3 dB bei ω = 1/T', 'start', 11) +
  txt(BX(1) + 40, BM(-20) - 4, '−20 dB/Dekade', 'start', 11) +
  gestr(BX(1), 20, BX(1), 262) +
  // Phase
  pfeil(50, BP(0), 350, BP(0)) + pfeil(50, 150, 50, 270) +
  txt(56, 150, 'φ', 'start', 11) + txt(46, BP(0) + 4, '0°', 'end', 11) + txt(46, BP(-45) + 4, '−45°', 'end', 11) + txt(46, BP(-90) + 4, '−90°', 'end', 11) +
  gestr(50, BP(-90), 350, BP(-90)) +
  kurve(logPunkte((x) => BP(-Math.atan(x) * 180 / Math.PI))) +
  punkt(BX(1), BP(-45)) +
  txt(BX(0.1), 278, '0,1/T', 'middle', 11) + txt(BX(1), 278, '1/T', 'middle', 11) + txt(BX(10), 278, '10/T', 'middle', 11) + txt(346, 278, 'ω (log)', 'end', 11));

export const ANTWORTEN = [
  // ================= 1: BIBO-Stabilität mit Tabelle =================
  {
    id: 'bibo-stabilitaet-glieder',
    bereich: 'theorie',
    titel: 'BIBO-Stabilität: Definition, Polbedingung, Tabelle P / PT1 / I / D / ungedämpftes PT2',
    quellen: 'V05 Folie 10–24 · V04 Folie 4 · V03 (Grundglieder)',
    stichworte: 'bibo stabilität stabil instabil grenzstabil bounded input bounded output pole realteil negativ imaginäre achse p-glied pt1 integrator i-glied d-glied pt2 ungedämpft dämpfung null dauerschwingung tabelle glieder stabilitätsbedingung',
    frage: 'Definieren Sie BIBO-Stabilität. Welche Bedingung gilt für die Pole? Beurteilen Sie P-, PT1-, I-, D-Glied und das ungedämpfte PT2-Glied (stabil / nicht stabil / grenzstabil) und begründen Sie.',
    antwort: [
      { t: 'zwischen', text: 'Definition' },
      { t: 'p', text: 'BIBO = Bounded Input, Bounded Output: Jedes begrenzte Eingangssignal liefert ein begrenztes Ausgangssignal. Test: Einheitssprung x_e = σ(t) aufschalten und prüfen, ob die Sprungantwort begrenzt bleibt.' },
      { t: 'zwischen', text: 'Bedingung an die Pole' },
      { t: 'p', text: 'G(s) = Z(s)/N(s) mit Zählergrad < Nennergrad. Pole s_i = Nullstellen von N(s). Die Sprungantwort besteht nach der Partialbruchzerlegung aus Termen P_i·e^(s_i·t):' },
      { t: 'formel', text: 'stabil  ⇔  Re{s_i} < 0  für alle Pole s_i' },
      { t: 'liste', items: [
        'Re{s_i} < 0 (linke Halbebene): Term klingt ab, stabil.',
        'Re{s_i} > 0 (rechte Halbebene): Term klingt auf, instabil.',
        'Re{s_i} = 0 (imaginäre Achse): Dauerschwingung bzw. konstanter Wert, grenzstabil.',
      ] },
      { t: 'svg', svg: svgSEbene, unterschrift: 's-Ebene: Pole links stabil, rechts instabil, auf der imaginären Achse grenzstabil (× = Pol).' },
      { t: 'zwischen', text: 'Tabelle typischer Glieder' },
      { t: 'tabelle', kopf: ['Glied', 'G(s)', 'Pole', 'Sprungantwort', 'Ergebnis'], zeilen: [
        ['P', 'K', 'keine', 'Sprung der Höhe K, begrenzt', 'stabil'],
        ['PT1', 'K/(1 + T·s)', 's = −1/T (links)', 'K·(1 − e^(−t/T)), Endwert K', 'stabil'],
        ['I', 'K_I/s', 's = 0 (einfach, auf der Im-Achse)', 'K_I·t, Rampe wächst unbegrenzt', 'nicht BIBO-stabil, grenzstabil (Pol bei 0)'],
        ['D', 'K_D·s', 'keine endlichen Pole (Zählergrad > Nennergrad)', 'K_D·δ(t), Impuls, nicht begrenzt', 'nicht BIBO-stabil, nicht realisierbar'],
        ['PT2, d = 0', 'K/(1 + T²·s²)', 's = ±j/T (auf der Im-Achse)', 'K·(1 − cos(t/T)), Dauerschwingung', 'grenzstabil'],
        ['PT2, 0 < d', 'K/(T²s² + 2dT·s + 1)', 'beide mit Re < 0', 'schwingt ab oder kriecht', 'stabil'],
        ['PT1 mit T < 0 (Mitkopplung)', 'K/(1 − |T|·s)', 's = +1/|T| (rechts)', 'wächst mit e^(t/|T|)', 'instabil'],
      ] },
      { t: 'hinweis', text: 'Der Prof nennt den Integrator „nicht stabil“ (Sprungantwort unbegrenzt). „Grenzstabil“ meint Pole auf der imaginären Achse (Dauerschwingung, Folie 22–24). Beim ungedämpften PT2 gibt es keinen Endwert, der Endwertsatz versagt. Kurz in der Klausur: I-Glied und D-Glied → „nicht stabil“, ungedämpftes PT2 → „grenzstabil“.' },
      { t: 'p', text: 'Beispiel der Folie 23: G(s) = 1/(s² + 25) hat Pole s = ±j·5, Dauerschwingung mit ω = 5.' },
      { t: 'link', ziel: 'a/stabilitaet-bedingung', text: 'Stabilitätsbedingung (Pole)' },
      { t: 'link', ziel: 'a/v05-bibo', text: 'BIBO in der Vorlesung 05' },
      { t: 'link', ziel: 'a/hurwitz-kriterium', text: 'Hurwitz: Stabilität ohne Pole auszurechnen' },
    ],
  },

  // ================= 2: Festwert-, Folge-, Zeitplanregelung =================
  {
    id: 'regelungsarten-festwert-folge-zeitplan',
    bereich: 'theorie',
    titel: 'Festwertregelung, Folgeregelung, Zeitplanregelung; Führungs- vs. Störverhalten',
    quellen: 'Standardbegriffe (DIN 19226) · V05 Folie 5, 35 (Führungs-/Störverhalten)',
    stichworte: 'festwertregelung folgeregelung nachlaufregelung zeitplanregelung programmregelung festwert sollwert konstant führungsverhalten störverhalten störgröße ausregeln führungsgröße w(t) regelungsarten',
    frage: 'Unterscheiden Sie Festwert-, Folge- und Zeitplanregelung und nennen Sie je ein Beispiel. Worin unterscheiden sich Führungsverhalten und Störverhalten?',
    antwort: [
      { t: 'zwischen', text: 'Unterscheidung nach der Führungsgröße w(t)' },
      { t: 'tabelle', kopf: ['Art', 'Führungsgröße w(t)', 'Hauptaufgabe', 'Beispiele'], zeilen: [
        ['Festwertregelung', 'konstant', 'Störungen ausregeln, Wert halten', 'Raumtemperatur (Thermostat), Drehzahl konstant, Tempomat, Füllstand im Tank'],
        ['Folgeregelung (Nachlaufregelung)', 'ändert sich zeitlich, vorher nicht bekannt', 'Der Regelgröße x(t) soll w(t) möglichst schnell folgen', 'Antenne/Solarpanel folgt der Sonne, Radar, Roboterarm folgt einer Bahn, Spurhalten'],
        ['Zeitplanregelung (Programmregelung)', 'nach festem, bekanntem Zeitplan vorgegeben', 'Sollwertverlauf w(t) abfahren', 'Temperaturprogramm im Härteofen oder Backofen, Heizung mit Nachtabsenkung'],
      ] },
      { t: 'zwischen', text: 'Führungs- und Störverhalten' },
      { t: 'p', text: 'Zwei Eingänge am Regelkreis: Führungsgröße W(s) und Störgröße Z(s). Beide wirken auf die Regelgröße (Superposition), G₀ = R·G₁·G₂ ist der offene Kreis:' },
      { t: 'formel', text: 'X(s) = G_W(s)·W(s) + G_Z(s)·Z(s)' },
      { t: 'formel', text: 'G_W(s) = G₀/(1 + G₀)   (Führungsübertragungsfunktion)' },
      { t: 'formel', text: 'G_Z(s) = G₂/(1 + G₀)   (Störübertragungsfunktion)' },
      { t: 'liste', items: [
        'Führungsverhalten: Wie schnell und wie genau folgt x(t) einer Änderung von w(t)? Wichtig bei Folge- und Zeitplanregelung.',
        'Störverhalten: Wie gut wird eine Störung z(t) ausgeregelt? Wichtig bei der Festwertregelung.',
        'Gleicher Nenner 1 + G₀ (gleiche Pole, gleiche Stabilität), aber unterschiedlicher Zähler, deshalb unterschiedlich gute Reaktion auf w und z.',
      ] },
      { t: 'hinweis', text: 'Die Begriffe Festwert-, Folge- und Zeitplanregelung stehen nicht auf den Vorlesungsfolien; sie sind die üblichen Normbegriffe. Stichwortartig antworten: Festwert = w konstant, Folge = w unbekannt veränderlich, Zeitplan = w nach Programm. Nicht verwechseln mit „Gain Scheduling“ (Reglerparameter wechseln mit dem Arbeitspunkt).' },
      { t: 'link', ziel: 'a/standardregelkreis', text: 'Standardregelkreis mit w, e, u, y, x, z' },
      { t: 'link', ziel: 'a/v05-regelfehler-nachtrag', text: 'Regelfehler E(s) aus W und Z' },
    ],
  },

  // ================= 3: PT1-Kennwerte aus der Sprungantwort =================
  {
    id: 'pt1-kennwerte-messung',
    bereich: 'theorie',
    titel: 'PT1 aus gemessener Sprungantwort: K, T (63 %, Tangente), 3T/5T, DGL',
    quellen: 'V04 Folie 4–6 (PT1, Tangente durch t = 0) · V03 (Grundglieder)',
    stichworte: 'pt1 sprungantwort messen ablesen K verstärkung zeitkonstante T 63 prozent tangente ursprung endwert 3T 5T 95 99 differentialgleichung T xa punkt + xa = K xe kennwerte strecke mit ausgleich rc-glied einschwingzeit',
    frage: 'Aus einer gemessenen Sprungantwort eines PT1-Gliedes sollen K und T bestimmt werden. Geben Sie Vorgehen, Übertragungsfunktion und DGL an.',
    antwort: [
      { t: 'zwischen', text: 'Modell' },
      { t: 'formel', text: 'DGL:  T·ẋ_a(t) + x_a(t) = K·x_e(t)' },
      { t: 'formel', text: 'G(s) = X_a(s)/X_e(s) = K/(1 + T·s)' },
      { t: 'formel', text: 'Sprung x_e = Δx_e·σ(t):   x_a(t) = K·Δx_e·(1 − e^(−t/T))' },
      { t: 'svg', svg: svgPT1Mess, unterschrift: 'Sprungantwort PT1: Endwert K·Δx_e, Tangente bei t = 0 schneidet den Endwert bei t = T, bei t = T sind 63 % erreicht.' },
      { t: 'zwischen', text: 'Ablesen' },
      { t: 'liste', nummeriert: true, items: [
        'Verstärkung: K = Δx_a / Δx_e = (Endwert − Anfangswert des Ausgangs) / Sprunghöhe am Eingang. Immer Differenzen nehmen, wenn die Größen nicht bei 0 starten.',
        'Zeitkonstante T, Methode 1: die Zeit, bei der der Ausgang 63,2 % seiner Gesamtänderung erreicht hat (1 − e^(−1) = 0,632).',
        'Zeitkonstante T, Methode 2: Tangente an die Kurve im Ursprung (t = 0) anlegen. Sie schneidet den Endwert bei t = T.',
        'Gegenprobe: bei 2T sind 86,5 %, bei 3T 95,0 %, bei 4T 98,2 %, bei 5T 99,3 % des Endwertes erreicht.',
      ] },
      { t: 'tabelle', kopf: ['t', 'T', '2T', '3T', '4T', '5T'], zeilen: [
        ['x_a / Endwert', '63,2 %', '86,5 %', '95,0 %', '98,2 %', '99,3 %'],
      ] },
      { t: 'zwischen', text: 'Beispiel (wie Folie 6: K = 2,2; T = 5 s)' },
      { t: 'p', text: 'Sprung am Eingang um 5 V, Ausgang geht von 0 auf 11 V: K = 11 V / 5 V = 2,2. 63,2 % von 11 V sind 6,95 V, erreicht bei t = 5 s, also T = 5 s.' },
      { t: 'formel', text: 'G(s) = 2,2/(1 + 5·s)      5·ẋ_a + x_a = 2,2·x_e' },
      { t: 'hinweis', text: 'Als „eingeschwungen“ gilt man nach etwa 3T (95 %) bis 5T (99 %). Die Tangente ist ungenau, wenn die Messung verrauscht ist; dann besser die 63 %-Marke nehmen. Das PT1 hat keine Verzugszeit: Es startet sofort mit der Steigung K/T. Bei S-förmiger Kurve (Wendepunkt) ist es kein PT1, dann siehe PTn mit T_U und T_G.' },
      { t: 'link', ziel: 'a/v04-pt1', text: 'PT1-Glied in der Vorlesung 04' },
      { t: 'link', ziel: 'a/kennwerte-sprungantwort', text: 'S-förmige Kurve: T_U, T_G, T_Σ' },
    ],
  },

  // ================= 4: Testsignale =================
  {
    id: 'testsignale-laplace',
    bereich: 'theorie',
    titel: 'Testsignale: Sprung, Rampe, Parabel, Dirac, Rechteckimpuls (Zeit- und Bildbereich)',
    quellen: 'V02 (Wichtige Funktionen, Laplace-Regeln, Rampe) · K1 A4',
    stichworte: 'testsignale sprung rampe parabel dirac stoß impuls rechteckimpuls rechteck laplace korrespondenz 1/s 1/s² 1/s³ verschiebungssatz verschiebungsregel einheitssprung sigma delta t²/2 totzeit integration',
    frage: 'Geben Sie die Zeitfunktion und die Laplace-Transformierte von Sprung, Rampe, Parabel und Dirac an. Wie transformiert man einen Rechteckimpuls?',
    antwort: [
      { t: 'tabelle', kopf: ['Signal', 'Zeitfunktion f(t), t ≥ 0', 'Laplace F(s)', 'Korrespondenz'], zeilen: [
        ['Dirac-Impuls', 'δ(t)', '1', 'δ(t) ○—● 1'],
        ['Einheitssprung', 'σ(t) = 1', '1/s', 'σ(t) ○—● 1/s'],
        ['Rampe', 't', '1/s²', 't ○—● 1/s²'],
        ['Parabel', 't²/2', '1/s³', 't²/2 ○—● 1/s³'],
      ] },
      { t: 'svg', svg: svgTestsignale, unterschrift: 'Die vier Testsignale mit Bildfunktion. Jedes Signal ist das Integral des vorigen.' },
      { t: 'formel', text: 'allgemein:  tⁿ⁻¹/(n − 1)! ○—● 1/sⁿ      (n = 1: σ(t), n = 2: t, n = 3: t²/2)' },
      { t: 'p', text: 'Zusammenhang: Integrieren im Zeitbereich = Multiplikation mit 1/s im Bildbereich. δ → σ → t → t²/2 entspricht 1 → 1/s → 1/s² → 1/s³.' },
      { t: 'p', text: 'Rampe von Hand: F(s) = ∫₀^∞ t·e^(−st) dt, partielle Integration mit u = t, v′ = e^(−st): F(s) = [−t·e^(−st)/s]₀^∞ + (1/s)·∫₀^∞ e^(−st) dt = 1/s².' },
      { t: 'zwischen', text: 'Rechteckimpuls (Höhe A, Dauer T₀)' },
      { t: 'p', text: 'Als Sprung bei t = 0 plus negativer, um T₀ verschobener Sprung schreiben:' },
      { t: 'formel', text: 'x(t) = A·σ(t) − A·σ(t − T₀)' },
      { t: 'p', text: 'Verschiebungssatz (Verschiebung nach rechts um T₀):' },
      { t: 'formel', text: 'f(t − T₀)·σ(t − T₀)  ○—●  e^(−T₀·s)·F(s)' },
      { t: 'formel', text: 'X(s) = A/s − A·e^(−T₀·s)/s = A·(1 − e^(−T₀·s))/s' },
      { t: 'svg', svg: svgRechteck, unterschrift: 'Rechteckimpuls = Sprung minus um T₀ verschobener Sprung.' },
      { t: 'hinweis', text: 'Grenzfall: A = 1/T₀ und T₀ → 0 ergibt den Dirac-Impuls, Fläche 1. Auf dem Blatt immer σ(t) hinschreiben, sonst ist nicht klar, dass das Signal für t < 0 null ist. Eine Totzeit T_t im Zeitbereich wird zum Faktor e^(−T_t·s) im Bildbereich.' },
      { t: 'link', ziel: 'a/sprung-dirac', text: 'Sprung und Dirac genauer' },
      { t: 'link', ziel: 'a/laplace-rechenregeln', text: 'Laplace-Rechenregeln' },
    ],
  },

  // ================= 5: PID-Parameter umrechnen =================
  {
    id: 'pid-parameter-umrechnen',
    bereich: 'theorie',
    titel: 'PID umrechnen: K_P, K_I, K_D ↔ K_P, T_N, T_V; Ablesen aus der Sprungantwort',
    quellen: 'V04 Folie 28–43 (PI, PID, Tangente tan α = K_P/T_n) · V06 (Nachstell-, Vorhaltezeit)',
    stichworte: 'pid parameter umrechnen parallelform reihenform K_P K_I K_D Nachstellzeit Vorhaltezeit T_N T_V T_n T_v umrechnung sprungantwort ablesen rampe steigung impuls integrierbeiwert differenzierbeiwert',
    frage: 'Rechnen Sie die Parallelform K_P + K_I/s + K_D·s in die Form K_P·(1 + 1/(T_N·s) + T_V·s) um (und zurück). Wie liest man die Parameter aus der Sprungantwort ab?',
    antwort: [
      { t: 'zwischen', text: 'Beide Schreibweisen' },
      { t: 'formel', text: 'R(s) = K_P + K_I/s + K_D·s' },
      { t: 'formel', text: 'R(s) = K_P·(1 + 1/(T_N·s) + T_V·s)' },
      { t: 'p', text: 'Koeffizientenvergleich: K_P ausklammern, K_P·(1/(T_N·s)) = K_I/s und K_P·T_V·s = K_D·s.' },
      { t: 'formel', text: 'T_N = K_P/K_I        T_V = K_D/K_P' },
      { t: 'formel', text: 'K_I = K_P/T_N        K_D = K_P·T_V' },
      { t: 'p', text: 'T_N heißt Nachstellzeit, T_V Vorhaltzeit (die Folien schreiben T_n und T_v). K_P bleibt in beiden Formen gleich.' },
      { t: 'zwischen', text: 'Zahlenbeispiel' },
      { t: 'p', text: 'K_P = 2, K_I = 0,5 s⁻¹, K_D = 1 s:' },
      { t: 'formel', text: 'T_N = 2/0,5 = 4 s        T_V = 1/2 = 0,5 s' },
      { t: 'formel', text: 'R(s) = 2·(1 + 1/(4·s) + 0,5·s)' },
      { t: 'zwischen', text: 'Ablesen aus der Sprungantwort (ideal PID, Eingangssprung der Höhe 1)' },
      { t: 'svg', svg: svgPidAblesen, unterschrift: 'Ideale PID-Sprungantwort: Impuls (D), Sprung auf K_P (P), danach Rampe (I). Rampe nach links verlängert trifft die Zeitachse bei −T_N.' },
      { t: 'liste', items: [
        'K_P: Wert der Ausgangsgröße direkt nach dem Sprung (nach dem Impuls) im Verhältnis zur Sprunghöhe.',
        'T_N: Rampe zurück bis zur Zeitachse verlängern, der Schnittpunkt liegt bei t = −T_N. Gleichwertig: Steigung der Rampe = K_P/T_N (tan α = K_P/T_N), also T_N = K_P/Steigung, und K_I = Steigung.',
        'T_V bzw. K_D: beim idealen D-Anteil das Gewicht des Impulses, K_D = K_P·T_V. Beim realen PID-T1 ist der Sprung K_P·(1 + T_V/T_P) hoch und klingt mit T_P ab, daraus T_V = (Höhe − K_P)·T_P/K_P.',
      ] },
      { t: 'hinweis', text: 'Im Bode-Diagramm (V04) liegen die Knickfrequenzen bei 1/T_N und 1/T_V. Ein Regler mit K_I = 0 hat kein T_N (T_N → ∞). Das ist die Parallelform; bei der in Reihe geschalteten Form (PI·PD) gelten andere Umrechnungen, die kamen in der Vorlesung nicht vor.' },
      { t: 'link', ziel: 'a/pid-ideal-real', text: 'PID ideal und real: Sprungantwort und G(s)' },
      { t: 'link', ziel: 'a/v04-pid-regler', text: 'PID und PID-T1 in der Vorlesung 04' },
      { t: 'link', ziel: 'pid', text: 'PID-Rechner' },
    ],
  },

  // ================= 6: Steuerung oder Regelung im Alltag =================
  {
    id: 'steuerung-oder-regelung-alltag',
    bereich: 'theorie',
    titel: 'Steuerung oder Regelung? Merkregel und acht Alltagsgeräte',
    quellen: 'V01 (Steuerung, Regelung, Beispiele) · K1 A3 · K2 A3',
    stichworte: 'steuerung oder regelung entscheiden merkregel alltag beispiele toaster mischbatterie dusche zeitschaltuhr ampel heizkörper thermostat tempomat kühlschrank fliehkraftregler rückführung messen open loop closed loop wirkungsfluss',
    frage: 'Entscheiden Sie bei den folgenden Geräten, ob eine Steuerung oder eine Regelung vorliegt, und begründen Sie: Toaster, Mischbatterie, Rasensprenger mit Zeitschaltuhr, Ampel mit Festzeitprogramm, Heizkörper mit Thermostatventil, Tempomat, Kühlschrank, Fliehkraftregler.',
    antwort: [
      { t: 'zwischen', text: 'Merkregel' },
      { t: 'p', text: 'Frage stellen: Wird die Größe, die beeinflusst werden soll (die Regelgröße), gemessen und mit dem Sollwert verglichen und zurückgeführt?' },
      { t: 'liste', items: [
        'Ja: geschlossener Wirkungskreis, Rückführung, Soll-Istwert-Vergleich: Regelung (closed loop).',
        'Nein: offener Wirkungsfluss, der Ausgang wirkt nicht auf den Eingang zurück: Steuerung (open loop, feedforward).',
      ] },
      { t: 'zwischen', text: 'Acht Beispiele' },
      { t: 'tabelle', kopf: ['Gerät', 'Beeinflusste Größe', 'Zurückgeführt?', 'Ergebnis'], zeilen: [
        ['Toaster mit Zeitregler', 'Bräunung', 'nein, nur Zeit eingestellt, Bräunung nicht gemessen', 'Steuerung'],
        ['Mischbatterie (Hahn von Hand)', 'Wassertemperatur', 'nein, Temperatur wird nicht zurückgeführt', 'Steuerung'],
        ['Rasensprenger mit Zeitschaltuhr', 'Bodenfeuchte', 'nein, läuft nach Uhr, nicht nach Feuchte', 'Steuerung'],
        ['Ampel mit Festzeitprogramm', 'Verkehrsfluss', 'nein, Programm unabhängig vom Verkehr', 'Steuerung'],
        ['Heizkörper mit Thermostatventil', 'Raumtemperatur', 'ja, Fühler misst, Ventil stellt nach', 'Regelung'],
        ['Tempomat', 'Fahrgeschwindigkeit', 'ja, Geschwindigkeit wird gemessen und verglichen', 'Regelung'],
        ['Kühlschrank mit Thermostat', 'Innentemperatur', 'ja, Fühler schaltet den Kompressor (Zweipunktregler)', 'Regelung'],
        ['Fliehkraftregler (Dampfmaschine)', 'Drehzahl', 'ja, Kugeln messen die Drehzahl und schließen über den Hebel das Ventil (Gegenkopplung)', 'Regelung'],
      ] },
      { t: 'zwischen', text: 'Fallen' },
      { t: 'liste', items: [
        'Es kommt nur darauf an, ob die Regelgröße selbst zurückgeführt wird. Eine Störgrößenaufschaltung misst die Störung z, nicht die Regelgröße x: bleibt eine Steuerung.',
        'Ohne Tempomat regelt der Fahrer (Mensch als Regler: sieht den Tacho, bewegt das Gaspedal). Das Auto allein ist dann Strecke.',
        'Eine Regelung wird zur Steuerung, wenn die Rückführung wirkungslos wird, z. B. Sensorausfall oder Stellgröße in der Begrenzung (Ventil ganz offen).',
        'Steuerung hat keine Stabilitätsprobleme durch Rückkopplung, kann aber Störungen nicht ausgleichen. Regelung gleicht Störungen aus, kann aber instabil werden.',
      ] },
      { t: 'link', ziel: 'a/steuerung', text: 'Steuerung (Definition, Skizze)' },
      { t: 'link', ziel: 'a/regelung', text: 'Regelung (Definition, Skizze)' },
      { t: 'link', ziel: 'a/steuerung-regelung-beispiele', text: 'Weitere Beispiele, Regelung → Steuerung' },
      { t: 'link', ziel: 'a/v07-stoergroessenaufschaltung', text: 'Störgrößenaufschaltung' },
    ],
  },

  // ================= 7: Wurzelortskurve grob skizzieren =================
  {
    id: 'wok-grob-skizzieren',
    bereich: 'theorie',
    titel: 'Wurzelortskurve: Start, Ende, Stabilitätsgrenze, grobe Skizze in der Klausur',
    quellen: 'V05 Folie 25–27 (Definition, Beispiel 3. Ordnung) · Regeln für die grobe Skizze: Standard (nicht auf den Folien)',
    stichworte: 'wurzelortskurve WOK root locus skizze grob start pole offener kreis ende nullstellen unendlich asymptoten ast äste K krit stabilitätsgrenze imaginäre achse schnittpunkt reglerverstärkung geschlossener kreis N+KZ=0 symmetrie reelle achse',
    frage: 'Was ist eine Wurzelortskurve? Wo beginnen und enden die Äste? Wie bestimmt man die Stabilitätsgrenze und wie skizziert man die WOK grob?',
    antwort: [
      { t: 'zwischen', text: 'Definition' },
      { t: 'p', text: 'Die Wurzelortskurve (WOK) zeigt in der s-Ebene, wie sich die Pole des geschlossenen Regelkreises bewegen, wenn die Reglerverstärkung K von 0 bis ∞ wächst. Offener Kreis G₀(s) = K·Z(s)/N(s) mit Strecke und P-Regler:' },
      { t: 'formel', text: 'Pole von G_W = G₀/(1 + G₀):   N(s) + K·Z(s) = 0   (⇔ 1 + G₀(s) = 0)' },
      { t: 'zwischen', text: 'Start und Ende der Äste' },
      { t: 'liste', items: [
        'Anzahl der Äste = Grad n des Nenners (Ordnung des Kreises). Die WOK ist symmetrisch zur reellen Achse.',
        'Start bei K = 0: in den Polen des offenen Kreises G₀ (Nullstellen von N, mit × markiert).',
        'Ende bei K → ∞: m Äste enden in den Nullstellen von G₀ (○), die übrigen n − m Äste laufen ins Unendliche.',
        'Stabil, solange alle Äste in der linken Halbebene liegen. Die Stabilitätsgrenze K_krit liegt dort, wo ein Ast die imaginäre Achse schneidet.',
      ] },
      { t: 'zwischen', text: 'Grobe Skizze in vier Schritten' },
      { t: 'liste', nummeriert: true, items: [
        'Pole (×) und Nullstellen (○) von G₀ in die s-Ebene eintragen.',
        'Reelle Achse: Ein Stück gehört zur WOK, wenn rechts davon eine ungerade Anzahl von Polen und Nullstellen liegt.',
        'Ins Unendliche laufende Äste: n − m Asymptoten, Winkel (2k + 1)·180°/(n − m), Schwerpunkt auf der reellen Achse bei (Σ Pole − Σ Nullstellen)/(n − m).',
        'Äste von den Polen zu den Nullstellen bzw. den Asymptoten verbinden, Pfeil in Richtung wachsendes K. Schnittpunkt mit der imaginären Achse und K_krit mit Hurwitz bestimmen.',
      ] },
      { t: 'zwischen', text: 'Beispiel: G₀(s) = K/(s + 1)³' },
      { t: 'p', text: 'n = 3, m = 0: dreifacher Pol bei −1, drei Asymptoten unter 60°, 180°, 300°, Schwerpunkt bei −1. Hier genau: (s + 1)³ + K = 0 ⇒ s = −1 + ∛K·e^(j·60°)…, die Äste sind Geraden.' },
      { t: 'svg', svg: svgWok, unterschrift: 'WOK von K/(s + 1)³: drei Äste verlassen den dreifachen Pol bei −1; die schrägen Äste schneiden die Im-Achse bei ±j√3 für K = 8.' },
      { t: 'formel', text: 'N + K·Z = s³ + 3s² + 3s + 1 + K    Hurwitz: 3·3 > 1·(1 + K)  ⇒  K < 8' },
      { t: 'p', text: 'Probe am Schnittpunkt: s = j√3 für K = 8, denn (j√3 + 1)³ = −8. Für K < 8 stabil, für K = 8 grenzstabil (Dauerschwingung mit ω = √3), für K > 8 instabil.' },
      { t: 'zwischen', text: 'Zweites Beispiel: G₀(s) = K/(s·(s + 1))' },
      { t: 'p', text: 'N + K·Z = s² + s + K = 0 ⇒ s = −½ ± √(¼ − K). Start bei 0 und −1, die Äste treffen sich bei K = ¼ in s = −½ und laufen dann senkrecht (Re = −½) ins Unendliche, immer stabil.' },
      { t: 'hinweis', text: 'Auf den Folien stehen nur Definition, N + Z = 0 und das 3.-Ordnung-Beispiel. Die Konstruktionsregeln (Start/Ende, reelle Achse, Asymptoten) sind Standardwissen. In der Klausur reichen ein Gerüst mit Start in den Polen, Pfeilen und dem Schnittpunkt K_krit, den Hurwitz liefert.' },
      { t: 'link', ziel: 'a/v05-wurzelortskurve', text: 'WOK in der Vorlesung 05' },
      { t: 'link', ziel: 'hurwitz', text: 'Hurwitz-Rechner für K_krit' },
    ],
  },

  // ================= 8: Bode-Diagramm Grundlagen =================
  {
    id: 'bode-grundlagen-pt1',
    bereich: 'theorie',
    titel: 'Bode-Diagramm Grundlagen: dB, Phase, Knickfrequenz 1/T beim PT1',
    quellen: 'V03 Folie 15–20 (Frequenzgang, Betrag in dB, Phase) · V05 Folie 30–33 (Durchtrittsfrequenz) · V04',
    stichworte: 'bode diagramm betrag dB 20 lg phase frequenzgang G(jω) amplitudengang phasengang knickfrequenz eckfrequenz 1/T pt1 −3 dB −45 grad −20 dB pro dekade asymptote durchtrittsfrequenz logarithmisch',
    frage: 'Wie ist das Bode-Diagramm aufgebaut? Skizzieren Sie Betrag und Phase eines PT1-Gliedes und geben Sie die Werte an der Knickfrequenz an.',
    antwort: [
      { t: 'zwischen', text: 'Aufbau' },
      { t: 'p', text: 'Frequenzgang: s = jω in G(s) einsetzen. Aufteilung in Betrag und Phase, ω logarithmisch aufgetragen:' },
      { t: 'formel', text: '|G(jω)| = √(Re² + Im²)        φ(ω) = ∠G(jω) = arctan(Im/Re)' },
      { t: 'formel', text: '|G(jω)| in dB = 20·lg|G(jω)| = 20·lg|X_a/X_e|' },
      { t: 'tabelle', kopf: ['Faktor |G|', '0,1', '0,5', '1/√2 ≈ 0,707', '1', '√2', '2', '10', '100'], zeilen: [
        ['dB', '−20', '−6', '−3', '0', '+3', '+6', '+20', '+40'],
      ] },
      { t: 'hinweis', text: 'Durchtrittsfrequenz ω_D: |G(jω_D)| = 1, also 0 dB. Reihenschaltung G₁·G₂: dB-Werte und Phasen werden addiert.' },
      { t: 'zwischen', text: 'PT1-Glied G(s) = K/(1 + T·s)' },
      { t: 'formel', text: 'G(jω) = K/(1 + jωT)      |G| = K/√(1 + (ωT)²)      φ = −arctan(ωT)' },
      { t: 'svg', svg: svgBode, unterschrift: 'Bode-Diagramm PT1 (hier K = 1, also 0 dB): oben Betrag mit Asymptoten, unten Phase.' },
      { t: 'tabelle', kopf: ['Frequenz', '|G| in dB', 'Phase φ'], zeilen: [
        ['ω ≪ 1/T', '20·lg K (waagerecht)', '0°'],
        ['ω = 0,1/T', '20·lg K − 0,04 dB', '−5,7°'],
        ['ω = 1/T (Knickfrequenz)', '20·lg K − 3 dB (|G| = K/√2)', '−45°'],
        ['ω = 10/T', '20·lg K − 20 dB', '−84,3°'],
        ['ω ≫ 1/T', 'fällt mit −20 dB/Dekade', '−90°'],
      ] },
      { t: 'p', text: 'Asymptotenkonstruktion: waagerechte Gerade bei 20·lg K bis ω = 1/T, dann Gerade mit −20 dB/Dekade (bei jeder Verzehnfachung von ω ein Zehntel des Betrags). Die wirkliche Kurve liegt am Knick um 3 dB darunter.' },
      { t: 'zwischen', text: 'Beispiel der Vorlesung: G(jω) = 1/(jω + 3)' },
      { t: 'p', text: 'Umformen: 1/(jω + 3) = (1/3)/(1 + jω/3). Also K = 1/3 (20·lg(1/3) = −9,5 dB), T = 1/3 s, Knickfrequenz ω = 3 rad/s.' },
      { t: 'formel', text: '|G(j3)| = 1/√(9 + 9) = 0,236 = −12,5 dB      φ = −arctan(1) = −45°' },
      { t: 'zwischen', text: 'Weitere Grundglieder (Steigung / Phase)' },
      { t: 'liste', items: [
        'P-Glied: waagerecht bei 20·lg K, Phase 0°.',
        'I-Glied: −20 dB/Dekade durch 0 dB bei ω = K_I, Phase −90° (konstant).',
        'D-Glied: +20 dB/Dekade, Phase +90°.',
        'PT1: wie oben, Knick bei 1/T, Phase 0° → −90°.',
      ] },
      { t: 'hinweis', text: 'Folien nennen die dB-Definition, den Betrag, die Phase und ω_D. Die Angaben zur Knickfrequenz (−3 dB, −45°, −20 dB/Dekade) sind die übliche Herleitung aus G(jω) = K/(1 + jωT) und nachgerechnet; Python control zeichnet das Diagramm direkt.' },
      { t: 'link', ziel: 'a/v05-bode-verfahren', text: 'Bode-Verfahren: Phasenreserve, Amplitudenreserve, ω_D' },
      { t: 'link', ziel: 'a/v04-pt1', text: 'PT1-Glied' },
    ],
  },
];
