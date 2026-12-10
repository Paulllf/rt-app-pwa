// Übungsklausur 05 (Mika): Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).

// ---------- kleine Zeichenhelfer für die Skizzen (nur currentColor, keine Marker/Links) ----------
const KASTEN = (x, y, w, h, text) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
  `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="currentColor">${text}</text>`;
const TXT = (x, y, text, anker = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anker}" font-family="sans-serif" font-size="14" fill="currentColor">${text}</text>`;
const LINIE = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.5"/>`;
/** Pfeil von (x1,y1) nach (x2,y2), Spitze am Ende */
const PFEIL = (x1, y1, x2, y2) => {
  const l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l;
  const bx = x2 - 9 * ux, by = y2 - 9 * uy;
  return LINIE(x1, y1, bx, by) +
    `<polygon points="${x2},${y2} ${bx - 4 * uy},${by + 4 * ux} ${bx + 4 * uy},${by - 4 * ux}" fill="currentColor"/>`;
};
const KREIS = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
const PUNKT = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`;

const SVG_A1 = '<svg viewBox="0 0 440 210" xmlns="http://www.w3.org/2000/svg">' +
  TXT(250, 16, 'z (gemessen)') + LINIE(250, 24, 250, 130) + PUNKT(250, 40) + LINIE(250, 40, 150, 40) +
  PFEIL(150, 40, 150, 70) + KASTEN(90, 70, 120, 36, 'Aufschaltung') + PFEIL(150, 106, 150, 150) +
  PFEIL(250, 130, 250, 146) +
  TXT(20, 175, 'w') + PFEIL(30, 170, 60, 170) + KASTEN(60, 152, 80, 36, 'Steuerung') +
  PFEIL(140, 170, 150, 170) + KREIS(159, 170) + TXT(135, 148, '+', 'end') +
  PFEIL(168, 170, 210, 170) + TXT(190, 162, 'y') + KASTEN(210, 152, 80, 36, 'Strecke') + PFEIL(290, 170, 360, 170) + TXT(375, 175, 'x') +
  '</svg>';

const SVG_A7 = '<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">' +
  PFEIL(40, 190, 40, 14) + PFEIL(40, 190, 340, 190) + TXT(46, 20, 'h(t)', 'start') + TXT(340, 208, 't [s]', 'end') +
  // Skala: 1 s = 30 px waagerecht (t = 0 bei x = 40), 1 Einheit = 28 px senkrecht (h = 0 bei y = 190)
  LINIE(40, 134, 280, 78) + PFEIL(40, 190, 40, 60) + TXT(52, 56, '3·δ(t)', 'start') +
  LINIE(36, 134, 44, 134) + TXT(30, 138, '2', 'end') +
  LINIE(160, 186, 160, 194) + TXT(160, 206, '4', 'middle') +
  `<line x1="160" y1="190" x2="160" y2="106" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>` +
  LINIE(36, 106, 44, 106) + TXT(30, 110, '4', 'end') + PUNKT(160, 106) + TXT(166, 100, 'h(T_N) = 4 = 2·K_P', 'start') +
  TXT(200, 60, 'Steigung K_I = 0,5', 'start') +
  '</svg>';

const SVG_A12 = '<svg viewBox="0 0 520 180" xmlns="http://www.w3.org/2000/svg">' +
  TXT(14, 74, 'W') + PFEIL(24, 70, 58, 70) + KREIS(67, 70) + TXT(56, 96, '−', 'middle') + PFEIL(76, 70, 120, 70) + TXT(98, 62, 'E') +
  KASTEN(120, 52, 60, 36, 'R') + PFEIL(180, 70, 238, 70) + TXT(208, 62, 'U') +
  KREIS(247, 70) + TXT(236, 52, '+', 'middle') + TXT(262, 52, '+', 'middle') + TXT(247, 18, 'Z') + PFEIL(247, 24, 247, 61) +
  PFEIL(256, 70, 310, 70) + KASTEN(310, 52, 60, 36, 'G') + LINIE(370, 70, 450, 70) + PUNKT(420, 70) + PFEIL(450, 70, 480, 70) + TXT(496, 75, 'X') +
  PFEIL(420, 70, 420, 121) + KREIS(420, 130) + TXT(436, 118, '+', 'start') + TXT(486, 135, 'N') + PFEIL(476, 130, 429, 130) + TXT(420, 160, '+', 'middle') +
  PFEIL(411, 130, 67, 130) + PFEIL(67, 130, 67, 79) +
  '</svg>';

const SVG_A13 = '<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">' +
  KASTEN(60, 22, 60, 24, 'R₁') + LINIE(20, 34, 60, 34) + LINIE(120, 34, 180, 34) + PUNKT(180, 34) + TXT(170, 22, 'u₁', 'end') +
  KASTEN(220, 22, 60, 24, 'R₂') + LINIE(180, 34, 220, 34) + LINIE(280, 34, 340, 34) + PUNKT(340, 34) + LINIE(340, 34, 420, 34) +
  LINIE(180, 34, 180, 90) + LINIE(160, 90, 200, 90) + LINIE(160, 100, 200, 100) + LINIE(180, 100, 180, 170) + TXT(208, 100, 'C₁', 'start') +
  LINIE(340, 34, 340, 90) + LINIE(320, 90, 360, 90) + LINIE(320, 100, 360, 100) + LINIE(340, 100, 340, 170) + TXT(368, 100, 'C₂', 'start') +
  LINIE(20, 170, 420, 170) + PUNKT(180, 170) + PUNKT(340, 170) +
  PFEIL(20, 60, 20, 150) + TXT(10, 110, 'uₑ', 'end') + PFEIL(420, 60, 420, 150) + TXT(432, 110, 'uₐ', 'start') +
  '</svg>';

export const ANTWORTEN = [
  // ===================================================================== Teil 1: Theorie
  {
    id: 'uk5-a1',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A1',
    titel: 'Steuerung mit Störgrößenaufschaltung',
    quellen: 'Übungsklausur 5 (Mika) · A1',
    punkte: 3,
    stichworte: 'steuerung regelung störgrößenaufschaltung aufschaltung offener wirkungsablauf heizkurve',
    frage: [
      { t: 'p', text: 'Bild: w → Block „Steuerung“ → Summierpunkt (+) → y → Block „Strecke“ → x. Die Störgröße z (gemessen) wird abgezweigt, geht über den Block „Aufschaltung“ mit + auf den Summierpunkt und wirkt außerdem direkt auf die Strecke.' },
      { t: 'svg', svg: SVG_A1, unterschrift: 'Skizze der Aufgabe (nachgezeichnet)' },
      { t: 'p', text: 'Erläutern Sie die dargestellte Struktur. Handelt es sich um eine Steuerung oder eine Regelung? Welche Störungen werden ausgeglichen und welche nicht? Nennen Sie ein Beispiel.' },
    ],
    antwort: [
      { t: 'p', text: 'Die Störgröße z wird gemessen und über ein Aufschaltglied direkt auf die Stellgröße y gegeben, bevor sie sich auf x auswirkt.' },
      { t: 'p', text: 'Es bleibt eine Steuerung: x wird nicht gemessen und nicht zurückgeführt, der Wirkungsablauf ist offen (kein Soll-Ist-Vergleich).' },
      { t: 'p', text: 'Ausgeglichen wird nur die gemessene Störung, und nur so gut, wie das Streckenmodell stimmt (ideal: Aufschaltung A(s) = 1/G₁(s)). Nicht gemessene Störungen und Modellfehler bleiben bestehen.' },
      { t: 'p', text: 'Beispiel: Heizung mit Außentemperaturfühler (Heizkurve).' },
      { t: 'zwischen', text: 'Passende Karten' },
      { t: 'link', ziel: 'a/v07-stoergroessenaufschaltung', text: 'Störgrößenaufschaltung: Prinzip, A(s) = 1/G₁(s)' },
      { t: 'link', ziel: 'a/steuerung-regelung-beispiele', text: 'Beispiele Steuerung/Regelung' },
    ],
    geprueft: 'Wissensfrage, Aussage gegen Karte v07-stoergroessenaufschaltung gelesen; Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a2',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A2',
    titel: 'Der Mensch als Regler (Autofahrer)',
    quellen: 'Übungsklausur 5 (Mika) · A2',
    punkte: 3,
    stichworte: 'mensch als regler autofahrer fahrbahnmitte regelgröße stellgröße störgröße zuordnung messeinrichtung stellglied',
    frage: 'Ein Autofahrer hält sein Fahrzeug in der Fahrbahnmitte. Ordnen Sie zu: w, x, e, y, z, Regler, Stellglied, Strecke, Messeinrichtung.',
    antwort: [
      { t: 'tabelle', kopf: ['Größe / Glied', 'Beim Autofahrer'], zeilen: [
        ['w (Führungsgröße)', 'Fahrbahnmitte (Sollposition)'],
        ['x (Regelgröße)', 'tatsächliche Querposition des Fahrzeugs'],
        ['e = w − x', 'seitliche Abweichung von der Mitte'],
        ['y (Stellgröße)', 'Lenkradwinkel'],
        ['z (Störgröße)', 'Seitenwind, Fahrbahnneigung, Spurrillen'],
        ['Regler', 'Gehirn'],
        ['Stellglied', 'Arme und Lenkung'],
        ['Strecke', 'Fahrzeug'],
        ['Messeinrichtung', 'Augen'],
      ] },
      { t: 'link', ziel: 'a/regelung', text: 'Karte: Regelung (feedback / closed loop control)' },
    ],
    geprueft: 'Wissensfrage; Zuordnung geprüft (e = w − x, Strecke = Fahrzeug). Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a3',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A3',
    titel: 'Umformregeln im Blockschaltbild',
    quellen: 'Übungsklausur 5 (Mika) · A3',
    punkte: 4,
    stichworte: 'umformregeln blockschaltbild summierpunkt verzweigungspunkt verschieben vor hinter block',
    frage: 'Wie ändert sich ein Zweig, wenn man a) einen Summierpunkt von hinter einen Block G vor den Block verschiebt, b) einen Summierpunkt von vor den Block hinter den Block verschiebt, c) einen Verzweigungspunkt von hinter G vor G verschiebt, d) einen Verzweigungspunkt von vor G hinter G verschiebt?',
    antwort: [
      { t: 'p', text: 'a) Summierpunkt nach vorn (vor G): der eingespeiste Zweig bekommt 1/G, weil' },
      { t: 'formel', text: 'X = G·E + Z = G·(E + Z/G)' },
      { t: 'p', text: 'b) Summierpunkt nach hinten (hinter G): der Zweig bekommt G, weil' },
      { t: 'formel', text: 'X = G·(E + Z) = G·E + G·Z' },
      { t: 'p', text: 'c) Verzweigung nach vorn (vor G): der abgehende Zweig bekommt G (vorher wurde G·E abgegriffen).' },
      { t: 'p', text: 'd) Verzweigung nach hinten (hinter G): der abgehende Zweig bekommt 1/G (vorher wurde E abgegriffen).' },
      { t: 'hinweis', text: 'Merkregel: Der Zweig bekommt das, was der Block auf dem Stück, über das man verschiebt, „mitgenommen“ hat. Beim Verschieben gegen die Signalrichtung 1/G oder G nachrechnen wie oben.' },
      { t: 'link', ziel: 'a/signalfluss-grundregeln', text: 'Karte: Signalfluss-Grundregeln' },
    ],
    geprueft: 'Algebra von Hand nachgerechnet (Zufallswerte G, E, Z, a–d bestätigt). Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a4',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A4',
    titel: 'Linear oder nichtlinear? Zeitinvariant?',
    quellen: 'Übungsklausur 5 (Mika) · A4',
    punkte: 5,
    stichworte: 'linear nichtlinear zeitinvariant lti superposition sinus quadrat cos t',
    frage: 'Prüfen Sie jeweils Linearität und Zeitinvarianz:\na) y = u²,  b) y = 5·u̇,  c) y = sin(u),  d) ẏ + 3y = u,  e) y(t) = u(t)·cos(t).',
    antwort: [
      { t: 'tabelle', kopf: ['System', 'linear?', 'zeitinvariant?'], zeilen: [
        ['a) y = u²', 'nein: (u₁ + u₂)² ≠ u₁² + u₂²', 'ja'],
        ['b) y = 5·u̇', 'ja (Ableitung ist linear)', 'ja'],
        ['c) y = sin(u)', 'nein', 'ja'],
        ['d) ẏ + 3y = u', 'ja, konstante Koeffizienten', 'ja → LTI'],
        ['e) y(t) = u(t)·cos(t)', 'ja', 'nein: der Faktor cos(t) hängt von der Zeit ab'],
      ] },
      { t: 'hinweis', text: 'Linear heißt: Superposition y(u₁ + u₂) = y(u₁) + y(u₂) und Homogenität y(a·u) = a·y(u). Zeitinvariant: eine Verschiebung des Eingangs u(t − t₀) verschiebt nur den Ausgang y(t − t₀).' },
      { t: 'link', ziel: 'a/lti-system', text: 'Karte: LTI-System, Linearität und Zeitinvarianz' },
    ],
    geprueft: 'Wissensfrage; jede Zeile von Hand geprüft (Gegenbeispiel u₁ = 1, u₂ = 1 bei a und c). Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a5',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A5',
    titel: 'Faltungssatz, PT1 in Reihe mit Integrator',
    quellen: 'Übungsklausur 5 (Mika) · A5',
    punkte: 5,
    stichworte: 'faltungssatz faltung reihenschaltung impulsantwort pt1 integrator',
    frage: 'Was besagt der Faltungssatz? Was bedeutet er für eine Reihenschaltung im Zeit- und im Bildbereich? Ein PT1-Glied mit Impulsantwort g₁(t) = e^(−t) ist mit einem Integrator in Reihe geschaltet. Bestimmen Sie die Impulsantwort der Reihenschaltung über den Bildbereich.',
    antwort: [
      { t: 'formel', text: 'ℒ{f₁ ∗ f₂} = F₁(s) · F₂(s)   mit   (f₁ ∗ f₂)(t) = ∫₀ᵗ f₁(τ)·f₂(t − τ) dτ' },
      { t: 'p', text: 'Reihenschaltung: im Zeitbereich Faltung der Impulsantworten, im Bildbereich Produkt der Übertragungsfunktionen.' },
      { t: 'p', text: 'Impulsantwort e^(−t) ●—○ 1/(s + 1) (PT1 mit K = 1, T = 1), Integrator 1/s:' },
      { t: 'formel', text: 'G(s) = 1/(s + 1) · 1/s = 1/(s·(s + 1))' },
      { t: 'formel', text: '1/(s·(s + a)) ○—● (1/a)·(1 − e^(−at))   mit a = 1' },
      { t: 'formel', text: 'g(t) = 1 − e^(−t)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'PBZ & Sprungantwort, Modus „inverse Laplace“' },
      { t: 'hinweis', text: 'Modus „Inverse Laplace“, Ausdruck: 1/(s(s+1))  → f(t) = 1 − e^(−t). Der Faltungssatz selbst ist reine Theorie (Karte v02-faltung-beispiel zeigt ihn mit Beispiel).' },
      { t: 'link', ziel: 'a/v02-faltung-beispiel', text: 'Karte: Faltungsregel mit Beispiel' },
    ],
    geprueft: 'App-Rechner pbz (Modus laplace) + Korrespondenz 1/(s(s+1)) von Hand über PBZ (1/s − 1/(s+1)) ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a6',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A6',
    titel: 'Rücktransformation mit PBZ',
    quellen: 'Übungsklausur 5 (Mika) · A6',
    punkte: 6,
    stichworte: 'rücktransformation partialbruchzerlegung zuhaltemethode korrespondenz e-funktion',
    frage: 'Bestimmen Sie f(t) zu F(s) = (5s + 3) / (s·(s + 1)).\nGegeben: 1/s ○—● 1,   1/(s + a) ○—● e^(−at).',
    antwort: [
      { t: 'formel', text: '(5s + 3)/(s·(s + 1)) = A/s + B/(s + 1)' },
      { t: 'p', text: 'Zuhaltemethode:' },
      { t: 'formel', text: 'A = (5·0 + 3)/(0 + 1) = 3/1 = 3' },
      { t: 'formel', text: 'B = (5·(−1) + 3)/(−1) = (−5 + 3)/(−1) = 2' },
      { t: 'p', text: 'Probe: 3·(s + 1) + 2·s = 5s + 3 ✓' },
      { t: 'formel', text: 'F(s) = 3/s + 2/(s + 1)' },
      { t: 'formel', text: 'f(t) = 3 + 2·e^(−t)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'PBZ & Sprungantwort, Modus „inverse Laplace“' },
      { t: 'hinweis', text: 'Modus „Inverse Laplace“, Ausdruck: (5s+3)/(s(s+1))  → Rechenweg mit Ansatz A/s + B/(s+1), Koeffizientenvergleich und Zuhaltemethode, Ergebnis f(t) = 3 + 2e^(−t).' },
    ],
    geprueft: 'App-Rechner pbz (A = 3, B = 2), Probe F(2,7) = 1,6517 beidseitig (numpy) ✓.',
  },
  {
    id: 'uk5-a7',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A7',
    titel: 'PID-Parameter umrechnen: T_N, T_V, Sprungantwort, Spitze',
    quellen: 'Übungsklausur 5 (Mika) · A7',
    punkte: 8,
    stichworte: 'pid parallelform tn tv nachstellzeit vorhaltzeit sprungantwort dirac dt1 anfangsspitze rauschen',
    frage: [
      { t: 'p', text: 'Ein PID-Regler in Parallelform  K_P + K_I/s + K_D·s  hat K_P = 2, K_I = 0,5 s⁻¹, K_D = 3 s.' },
      { t: 'liste', items: [
        'a) Bestimmen Sie T_N und T_V und schreiben Sie den Regler als K_P·(1 + 1/(T_N·s) + T_V·s).',
        'b) Skizzieren Sie die ideale Sprungantwort. Welchen Wert hat sie bei t = T_N?',
        'c) Realer Regler mit T_P = 0,1 s: Wie hoch ist die Anfangsspitze?',
        'd) Was passiert mit dem D-Anteil bei verrauschtem Messsignal?',
      ] },
    ],
    antwort: [
      { t: 'formel', text: 'a) T_N = K_P/K_I = 2/0,5 = 4 s,   T_V = K_D/K_P = 3/2 = 1,5 s' },
      { t: 'formel', text: 'G_R = 2·(1 + 1/(4s) + 1,5s)' },
      { t: 'formel', text: 'b) h(t) = 3·δ(t) + 2 + 0,5·t;   h(4 s) = 2 + 0,5·4 = 4 = 2·K_P' },
      { t: 'svg', svg: SVG_A7, unterschrift: 'Ideale Sprungantwort: δ-Impuls (Gewicht K_D = 3), Sprung auf K_P = 2, dann Rampe mit Steigung K_I = 0,5' },
      { t: 'p', text: 'Bei t = T_N hat der I-Anteil genau den P-Anteil eingeholt (K_P·t/T_N = K_P): h = 2·K_P = 4 (ohne den δ-Impuls bei t = 0).' },
      { t: 'formel', text: 'c) Spitze = K_P·(1 + T_V/T_P) = 2·(1 + 1,5/0,1) = 2·16 = 32' },
      { t: 'p', text: 'd) Der D-Anteil verstärkt schnelle (hochfrequente) Änderungen, |jω·T_V| wächst mit ω. Rauschen erzeugt eine unruhige Stellgröße. Abhilfe: D-Anteil mit DT1-Filter (Zeitkonstante T_P), also realer PID-Regler.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pid', text: 'Rechner PID (Reiter „Umrechnen“)' },
      { t: 'hinweis', text: 'Reiter „Umrechnen“: K_P = 2, K_I = 0,5, K_D = 3, T_P = 0,1 → T_N = 4, T_V = 1,5, beide Formen, h(t) und Anfangsspitze 32. Zur Theorie die Karte:' },
      { t: 'link', ziel: 'a/pid-ideal-real', text: 'Karte: PID-Regler ideal und real, Sprungantwort, D-Anteil' },
    ],
    geprueft: 'App-Rechner pid (Umrechnen) ✓; von Hand und mit python3 nachgerechnet (T_N = 4, T_V = 1,5, h(4) = 4, Spitze 32).',
  },
  {
    id: 'uk5-a8',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A8',
    titel: 'Reihe, Parallel, Gegenkopplung, Mitkopplung mit Zahlen',
    quellen: 'Übungsklausur 5 (Mika) · A8',
    punkte: 8,
    stichworte: 'reihenschaltung parallelschaltung gegenkopplung mitkopplung hauptnenner instabil pole signalfluss',
    frage: 'G₁ = 4/(1 + 2s),  G₂ = 1/(1 + s). Berechnen Sie Reihenschaltung, Parallelschaltung, Gegenkopplung (G₁ vorwärts, G₂ rückwärts) und Mitkopplung jeweils als einen Bruch. Welche der vier Schaltungen ist instabil?',
    antwort: [
      { t: 'p', text: 'Hauptnenner: (1 + 2s)·(1 + s) = 2s² + 3s + 1' },
      { t: 'formel', text: 'Reihe:  G₁·G₂ = 4 / (2s² + 3s + 1)' },
      { t: 'formel', text: 'Parallel:  G₁ + G₂ = (4(1 + s) + (1 + 2s)) / (2s² + 3s + 1) = (6s + 5) / (2s² + 3s + 1)' },
      { t: 'formel', text: 'Gegenkopplung:  G₁/(1 + G₁G₂) = 4(1 + s) / (2s² + 3s + 1 + 4) = (4s + 4) / (2s² + 3s + 5)' },
      { t: 'formel', text: 'Mitkopplung:  G₁/(1 − G₁G₂) = (4s + 4) / (2s² + 3s + 1 − 4) = (4s + 4) / (2s² + 3s − 3)' },
      { t: 'p', text: 'Instabil ist die Mitkopplung: Vorzeichenwechsel im Nenner (−3), Pole s = (−3 ± √33)/4 = 0,69 und −2,19. Die anderen drei haben Pole links: Reihe −0,5 und −1; Parallel ebenso; Gegenkopplung −0,75 ± 1,39j.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Signalfluss, Weg „Bausteine“' },
      { t: 'hinweis', text: 'Je Schaltung ein Baum mit den Blöcken G1 und G2: Reihe (G1, G2), Parallel (G1, G2), Gegenkopplung (vor: G1, rück: G2), Mitkopplung (vor: G1, rück: G2). Unter „Zahlenwerte“ G1 = 4/(1+2s) und G2 = 1/(1+s) eintragen. Ergebnis: (4)/(2s²+3s+1), (6s+5)/(2s²+3s+1), (4s+4)/(2s²+3s+5), (4s+4)/(2s²+3s−3).' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen (Pole der Nenner prüfen)' },
      { t: 'hinweis', text: 'Stabilität der vier Nenner: Polynom-Rechner oder Hurwitz-Rechner (bei n = 2 genügen positive Koeffizienten). Nenner der Mitkopplung 2s²+3s−3 hat ein negatives Glied → instabil.' },
    ],
    geprueft: 'App-Rechner signalfluss (bausteine, mit Zahlenwerten) für alle vier Brüche + numpy-Polynome/Wurzeln (0,686 / −2,186 ✓). Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a9',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A9',
    titel: 'Hurwitz für n = 2 und n = 3',
    quellen: 'Übungsklausur 5 (Mika) · A9',
    punkte: 8,
    stichworte: 'hurwitz n=2 n=3 hurwitz-matrix unterdeterminante stabil notwendig hinreichend',
    frage: 'Zeigen Sie mit der Hurwitz-Matrix, warum bei n = 2 positive Koeffizienten für Stabilität genügen. Prüfen Sie N₁ = 2s² + 3s + 1 und N₂ = 3s³ + s² + 2s + 1. Was lernen Sie aus N₂?',
    antwort: [
      { t: 'formel', text: 'n = 2:   H = | a₁  a₂ ; 0  a₀ |,   H₁ = a₁,   H₂ = a₁·a₀ − 0 = a₁·a₀' },
      { t: 'p', text: 'Mit a₂ > 0 genügt also a₁ > 0 und a₀ > 0 (dann sind H₁ > 0 und H₂ > 0).' },
      { t: 'p', text: 'N₁ = 2s² + 3s + 1: alle Koeffizienten positiv → stabil. H₁ = 3, H₂ = 3·1 = 3 (Pole −1/2 und −1).' },
      { t: 'formel', text: 'N₂ (n = 3): H₁ = a₂ = 1,   H₂ = a₂·a₁ − a₃·a₀ = 1·2 − 3·1 = −1 < 0 → instabil' },
      { t: 'p', text: '(H₃ = a₀·H₂ = −1.) Lehre: Ab n = 3 ist „alle Koeffizienten positiv“ nur notwendig, nicht hinreichend. N₂ hat Pole −0,46 und 0,063 ± 0,849j (rechts der Achse).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'hurwitz', text: 'Hurwitz-Kriterium' },
      { t: 'hinweis', text: 'Modus „Polynom“, Polynom: 2s^2+3s+1  → H₁ = 3, H₂ = 3, stabil. Dann: 3s^3+s^2+2s+1  → H₁ = 1, H₂ = −1, H₃ = −1, instabil.' },
      { t: 'link', ziel: 'a/hurwitz-kriterium', text: 'Karte: Hurwitz-Kriterium, H₁…Hₙ' },
    ],
    geprueft: 'App-Rechner hurwitz (beide Polynome) + numpy-Wurzeln: N₁ −1/2, −1; N₂ −0,460 und 0,063 ± 0,849j ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a10',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A10',
    titel: 'DGL → G(s), Nullstellen, Polüberschuss',
    quellen: 'Übungsklausur 5 (Mika) · A10',
    punkte: 10,
    stichworte: 'differentialgleichung übertragungsfunktion nullstellen statische verstärkung polüberschuss sprungfähig',
    frage: [
      { t: 'formel', text: '216·x⃛ₐ + 114·ẍₐ + 19·ẋₐ + xₐ = 19·ẍₑ + 96·ẋₑ + 5·xₑ' },
      { t: 'p', text: 'Bestimmen Sie G(s), die Nullstellen und die statische Verstärkung. Wie groß ist der Polüberschuss? Ist das System sprungfähig?' },
    ],
    antwort: [
      { t: 'p', text: 'Laplace-Transformation (Anfangswerte 0): n-te Ableitung → sⁿ·X(s)' },
      { t: 'formel', text: '(216s³ + 114s² + 19s + 1)·Xₐ(s) = (19s² + 96s + 5)·Xₑ(s)' },
      { t: 'formel', text: 'G(s) = Xₐ/Xₑ = (19s² + 96s + 5) / (216s³ + 114s² + 19s + 1)' },
      { t: 'p', text: 'Nullstellen: Zähler = 0, durch 19 teilen:' },
      { t: 'formel', text: 's² + 96/19·s + 5/19 = 0  ⇒  s = −48/19 ± √((2304 − 95)/361) = (−48 ± 47)/19' },
      { t: 'formel', text: 's₀₁ = −1/19,   s₀₂ = −5' },
      { t: 'formel', text: 'Statische Verstärkung K = G(0) = 5/1 = 5' },
      { t: 'p', text: 'Polüberschuss = Nennergrad − Zählergrad = 3 − 2 = 1 → nicht sprungfähig, h(0⁺) = lim(s→∞) G(s) = 0.' },
      { t: 'hinweis', text: 'Zur Kontrolle (nicht verlangt): Nenner = (4s + 1)(6s + 1)(9s + 1), Pole −1/4, −1/6, −1/9 → stabil.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'DGL → G(s)' },
      { t: 'hinweis', text: 'Eingabe: 216x_a\'\'\' + 114x_a\'\' + 19x_a\' + x_a = 19x_e\'\' + 96x_e\' + 5x_e  → G(s) = (19s² + 96s + 5)/(216s³ + 114s² + 19s + 1), Nullstellen −1/19 und −5. Statische Verstärkung und Polüberschuss selbst ablesen (K = 5/1, 3 − 2).' },
    ],
    geprueft: 'App-Rechner dgl (Z, N, Nullstellen −1/19 und −5, Pole −1/4, −1/6, −1/9) + numpy roots ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a11',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A11',
    titel: 'Pole mit komplexem Paar, bekannte Polstelle',
    quellen: 'Übungsklausur 5 (Mika) · A11',
    punkte: 8,
    stichworte: 'polstellen polynomdivision komplexes polpaar stabilität schwingung bekannte polstelle',
    frage: [
      { t: 'formel', text: 'G(s) = 4 / (6s³ + 25s² + 82s + 13),   bekannte Polstelle s₁ = −1/6' },
      { t: 'p', text: 'Bestimmen Sie die übrigen Pole, beurteilen Sie die Stabilität und das Zeitverhalten.' },
    ],
    antwort: [
      { t: 'formel', text: '(6s³ + 25s² + 82s + 13) : (6s + 1) = s² + 4s + 13' },
      { t: 'liste', items: [
        '−(6s³ + s²) → Rest 24s² + 82s',
        '−(24s² + 4s) → Rest 78s + 13',
        '−(78s + 13) → Rest 0',
      ] },
      { t: 'formel', text: 's = −2 ± √(4 − 13) = −2 ± 3j' },
      { t: 'formel', text: 's₁ = −1/6,   s₂,₃ = −2 ± 3j' },
      { t: 'p', text: 'Alle Re < 0: stabil. Das komplexe Paar gibt eine Schwingung mit ω = 3 s⁻¹, die schnell mit e^(−2t) abklingt. Den Verlauf bestimmt der langsame reelle Pol −1/6 (T = 6 s).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen' },
      { t: 'hinweis', text: 'Polynom: 6s^3+25s^2+82s+13,  Bekannte Polstelle: -1/6  → Division durch (6s + 1), Rest s² + 4s + 13, Pole −2 ± 3j, stabil.' },
    ],
    geprueft: 'App-Rechner polynom (Division, Pole −1/6, −2 ± 3j) + numpy roots ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a12',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A12',
    titel: 'Störung am Streckeneingang und Messrauschen: G_W, G_Z, G_N',
    quellen: 'Übungsklausur 5 (Mika) · A12',
    punkte: 8,
    stichworte: 'signalfluss störung messrauschen führungsübertragungsfunktion störübertragungsfunktion g_w g_z g_n zielkonflikt',
    frage: [
      { t: 'p', text: 'Bild: W → Summierpunkt (−) → E → Regler R → U → Summierpunkt (+, Störung Z) → Strecke G → X. Rückführung von X auf einen Summierpunkt (+), in den N (Messrauschen, +) einläuft; dessen Ausgang geht mit − auf den ersten Summierpunkt.' },
      { t: 'svg', svg: SVG_A12, unterschrift: 'Skizze der Aufgabe (nachgezeichnet)' },
      { t: 'p', text: 'Bestimmen Sie G_W = X/W, G_Z = X/Z und G_N = X/N. Welcher Zielkonflikt entsteht bei der Wahl der Reglerverstärkung?' },
    ],
    antwort: [
      { t: 'formel', text: 'E = W − (X + N),   U = R·E,   X = G·(U + Z)' },
      { t: 'formel', text: 'X = G·R·(W − X − N) + G·Z  ⇒  X·(1 + RG) = RG·W + G·Z − RG·N' },
      { t: 'formel', text: 'G_W = RG/(1 + RG)' },
      { t: 'formel', text: 'G_Z = G/(1 + RG)' },
      { t: 'formel', text: 'G_N = −RG/(1 + RG)' },
      { t: 'p', text: 'Zielkonflikt: Große Kreisverstärkung macht G_W → 1 und G_Z → 0 (gut), aber auch |G_N| → 1: Das Messrauschen geht voll auf x durch.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Signalfluss, Weg „Hilfsgrößen“' },
      { t: 'hinweis', text: 'Gleichungen (eine pro Zeile): E = W − X − N ; U = R·E ; X = G·(U + Z). Eingänge: W, Z, N. Ausgang: X.  → G_W = GR/(1+GR), G_Z = G/(1+GR), G_N = −GR/(1+GR).' },
    ],
    geprueft: 'App-Rechner signalfluss (hilfsgroessen mit drei Eingängen) + numpy (Gleichung mit Zufallswerten gelöst, alle drei Übertragungsfunktionen ✓). Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a13',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A13',
    titel: 'Zwei RC-Glieder in Reihe (belastet)',
    quellen: 'Übungsklausur 5 (Mika) · A13',
    punkte: 6,
    stichworte: 'rc-glied zwei rc glieder pt2 rückwirkung knotengleichung übertragungsfunktion schaltung',
    frage: [
      { t: 'p', text: 'Schaltung: uₑ liegt an R₁ in Reihe, danach Knoten u₁ mit C₁ nach unten, dann R₂ in Reihe, dann Ausgang uₐ mit C₂ nach unten.' },
      { t: 'svg', svg: SVG_A13, unterschrift: 'Skizze der Aufgabe (nachgezeichnet)' },
      { t: 'p', text: 'Bestimmen Sie G(s) = Uₐ/Uₑ (iₐ = 0). Welches Ergebnis erhalten Sie für R₁ = R₂ = 1, C₁ = C₂ = 1? Warum ist das nicht 1/(1 + s)²?' },
    ],
    antwort: [
      { t: 'p', text: 'Ausgangsknoten:' },
      { t: 'formel', text: '(U₁ − Uₐ)/R₂ = s·C₂·Uₐ  ⇒  U₁ = Uₐ·(1 + R₂C₂s)' },
      { t: 'p', text: 'Knoten u₁:' },
      { t: 'formel', text: '(Uₑ − U₁)/R₁ = s·C₁·U₁ + s·C₂·Uₐ  ⇒  Uₑ = U₁·(1 + R₁C₁s) + R₁C₂s·Uₐ' },
      { t: 'p', text: 'U₁ einsetzen: Uₑ = Uₐ·[(1 + R₂C₂s)(1 + R₁C₁s) + R₁C₂s]' },
      { t: 'formel', text: 'G(s) = 1 / (R₁C₁R₂C₂·s² + (R₁C₁ + R₂C₂ + R₁C₂)·s + 1)   (PT2)' },
      { t: 'formel', text: 'Alle Werte 1:  G = 1/(s² + 3s + 1),  Pole −0,38 und −2,62' },
      { t: 'p', text: 'Nicht (1 + s)² = s² + 2s + 1, weil das zweite Glied das erste belastet (Rückwirkung, Term R₁C₂ im s-Glied: 3s statt 2s).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'hinweis', text: 'Der Netzwerk-Rechner kann nur EINEN unbelasteten Spannungsteiler (Z₁ in Reihe, Z₂ quer). Diese Leiterschaltung (zweistufig) kann er nicht. Ersatz: von Hand wie oben rechnen (Knotengleichungen). Zur Kontrolle der Pole den Polynom-Rechner mit s^2+3s+1 nehmen.' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen (Kontrolle: s^2+3s+1)' },
    ],
    geprueft: 'Knotengleichungen mit numpy nachgerechnet (Pole der Nennerpolynome −0,382/−2,618 ✓); Netzwerk-Rechner kann die zweistufige Schaltung nicht (siehe Test, übersprungen).',
  },
  {
    id: 'uk5-a14',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A14',
    titel: 'Eigenwerte, Matrix mal Vektor, Sarrus',
    quellen: 'Übungsklausur 5 (Mika) · A14',
    punkte: 8,
    stichworte: 'eigenwerte matrix vektor transponiert determinante sarrus 3x3',
    frage: [
      { t: 'liste', items: [
        'a) Bestimmen Sie die Eigenwerte von A = [0 1; −6 −5] über det(sI − A) = 0.',
        'b) Berechnen Sie A·x für x = [1; 2] und Aᵀ.',
        'c) Berechnen Sie det M mit Sarrus für M = [1 2 3; 0 4 5; 1 0 6].',
      ] },
    ],
    antwort: [
      { t: 'formel', text: 'a) det[s −1; 6 s+5] = s·(s + 5) + 6 = s² + 5s + 6 = 0  →  s₁ = −2, s₂ = −3 (stabil)' },
      { t: 'formel', text: 'b) A·x = [0·1 + 1·2; −6·1 − 5·2] = [2; −16]' },
      { t: 'formel', text: 'Aᵀ = [0 −6; 1 −5]' },
      { t: 'formel', text: 'c) det M = 1·4·6 + 2·5·1 + 3·0·0 − 3·4·1 − 1·5·0 − 2·0·6 = 24 + 10 − 12 = 22' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'matrix', text: 'Matrizen' },
      { t: 'hinweis', text: 'b) Modus „Produkt“: A = 0 1; -6 -5   B = 1; 2  → A·B = [2; −16] (B·A „nicht definiert“ ist richtig, die Aufgabe will nur A·x). c) Modus „Determinante“, M = 1 2 3; 0 4 5; 1 0 6, Methode Sarrus → 22.' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen (für a)' },
      { t: 'hinweis', text: 'a) Polynom: s^2+5s+6  → s₁ = −2, s₂ = −3 (oder direkt: Rechner Zustandsraum, Reiter „A, b, cᵀ → G(s), Eigenwerte“ mit A = 0 1; −6 −5 → det(sI − A) = s² + 5s + 6).' },
    ],
    geprueft: 'App-Rechner matrix (Produkt, Sarrus = 22) + polynom (−2, −3) + numpy (eigvals, A@x, det) ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-a15',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'A15',
    titel: 'Typ-1-Strecke: Rampe und Störung am Eingang',
    quellen: 'Übungsklausur 5 (Mika) · A15',
    punkte: 10,
    stichworte: 'regelabweichung endwertsatz sprung rampe störsprung integrator p-regler pi-regler g_z stabil',
    frage: [
      { t: 'p', text: 'Strecke G(s) = 5/(s·(1 + 2s)), P-Regler K_P = 2, Einheitsrückführung. Die Störung z greift am Streckeneingang an.' },
      { t: 'liste', items: [
        'a) Bleibende Regelabweichung bei Sprung und Rampe von w.',
        'b) Bleibende Regelabweichung bei einem Einheitssprung von z.',
        'c) Ist der Kreis stabil? Warum regelt der Integrator der Strecke die Störung nicht aus, und was hilft?',
      ] },
    ],
    antwort: [
      { t: 'formel', text: 'G₀ = K_P·G = 10/(s·(1 + 2s))   (ein Integrator → Typ 1)' },
      { t: 'formel', text: 'a) Sprung:  e∞ = lim(s→0) s·1/(1 + G₀)·1/s = lim 1/(1 + G₀) = 0' },
      { t: 'formel', text: 'Rampe:  e∞ = lim(s→0) s·1/(1 + G₀)·1/s² = lim(s→0) (1/s)·s(1 + 2s)/(s(1 + 2s) + 10) = 1/10 = 0,1' },
      { t: 'formel', text: 'b) E = −G/(1 + K_P·G)·Z  ⇒  e∞ = −lim(s→0) s·1/s·5/(s(1 + 2s) + 10) = −5/10 = −0,5 = −1/K_P' },
      { t: 'p', text: 'c) Charakteristisches Polynom: s(1 + 2s) + 10 = 2s² + s + 10. Grad 2, alle Koeffizienten > 0 → stabil (Pole −0,25 ± 2,22j).' },
      { t: 'p', text: 'Der Integrator liegt hinter der Störstelle: Er sieht die Störung nicht als Regelabweichung vor sich, die konstante Störung wird nur durch den P-Anteil gedämpft (Rest −1/K_P). Für eine Sprungstörung braucht man einen Integrator vor der Eingriffsstelle, also einen I-Anteil im Regler (PI-Regler).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'regelkreis', text: 'Regelkreis & Endwertsatz' },
      { t: 'hinweis', text: 'R(s) = 2   G₁(s) = 1   G₂(s) = 5/(s(1+2s))  (Störung greift zwischen G₁ und G₂ an, also direkt am Streckeneingang).  → e∞: Sprung 0 · Rampe 1/10 · Störsprung −1/2; unten Gegenprobe: Pole −0,25 ± 2,22j, stabil.' },
      { t: 'link', ziel: 'a/stationaere-genauigkeit', text: 'Karte: Stationäre Genauigkeit' },
    ],
    geprueft: 'App-Rechner regelkreis (R = 2, G1 = 1, G2 = 5/(s(1+2s))): Sprung 0, Rampe 1/10, Störsprung −1/2, Gegenprobe Pole; numpy roots(2,1,10) ✓. Mikas Lösung stimmt.',
  },

  // ===================================================================== Teil 2: Python
  {
    id: 'uk5-p1',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'P1',
    titel: 'import control vs. from control.matlab import *',
    quellen: 'Übungsklausur 5 (Mika) · P1',
    punkte: 2,
    stichworte: 'python import control matlab namensraum präfix',
    frage: 'Was ist der Unterschied zwischen `import control` und `from control.matlab import *`?',
    antwort: [
      { t: 'p', text: 'import control: Funktionen werden mit Präfix aufgerufen, z. B. control.tf(...).' },
      { t: 'p', text: 'from control.matlab import *: alle Funktionen landen im Namensraum und werden direkt aufgerufen, z. B. tf(...), step(...).' },
      { t: 'hinweis', text: 'Zusatz, falls gefragt: Der Stern-Import kann eigene Namen überschreiben; das control.matlab-Modul ahmt die MATLAB-Syntax nach (step liefert dort y, t).' },
      { t: 'link', ziel: 'a/v02-python-bibliotheken', text: 'Karte: Python-Bibliotheken numpy, matplotlib, control (tf)' },
    ],
    geprueft: 'Wissensfrage; Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-p2',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'P2',
    titel: 'Was gibt das Programm aus? (verschachtelte Liste)',
    quellen: 'Übungsklausur 5 (Mika) · P2',
    punkte: 3,
    stichworte: 'python ausgabe liste verschachtelt index for schleife print',
    frage: [
      { t: 'formel', text: 'm = [[1, 2], [3, 4], [5, 6]]\nprint(m[1])\nprint(m[2][0] + m[0][1])\nfor zeile in m:\n    print(zeile[0] * zeile[1])' },
    ],
    antwort: [
      { t: 'formel', text: '[3, 4]\n7\n2\n12\n30' },
      { t: 'p', text: 'm[1] ist die zweite Zeile [3, 4]. m[2][0] = 5, m[0][1] = 2, Summe 7. Die Schleife multipliziert je Zeile: 1·2 = 2, 3·4 = 12, 5·6 = 30.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen' },
      { t: 'hinweis', text: 'Programm genau so abtippen (Einrückung der print-Zeile in der Schleife nicht vergessen) → Ausgabe zur Kontrolle.' },
      { t: 'link', ziel: 'a/python-spickzettel', text: 'Karte: Python-Spickzettel' },
    ],
    geprueft: 'Mit python3 ausgeführt: [3, 4] / 7 / 2 / 12 / 30 ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-p3',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'P3',
    titel: 'Lückentext: tf, series, parallel, feedback, pole, impulse',
    quellen: 'Übungsklausur 5 (Mika) · P3',
    punkte: 5,
    stichworte: 'python control matlab tf series parallel feedback pole impulse title show lückentext mitkopplung',
    frage: [
      { t: 'formel', text: 'import numpy as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\n\nG1 = tf([4], [2, <01>])            # 4/(2s+1)\nG2 = tf([1], [1, 1])              # 1/(s+1)\nG_reihe = <02>(G1, G2)\nG_par   = <03>(G1, G2)\nG_gegen = <04>(G1, G2)            # Gegenkopplung\nG_mit   = feedback(G1, G2, <05>)  # Mitkopplung\nprint(<06>(G_mit))                # Pole\ny, t = <07>(G_gegen)              # Impulsantwort\nplt.plot(<08>, y)\nplt.<09>(\'Impulsantwort Gegenkopplung\')\nplt.<10>()' },
      { t: 'p', text: 'Füllen Sie die Lücken <01> bis <10>.' },
    ],
    antwort: [
      { t: 'tabelle', kopf: ['Lücke', 'Lösung', 'Grund'], zeilen: [
        ['<01>', '1', '4/(2s+1) → Nenner [2, 1]'],
        ['<02>', 'series', 'Reihenschaltung'],
        ['<03>', 'parallel', 'Parallelschaltung'],
        ['<04>', 'feedback', 'Standard ist Gegenkopplung (sign = −1)'],
        ['<05>', '1', 'Vorzeichen +1 = Mitkopplung'],
        ['<06>', 'pole', 'Pole'],
        ['<07>', 'impulse', 'Impulsantwort, liefert y, t'],
        ['<08>', 't', 'Zeitachse zu y'],
        ['<09>', 'title', 'Überschrift'],
        ['<10>', 'show', 'Plot anzeigen'],
      ] },
      { t: 'p', text: 'Ausgabe der Pole von G_mit: etwa 0,69 und −2,19, also instabil wie in A8 (Nenner 2s² + 3s − 3).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-lueckentext', text: 'Lückentext Jupyter (Spickzettel „Welche Lücke?“)' },
      { t: 'hinweis', text: 'Hier nur zum Nachschlagen: Spickzettel „Welche Lücke?“ zu series/parallel/feedback/pole/impulse. Die Pole-Ausgabe 0,69 / −2,19 kommt mit dem Polynom-Rechner (2s^2+3s-3) offline nach.' },
    ],
    geprueft: 'Pole-Ausgabe mit numpy aus dem Mitkopplungs-Nenner 2s²+3s−3 nachgerechnet: 0,686 und −2,186 ✓. Das Paket control ist hier nicht installiert, daher Funktionsnamen aus der python-control-API (series, parallel, feedback(sys1, sys2, sign), pole, impulse) abgeglichen.',
  },

  // ===================================================================== Teil 3: SPS
  {
    id: 'uk5-s1',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'S1',
    titel: '24-V-Signalpegel',
    quellen: 'Übungsklausur 5 (Mika) · S1',
    punkte: 2,
    stichworte: 'sps 24v signalpegel logikpegel verbotener bereich störabstand',
    frage: 'Welche Spannungen gelten bei 24-V-Logik als „0“ und als „1“? Wozu gibt es den Bereich dazwischen?',
    antwort: [
      { t: 'p', text: '„0“: −3 V bis +5 V.   „1“: +15 V bis +30 V.' },
      { t: 'p', text: 'Dazwischen liegt ein verbotener (undefinierter) Bereich. Er sorgt für Störabstand: Kleine Störspannungen schalten das Signal nicht um.' },
      { t: 'link', ziel: 'a/sps-signalpegel', text: 'Karte: Binäre Signale, Logikpegel 24 V, Bit und Byte' },
    ],
    geprueft: 'Wissensfrage; Werte (−3…5 V / 15…30 V) mit Karte sps-signalpegel verglichen. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-s2',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'S2',
    titel: 'Elemente einer Schrittkette (Ablaufsprache AS)',
    quellen: 'Übungsklausur 5 (Mika) · S2',
    punkte: 2,
    stichworte: 'sps schrittkette ablaufsprache as schritt transition aktion verzweigung wirkverbindung s7-graph',
    frage: 'Nennen Sie die Elemente einer Schrittkette in der Ablaufsprache (AS).',
    antwort: [
      { t: 'liste', items: [
        'Schritte (S1 … Sn, Initialschritt doppelt umrandet) mit Aktionen',
        'Transitionen (Weiterschaltbedingungen)',
        'Verzweigungen (alternativ und parallel)',
        'Wirkverbindungen (Verbindungslinien zwischen Schritt und Transition)',
      ] },
      { t: 'hinweis', text: 'Bei Siemens heißt die Sprache S7-GRAPH.' },
      { t: 'link', ziel: 'a/v11-schrittkette-elemente', text: 'Karte: Schrittkette (AS), Elemente und Aufbau' },
    ],
    geprueft: 'Wissensfrage; Aufzählung mit Karte v11-schrittkette-elemente verglichen. Mikas Lösung stimmt.',
  },
  {
    id: 'uk5-s3',
    bereich: 'uebungsklausur',
    klausur: 'UK5',
    nr: 'S3',
    titel: 'Zweihandbedienung einer Presse',
    quellen: 'Übungsklausur 5 (Mika) · S3',
    punkte: 6,
    stichworte: 'sps zweihandbedienung presse belegungsliste logische gleichung fup not-aus öffner schließer',
    frage: [
      { t: 'p', text: 'Eine Presse darf nur fahren, wenn beide Taster T1 und T2 (Schließer) gedrückt sind, das Schutzgitter geschlossen ist (Sensor meldet 1 bei geschlossen) und der Not-Aus (Öffner) nicht betätigt ist. Eine Lampe „Bereit“ leuchtet, wenn Gitter zu und Not-Aus frei sind, die Presse aber steht.' },
      { t: 'liste', items: ['a) Belegungsliste', 'b) logische Gleichungen', 'c) FUP beschreiben', 'd) Warum Zweihandbedienung?'] },
    ],
    antwort: [
      { t: 'p', text: 'a) Belegungsliste:' },
      { t: 'tabelle', kopf: ['Name', 'Adresse', 'Art'], zeilen: [
        ['T1', '%E0.0', 'Eingang, Schließer (NO)'],
        ['T2', '%E0.1', 'Eingang, Schließer (NO)'],
        ['Gitter_zu', '%E0.2', 'Eingang, 1 = geschlossen'],
        ['NotAus', '%E0.3', 'Eingang, Öffner (NC): 1 = nicht betätigt'],
        ['Presse', '%A0.0', 'Ausgang'],
        ['Lampe_Bereit', '%A0.1', 'Ausgang'],
      ] },
      { t: 'formel', text: 'b) Presse = T1 ∧ T2 ∧ Gitter_zu ∧ NotAus' },
      { t: 'formel', text: 'Bereit = Gitter_zu ∧ NotAus ∧ ¬Presse' },
      { t: 'p', text: 'c) FUP: Presse = ein UND-Gatter mit vier Eingängen (T1, T2, Gitter_zu, NotAus). Bereit = UND-Gatter mit Gitter_zu, NotAus und einem negierten Eingang Presse.' },
      { t: 'p', text: 'd) Beide Hände sind auf den Tastern und damit sicher außerhalb des Gefahrenbereichs. Not-Aus als Öffner: Drahtbruch wirkt wie „Aus“. Erweiterung: Beide Taster müssen innerhalb von 0,5 s gedrückt werden (Zeitglied TP/TON).' },
      { t: 'hinweis', text: 'Hinweis: Nimmt man statt ¬Presse die Eingänge, gilt Bereit = Gitter_zu ∧ NotAus ∧ ¬(T1 ∧ T2) (gleiches Verhalten, solange die Presse nur über die Taster fährt).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-logik', text: 'Wahrheitstabelle → Logik' },
      { t: 'hinweis', text: 'Reiter „Schaltung → Tabelle“, Formel: T1 ∧ T2 ∧ Gitter ∧ NotAus (Ausgang Presse) → Tabelle mit genau einer 1 (alle Eingänge 1). Zweite Formel für die Lampe: Gitter ∧ NotAus ∧ ¬(T1 ∧ T2) → drei Einsen. Adressen (E0.0 …) im Adressfeld eintragen.' },
      { t: 'link', ziel: 'a/sps-schliesser-oeffner', text: 'Karte: Schließer (NO) und Öffner (NC), Drahtbruchsicherheit' },
    ],
    geprueft: 'App-Rechner sps-logik (Modus formel): Presse = genau eine 1 bei 4 Eingängen, Bereit = 3 Einsen ✓. Mikas Lösung stimmt, die Gleichung mit ¬Presse verwendet den Ausgang als Eingang (Merker/Rückführung), das ist in der Aufgabe so gewollt.',
  },
];
