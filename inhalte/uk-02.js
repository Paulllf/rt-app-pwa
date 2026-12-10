// Übungsklausur 02: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Quelle: Übungsklausuren RT 1–3 (Mika), Aufgaben + Lösungen; jede Rechenaufgabe mit App-Rechner und python3/numpy nachgerechnet.

// ---------- kleine Zeichenhelfer (nur currentColor) ----------
const T = (x, y, s, a = 'middle', g = 12) => `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${g}" text-anchor="${a}" fill="currentColor">${s}</text>`;
const L = (x1, y1, x2, y2, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.5" ${ex}/>`;
const PF = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a), px = -Math.sin(a) * 3, py = Math.cos(a) * 3;
  return L(x1, y1, bx.toFixed(1), by.toFixed(1)) + `<polygon points="${x2},${y2} ${(bx + px).toFixed(1)},${(by + py).toFixed(1)} ${(bx - px).toFixed(1)},${(by - py).toFixed(1)}" fill="currentColor"/>`;
};
const K = (x, y, b, h, s) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>` + T(x + b / 2, y + h / 2 + 4, s, 'middle', 13);
const O = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
const P = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor"/>`;
const svg = (vb, inhalt) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inhalt}</svg>`;

// Aufgabenbild A12: Vorsteuerung S, Regler R, Strecke G, Störung Z
const svgA12 = svg('0 0 520 190',
  T(10, 112, 'W(s)', 'start', 13) + L(50, 108, 110, 108) + P(110, 108) + L(110, 108, 110, 40) + PF(110, 40, 215, 40) + K(215, 25, 50, 30, 'S(s)') +
  L(265, 40, 330, 40) + PF(330, 40, 330, 99) + PF(110, 108, 150, 108) + O(160, 108) + T(150, 128, '−', 'middle', 13) +
  PF(169, 108, 215, 108) + K(215, 93, 50, 30, 'R(s)') + L(265, 108, 321, 108) + O(330, 108) + T(342, 92, '+', 'start', 13) + T(310, 94, '+', 'start', 13) +
  PF(339, 108, 385, 108) + K(385, 93, 50, 30, 'G(s)') + L(435, 108, 465, 108) + O(472, 108) + PF(472, 40, 472, 99) + T(472, 30, 'Z(s)', 'middle', 13) + T(484, 92, '+', 'start', 13) +
  L(481, 108, 500, 108) + P(500, 108) + PF(500, 108, 515, 108) + T(515, 128, 'X(s)', 'end', 13) +
  L(500, 108, 500, 168) + L(500, 168, 160, 168) + PF(160, 168, 160, 117));

// Skizze A7: Sprungantwort PI-Regler
const svgPI = svg('0 0 260 150',
  PF(40, 120, 245, 120) + PF(40, 120, 40, 10) + T(248, 135, 't', 'start', 13) + T(46, 18, 'h(t)', 'start', 13) +
  L(40, 85, 210, 35) + L(25, 120, 40, 85, 'stroke-dasharray="4 3"') + L(40, 85, 36, 85) + T(34, 89, 'K_P', 'end') +
  L(36, 50, 44, 50) + T(34, 54, '2K_P', 'end') + L(40, 50, 125, 50, 'stroke-dasharray="3 3" stroke-width="1"') + L(125, 50, 125, 120, 'stroke-dasharray="3 3" stroke-width="1"') +
  T(125, 135, 'T_N', 'middle') + T(25, 135, '−T_N', 'middle'));

// Skizze A9: Standardregelkreis
const svgKreis = svg('0 0 560 200',
  T(5, 78, 'w(t)', 'start', 13) + PF(40, 74, 94, 74) + O(104, 74) + T(92, 98, '−', 'middle', 13) + PF(113, 74, 150, 74) + T(130, 66, 'e') +
  K(150, 59, 56, 30, 'R(s)') + PF(206, 74, 240, 74) + T(222, 66, 'u') + K(240, 59, 66, 30, 'Steller') + PF(306, 74, 335, 74) + T(320, 66, 'y') +
  K(335, 59, 76, 30, 'Stellglied') + PF(411, 74, 440, 74) + K(440, 59, 56, 30, 'G(s)') +
  PF(468, 20, 468, 59) + T(468, 14, 'z(t)', 'middle', 13) + L(496, 74, 525, 74) + P(525, 74) + PF(525, 74, 552, 74) + T(545, 62, 'x(t)', 'end', 13) +
  L(525, 74, 525, 160) + L(525, 160, 340, 160) + K(250, 145, 90, 30, 'Messeinrichtung') + L(250, 160, 104, 160) + L(104, 160, 104, 83) + PF(104, 100, 104, 83) + T(120, 152, 'r', 'middle', 13) +
  T(180, 40, 'Regler', 'middle', 11) + T(323, 120, 'Stelleinrichtung', 'middle', 11) + T(455, 120, 'Strecke', 'middle', 11));

// Schaltbild A13: R, L in Reihe, C parallel zum Ausgang
const svgRLC = svg('0 0 340 150',
  O(30, 30) + O(310, 30) + O(30, 120) + O(310, 120) + L(39, 30, 70, 30) + K(70, 18, 50, 24, 'R') + L(120, 30, 160, 30) + K(160, 18, 50, 24, 'L') + L(210, 30, 310 - 9, 30) +
  P(250, 30) + L(250, 30, 250, 62) + L(238, 62, 262, 62) + L(238, 72, 262, 72) + L(250, 72, 250, 120) + T(268, 72, 'C', 'start', 13) + L(39, 120, 301, 120) + P(250, 120) +
  PF(30, 50, 30, 100) + T(18, 80, 'u_e', 'end', 13) + PF(310, 50, 310, 100) + T(322, 80, 'u_a', 'start', 13));


export const ANTWORTEN = [
  // ================= Teil 1: Theorie =================
  {
    id: 'uk2-a1', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A1',
    titel: 'Steuerung und Regelung gegenüberstellen', quellen: 'Übungsklausur 2 (Mika) · A1', punkte: 3,
    stichworte: 'steuerung regelung tabelle open loop closed loop feedforward feedback gegenüberstellen vergleich',
    frage: [{ t: 'p', text: 'Stellen Sie Steuerung und Regelung in einer Tabelle gegenüber. Vergleichen Sie mindestens drei Merkmale und nennen Sie die englischen Fachbegriffe.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Merkmal', 'Steuerung', 'Regelung'], zeilen: [
        ['Wirkungsablauf', 'offen', 'geschlossen (Rückführung)'],
        ['Messung von x', 'nein', 'ja, Soll-Ist-Vergleich'],
        ['Störungen', 'werden nicht ausgeglichen', 'werden ausgeregelt'],
        ['Stabilität', 'bei stabiler Strecke unkritisch', 'kann instabil werden'],
        ['Englisch', 'open loop / feedforward control', 'closed loop / feedback control'],
      ] },
      { t: 'hinweis', text: 'Mindestens drei Merkmale verlangt, die Zeile „Englisch“ ist Pflicht. Die Tabelle stimmt mit Mikas Lösung und den Karten Steuerung/Regelung überein.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/steuerung', text: 'Karte Steuerung' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte Regelung' },
    ],
    geprueft: 'Wissensfrage, Inhalt gegen Karten Steuerung/Regelung gelesen',
  },
  {
    id: 'uk2-a2', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A2',
    titel: 'Heizkörper-Thermostat: Größen zuordnen', quellen: 'Übungsklausur 2 (Mika) · A2', punkte: 3,
    stichworte: 'thermostat heizkörper führungsgröße regelgröße stellgröße störgröße regler strecke messeinrichtung zuordnen raumtemperatur',
    frage: [{ t: 'p', text: 'Ein Heizkörper-Thermostat regelt die Raumtemperatur. Ordnen Sie zu: Führungsgröße w, Regelgröße x, Stellgröße y, Störgröße z, Regler, Strecke und Messeinrichtung.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Größe / Teil', 'Beim Thermostat'], zeilen: [
        ['w Führungsgröße', 'am Thermostat eingestellte Solltemperatur'],
        ['x Regelgröße', 'Raumtemperatur'],
        ['y Stellgröße', 'Ventilhub bzw. Heizwasserstrom'],
        ['z Störgröße', 'offenes Fenster, Außentemperatur, Sonne'],
        ['Regler', 'Thermostatkopf'],
        ['Strecke', 'Heizkörper und Raum'],
        ['Messeinrichtung', 'Temperaturfühler (Dehnstoffelement)'],
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/standardregelkreis', text: 'Karte Standardregelkreis (Namen der Größen)' },
    ],
    geprueft: 'Wissensfrage, gegen Standardregelkreis-Karte gelesen',
  },
  {
    id: 'uk2-a3', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A3',
    titel: 'Tempomat: Regelung, Stellgrößenbeschränkung', quellen: 'Übungsklausur 2 (Mika) · A3', punkte: 4,
    stichworte: 'tempomat regelung steigung vollgas stellgrößenbeschränkung anschlag windup anti-windup verhält sich wie steuerung',
    frage: [{ t: 'p', text: 'Ein Tempomat hält die Geschwindigkeit eines Fahrzeugs konstant. Begründen Sie, warum es sich um eine Regelung handelt. An einer sehr steilen Steigung gibt der Motor bereits Vollgas und das Fahrzeug wird trotzdem langsamer. Was ist hier passiert und wie verhält sich der Regelkreis in diesem Zustand?' }],
    antwort: [
      { t: 'p', text: 'Regelung, weil die Ist-Geschwindigkeit gemessen, mit der Wunschgeschwindigkeit verglichen und das Gas nachgestellt wird (geschlossener Kreis, Rückführung).' },
      { t: 'p', text: 'Steigung: Die Stellgröße ist am Anschlag (Stellgrößenbeschränkung). Der Regler kann nicht mehr weiter eingreifen, der Kreis ist praktisch offen und verhält sich wie eine Steuerung. Es bleibt eine Regelabweichung; ein I-Anteil läuft weiter hoch (Windup, Abhilfe: Anti-Windup).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte Regelung' },
      { t: 'link', ziel: 'a/steuerung-regelung-beispiele', text: 'Karte Beispiele, „Regelung → Steuerung“' },
    ],
    geprueft: 'Wissensfrage; Aussage gegen Karte „Regelung → Steuerung“ gelesen',
  },
  {
    id: 'uk2-a4', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A4',
    titel: 'LTI, Linearität, Zeitinvarianz', quellen: 'Übungsklausur 2 (Mika) · A4', punkte: 5,
    stichworte: 'lti linear time-invariant linearität superposition zeitinvarianz y=3u+2 y=t·u affin',
    frage: [{ t: 'p', text: 'Wofür steht LTI und welche zwei Eigenschaften hat ein LTI-System? Geben Sie die zugehörigen Gleichungen an. Prüfen Sie: a) Ist das System y(t) = 3u(t) + 2 linear? b) Ist das System y(t) = t·u(t) zeitinvariant?' }],
    antwort: [
      { t: 'p', text: 'LTI = linear, time-invariant (linear, zeitinvariant).' },
      { t: 'formel', text: 'Linearität:     u = c₁u₁ + c₂u₂  ⇒  y = c₁y₁ + c₂y₂\nZeitinvarianz:  u(t − t₀)  ↦  y(t − t₀)' },
      { t: 'p', text: 'a) y = 3u + 2' },
      { t: 'formel', text: 'u = 0 ergibt y = 2 ≠ 0\nSuperposition: 3(u₁ + u₂) + 2 ≠ y₁ + y₂ = 3u₁ + 3u₂ + 4\n⇒ nicht linear (nur affin)' },
      { t: 'p', text: 'b) y = t·u(t)' },
      { t: 'formel', text: 'Eingang u(t − t₀) ergibt Ausgang t·u(t − t₀)\nverschobener Ausgang wäre (t − t₀)·u(t − t₀)\n⇒ nicht zeitinvariant' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe a) mit u₁ = 1, u₂ = 2: 3·3 + 2 = 11, aber y₁ + y₂ = 5 + 8 = 13 → nicht linear.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/lti-system', text: 'Karte LTI-System' },
    ],
    geprueft: 'Zahlenprobe a) mit python3 (11 ≠ 13); Karte LTI-System',
  },
  {
    id: 'uk2-a5', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A5',
    titel: 'Laplace-Regeln, Dämpfungssatz, Verschiebungssatz', quellen: 'Übungsklausur 2 (Mika) · A5', punkte: 5,
    stichworte: 'laplace rechenregeln dämpfungssatz verschiebungssatz e^-2t sin(3t) sprung verschoben linearität differentiation integration',
    frage: [{ t: 'p', text: 'Nennen Sie vier Rechenregeln der Laplace-Transformation. Berechnen Sie mit der passenden Regel a) L{e^(−2t)·sin(3t)}  (gegeben: sin(ωt) ○—● ω/(s² + ω²))   b) L{σ(t − 4)}.' }],
    antwort: [
      { t: 'liste', items: ['Linearität: ℒ{a·f + b·g} = a·F(s) + b·G(s)', 'Differentiation: ℒ{ḟ(t)} = s·F(s) − f(0)  (bei f(0) = 0: s·F(s))', 'Integration: ℒ{∫f dτ} = F(s)/s', 'Verschiebung (Zeit): ℒ{f(t − t₀)} = e^(−t₀s)·F(s)'] },
      { t: 'p', text: 'a) Dämpfungssatz: ℒ{e^(−at)·f(t)} = F(s + a), hier a = 2, ω = 3:' },
      { t: 'formel', text: 'ℒ{e^(−2t)·sin(3t)} = 3 / ((s + 2)² + 9)' },
      { t: 'p', text: 'b) Verschiebungssatz mit ℒ{σ(t)} = 1/s:' },
      { t: 'formel', text: 'ℒ{σ(t − 4)} = e^(−4s) / s' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe a) numerisch: ∫₀^∞ e^(−2t)·sin(3t)·e^(−t) dt = 0,16667 = 3/(3² + 9) bei s = 1. Mika nennt als Regeln „Linearität, Differentiation, Integration, Verschiebung“ (Formeln siehe Karte); der Dämpfungssatz ist eine fünfte Regel.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/laplace-rechenregeln', text: 'Karte Laplace-Rechenregeln' },
    ],
    geprueft: 'Numerische Laplace-Integration (numpy) bei s = 1: 0,16667 ✓',
  },
  {
    id: 'uk2-a6', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A6',
    titel: 'Inverse Laplace-Transformation', quellen: 'Übungsklausur 2 (Mika) · A6', punkte: 6,
    stichworte: 'inverse laplace rücktransformation korrespondenz 1-e^(-t/T) t·e^(-at) pt1 sprungantwort',
    frage: [
      { t: 'p', text: 'Bestimmen Sie die inverse Laplace-Transformierte von' },
      { t: 'formel', text: 'F(s) = 6 / (s(1 + 3s)) + 2 / (s + 4)²' },
      { t: 'p', text: 'mit den Korrespondenzen  1 − e^(−t/T) ○—● 1/(s(1 + Ts))  und  t·e^(−at) ○—● 1/(s + a)².' },
    ],
    antwort: [
      { t: 'formel', text: '6 · 1/(s(1 + 3s))  ●—○  6·(1 − e^(−t/3))        (T = 3)\n2 · 1/(s + 4)²      ●—○  2t·e^(−4t)             (a = 4)' },
      { t: 'formel', text: 'f(t) = 6·(1 − e^(−t/3)) + 2t·e^(−4t)' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt, jeder Summand passt direkt auf eine gegebene Korrespondenz (keine PBZ nötig). Der App-Rechner geht beim zweiten Summanden über eine überflüssige PBZ (A = 0), das Ergebnis ist dasselbe.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Modus inverse Laplace)' },
      { t: 'hinweis', text: 'Modus „Laplace/Korrespondenz“, Ausdruck: 6/(s(1+3s)) + 2/(s+4)^2 → f(t) = 6(1 − e^(−t/3)) + 2t·e^(−4t).' },
    ],
    geprueft: 'App-Rechner pbz (Modus laplace) ✓; numerische Laplace-Integration von f(t) bei s = 1: 1,58 = F(1) ✓',
  },
  {
    id: 'uk2-a7', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A7',
    titel: 'PI-Regler: G(s), Sprungantwort, K_P, T_N, K_I', quellen: 'Übungsklausur 2 (Mika) · A7', punkte: 8,
    stichworte: 'pi-regler nachstellzeit tn kp ki sprungantwort steigung i-anteil bleibende regelabweichung',
    frage: [{ t: 'p', text: 'Geben Sie die Übertragungsfunktion eines PI-Reglers in beiden üblichen Schreibweisen an und skizzieren Sie seine Sprungantwort. Bei einem Versuch springt die Reglerausgangsgröße bei einem Einheitssprung von e(t) sofort auf 2,5 und erreicht nach 3 s den Wert 4. Bestimmen Sie K_P, T_N und K_I. Was bedeutet die Nachstellzeit anschaulich? Warum beseitigt der I-Anteil eine bleibende Regelabweichung?' }],
    antwort: [
      { t: 'formel', text: 'G_PI(s) = K_P·(1 + 1/(T_N·s)) = K_P + K_I/s,     K_I = K_P/T_N' },
      { t: 'svg', svg: svgPI, unterschrift: 'Sprungantwort PI: Sprung auf K_P, dann Gerade mit Steigung K_P/T_N; bei t = T_N ist h = 2K_P' },
      { t: 'formel', text: 'Sprung bei t = 0:  K_P = 2,5\nSteigung = (4 − 2,5)/3 s = 0,5 s⁻¹ = K_P/T_N\nT_N = K_P / Steigung = 2,5 / 0,5 = 5 s\nK_I = K_P/T_N = 2,5/5 = 0,5 s⁻¹' },
      { t: 'p', text: 'Nachstellzeit: Zeit, nach der der I-Anteil so viel beigetragen hat wie der P-Anteil (h(T_N) = 2K_P).' },
      { t: 'p', text: 'I-Anteil: integriert, solange e ≠ 0, die Stellgröße ändert sich also weiter. Ruhe kehrt erst bei e = 0 ein, deshalb keine bleibende Regelabweichung.' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Die App hat keinen eigenen PI-Rechner für die Aufgabe; Rechnung mit python3 geprüft: Steigung 0,5, T_N = 5.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/pid-ideal-real', text: 'Karte PID ideal/real (G(s), Sprungantwort)' },
      { t: 'link', ziel: 'a/regler-sprungantworten', text: 'Karte Regler-Sprungantworten (PI skizzieren)' },
      { t: 'link', ziel: 'a/stationaere-genauigkeit', text: 'Karte stationäre Genauigkeit (warum I-Anteil)' },
    ],
    geprueft: 'python3: Steigung (4−2,5)/3 = 0,5, T_N = 2,5/0,5 = 5 ✓. Kein App-Rechner nötig.',
  },
  {
    id: 'uk2-a8', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A8',
    titel: 'Wendetangente, K_S, Chien-Hrones-Reswick PI/PID', quellen: 'Übungsklausur 2 (Mika) · A8', punkte: 8,
    stichworte: 'wendetangente tu tg ks chien hrones reswick chr führung aperiodisch pi pid einstellwerte',
    frage: [
      { t: 'p', text: 'An einer Strecke wird ein Sprungversuch gemacht: Der Eingang springt von 2 auf 5, der Ausgang ändert sich von 10 auf 16. Mit der Wendetangente werden T_U = 4 s und T_G = 20 s abgelesen.' },
      { t: 'p', text: 'a) Erläutern Sie, wie T_U und T_G mit der Wendetangente bestimmt werden. Bestimmen Sie die Streckenverstärkung K_S.' },
      { t: 'p', text: 'b) Bestimmen Sie nach Chien, Hrones, Reswick (Führungsverhalten, aperiodisch) die Einstellwerte für einen PI-Regler (K_P = 0,35·T_G/(T_U·K_S), T_N = 1,2·T_G) und einen PID-Regler (K_P = 0,6·T_G/(T_U·K_S), T_N = T_G, T_V = 0,5·T_U).' },
    ],
    antwort: [
      { t: 'p', text: 'a) Tangente im Wendepunkt der Sprungantwort anlegen. T_U: vom Sprungzeitpunkt bis zum Schnitt der Tangente mit der Anfangswertlinie. T_G: von dort bis zum Schnitt der Tangente mit der Endwertlinie.' },
      { t: 'formel', text: 'K_S = Δx_a/Δx_e = (16 − 10)/(5 − 2) = 6/3 = 2' },
      { t: 'p', text: 'b) Hilfsgröße:' },
      { t: 'formel', text: 'T_G/(T_U·K_S) = 20/(4·2) = 2,5' },
      { t: 'formel', text: 'PI:   K_P = 0,35 · 2,5 = 0,875\n      T_N = 1,2 · 20 = 24 s\nPID:  K_P = 0,6 · 2,5 = 1,5\n      T_N = T_G = 20 s\n      T_V = 0,5 · 4 = 2 s' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe python3: K_S = 2, 20/(4·2) = 2,5, 0,875 / 24 / 1,5 / 20 / 2 ✓. Der App-Rechner rundet K_I = K_P/T_N auf 0,036 (exakt 0,03646).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pid', text: 'Rechner PID-Einstellregeln' },
      { t: 'hinweis', text: 'Verfahren „CHR Führung aperiodisch“ (chr-fa), Regler PI bzw. PID; K_S = 2, T_U = 4, T_G = 20. Ergebnis PI: K_P = 0,875, T_n = 24; PID: K_P = 1,5, T_n = 20, T_v = 2. K_S rechnet der Rechner nicht aus: erst (16−10)/(5−2) = 2 selbst, dann eingeben.' },
    ],
    geprueft: 'App-Rechner pid (chr-fa PI und PID) ✓, python3-Gegenprobe ✓',
  },
  {
    id: 'uk2-a9', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A9',
    titel: 'Standardregelkreis zeichnen', quellen: 'Übungsklausur 2 (Mika) · A9', punkte: 8,
    stichworte: 'standardregelkreis regelkreis zeichnen regler steller stellglied strecke messeinrichtung störgröße z(t) rückführgröße',
    frage: [{ t: 'p', text: 'Zeichnen Sie einen Standardregelkreis mit allen relevanten Komponenten, Eingängen, Ausgängen und Signalen und benennen Sie diese. Die Störgröße z(t) wirkt direkt auf die Strecke.' }],
    antwort: [
      { t: 'svg', svg: svgKreis, unterschrift: 'Standardregelkreis; Regeleinrichtung = Regler + Steller + Messeinrichtung (je nach Folie), Strecke = Stellglied + G(s)' },
      { t: 'formel', text: 'w Führungsgröße        r Rückführungsgröße\ne = w − r Regeldifferenz   u Reglerausgangsgröße\ny Stellgröße           z Störgröße (direkt auf die Strecke)\nx Regelgröße' },
      { t: 'hinweis', text: 'Jedes fehlende Element kostet Punkte: Summationsstelle mit Minus am Rückführungszweig, Messeinrichtung, z(t) mit Pfeil vor dem Ausgang von G(s). Mikas Bild gruppiert zusätzlich „Regeleinrichtung“ (Regler + Steller) und „Stelleinrichtung“ (Steller + Stellglied); eine Klammer „Strecke“ umfasst Stellglied und G(s). Die Zuordnung der Klammern ist Mikas, nicht aus Folien gesichert.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/standardregelkreis', text: 'Karte Standardregelkreis zeichnen und beschriften' },
    ],
    geprueft: 'Wissens-/Zeichenaufgabe; Bezeichnungen gegen Karte Standardregelkreis',
  },
  {
    id: 'uk2-a10', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A10',
    titel: 'DGL → G(s), Nullstellen, K, N(s) zerlegen, Stabilität', quellen: 'Übungsklausur 2 (Mika) · A10', punkte: 10,
    stichworte: 'differentialgleichung übertragungsfunktion nullstellen statische verstärkung nenner zerlegen (3s+1)(4s+1)(10s+1) stabil',
    frage: [
      { t: 'p', text: 'Gegeben sei folgende DGL:' },
      { t: 'formel', text: '120 x_a‴(t) + 82 ẍ_a(t) + 17 ẋ_a(t) + x_a(t) = 13 ẍ_e(t) + 40 ẋ_e(t) + 3 x_e(t)' },
      { t: 'p', text: 'Bilden Sie die Übertragungsfunktion G(s) = X_a(s)/X_e(s) und berechnen Sie die Nullstellen. Wie groß ist die statische Verstärkung K = G(0)? Zeigen Sie, dass N(s) = (3s + 1)(4s + 1)(10s + 1) gilt, und beurteilen Sie damit die Stabilität.' },
    ],
    antwort: [
      { t: 'formel', text: '[120s³ + 82s² + 17s + 1]·X_a(s) = [13s² + 40s + 3]·X_e(s)\nG(s) = X_a(s)/X_e(s) = (13s² + 40s + 3) / (120s³ + 82s² + 17s + 1)' },
      { t: 'p', text: 'Nullstellen: Zähler = 0, durch 13 teilen:' },
      { t: 'formel', text: 's² + 40/13·s + 3/13 = 0\ns₁,₂ = −20/13 ± √(400/169 − 39/169) = (−20 ± 19)/13\ns₀₁ = −1/13,   s₀₂ = −3' },
      { t: 'formel', text: 'K = G(0) = 3/1 = 3' },
      { t: 'formel', text: '(3s + 1)(4s + 1) = 12s² + 7s + 1\n(12s² + 7s + 1)(10s + 1) = 120s³ + 12s² + 70s² + 7s + 10s + 1 = 120s³ + 82s² + 17s + 1  ✓' },
      { t: 'formel', text: 'Pole: s = −1/3, −1/4, −1/10   →   alle Re < 0   →   stabil' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegengerechnet mit numpy.roots: Nullstellen −3 und −0,0769 (= −1/13), Pole −0,3333; −0,25; −0,1. Der Punktabzug „Zähler/Nenner nicht verwechseln“: Ausgang x_a → Nenner.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL → G(s)' },
      { t: 'hinweis', text: "Eingabe: 120x_a''' + 82x_a'' + 17x_a' + x_a = 13x_e'' + 40x_e' + 3x_e. Der Rechner zeigt G(s), Nullstellen −1/13 und −3 und die Pole −1/3, −1/4, −1/10 mit Urteil „stabil“." },
    ],
    geprueft: 'App-Rechner dgl ✓; numpy.roots (Zähler, Nenner), np.polymul((3s+1)(4s+1)(10s+1)) ✓',
  },
  {
    id: 'uk2-a11', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A11',
    titel: 'Polynomdivision mit bekannter Polstelle, Stabilität', quellen: 'Übungsklausur 2 (Mika) · A11', punkte: 8,
    stichworte: 'polynomdivision bekannte polstelle komplexe pole stabil sprungantwort schwingung überschwingen',
    frage: [
      { t: 'p', text: 'Gegeben sei' },
      { t: 'formel', text: 'G(s) = 5 / (4s³ + 9s² + 22s + 5)' },
      { t: 'p', text: 'mit der bekannten Polstelle s₁ = −1/4. Bestimmen Sie die übrigen Pole mit einer Polynomdivision. Ist das System stabil? Wie sieht die Sprungantwort qualitativ aus?' },
    ],
    antwort: [
      { t: 'p', text: '(s + 1/4) mit 4 erweitert = (4s + 1):' },
      { t: 'formel', text: '(4s³ + 9s² + 22s + 5) : (4s + 1) = s² + 2s + 5\n−(4s³ + s²)\n────────────\n       8s² + 22s\n     −(8s² + 2s)\n     ───────────\n            20s + 5\n          −(20s + 5)\n          ──────────\n                  0' },
      { t: 'formel', text: 's² + 2s + 5 = 0\ns₂,₃ = −1 ± √(1 − 5) = −1 ± 2j\n\ns₁ = −1/4,   s₂,₃ = −1 ± 2j' },
      { t: 'p', text: 'Alle Re < 0: stabil. Das komplexe Polpaar bewirkt eine gedämpfte Schwingung mit Überschwingen; der Endwert ist G(0) = 5/5 = 1.' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Der langsame reelle Pol −1/4 (Zeitkonstante 4 s) bestimmt das Auslaufen, das Paar −1 ± 2j schwingt schneller ab. Gegenprobe numpy.roots([4,9,22,5]) = −1 ± 2j, −0,25 ✓.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Modus G(s): Zähler 5, Nenner 4s^3+9s^2+22s+5, bekannte Polstelle −1/4. Der Rechner rechnet erst durch (s + 1/4), danach wie der Prof mit (4s + 1): Rest s² + 2s + 5; Pole −1/4 und −1 ± 2j → stabil.' },
    ],
    geprueft: 'App-Rechner polynom (Modus gs) ✓; numpy.roots/polydiv ✓',
  },
  {
    id: 'uk2-a12', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A12',
    titel: 'Signalfluss mit Vorsteuerung S(s): G_W, G_Z', quellen: 'Übungsklausur 2 (Mika) · A12', punkte: 8,
    stichworte: 'signalflussbild hilfsgrößen führungsübertragungsfunktion störübertragungsfunktion vorsteuerung führungsgrößenaufschaltung S=1/G',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes Signalflussbild:' },
      { t: 'svg', svg: svgA12, unterschrift: 'W teilt sich: einmal über S(s) zur Summation vor G(s), einmal über die Summation mit −X und R(s); Z addiert hinter G(s)' },
      { t: 'p', text: 'Berechnen Sie mit Hilfsgrößen die Führungsübertragungsfunktion G_W = X/W für Z = 0 und die Störübertragungsfunktion G_Z = X/Z für W = 0. Um welche Struktur handelt es sich? Wie müsste S(s) ideal gewählt werden, und was ergibt sich dann für G_W?' },
    ],
    antwort: [
      { t: 'formel', text: 'H₁ = W − X\nH₂ = R·H₁ + S·W\nX  = G·H₂ + Z' },
      { t: 'formel', text: 'X = G·(R·(W − X) + S·W) + Z\nX = G(R + S)·W − G·R·X + Z\nX·(1 + RG) = G(R + S)·W + Z' },
      { t: 'formel', text: 'G_W = G(R + S) / (1 + RG)        G_Z = 1 / (1 + RG)' },
      { t: 'p', text: 'Struktur: Regelkreis mit Vorsteuerung (Führungsgrößenaufschaltung).' },
      { t: 'formel', text: 'Ideal S = 1/G:   G_W = G(R + 1/G)/(1 + RG) = (RG + 1)/(1 + RG) = 1' },
      { t: 'p', text: 'Die Regelgröße folgt der Führung exakt; das Störverhalten G_Z bleibt unverändert.' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe numerisch (G = 1,7; R = 0,6; S = 1/G): G_W = 1, G_Z = 0,495 = 1/(1 + 1,02) ✓. Der App-Rechner schreibt G_W als (GR + GS)/(1 + GR) und danach „ausgeklammert“ G(R + S)/(1 + GR) – dieselbe Formel. „Ideal S = 1/G“ und die Struktur-Bezeichnung rechnet die App nicht, die schreibst du selbst dazu.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss (Hilfsgrößen)' },
      { t: 'hinweis', text: 'Modus Hilfsgrößen. Eingänge: W, Z. Ausgang: X. Gleichungen (je eine Zeile): H1 = W − X / H2 = R·H1 + S·W / X = G·H2 + Z. Ergebnis: G_W = G(R + S)/(1 + GR), G_Z = 1/(1 + GR).' },
    ],
    geprueft: 'App-Rechner signalfluss (hilfsgroessen) ✓; numerische Gegenprobe mit python3 ✓',
  },
  {
    id: 'uk2-a13', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A13',
    titel: 'RLC-Netzwerk: DGL, G(s), T und d', quellen: 'Übungsklausur 2 (Mika) · A13', punkte: 6,
    stichworte: 'netzwerk rlc reihenschwingkreis dgl übertragungsfunktion pt2 dämpfung d zeitkonstante t überschwingen R=2 L=1 C=0,5',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes Netzwerk (i_a = 0):' },
      { t: 'svg', svg: svgRLC, unterschrift: 'u_e am Eingang, R und L in Reihe, C parallel zum Ausgang u_a' },
      { t: 'p', text: 'Stellen Sie die DGL auf und bestimmen Sie G(s) = U_a(s)/U_e(s). Bestimmen Sie für R = 2 Ω, L = 1 H, C = 0,5 F die Zeitkonstante T und die Dämpfung d. Wie verhält sich die Sprungantwort?' },
    ],
    antwort: [
      { t: 'formel', text: 'Masche:   u_e = R·i + L·di/dt + u_a\nKondensator:  i = C·u̇_a\n⇒ u_e = RC·u̇_a + LC·ü_a + u_a\nDGL:  LC·ü_a + RC·u̇_a + u_a = u_e' },
      { t: 'formel', text: 'G(s) = U_a/U_e = 1 / (LC·s² + RC·s + 1)        (PT2)' },
      { t: 'formel', text: 'Werte:  G(s) = 1 / (0,5s² + s + 1)\nT² = LC = 0,5   ⇒  T = √0,5 ≈ 0,71 s\n2dT = RC = 1    ⇒  d = 1/(2·√0,5) ≈ 0,71' },
      { t: 'p', text: '0 < d < 1: gedämpfte Schwingung mit kleinem Überschwingen, Endwert 1 (K = G(0) = 1).' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe numpy.roots([0.5,1,1]) = −1 ± j (Re < 0, komplex ⇒ schwingfähig); T = 0,7071, d = 0,7071 ✓. Zahlenwert Überschwingen bei d = 0,71: etwa 4 %.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'netzwerk', text: 'Rechner RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Z₁ (Längsglied) = R+L, Z₂ (Querglied) = C; Werte R = 2, L = 1, C = 0,5. Der Rechner zeigt Maschengleichung, DGL, G(s) = 1/(1 + sRC + s²LC), T = 0,7071 s, d = 0,7071, Urteil „schwingfähig“.' },
      { t: 'link', ziel: 'pt2', text: 'Rechner PT2 & Dämpfung d (Sprungantwort-Kurve)' },
    ],
    geprueft: 'App-Rechner netzwerk (z1 = R+L, z2 = C) ✓; numpy.roots, T und d ✓',
  },
  {
    id: 'uk2-a14', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A14',
    titel: 'Matrizen: A·B, B·A, det C, D⁻¹', quellen: 'Übungsklausur 2 (Mika) · A14', punkte: 8,
    stichworte: 'matrix produkt dimension determinante laplace entwicklung inverse kenngröße determinante nicht definiert',
    frage: [
      { t: 'p', text: 'Gegeben seien' },
      { t: 'formel', text: 'A = ( 1  2  0 )     B = (  2  1 )     C = ( 2  0  1 )     D = ( 4  3 )\n    ( 3 −1  4 )         (  0  3 )         ( 3  0  5 )         ( 5  4 )\n                        ( −1  2 )         ( 1  4  2 )' },
      { t: 'p', text: 'Berechnen Sie A·B und B·A und geben Sie die Dimensionen an. Berechnen Sie det C mit dem Laplace’schen Entwicklungssatz (geschickte Spalte wählen) und D⁻¹. Welche Kenngröße braucht man für die Inverse? Warum ist A·A nicht definiert?' },
    ],
    antwort: [
      { t: 'formel', text: 'A·B: (2×3)·(3×2) = (2×2)\nA·B = ( 2  7 )\n      ( 2  8 )\n\nB·A: (3×2)·(2×3) = (3×3)\nB·A = (  5   3   4 )\n      (  9  −3  12 )\n      (  5  −4   8 )' },
      { t: 'formel', text: 'det C nach der 2. Spalte (nur c₃₂ = 4, Vorzeichen (−1)³⁺² = −):\ndet C = −4·| 2 1 |  = −4·(10 − 3) = −28\n          | 3 5 |' },
      { t: 'formel', text: 'det D = 4·4 − 5·3 = 16 − 15 = 1\nD⁻¹ = 1/1·(  4  −3 ) = (  4  −3 )\n          ( −5   4 )   ( −5   4 )' },
      { t: 'p', text: 'Kenngröße für die Inverse: die Determinante (muss ≠ 0 sein).' },
      { t: 'p', text: 'A·A: (2×3)·(2×3): Spaltenzahl von A (3) ≠ Zeilenzahl von A (2) ⇒ nicht definiert.' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe numpy: A@B, B@A, det(C) = −28, inv(D) wie oben; A@A wirft Dimensionsfehler.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'matrix', text: 'Rechner Matrizen' },
      { t: 'hinweis', text: 'Produkt: A = 1 2 0; 3 -1 4 und B = 2 1; 0 3; -1 2 (Zeilen mit Semikolon). Determinante: M = 2 0 1; 3 0 5; 1 4 2, Name C, Methode „auto“ (wählt 2. Spalte). Inverse: M = 4 3; 5 4, Name D.' },
    ],
    geprueft: 'App-Rechner matrix (produkt, det, inverse) ✓; numpy @, det, inv ✓',
  },
  {
    id: 'uk2-a15', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'A15',
    titel: 'Reihenschaltung PT1·PT1: PBZ, h(t), g(t), Endwert', quellen: 'Übungsklausur 2 (Mika) · A15', punkte: 10,
    stichworte: 'reihenschaltung partialbruchzerlegung sprungantwort impulsantwort endwertsatz h(0) h(unendlich) 3/(1+2s) 1/(1+6s)',
    frage: [
      { t: 'p', text: 'Gegeben ist die Reihenschaltung G₁(s) = 3/(1 + 2s) und G₂(s) = 1/(1 + 6s). Bestimmen Sie G_Ges(s) und führen Sie eine Partialbruchzerlegung durch. Berechnen Sie die Sprungantwort h(t) und die Impulsantwort g(t). Prüfen Sie h(0) und h(∞), den Endwert zusätzlich mit dem Endwertsatz.' },
    ],
    antwort: [
      { t: 'formel', text: 'G_Ges = G₁·G₂ = 3 / ((1 + 2s)(1 + 6s)) = 3 / (12s² + 8s + 1)' },
      { t: 'formel', text: 'Ansatz: 3/((1 + 2s)(1 + 6s)) = A/(1 + 2s) + B/(1 + 6s)\n3 = A·(1 + 6s) + B·(1 + 2s)\ns = −1/2:  3 = A·(1 − 3)  ⇒ A = −1,5\ns = −1/6:  3 = B·(1 − 1/3) ⇒ B = 4,5' },
      { t: 'formel', text: 'G(s) = −1,5/(1 + 2s) + 4,5/(1 + 6s)' },
      { t: 'formel', text: 'H(s) = G(s)/s,   Korrespondenz 1/(s(1 + Ts)) ●—○ 1 − e^(−t/T)\nh(t) = −1,5·(1 − e^(−t/2)) + 4,5·(1 − e^(−t/6))\n     = 3 + 1,5·e^(−t/2) − 4,5·e^(−t/6)' },
      { t: 'formel', text: 'Impulsantwort mit K/(1 + Ts) ●—○ (K/T)·e^(−t/T):\ng(t) = −1,5/2·e^(−t/2) + 4,5/6·e^(−t/6)\n     = 0,75·(e^(−t/6) − e^(−t/2))        (= ḣ)' },
      { t: 'formel', text: 'h(0) = 3 + 1,5 − 4,5 = 0 ✓\nh(∞) = 3\nEndwertsatz: lim s→0 s·G(s)/s = G(0) = 3 ✓' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt (die Teilbrüche stehen bei Mika in der Reihenfolge 1 + 2s, 1 + 6s). Gegenprobe numerisch: h aus der Formel und ḣ = g stimmen bei t = 1, 5, 20 auf 6 Stellen überein (z. B. t = 5: g = 0,2644). Die Impulsantwort rechnet der App-Rechner nicht aus, sie ergibt sich als Ableitung von h(t) oder mit der Korrespondenz oben.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Modus Sprungantwort, G(s): 3/(1+2s)*1/(1+6s). Der Rechner schreibt A = 9/2 bei (1 + 6s) und B = −3/2 bei (1 + 2s) – dieselbe Zerlegung, nur anders geordnet; h(t) = 3 − (9/2)e^(−t/6) + (3/2)e^(−t/2) ✓. h(0) = 0, h(∞) = 3 prüft er mit.' },
      { t: 'link', ziel: 'regelkreis', text: 'Rechner Endwertsatz (G(0) = 3)' },
    ],
    geprueft: 'App-Rechner pbz (Modus sprung) ✓; numerisch h(t) und ḣ = g(t) mit numpy bei t = 0…80 ✓',
  },

  // ================= Teil 2: Python =================
  {
    id: 'uk2-p1', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'P1',
    titel: 'Compiler oder Interpreter, Paket „control“ installieren', quellen: 'Übungsklausur 2 (Mika) · P1', punkte: 2,
    stichworte: 'python interpreter compiler pip install control',
    frage: [{ t: 'p', text: 'Braucht Python einen Compiler oder einen Interpreter? Mit welchem Befehl installiert man das Paket „control“?' }],
    antwort: [
      { t: 'p', text: 'Interpreter (kein Compiler).' },
      { t: 'formel', text: 'pip install control' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/python-interpreter-pip', text: 'Karte Interpreter / pip' },
    ],
    geprueft: 'Wissensfrage, Karte python-interpreter-pip',
  },
  {
    id: 'uk2-p2', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'P2',
    titel: 'Programm-Ausgabe: range, append, len', quellen: 'Übungsklausur 2 (Mika) · P2', punkte: 3,
    stichworte: 'python ausgabe range(0,7,2) append len liste zahlen print',
    frage: [
      { t: 'p', text: 'Notieren Sie die Ausgabe des folgenden Programms.' },
      { t: 'formel', text: 'zahlen = []\nfor k in range(0, 7, 2):\n    zahlen.append(k * 3)\nprint(zahlen)\nprint(len(zahlen))\nprint(zahlen[1] + zahlen[3])' },
    ],
    antwort: [
      { t: 'formel', text: '[0, 6, 12, 18]\n4\n24' },
      { t: 'hinweis', text: 'range(0, 7, 2) liefert 0, 2, 4, 6 (Ende 7 ausgeschlossen). Mal 3: 0, 6, 12, 18. len = 4. zahlen[1] + zahlen[3] = 6 + 18 = 24 (Index beginnt bei 0). Mikas Lösung stimmt; mit python3 ausgeführt: genau diese drei Zeilen.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen (Programm abtippen, Ausgabe prüfen)' },
      { t: 'link', ziel: 'a/python-ausgabe-k1', text: 'Karte Programm-Ausgabe (Liste, range, len, append)' },
    ],
    geprueft: 'python3 ausgeführt: [0, 6, 12, 18] / 4 / 24 ✓',
  },
  {
    id: 'uk2-p3', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'P3',
    titel: 'Lückentext: tf, tf2ss, pole, zero, step', quellen: 'Übungsklausur 2 (Mika) · P3', punkte: 5,
    stichworte: 'python lückentext numpy tf tf2ss pole zero step xlabel show nenner 24 26 9 1 systemmatrix a',
    frage: [
      { t: 'p', text: 'Ergänzen Sie die fehlenden Stellen <01>–<10>.' },
      { t: 'formel', text: "import <01> as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\n\n# G(s) = 1/((2s+1)(3s+1)(4s+1)) ausmultipliziert\nnenner = [<02>, 26, 9, <03>]\nG_s = tf([1], nenner)\n\n# Wandlung in den Zustandsraum\nG_ss = <04>(G_s)\nprint(G_ss.<05>)          # Systemmatrix (3x3)\n\n# Pol- und Nullstellen\np = <06>(G_s)\nz = <07>(G_s)\n\n# Sprungantwort\ny, t = <08>(G_ss)\nplt.plot(t, y)\nplt.<09>('t [s]')\nplt.<10>()" },
    ],
    antwort: [
      { t: 'formel', text: '<01> numpy     <02> 24      <03> 1\n<04> tf2ss     <05> A\n<06> pole      <07> zero\n<08> step      <09> xlabel   <10> show' },
      { t: 'formel', text: '(2s + 1)(3s + 1)(4s + 1) = 24s³ + 26s² + 9s + 1' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt. Gegenprobe mit numpy.polymul([2,1],[3,1],[4,1]) = [24, 26, 9, 1] ✓. „A“ ist die Systemmatrix (3×3) von G_ss; „zero“ liefert hier eine leere Liste (kein Zähler-s).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-lueckentext', text: 'Lückentext Jupyter (Trainer, Spickzettel „Welche Lücke?“)' },
      { t: 'hinweis', text: 'Im Lückentext-Trainer „UK2“ wählen: dieselben Lücken mit Lösung und Grund. Der Spickzettel dort hilft zusätzlich.' },
    ],
    geprueft: 'numpy.polymul für die Nennerkoeffizienten ✓; control-Befehle nicht ausführbar (Paket fehlt), Namen gegen Spickzettel gelesen',
  },

  // ================= Teil 3: SPS =================
  {
    id: 'uk2-s1', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'S1',
    titel: 'Schließer / Öffner, AUS-Taster als Öffner', quellen: 'Übungsklausur 2 (Mika) · S1', punkte: 2,
    stichworte: 'schließer öffner no nc unbetätigt betätigt drahtbruch aus-taster endschalter sicherer zustand',
    frage: [{ t: 'p', text: 'Was liefert ein Schließer (NO) und ein Öffner (NC) jeweils im unbetätigten und im betätigten Zustand? Warum werden AUS-Taster und Endschalter als Öffner ausgeführt?' }],
    antwort: [
      { t: 'tabelle', kopf: ['', 'unbetätigt', 'betätigt'], zeilen: [['Schließer (NO)', '0', '1'], ['Öffner (NC)', '1', '0']] },
      { t: 'p', text: 'AUS-Taster und Endschalter als Öffner: Ein Drahtbruch liefert 0 und wirkt wie „Aus“, die Anlage geht in den sicheren Zustand (Drahtbruchsicherheit).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-schliesser-oeffner', text: 'Karte Schließer/Öffner, Drahtbruchsicherheit' },
    ],
    geprueft: 'Wissensfrage, Karte Schließer/Öffner',
  },
  {
    id: 'uk2-s2', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'S2',
    titel: 'SPS-Programmiersprachen nach IEC 61131-3', quellen: 'Übungsklausur 2 (Mika) · S2', punkte: 2,
    stichworte: 'iec 61131-3 awl il kop ld fup fbd as sfc st programmiersprachen',
    frage: [{ t: 'p', text: 'Welche SPS-Programmiersprachen nach IEC 61131-3 gibt es? Nennen Sie Abkürzung und volle Bezeichnung.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Abkürzung', 'Bezeichnung', 'Englisch'], zeilen: [
        ['AWL', 'Anweisungsliste', 'IL (Instruction List)'],
        ['KOP', 'Kontaktplan', 'LD (Ladder Diagram)'],
        ['FUP', 'Funktionsplan', 'FBD (Function Block Diagram)'],
        ['AS', 'Ablaufsprache', 'SFC (Sequential Function Chart)'],
        ['ST', 'Strukturierter Text', 'ST (Structured Text)'],
      ] },
      { t: 'hinweis', text: 'Je fehlende Sprache −0,5 P (Mika). Mikas Lösung stimmt.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-sprachen', text: 'Karte SPS-Programmiersprachen' },
    ],
    geprueft: 'Wissensfrage, Karte sps-sprachen',
  },
  {
    id: 'uk2-s3', bereich: 'uebungsklausur', klausur: 'UK2', nr: 'S3',
    titel: 'Lüfterampel: Wahrheitstabelle, Gleichungen, Belegung, FUP', quellen: 'Übungsklausur 2 (Mika) · S3', punkte: 6,
    stichworte: 'lüfterampel drei lüfter grün gelb rot genau zwei wahrheitstabelle dnf belegungsliste adressen fup',
    frage: [{ t: 'p', text: 'Eine Lüfterampel überwacht drei Lüfter L1, L2, L3 (Signal 1 = Lüfter läuft). Die Ampel zeigt GRÜN, wenn alle drei laufen, GELB, wenn genau zwei laufen, und ROT, wenn höchstens einer läuft. Stellen Sie die Wahrheitstabelle auf, leiten Sie die logischen Gleichungen für GRÜN, GELB und ROT her, erstellen Sie eine Belegungsliste mit Adressen und beschreiben Sie das FUP-Netzwerk.' }],
    antwort: [
      { t: 'tabelle', kopf: ['L3', 'L2', 'L1', 'ROT', 'GELB', 'GRÜN'], zeilen: [
        ['0', '0', '0', '1', '0', '0'], ['0', '0', '1', '1', '0', '0'], ['0', '1', '0', '1', '0', '0'], ['0', '1', '1', '0', '1', '0'],
        ['1', '0', '0', '1', '0', '0'], ['1', '0', '1', '0', '1', '0'], ['1', '1', '0', '0', '1', '0'], ['1', '1', '1', '0', '0', '1'],
      ] },
      { t: 'formel', text: 'GRÜN = L1 ∧ L2 ∧ L3\nGELB = (L1 ∧ L2 ∧ ¬L3) ∨ (L1 ∧ ¬L2 ∧ L3) ∨ (¬L1 ∧ L2 ∧ L3)\nROT  = ¬(GRÜN ∨ GELB)' },
      { t: 'formel', text: 'Belegung:  L1 %E0.0,  L2 %E0.1,  L3 %E0.2\n           ROT %A0.0, GELB %A0.1, GRÜN %A0.2' },
      { t: 'p', text: 'FUP: GRÜN = ein UND mit drei Eingängen. GELB = drei UND-Gatter mit je einem negierten Eingang, deren Ausgänge in ein ODER gehen. ROT = ODER aus GRÜN und GELB mit negiertem Ausgang.' },
      { t: 'hinweis', text: 'Mikas Lösung stimmt (Tabelle und Gleichungen mit python3 über alle 8 Zeilen gegengeprüft). Die Adressen sind frei wählbar, nur eindeutig. Der App-Rechner gibt ROT vereinfacht als ¬L1·¬L2 + ¬L1·¬L3 + ¬L2·¬L3 aus (auch richtig: höchstens einer läuft) und vergibt andere Adressen (GRÜN %A0.0, GELB %A0.1, ROT %A0.2); beides ist zulässig. Hinweis: Der Prof stellt die Lüfteraufgabe laut App-Notiz nicht, die Bausteine & und ≥1 sollte man trotzdem können.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-logik', text: 'Rechner Wahrheitstabelle → Logik' },
      { t: 'hinweis', text: 'Modus Bedingung, Eingänge L1, L2, L3; Ausgänge: GRUEN mit Bedingung „alle“, GELB mit „genau 2“, ROT mit „kein oder nur ein“. Der Rechner liefert Tabelle, DNF (wie Musterlösung unvereinfacht), KV, Belegungsliste und FUP-Beschreibung.' },
      { t: 'link', ziel: 'a/sps-luefter', text: 'Karte Lüfteraufgabe' },
    ],
    geprueft: 'App-Rechner sps-logik (Modus bedingung) ✓; python3 über alle 8 Belegungen ✓',
  },
];
