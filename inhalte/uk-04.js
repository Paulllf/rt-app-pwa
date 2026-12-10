// Übungsklausur 04 (Mika): Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Alle Rechenaufgaben mit dem App-Rechner und unabhängig mit python3/numpy nachgerechnet (tests/uk-04.test.mjs).

const SV = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" font-family="sans-serif" font-size="15" fill="currentColor" text-anchor="${a}">${s}</text>`;
const BOX = (x, y, w, h, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="2"/>` + T(x + w / 2, y + h / 2 + 5, s);
const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2"/>`;
const A = (x1, y1, x2, y2, m) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" marker-end="url(#${m})"/>`;
const DEFS = (m) => `<defs><marker id="${m}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>`;
const C = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="currentColor" stroke-width="2"/>`;
const DOT = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`;

// A3: W → (−) → [(−) → G1 → (Rückführung H)] → G2 → X, Rückführung 1 von X
const SVG_A3 = SV('0 0 560 210', DEFS('u4a') +
  T(15, 65, 'W') + A(25, 80, 50, 80, 'u4a') + C(60, 80) + T(48, 70, '−', 'end') + A(70, 80, 120, 80, 'u4a') +
  C(130, 80) + T(118, 70, '−', 'end') + A(140, 80, 170, 80, 'u4a') + BOX(170, 55, 60, 50, 'G₁') +
  L(230, 80, 260, 80) + DOT(260, 80) + A(260, 80, 300, 80, 'u4a') + BOX(300, 55, 60, 50, 'G₂') +
  L(360, 80, 410, 80) + DOT(410, 80) + A(410, 80, 470, 80, 'u4a') + T(490, 85, 'X') +
  L(260, 80, 260, 135) + A(260, 135, 215, 135, 'u4a') + BOX(155, 115, 60, 40, 'H') + L(155, 135, 130, 135) + A(130, 135, 130, 90, 'u4a') +
  L(410, 80, 410, 185) + L(410, 185, 60, 185) + A(60, 185, 60, 90, 'u4a') + T(430, 150, 'Einheits-Gegenkopplung', 'start'));

// A12: W → V → (+/−) → R → G → (+Z) → X, Rückführung über H
const SVG_A12 = SV('0 0 620 200', DEFS('u4b') +
  T(15, 65, 'W') + A(25, 80, 55, 80, 'u4b') + BOX(55, 55, 50, 50, 'V') + A(105, 80, 150, 80, 'u4b') + C(160, 80) + T(148, 70, '−', 'end') +
  A(170, 80, 215, 80, 'u4b') + BOX(215, 55, 50, 50, 'R') + A(265, 80, 305, 80, 'u4b') + BOX(305, 55, 50, 50, 'G') + A(355, 80, 400, 80, 'u4b') +
  C(410, 80) + T(425, 70, '+', 'start') + T(410, 20, 'Z') + A(410, 28, 410, 70, 'u4b') + L(420, 80, 480, 80) + DOT(480, 80) + A(480, 80, 540, 80, 'u4b') + T(560, 85, 'X') +
  L(480, 80, 480, 160) + A(480, 160, 335, 160, 'u4b') + BOX(285, 140, 50, 40, 'H') + L(285, 160, 160, 160) + A(160, 160, 160, 90, 'u4b'));

// A13: C parallel zu R1 (Längszweig), R2 quer
const SVG_A13 = SV('0 0 420 220',
  `<circle cx="20" cy="110" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="190" r="4" fill="none" stroke="currentColor" stroke-width="2"/>` +
  `<circle cx="400" cy="110" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="400" cy="190" r="4" fill="none" stroke="currentColor" stroke-width="2"/>` +
  L(24, 110, 90, 110) + BOX(90, 95, 80, 30, 'R₁') + L(170, 110, 396, 110) +
  L(90, 110, 90, 60) + L(90, 60, 125, 60) + L(125, 48, 125, 72) + L(135, 48, 135, 72) + L(135, 60, 170, 60) + L(170, 60, 170, 110) + T(130, 38, 'C') +
  DOT(90, 110) + DOT(170, 110) + DOT(300, 110) + L(300, 110, 300, 125) + BOX(285, 125, 30, 50, '') + T(335, 155, 'R₂', 'start') + L(300, 175, 300, 190) + DOT(300, 190) +
  L(24, 190, 396, 190) + T(8, 155, 'uₑ', 'end') + T(412, 155, 'uₐ', 'start'));

export const ANTWORTEN = [
  {
    id: 'uk4-a1', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A1',
    titel: 'Steuerung oder Regelung? (6 Geräte)',
    quellen: 'Übungsklausur 4 (Mika) · A1', punkte: 3,
    stichworte: 'steuerung regelung toaster kühlschrank waschmaschine tempomat dämmerungsschalter bügeleisen rückführung',
    frage: [{ t: 'p', text: 'Entscheiden Sie für jedes Gerät, ob eine Steuerung oder eine Regelung vorliegt, und begründen Sie kurz: Toaster mit Zeitschaltung, Kühlschrank mit Thermostat, Waschmaschine mit festem Zeitprogramm, Tempomat, Straßenlaterne mit Dämmerungsschalter, Bügeleisen mit Bimetallschalter.' }],
    antwort: [
      { t: 'p', text: 'Regel: Eine Regelung liegt nur vor, wenn genau die Größe, die beeinflusst wird, gemessen und zurückgeführt wird.' },
      { t: 'tabelle', kopf: ['Gerät', 'Art', 'Begründung'], zeilen: [
        ['Toaster mit Zeitschaltung', 'Steuerung', 'Bräunung wird nicht gemessen'],
        ['Kühlschrank mit Thermostat', 'Regelung', 'Innentemperatur wird gemessen, Kompressor ein/aus'],
        ['Waschmaschine mit Zeitprogramm', 'Steuerung', 'Ablauf nach Zeit, Sauberkeit wird nicht gemessen'],
        ['Tempomat', 'Regelung', 'Geschwindigkeit wird gemessen und nachgeregelt'],
        ['Straßenlaterne mit Dämmerungsschalter', 'Steuerung', 'misst Tageslicht, das die Lampe selbst nicht verändert (keine Rückwirkung)'],
        ['Bügeleisen mit Bimetall', 'Regelung', 'Sohlentemperatur wirkt auf das Bimetall zurück'],
      ] },
      { t: 'hinweis', text: 'Vorschlag Mika: je Gerät 0,5 P. Die Laterne ist die Falle: der Sensor misst eine Größe, die die Lampe nicht beeinflusst.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/steuerung-regelung-beispiele', text: 'Karte Beispiele Steuerung/Regelung' },
    ],
    geprueft: 'Von Hand gegen die Definition (Rückführung der geregelten Größe) geprüft, kein Rechner nötig.',
  },
  {
    id: 'uk4-a2', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A2',
    titel: 'Festwert-, Folge- und Zeitplanregelung',
    quellen: 'Übungsklausur 4 (Mika) · A2', punkte: 3,
    stichworte: 'festwertregelung folgeregelung nachlaufregelung zeitplanregelung führungsverhalten störverhalten',
    frage: [{ t: 'p', text: 'Unterscheiden Sie Festwertregelung, Folgeregelung und Zeitplanregelung. Nennen Sie je ein Beispiel. Steht jeweils das Führungs- oder das Störverhalten im Vordergrund?' }],
    antwort: [
      { t: 'liste', items: [
        'Festwertregelung: w ist konstant. Beispiel: Raumtemperatur 21 °C, Drehzahl eines Lüfters. Wichtig ist das Störverhalten.',
        'Folgeregelung (Nachlaufregelung): w ändert sich laufend und nicht vorhersehbar, x soll folgen. Beispiel: Radarantenne verfolgt ein Flugzeug, Abstandsregeltempomat. Wichtig ist das Führungsverhalten.',
        'Zeitplanregelung: w folgt einem festen Zeitprogramm. Beispiel: Temperaturprofil eines Härteofens, Nachtabsenkung der Heizung. Wichtig ist das Führungsverhalten.',
      ] },
      { t: 'hinweis', text: 'Reines Wissen, nicht aus den Altklausuren der App (K1–K3). Es gibt dazu keine eigene Karte und keinen Rechner. Die Lösung von Mika stimmt.' },
    ],
    geprueft: 'Wissensfrage, inhaltlich gegen die übliche Definition geprüft.',
  },
  {
    id: 'uk4-a3', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A3',
    titel: 'Verschachtelte Kreise zusammenfassen',
    quellen: 'Übungsklausur 4 (Mika) · A3', punkte: 4,
    stichworte: 'signalfluss gegenkopplung innerer kreis verschachtelt g1 h g2 einheitsgegenkopplung pt1 reihenschaltung',
    frage: [{ t: 'p', text: 'Ein Block G₁(s) = 1/s hat eine innere Gegenkopplung mit H = 2. Dahinter folgt G₂ = 3. Das Ganze ist mit einer Einheits-Gegenkopplung geschlossen. Skizzieren Sie die Struktur. Fassen Sie zuerst den inneren Kreis zusammen und bestimmen Sie dann G(s) = X(s)/W(s). Welches Übertragungsglied ergibt sich?' }],
    antwort: [
      { t: 'svg', svg: SVG_A3, unterschrift: 'Struktur: W → (−) → [innerer Kreis aus G₁ mit H] → G₂ → X, Rückführung von X auf den ersten Summierer' },
      { t: 'formel', text: 'Innerer Kreis: Gᵢ = G₁/(1 + G₁H) = (1/s)/(1 + 2/s) = 1/(s + 2)' },
      { t: 'formel', text: 'Offener Kreis: G₀ = Gᵢ·G₂ = 3/(s + 2)' },
      { t: 'formel', text: 'G(s) = G₀/(1 + G₀) = 3/(s + 2 + 3) = 3/(s + 5) = 0,6/(1 + 0,2s)' },
      { t: 'p', text: 'PT1-Glied mit K = 0,6 und T = 0,2 s.' },
      { t: 'formel', text: 'Allgemein: G = G₁G₂/(1 + G₁H + G₁G₂)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss (Modus Bausteine)' },
      { t: 'hinweis', text: 'Modus „Bausteine“: Gegenkopplung außen mit Rückführung „1“; Vorwärtszweig = Reihe aus [Gegenkopplung (vorwärts G₁, rückwärts H)] und G₂. Ergebnis allgemein G = G₁G₂ / (1 + G₁G₂ + G₁H), wie Mika. Die Zahlen (G₁ = 1/s, H = 2, G₂ = 3) setzt du danach von Hand ein, der Rechner rechnet hier symbolisch.' },
    ],
    geprueft: 'App-Rechner signalfluss (Bausteine, symbolisch) + python/numpy: Pol bei −5, Verstärkung 3/5 = 0,6 ✓',
  },
  {
    id: 'uk4-a4', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A4',
    titel: 'BIBO-Stabilität',
    quellen: 'Übungsklausur 4 (Mika) · A4', punkte: 5,
    stichworte: 'bibo stabilität beschränkt pole p-glied pt1 i-glied d-glied pt2 ungedämpft grenzstabil',
    frage: [{ t: 'p', text: 'Was bedeutet BIBO-Stabilität? Entscheiden Sie mit Begründung, welche Glieder BIBO-stabil sind: P-Glied K = 5, PT1-Glied 2/(1 + 3s), I-Glied 1/s, D-Glied s, ungedämpftes PT2-Glied 1/(s² + 4).' }],
    antwort: [
      { t: 'p', text: 'BIBO = Bounded Input, Bounded Output: Jedes beschränkte Eingangssignal erzeugt ein beschränktes Ausgangssignal. Bei LTI-Systemen gilt das genau dann, wenn alle Pole einen negativen Realteil haben.' },
      { t: 'tabelle', kopf: ['Glied', 'BIBO-stabil?', 'Grund'], zeilen: [
        ['P, K = 5', 'ja', 'keine Pole, y = 5u bleibt beschränkt'],
        ['PT1, 2/(1 + 3s)', 'ja', 'Pol −1/3 liegt links'],
        ['I, 1/s', 'nein', 'Pol bei 0, ein Sprung ergibt eine unbegrenzte Rampe'],
        ['D, s', 'nein', 'ein Sprung ergibt einen Dirac-Impuls (unbeschränkt), Zählergrad > Nennergrad'],
        ['1/(s² + 4)', 'nein', 'Pole ±2j (grenzstabil), bei Anregung mit sin 2t wächst die Amplitude unbegrenzt (Resonanz)'],
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/stabilitaet-bedingung', text: 'Karte Stabilität (Pole links)' },
      { t: 'hinweis', text: 'Die Karte deckt „alle Pole links“ ab, nicht den Begriff BIBO und nicht die Sonderfälle I, D und grenzstabil. Dafür gibt es keine eigene Karte.' },
    ],
    geprueft: 'Pole per Hand und mit numpy.roots geprüft (PT1 −1/3, PT2 ±2j). Mikas Tabelle stimmt.',
  },
  {
    id: 'uk4-a5', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A5',
    titel: 'DGL mit Anfangswert mit Laplace lösen',
    quellen: 'Übungsklausur 4 (Mika) · A5', punkte: 5,
    stichworte: 'dgl anfangswert differentiationssatz laplace partialbruchzerlegung zuhaltemethode x(0)=1',
    frage: [{ t: 'p', text: 'Lösen Sie ẋ(t) + 2x(t) = 6 für t ≥ 0 mit x(0) = 1 mit der Laplace-Transformation (rechte Seite als 6σ(t)). Welche Rechenregeln verwenden Sie? Gegeben: 1/s ○—● 1, 1/(s + a) ○—● e^(−at).' }],
    antwort: [
      { t: 'p', text: 'Differentiationssatz mit Anfangswert ℒ{ẋ} = sX(s) − x(0) und Linearität:' },
      { t: 'formel', text: 'sX − 1 + 2X = 6/s\nX·(s + 2) = (s + 6)/s\nX = (s + 6)/(s(s + 2))' },
      { t: 'p', text: 'PBZ (Zuhaltemethode): s = 0: 6/2 = 3; s = −2: 4/(−2) = −2' },
      { t: 'formel', text: 'X = 3/s − 2/(s + 2)\nx(t) = 3 − 2e^(−2t)' },
      { t: 'p', text: 'Probe: x(0) = 3 − 2 = 1 ✓; ẋ + 2x = 4e^(−2t) + 6 − 4e^(−2t) = 6 ✓' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Inverse Laplace)' },
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL (Reiter „DGL lösen (Anfangswerte)“)' },
      { t: 'hinweis', text: 'Reiter „DGL lösen“: DGL x\' + 2x = 6, Anfangswerte x(0) = 1 → Differentiationssatz, X(s) = (s + 6)/(s² + 2s), PBZ und x(t) = 3 − 2e^(−2t) mit Probe x(0) = 1. Alternativ X(s) von Hand und im PBZ-Rechner „Inverse Laplace“ (s+6)/(s(s+2)).' },
    ],
    geprueft: 'App-Rechner pbz (Inverse Laplace), numpy: Einsetzen in ẋ + 2x = 6 und x(0) = 1 ✓',
  },
  {
    id: 'uk4-a6', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A6',
    titel: 'Rücktransformation F(s) = 4/(s+3) + 6/s²',
    quellen: 'Übungsklausur 4 (Mika) · A6', punkte: 6,
    stichworte: 'rücktransformation inverse laplace f(t) korrespondenz e-funktion rampe',
    frage: [{ t: 'p', text: 'Bestimmen Sie f(t) = ℒ⁻¹{F(s)} von F(s) = 4/(s + 3) + 6/s² mit 1/(s + a) ○—● e^(−at) und 1/s² ○—● t.' }],
    antwort: [
      { t: 'formel', text: '4 · 1/(s + 3) ○—● 4e^(−3t)\n6 · 1/s² ○—● 6t' },
      { t: 'formel', text: 'f(t) = 4e^(−3t) + 6t' },
      { t: 'hinweis', text: 'Je Summand 3 P (Vorschlag Mika).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Inverse Laplace)' },
      { t: 'hinweis', text: '„Inverse Laplace“ antippen, F(s) eintippen: 4/(s+3)+6/s^2' },
    ],
    geprueft: 'App-Rechner pbz (Inverse Laplace) = 4e^(−3t) + 6t ✓',
  },
  {
    id: 'uk4-a7', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A7',
    titel: 'PT1-Kennwerte aus einer Messung',
    quellen: 'Übungsklausur 4 (Mika) · A7', punkte: 8,
    stichworte: 'pt1 sprungantwort kennwerte k t 63 prozent tangente dgl 3t 5t messung',
    frage: [
      { t: 'p', text: 'An einer Strecke springt der Eingang bei t = 0 von 0 auf 2. Der Ausgang steigt sofort mit endlicher Steigung an, erreicht nach 4 s den Wert 3,79 und läuft ohne Überschwingen gegen 6.' },
      { t: 'liste', items: ['Um welches Übertragungsglied handelt es sich?', 'Bestimmen Sie K, T und G(s).', 'Geben Sie die DGL an.', 'Welchen Wert hat der Ausgang nach 3T und nach 5T?', 'Nennen Sie zwei Wege, T grafisch zu bestimmen.'], nummeriert: true },
    ],
    antwort: [
      { t: 'p', text: 'a) PT1-Glied: sofortiger Anstieg, kein Überschwingen, fester Endwert.' },
      { t: 'formel', text: 'b) K = Δxₐ/Δxₑ = 6/2 = 3\n   63 % von 6 = 3,79 wird nach T erreicht ⇒ T = 4 s\n   G(s) = 3/(1 + 4s)' },
      { t: 'formel', text: 'c) 4·ẋₐ(t) + xₐ(t) = 3·xₑ(t)' },
      { t: 'formel', text: 'd) 3T = 12 s: 95 %, also 0,95·6 = 5,70\n   5T = 20 s: 99 %, also 0,99·6 = 5,96' },
      { t: 'p', text: 'e) Den 63-%-Wert ablesen (Zeit bis dahin = T), oder die Tangente im Ursprung anlegen: Sie schneidet die Endwertlinie bei t = T.' },
      { t: 'hinweis', text: 'Hier gilt der Sprung 0 → 2, also Endwert = K · 2 = 6. Achtung: der Prozentwert gilt vom Endwert (6), nicht von K (3).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Sprungantwort)' },
      { t: 'hinweis', text: 'Als Kontrolle: Modus „Sprungantwort“, G(s) = 3/(1+4s) eintippen → h(t) = 3(1 − e^(−t/4)). Mit Sprunghöhe 2 multiplizieren: 6(1 − e^(−1)) = 3,79 bei t = 4 s. Es gibt keinen eigenen PT1-Rechner; die Kennwerte (K, T, 63 %) liest du von Hand ab.' },
      { t: 'link', ziel: 'a/grundglieder', text: 'Karte Grundglieder (PT1)' },
    ],
    geprueft: 'App-Rechner pbz (Sprungantwort 3/(1+4s)) + python: 6(1−e^−1) = 3,793; 6(1−e^−3) = 5,701; 6(1−e^−5) = 5,960 ✓',
  },
  {
    id: 'uk4-a8', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A8',
    titel: 'Ventilkennlinie q = 2√Δp linearisieren',
    quellen: 'Übungsklausur 4 (Mika) · A8', punkte: 8,
    stichworte: 'linearisierung ventil kennlinie wurzel arbeitspunkt fehler absolut relativ tangente',
    frage: [{ t: 'p', text: 'Ein Ventil hat die Kennlinie q = 2√Δp. Linearisieren Sie um den Arbeitspunkt Δp₀ = 4 mit q̃ = q(Δp₀) + dq/dΔp|Δp₀ · (Δp − Δp₀). Bestimmen Sie den Fehler bei Δp = 9 und Δp = 1 absolut und relativ. Warum linearisiert man in der Regelungstechnik?' }],
    antwort: [
      { t: 'formel', text: 'q(4) = 2·√4 = 4\ndq/dΔp = 2·1/(2√Δp) = 1/√Δp ⇒ bei Δp₀ = 4: 1/2 = 0,5\nq̃ = 4 + 0,5·(Δp − 4) = 0,5·Δp + 2' },
      { t: 'formel', text: 'Fehler Δq = q − q̃:\nim Arbeitspunkt: 0\nΔp = 9: q = 6, q̃ = 6,5 ⇒ 6 − 6,5 = −0,5 (−8,3 % von q)\nΔp = 1: q = 2, q̃ = 2,5 ⇒ 2 − 2,5 = −0,5 (−25 % von q)' },
      { t: 'p', text: 'Warum: Laplace-Transformation, Übertragungsfunktion, Hurwitz usw. gelten nur für lineare (LTI-)Systeme. Um den Arbeitspunkt verhält sich die nichtlineare Strecke für kleine Abweichungen näherungsweise linear.' },
      { t: 'hinweis', text: 'Der relative Fehler hängt davon ab, worauf du ihn beziehst (auf q: −8,3 % und −25 %; auf q̃: −7,7 % und −20 %). Schreib dazu, worauf. Die Lösung von Mika bezieht auf q.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'linearisierung', text: 'Rechner Linearisierung' },
      { t: 'hinweis', text: 'f: 2*sqrt(t) (t steht für Δp), Arbeitspunkt t₀: 4. Der Rechner zeigt f̃ = ½t + 2 und den Fehler im Arbeitspunkt. Die Fehler bei 9 und 1 rechnest du von Hand nach.' },
    ],
    geprueft: 'App-Rechner linearisierung (2*sqrt(t), t0 = 4) + python: Fehler −0,5 / −0,5, −8,3 % / −25 % (bez. q) ✓',
  },
  {
    id: 'uk4-a9', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A9',
    titel: 'Hurwitz mit Parameter K',
    quellen: 'Übungsklausur 4 (Mika) · A9', punkte: 8,
    stichworte: 'hurwitz parameter k stabilitätsbereich grenzstabil dauerschwingung polynom 3. ordnung',
    frage: [{ t: 'p', text: 'Gegeben ist das Nennerpolynom N(s) = s³ + 4s² + 5s + K. Für welche K ist das System stabil? Welche Pole liegen an der Stabilitätsgrenze vor und wie verhält sich das System dort?' }],
    antwort: [
      { t: 'formel', text: 'a₃ = 1, a₂ = 4, a₁ = 5, a₀ = K' },
      { t: 'formel', text: 'H₁ = a₂ = 4 > 0\nH₂ = a₂a₁ − a₃a₀ = 20 − K > 0 ⇒ K < 20\nH₃ = a₀·H₂ = K(20 − K) > 0 ⇒ K > 0' },
      { t: 'formel', text: 'stabil für 0 < K < 20' },
      { t: 'formel', text: 'Grenze K = 20: s³ + 4s² + 5s + 20 = (s + 4)(s² + 5)\nPole −4 und ±j√5 ≈ ±2,24j' },
      { t: 'p', text: 'Dauerschwingung mit ω = √5, Periode 2π/√5 ≈ 2,81 s (grenzstabil).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz' },
      { t: 'hinweis', text: 'Modus „Polynom“, eintippen: s^3+4s^2+5s+K (die App nennt den Parameter K_R, das ist dasselbe). Ergebnis: stabil für 0 < K_R < 20. Die Pole bei K = 20 (Faktorisierung) prüfst du danach im Rechner „Polynom & Polstellen“ mit s^3+4s^2+5s+20 und bekannter Polstelle −4.' },
    ],
    geprueft: 'App-Rechner hurwitz (s^3+4s^2+5s+K) + numpy.roots: max Re < 0 für K = 19,9 und 0,1; = 0 bei K = 20 (Pole −4, ±2,236j); > 0 bei 20,1 und −0,1 ✓',
  },
  {
    id: 'uk4-a10', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A10',
    titel: 'DGL → G(s), Nullstellen, Hurwitz',
    quellen: 'Übungsklausur 4 (Mika) · A10', punkte: 10,
    stichworte: 'differentialgleichung g(s) nullstellen hurwitz stabil z(s) n(s)',
    frage: [
      { t: 'formel', text: '88 xₐ‴(t) + 74 xₐ″(t) + 17 xₐ′(t) + xₐ(t) = 7 xₑ″(t) + 15 xₑ′(t) + 2 xₑ(t)' },
      { t: 'p', text: 'Bilden Sie G(s) = Xₐ(s)/Xₑ(s) = Z(s)/N(s) und berechnen Sie die Nullstellen. Zeigen Sie mit dem Hurwitz-Kriterium, dass das System stabil ist.' },
    ],
    antwort: [
      { t: 'formel', text: 'Laplace mit Anfangswerten 0:\nXₐ·(88s³ + 74s² + 17s + 1) = Xₑ·(7s² + 15s + 2)' },
      { t: 'formel', text: 'G(s) = (7s² + 15s + 2)/(88s³ + 74s² + 17s + 1)' },
      { t: 'formel', text: 'Nullstellen: s² + 15/7·s + 2/7 = 0\ns = −15/14 ± √((225 − 56)/196) = (−15 ± 13)/14\ns₀₁ = −1/7,  s₀₂ = −2' },
      { t: 'formel', text: 'Hurwitz: H₁ = 74\nH₂ = 74·17 − 88·1 = 1170\nH₃ = a₀·H₂ = 1·1170 = 1170\nalle > 0 ⇒ stabil' },
      { t: 'hinweis', text: 'Kontrolle: N = (2s + 1)(4s + 1)(11s + 1), Pole −1/2, −1/4, −1/11.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL → G(s)' },
      { t: 'hinweis', text: "DGL eintippen: 88x_a''' + 74x_a'' + 17x_a' + x_a = 7x_e'' + 15x_e' + 2x_e (Striche für die Ableitungen). Rechenweg: Laplace-Zeile, G(s), Nullstellen mit pq-Formel." },
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz' },
      { t: 'hinweis', text: 'Modus „Polynom“: 88s^3+74s^2+17s+1 → H₁ = 74, H₂ = 1170, H₃ = 1170, stabil.' },
    ],
    geprueft: 'App-Rechner dgl + hurwitz; numpy.roots: Nullstellen −2, −1/7; Pole −1/2, −1/4, −1/11; H₂ = 1170 ✓',
  },
  {
    id: 'uk4-a11', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A11',
    titel: 'Pole per Polynomdivision (s₁ = −2)',
    quellen: 'Übungsklausur 4 (Mika) · A11', punkte: 8,
    stichworte: 'polynomdivision polstellen pq-formel stabilität bekannte polstelle',
    frage: [{ t: 'p', text: 'G(s) = 1/(15s³ + 38s² + 17s + 2) mit der bekannten Polstelle s₁ = −2. Bestimmen Sie die übrigen Pole und beurteilen Sie die Stabilität.' }],
    antwort: [
      { t: 'formel', text: '(15s³ + 38s² + 17s + 2) : (s + 2) = 15s² + 8s + 1\n−(15s³ + 30s²)  → Rest 8s² + 17s\n−(8s² + 16s)    → Rest s + 2\n−(s + 2)        → Rest 0' },
      { t: 'formel', text: '15s² + 8s + 1 = 0 ⇒ s = (−8 ± √(64 − 60))/30 = (−8 ± 2)/30\ns₁ = −2,  s₂ = −1/5,  s₃ = −1/3' },
      { t: 'p', text: 'Alle Pole reell und negativ: stabil, aperiodisch. Der langsamste Pol −1/5 (T = 5 s) bestimmt das Zeitverhalten.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Nenner: 15s^3+38s^2+17s+2, bekannte Polstelle: -2. Rechenweg: Polynomdivision, pq-Formel, Stabilität.' },
    ],
    geprueft: 'App-Rechner polynom (15s^3+38s^2+17s+2, −2) + numpy.roots/polydiv: Quotient 15, 8, 1, Rest 0, Pole −2, −1/3, −1/5 ✓',
  },
  {
    id: 'uk4-a12', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A12',
    titel: 'Vorfilter und Messglied (Hilfsgrößen)',
    quellen: 'Übungsklausur 4 (Mika) · A12', punkte: 8,
    stichworte: 'signalfluss hilfsgrößen vorfilter messglied g_w g_z störgröße kreisverstärkung',
    frage: [
      { t: 'svg', svg: SVG_A12, unterschrift: 'Signalflussbild: Vorfilter V, Regler R, Strecke G, Störung Z (+), Messglied H in der Rückführung' },
      { t: 'p', text: 'Berechnen Sie mit Hilfsgrößen G_W = X/W (Z = 0) und G_Z = X/Z (W = 0). Wie muss das Vorfilter V gewählt werden, damit bei großer Kreisverstärkung X ≈ W gilt?' },
    ],
    antwort: [
      { t: 'formel', text: 'H₁ = V·W − H·X,   X = R·G·H₁ + Z\n⇒ X = V·R·G·W − R·G·H·X + Z\n⇒ X·(1 + R·G·H) = V·R·G·W + Z' },
      { t: 'formel', text: 'G_W = V·R·G/(1 + R·G·H)\nG_Z = 1/(1 + R·G·H)' },
      { t: 'p', text: 'Für |R·G·H| ≫ 1: G_W ≈ V/H. Mit V = H wird X ≈ W. Das Vorfilter gleicht die Verstärkung des Messglieds aus.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss (Modus Hilfsgrößen)' },
      { t: 'hinweis', text: 'Modus „Hilfsgrößen“. Gleichungen: H1 = V·W − H·X und X = R·G·H1 + Z. Eingänge: W, Z. Ausgang: X. Ergebnis G_W = GRV/(1 + GHR), G_Z = 1/(1 + GHR) (die App sortiert die Faktoren alphabetisch). Das Vorfilter V = H schließt du von Hand.' },
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen) + numpy: Zahlenprobe V=H=0,5, R=2, G=3: G_W = 0,75 ✓ (Näherung V/H = 1 für große RGH)',
  },
  {
    id: 'uk4-a13', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A13',
    titel: 'RC-Netzwerk mit C parallel zu R₁',
    quellen: 'Übungsklausur 4 (Mika) · A13', punkte: 6,
    stichworte: 'rc netzwerk kondensator parallel r1 spannungsteiler pd-t1 lead sprungantwort anfangswert endwert',
    frage: [
      { t: 'svg', svg: SVG_A13, unterschrift: 'Schaltung: C parallel zu R₁ im Längszweig, R₂ quer zum Ausgang' },
      { t: 'p', text: 'Bestimmen Sie G(s) = Uₐ/Uₑ (iₐ = 0) in der Form K·(1 + T_D·s)/(1 + T·s). Werte: R₁ = R₂ = 1 kΩ, C = 1 mF. Welche Werte hat die Sprungantwort bei t = 0⁺ und t → ∞?' },
    ],
    antwort: [
      { t: 'formel', text: 'Längsimpedanz Z_l = R₁ ∥ 1/(sC) = R₁/(1 + R₁Cs)' },
      { t: 'formel', text: 'G = R₂/(R₂ + Z_l) = R₂(1 + R₁Cs)/(R₁ + R₂ + R₁R₂Cs)\nG(s) = R₂/(R₁ + R₂) · (1 + R₁Cs)/(1 + R₁R₂C/(R₁ + R₂)·s)' },
      { t: 'formel', text: 'K = 0,5,  T_D = R₁C = 1 s,  T = R₁R₂C/(R₁ + R₂) = 0,5 s\nPD-T1-Glied (Lead)' },
      { t: 'formel', text: 'h(0⁺) = lim s→∞ G = K·T_D/T = 0,5·1/0,5 = 1  (C wirkt als Kurzschluss)\nh(∞) = G(0) = 0,5  (C offen)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'netzwerk', text: 'Rechner RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Z₁ (Längszweig): R1||C, Z₂ (Querzweig): R2. Werte R1 = 1000, R2 = 1000, C = 1m (oder ohne Werte symbolisch). Ergebnis: G(s) = (R₂ + sR₁R₂C)/(R₁ + R₂ + sR₁R₂C), mit Zahlen (0,5 + 0,5s)/(1 + 0,5s), PD-T1-Glied. Die Grenzwerte h(0⁺) = 1 und h(∞) = 0,5 rechnest du von Hand.' },
    ],
    geprueft: 'App-Rechner netzwerk (R1||C, R2) + numpy: Nullstelle −1, Pol −2, G(0) = 0,5, G(∞) = 1 ✓',
  },
  {
    id: 'uk4-a14', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A14',
    titel: 'Regelungsnormalform aus der DGL',
    quellen: 'Übungsklausur 4 (Mika) · A14', punkte: 8,
    stichworte: 'regelungsnormalform zustandsraum rnf a b c d dimensionen eigenwerte',
    frage: [
      { t: 'formel', text: '4 xₐ‴ + 8 xₐ″ + 20 xₐ′ + 16 xₐ = 8 xₑ' },
      { t: 'p', text: 'Bestimmen Sie G(s) und die Zustandsraumdarstellung in Regelungsnormalform (A, b, cᵀ, d) mit Dimensionen. Bestimmen Sie die Eigenwerte von A (Hinweis: s³ + 2s² + 5s + 4 = (s + 1)(s² + s + 4)).' },
    ],
    antwort: [
      { t: 'formel', text: 'G = 8/(4s³ + 8s² + 20s + 16) = 2/(s³ + 2s² + 5s + 4)   (durch 4 geteilt)\na₀ = 4, a₁ = 5, a₂ = 2, b₀ = 2' },
      { t: 'formel', text: 'A = [ 0   1   0 ;  0   0   1 ;  −4  −5  −2 ]\nb = [ 0 ; 0 ; 1 ]\ncᵀ = [ 2   0   0 ]\nd = 0' },
      { t: 'p', text: 'Dimensionen: A (3×3), b (3×1), cᵀ (1×3), d (1×1); SISO.' },
      { t: 'formel', text: 'Eigenwerte = Pole: s = −1 und s² + s + 4 = 0 ⇒ s = −1/2 ± j·√15/2 ≈ −0,5 ± 1,94j → stabil' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'zustandsraum', text: 'Rechner Zustandsraum (RNF)' },
      { t: 'hinweis', text: 'Zähler: 8, Nenner: 4s^3+8s^2+20s+16. Der Rechner teilt durch 4 und zeigt A, b, cᵀ, d und die Dimensionen. Die Eigenwerte: Rechner „Polynom & Polstellen“ mit s^3+2s^2+5s+4 und bekannter Polstelle −1.' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen (Eigenwerte)' },
    ],
    geprueft: 'App-Rechner zustandsraum + polynom; numpy.roots(4,8,20,16): −1, −0,5 ± 1,936j ✓; Übertragungsfunktion der RNF-Matrizen = G ✓',
  },
  {
    id: 'uk4-a15', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'A15',
    titel: 'Sprungantwort mit drei Polen (PBZ)',
    quellen: 'Übungsklausur 4 (Mika) · A15', punkte: 10,
    stichworte: 'partialbruchzerlegung zuhaltemethode sprungantwort h(t) endwertsatz drei pole',
    frage: [{ t: 'p', text: 'Bestimmen Sie die Sprungantwort von G(s) = 6/((s + 1)(s + 2)(s + 3)): H(s) aufstellen, PBZ mit Zuhaltemethode, h(t), Kontrolle von h(0) und h(∞) (Endwertsatz).' }],
    antwort: [
      { t: 'formel', text: 'H(s) = 6/(s(s + 1)(s + 2)(s + 3)) = A/s + B/(s + 1) + C/(s + 2) + D/(s + 3)' },
      { t: 'formel', text: 'Zuhalten:\nA = 6/(1·2·3) = 1\nB = 6/((−1)(1)(2)) = −3\nC = 6/((−2)(−1)(1)) = 3\nD = 6/((−3)(−2)(−1)) = −1' },
      { t: 'formel', text: 'h(t) = 1 − 3e^(−t) + 3e^(−2t) − e^(−3t)' },
      { t: 'formel', text: 'h(0) = 1 − 3 + 3 − 1 = 0 ✓\nh(∞) = lim s→0 s·H(s) = G(0) = 6/6 = 1 ✓' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Modus „Sprungantwort“, G(s) = 6/((s+1)(s+2)(s+3)) eintippen. Die App zerlegt G(s) = 3/(s+1) − 6/(s+2) + 3/(s+3), multipliziert dann mit 1/s und schreibt h(t) = 3(1 − e^(−t)) − 3(1 − e^(−2t)) + (1 − e^(−3t)); ausmultipliziert genau Mikas Ergebnis. Der Weg (erst G zerlegen) ist ein anderer als Mikas (H gleich mit vier Brüchen), das Ergebnis dasselbe. Wenn du Mikas Weg abschreiben willst: Modus „PBZ“ mit G(s) = 6/(s(s+1)(s+2)(s+3)) eintippen (das ist H(s), dann gleich 4 Zuhaltungen).' },
    ],
    geprueft: 'App-Rechner pbz (Sprungantwort und PBZ) + python: Zustandsraum-Simulation (Euler, dt = 1e−4) stimmt für t = 0…5 auf 3 Stellen mit h(t) überein ✓',
  },
  {
    id: 'uk4-p1', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'P1',
    titel: 'Kommentar, Bibliothek, scipy installieren',
    quellen: 'Übungsklausur 4 (Mika) · P1', punkte: 2,
    stichworte: 'python kommentar bibliothek paket pip install scipy import',
    frage: [{ t: 'p', text: 'Wie kennzeichnet man in Python einen Kommentar? Was ist eine Bibliothek (ein Paket)? Wie installiert man das Paket „scipy“?' }],
    antwort: [
      { t: 'p', text: 'Kommentar mit #.' },
      { t: 'p', text: 'Eine Bibliothek ist eine Sammlung fertiger Funktionen (z. B. numpy, control), die mit import eingebunden wird.' },
      { t: 'p', text: 'Installation in der Konsole: pip install scipy' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/python-interpreter-pip', text: 'Karte Interpreter oder Compiler? Pakete installieren (pip)' },
    ],
    geprueft: 'Wissensfrage, stimmt (pip install scipy).',
  },
  {
    id: 'uk4-p2', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'P2',
    titel: 'Ausgabe: Liste, Schleife, Slicing, //',
    quellen: 'Übungsklausur 4 (Mika) · P2', punkte: 3,
    stichworte: 'python ausgabe for schleife append ganzzahlige division slicing len print',
    frage: [
      { t: 'p', text: 'Notieren Sie die Ausgabe:' },
      { t: 'formel', text: 'a = [2, 4, 6, 8]\nb = []\nfor x in a:\n    if x > 3:\n        b.append(x // 2)\nprint(b)\nprint(a[1:3])\nprint(len(b) * 10)' },
    ],
    antwort: [
      { t: 'formel', text: '[2, 3, 4]\n[4, 6]\n30' },
      { t: 'p', text: '// ist die ganzzahlige Division; a[1:3] nimmt die Indizes 1 und 2 (Ende exklusiv). Die Schleife nimmt nur 4, 6, 8 (x > 3): 4//2 = 2, 6//2 = 3, 8//2 = 4.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen' },
      { t: 'hinweis', text: 'Programm abtippen und ausführen: Ausgabe [2, 3, 4], [4, 6], 30 zur Kontrolle.' },
    ],
    geprueft: 'Mit python3 ausgeführt: [2, 3, 4] / [4, 6] / 30 ✓',
  },
  {
    id: 'uk4-p3', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'P3',
    titel: 'Lückentext: sympy, numpy, control, matplotlib',
    quellen: 'Übungsklausur 4 (Mika) · P3', punkte: 5,
    stichworte: 'python lückentext sympy apart symbol polymul tf pole step xlabel grid show partialbruchzerlegung',
    frage: [
      { t: 'p', text: 'Ergänzen Sie <01>–<10>:' },
      { t: 'formel', text: 'import sympy as <01>\nimport numpy as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\ns = sp.<02>(\'s\')\nH_s = 6 / (s*(s+1)*(s+2)*(s+3))\nprint(sp.<03>(H_s))   # Partialbruchzerlegung\nnenner = np.<04>(np.polymul([1, 1], [1, 2]), [1, 3])\nG_s = <05>([6], nenner)\nprint(<06>(G_s))   # Polstellen\nh, t = <07>(G_s)\nplt.plot(t, h)\nplt.<08>(\'t [s]\')\nplt.<09>()   # Gitternetz\nplt.<10>()' },
    ],
    antwort: [
      { t: 'tabelle', kopf: ['Lücke', 'Lösung'], zeilen: [['<01>', 'sp'], ['<02>', 'Symbol'], ['<03>', 'apart'], ['<04>', 'polymul'], ['<05>', 'tf'], ['<06>', 'pole'], ['<07>', 'step'], ['<08>', 'xlabel'], ['<09>', 'grid'], ['<10>', 'show']] },
      { t: 'hinweis', text: 'apart liefert die PBZ aus A15: 1/s − 3/(s+1) + 3/(s+2) − 1/(s+3); die Reihenfolge der Ausgabe kann abweichen. Beachte: np.polymul nimmt nur zwei Argumente, deshalb die Verschachtelung. Die Aufgabe wurde mit numpy geprüft (Pole −1, −2, −3, Nenner s³ + 6s² + 11s + 6); sympy und control sind auf dem Rechner nicht installiert, die Funktionsnamen sind Standard.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-lueckentext', text: 'Lückentext Jupyter (Spickzettel „Welche Lücke?“)' },
    ],
    geprueft: 'numpy.polymul/roots: Nenner [1, 6, 11, 6], Pole −1, −2, −3 ✓. sympy/control nicht installiert, Namen gegen Standardnamen geprüft.',
  },
  {
    id: 'uk4-s1', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'S1',
    titel: 'Prozessabbild der Ein- und Ausgänge',
    quellen: 'Übungsklausur 4 (Mika) · S1', punkte: 2,
    stichworte: 'sps prozessabbild pae paa zyklus eingänge konsistent',
    frage: [{ t: 'p', text: 'Was ist das Prozessabbild der Eingänge und der Ausgänge? Warum liest die SPS die Eingänge nicht direkt während der Programmbearbeitung?' }],
    antwort: [
      { t: 'p', text: 'PAE: Am Zyklusbeginn werden alle Eingänge in einen Speicherbereich kopiert. PAA: Das Programm schreibt in einen Speicherbereich, der am Zyklusende an die Ausgänge übertragen wird.' },
      { t: 'p', text: 'Grund: Während eines Zyklus sieht das Programm überall denselben, konsistenten Eingangswert, und alle Ausgänge schalten gleichzeitig.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-zyklus', text: 'Karte SPS-Zyklus' },
    ],
    geprueft: 'Wissensfrage, gegen die Karte sps-zyklus abgeglichen.',
  },
  {
    id: 'uk4-s2', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'S2',
    titel: 'XOR und NAND: Wahrheitstabelle, FUP-Symbol',
    quellen: 'Übungsklausur 4 (Mika) · S2', punkte: 2,
    stichworte: 'sps xor nand wahrheitstabelle fup symbol negationskreis',
    frage: [{ t: 'p', text: 'Stellen Sie die Wahrheitstabellen für XOR und NAND auf und geben Sie die FUP-Symbole an.' }],
    antwort: [
      { t: 'tabelle', kopf: ['A', 'B', 'XOR', 'NAND'], zeilen: [['0', '0', '0', '1'], ['0', '1', '1', '1'], ['1', '0', '1', '1'], ['1', '1', '0', '0']] },
      { t: 'p', text: 'FUP: XOR = Kästchen mit „=1“; NAND = UND-Kästchen „&“ mit Negationskreis am Ausgang.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-gatter', text: 'Karte Logikgatter: Symbol und Wahrheitstabelle' },
    ],
    geprueft: 'Wahrheitstabelle von Hand und mit python3 (a ^ b, not (a and b)) geprüft ✓',
  },
  {
    id: 'uk4-s3', bereich: 'uebungsklausur', klausur: 'UK4', nr: 'S3',
    titel: '16-Bit-Zahlenformate (UINT, INT, Hex, BCD)',
    quellen: 'Übungsklausur 4 (Mika) · S3', punkte: 6,
    stichworte: 'sps zahlenformate uint int zweierkomplement hex bcd binär wertebereich',
    frage: [
      { t: 'liste', nummeriert: true, items: [
        'Interpretieren Sie 1000 0000 0000 0101 als UINT 16 bit, als INT 16 bit (Zweierkomplement) und als Hexadezimalzahl.',
        'Welche Dezimalzahl ist die BCD-Zahl 0010 0101 0111 1001?',
        'Wandeln Sie die Dezimalzahl 100 in eine 8-Bit-Binärzahl und in Hex um.',
        'Welchen Wertebereich hat INT (16 bit)?',
      ] },
    ],
    antwort: [
      { t: 'formel', text: 'a) UINT: 2¹⁵ + 2² + 2⁰ = 32768 + 4 + 1 = 32773\n   INT: 32773 − 65536 = −32763\n   Hex: 1000 = 8, 0000 = 0, 0000 = 0, 0101 = 5 → 8005₁₆' },
      { t: 'formel', text: 'b) 0010 | 0101 | 0111 | 1001 = 2 | 5 | 7 | 9 → 2579' },
      { t: 'formel', text: 'c) 100 = 64 + 32 + 4 → 0110 0100₂ = 64₁₆' },
      { t: 'formel', text: 'd) −32768 … 32767' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-zahlen', text: 'Rechner Zahlenformate' },
      { t: 'hinweis', text: 'a) Modus „Bits“: 1000.0000.0000.0101 → UINT 32773, INT −32763, Hex 0x8005. b) Bits 0010.0101.0111.1001 → BCD 2579. c) Modus „Dezimal“: 100, Breite 8 (Binär 0110.0100, Hex 0x64). Die App zeigt auch den Wertebereich von INT.' },
    ],
    geprueft: 'App-Rechner sps-zahlen + python3: 32773, −32763, 0x8005, bin(100) = 0b1100100, hex 0x64 ✓',
  },
];
