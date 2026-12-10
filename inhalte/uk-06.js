// Übungsklausur 06: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Quelle: Übungsklausur 6 (Mika), Aufbau wie Ruhland, 120 Punkte. Alle Rechenaufgaben mit App-Rechner und numpy nachgerechnet.
const Q = (n) => `Übungsklausur 6 (Mika) · ${n}`;
const MIT = { t: 'zwischen', text: 'Mit der App' };

const SVG_A9 = '<svg viewBox="0 0 260 180" font-family="sans-serif" font-size="11"><line x1="10" y1="90" x2="250" y2="90" stroke="currentColor"/><line x1="200" y1="10" x2="200" y2="170" stroke="currentColor"/><text x="232" y="84" fill="currentColor">Re</text><text x="205" y="18" fill="currentColor">Im</text>'
  + '<g stroke="currentColor" stroke-width="2"><path d="M101 34l8 8m0-8l-8 8"/><path d="M101 138l8 8m0-8l-8 8"/><path d="M158 86l8 8m0-8l-8 8"/></g>'
  + '<circle cx="180" cy="90" r="4" fill="none" stroke="currentColor" stroke-width="2"/>'
  + '<text x="86" y="28" fill="currentColor">−3+4j</text><text x="86" y="162" fill="currentColor">−3−4j</text><text x="150" y="112" fill="currentColor">−1/2</text><text x="163" y="76" fill="currentColor">−2 (o)</text>'
  + '<text x="104" y="104" fill="currentColor" font-size="9">(Skala: 1 Einheit = 20)</text></svg>';

const SVG_A12 = '<svg viewBox="0 0 520 170" font-family="sans-serif" font-size="12"><g fill="none" stroke="currentColor" stroke-width="1.5">'
  + '<circle cx="60" cy="90" r="10"/><rect x="95" y="75" width="45" height="30"/><circle cx="190" cy="90" r="10"/><rect x="225" y="75" width="45" height="30"/><rect x="300" y="75" width="45" height="30"/>'
  + '<rect x="225" y="15" width="45" height="30"/>'
  + '<path d="M10 90H50M70 90H95M140 90H180M200 90H225M270 90H300M345 90H470M400 90V150H60V100M400 90V30H270M225 30H190V80"/></g>'
  + '<g fill="currentColor"><text x="12" y="84">W</text><text x="472" y="94">X</text><text x="109" y="95">G₁</text><text x="239" y="95">G₂</text><text x="314" y="95">G₃</text><text x="239" y="35">G₄</text>'
  + '<text x="46" y="118">−</text><text x="176" y="68">−</text><text x="65" y="70">H₁</text><text x="150" y="70">H₂</text></g></svg>';

const SVG_A13 = '<svg viewBox="0 0 300 190" font-family="sans-serif" font-size="12"><g fill="none" stroke="currentColor" stroke-width="1.5">'
  + '<path d="M20 30H70M110 30H190M190 30H270M190 30V60M190 100V120M190 135V170M20 170H270M20 30V170M270 30V170"/>'
  + '<rect x="70" y="20" width="40" height="20"/><rect x="180" y="60" width="20" height="40"/><path d="M175 120H205M175 135H205"/></g>'
  + '<g fill="currentColor"><text x="82" y="14">R₁</text><text x="206" y="85">R₂</text><text x="210" y="132">C</text><text x="2" y="104">uₑ</text><text x="276" y="104">uₐ</text></g></svg>';

const SVG_A7 = '<svg viewBox="0 0 280 160" font-family="sans-serif" font-size="11"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 130H260M20 130V10"/><path d="M20 130H80C110 60 150 42 250 36" stroke-width="2.5"/><path d="M20 36H250" stroke-dasharray="4 3"/></g>'
  + '<g fill="currentColor"><text x="262" y="134">t</text><text x="26" y="14">h</text><text x="2" y="40">2</text><text x="74" y="146">3 s</text><text x="140" y="146">8 s</text><text x="150" y="82">h(8 s) ≈ 1,26</text></g></svg>';

export const ANTWORTEN = [
  {
    id: 'uk6-a1', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A1', titel: 'Stabilität bei Steuerung und Regelung', quellen: Q('A1'), punkte: 3,
    stichworte: 'steuerung regelung stabilität open loop closed loop feedforward feedback pole rückführung',
    frage: [{ t: 'p', text: 'Warum kann eine Steuerung an einer stabilen Strecke nicht instabil werden, eine Regelung aber schon? Nennen Sie die englischen Begriffe.' }],
    antwort: [
      { t: 'p', text: 'Steuerung: Reihenschaltung ohne Rückführung, G = G_St · G_S. Die Pole von G sind die Pole beider Glieder. Sind diese stabil, bleibt das Ganze stabil.' },
      { t: 'p', text: 'Regelung: Die Rückführung erzeugt neue Pole, nämlich die Nullstellen von 1 + G₀. Bei zu großer Verstärkung oder zu viel Phasenverschiebung wandern sie nach rechts, der Kreis schwingt auf.' },
      { t: 'p', text: 'Englisch: Steuerung = open loop control (feedforward control), Regelung = closed loop control (feedback control).' },
      { t: 'link', ziel: 'a/steuerung', text: 'Karte: Steuerung (open loop)' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte: Regelung (closed loop)' },
    ],
    geprueft: 'Wissensfrage, Mikas Lösung inhaltlich richtig (Pole der Reihenschaltung, Nullstellen von 1 + G₀)',
  },
  {
    id: 'uk6-a2', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A2', titel: 'Füllstandsregelung: Größen zuordnen', quellen: Q('A2'), punkte: 3,
    stichworte: 'füllstand behälter ventil drucksensor regler stellglied strecke messeinrichtung führungsgröße regelgröße stellgröße störgröße',
    frage: [{ t: 'p', text: 'Ein Behälter wird über ein Zulaufventil gefüllt, der Abfluss hängt vom Verbrauch ab. Ein Drucksensor misst den Füllstand, ein Regler stellt das Ventil. Ordnen Sie w, x, y, z, Regler, Stellglied, Strecke und Messeinrichtung zu.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Größe / Glied', 'Zuordnung'], zeilen: [
        ['w (Führungsgröße)', 'Sollfüllstand'], ['x (Regelgröße)', 'Istfüllstand'], ['y (Stellgröße)', 'Ventilstellung (Zulaufstrom)'], ['z (Störgröße)', 'Abflussmenge bzw. Verbrauch'],
        ['Regler', 'z. B. SPS mit PI-Algorithmus'], ['Stellglied', 'Zulaufventil'], ['Strecke', 'Behälter'], ['Messeinrichtung', 'Drucksensor'] ] },
      { t: 'link', ziel: 'a/standardregelkreis', text: 'Karte: Standardregelkreis' },
      { t: 'link', ziel: 'a/v01-beispiel-fuellstand', text: 'Karte: Beispiel Füllstand' },
    ],
    geprueft: 'Wissensfrage, Zuordnung nach Standardregelkreis (w, x, y, z) plausibel',
  },
  {
    id: 'uk6-a3', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A3', titel: 'Statischer Regelfaktor', quellen: Q('A3'), punkte: 4,
    stichworte: 'regelfaktor rf p-regler bleibende regelabweichung störung sollwertsprung endwertsatz',
    frage: [{ t: 'p', text: 'Ein P-Regler K_P = 4 regelt eine Strecke mit Ausgleich und K_S = 2,5. Berechnen Sie den statischen Regelfaktor RF = 1/(1 + K_P·K_S). Wie groß ist die bleibende Regelabweichung bei einem Sollwertsprung um 10? Auf wie viel Prozent wird eine Störung am Streckenausgang reduziert?' }],
    antwort: [
      { t: 'formel', text: 'K₀ = K_P · K_S = 4 · 2,5 = 10' },
      { t: 'formel', text: 'RF = 1/(1 + K₀) = 1/11 ≈ 0,091' },
      { t: 'formel', text: 'Sollwertsprung 10: e∞ = 10 · RF = 10/11 ≈ 0,91' },
      { t: 'p', text: 'Eine Störung am Ausgang wirkt stationär nur noch zu RF ≈ 9,1 %. Je kleiner RF, desto besser. Ganz weg bekommt man sie nur mit einem I-Anteil.' },
      MIT,
      { t: 'link', ziel: 'regelkreis', text: 'Rechner Regelkreis & Endwertsatz' },
      { t: 'hinweis', text: 'Eingabe: R = 4, G1 = 2,5, G2 = 1 (Sprung: e∞ = 1/11 ≈ 0,0909, Störsprung −1/11). Mal 10 für den Sollwertsprung 10. Karte zum Regelfaktor: a/v06-regelfaktor.' },
      { t: 'link', ziel: 'a/v06-regelfaktor', text: 'Karte: Regelfaktor' },
    ],
    geprueft: 'App-Rechner regelkreis (1/11), numpy/Handrechnung 1/(1+10) = 0,0909',
  },
  {
    id: 'uk6-a4', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A4', titel: 'Welche Systeme sind LTI?', quellen: Q('A4'), punkte: 5,
    stichworte: 'lti linear zeitinvariant zeitvariant nichtlinear totzeit',
    frage: [{ t: 'p', text: 'Welche Systeme sind LTI?' },
      { t: 'liste', items: ['a) ẏ + 2y = 3u', 'b) ẏ + t·y = u', 'c) y(t) = 4u(t − 2)', 'd) y = u + 1', 'e) ÿ + ẏ² = u'] }],
    antwort: [
      { t: 'liste', items: [
        'a) LTI: linear, konstante Koeffizienten.',
        'b) linear, aber zeitvariant (Koeffizient t).',
        'c) LTI: Verstärkung 4 und Totzeit 2.',
        'd) nicht linear: u = 0 ergibt y = 1 (Nullpunkt wird nicht erhalten).',
        'e) nicht linear (ẏ² ist quadratisch).' ] },
      { t: 'p', text: 'Ergebnis: a) und c) sind LTI.' },
      { t: 'link', ziel: 'a/lti-system', text: 'Karte: LTI-System' },
    ],
    geprueft: 'Wissensfrage, jede Teilaufgabe von Hand gegen Linearität/Zeitinvarianz geprüft',
  },
  {
    id: 'uk6-a5', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A5', titel: 'DGL 2. Ordnung mit Anfangswerten (Laplace)', quellen: Q('A5'), punkte: 5,
    stichworte: 'dgl anfangswerte laplace differentiationssatz zuhaltemethode partialbruch',
    frage: [{ t: 'p', text: 'Lösen Sie ẍ + 3ẋ + 2x = 0 mit x(0) = 1, ẋ(0) = 0 mit der Laplace-Transformation.' }],
    antwort: [
      { t: 'formel', text: 'ℒ{ẍ} = s²X − s·x(0) − ẋ(0),  ℒ{ẋ} = sX − x(0)' },
      { t: 'formel', text: 's²X − s + 3(sX − 1) + 2X = 0' },
      { t: 'formel', text: 'X·(s² + 3s + 2) = s + 3   ⇒   X = (s + 3)/((s + 1)(s + 2))' },
      { t: 'p', text: 'Zuhaltemethode: A bei s = −1: (−1+3)/(−1+2) = 2. B bei s = −2: (−2+3)/(−2+1) = −1.' },
      { t: 'formel', text: 'X = 2/(s + 1) − 1/(s + 2)   ⇒   x(t) = 2e^(−t) − e^(−2t)' },
      { t: 'p', text: 'Probe: x(0) = 2 − 1 = 1 ✓, ẋ(0) = −2 + 2 = 0 ✓' },
      MIT,
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Modus PBZ)' },
      { t: 'hinweis', text: 'Die Anfangswerte (Differentiationssatz, X = (s+3)/…) schreibst du selbst von Hand. Dann im Rechner Modus „PBZ“ eingeben: (s+3)/((s+1)(s+2)). Ergebnis g(t) = 2e^(−t) − e^(−2t), mit Zuhaltemethode A = 2, B = −1. Karte: a/laplace-rechenregeln.' },
      { t: 'link', ziel: 'a/laplace-rechenregeln', text: 'Karte: Laplace-Rechenregeln' },
    ],
    geprueft: 'App-Rechner pbz (2e^(−t) − e^(−2t)), numpy: Differenzenquotient erfüllt ẍ+3ẋ+2x = 0 (Fehler < 1e-7)',
  },
  {
    id: 'uk6-a6', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A6', titel: 'Rücktransformation sin und cosh', quellen: Q('A6'), punkte: 6,
    stichworte: 'rücktransformation inverse laplace sin cosh korrespondenz',
    frage: [{ t: 'formel', text: 'F(s) = 12/(s² + 9) + 2s/(s² − 9)' },
      { t: 'p', text: 'mit sin(ωt) ○—● ω/(s² + ω²) und cosh(at) ○—● s/(s² − a²).' }],
    antwort: [
      { t: 'formel', text: '12/(s² + 9) = 4 · 3/(s² + 9)  ●—○  4·sin(3t)' },
      { t: 'formel', text: '2 · s/(s² − 9)  ●—○  2·cosh(3t)' },
      { t: 'formel', text: 'f(t) = 4·sin(3t) + 2·cosh(3t)' },
      { t: 'hinweis', text: 'Falle: + im Nenner führt auf sin/cos, − auf sinh/cosh.' },
      MIT,
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort (Modus inverse Laplace)' },
      { t: 'hinweis', text: 'Modus „Laplace“, Ausdruck: 12/(s^2+9)+2s/(s^2-9). Ergebnis f(t) = 4sin(3t) + 2cosh(3t), Rechenweg „Faktor anpassen: 12/(s²+9) = 4·3/(s²+9)“.' },
    ],
    geprueft: 'App-Rechner pbz (Modus laplace): 4sin(3t) + 2cosh(3t); von Hand ω = 3, 12/3 = 4',
  },
  {
    id: 'uk6-a7', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A7', titel: 'PT1-Glied mit Totzeit', quellen: Q('A7'), punkte: 8,
    stichworte: 'totzeit pt1 sprungantwort verschiebungssatz phasenreserve',
    frage: [{ t: 'formel', text: 'G(s) = 2·e^(−3s)/(1 + 5s)' },
      { t: 'p', text: 'Bestimmen Sie h(t), skizzieren Sie die Sprungantwort und berechnen Sie h(8 s). Warum ist eine Totzeit regelungstechnisch schwierig?' }],
    antwort: [
      { t: 'p', text: 'Ohne Totzeit: H₀(s) = G₀(s)/s mit G₀ = 2/(1 + 5s), also h₀(t) = 2(1 − e^(−t/5)). Verschiebungssatz: e^(−3s) verschiebt um 3 s nach rechts.' },
      { t: 'formel', text: 'h(t) = 2·(1 − e^(−(t−3)/5)) · σ(t − 3),  also h = 0 für t < 3 s' },
      { t: 'formel', text: 'h(8) = 2·(1 − e^(−5/5)) = 2·(1 − e^(−1)) ≈ 1,26' },
      { t: 'svg', svg: SVG_A7, unterschrift: 'Sprungantwort: 0 bis 3 s, dann PT1-Anstieg gegen 2' },
      { t: 'p', text: 'Totzeit: Der Regler sieht die Wirkung seines Eingriffs erst nach T_t. Die Phase −ω·T_t fällt unbegrenzt und frisst Phasenreserve, deshalb muss man den Regler vorsichtiger (langsamer) einstellen.' },
      { t: 'link', ziel: 'a/v04-totzeit-it1', text: 'Karte: Totzeit und IT1' },
    ],
    geprueft: 'Kein Rechner für Totzeit. Nachgerechnet mit numpy: 2(1−e^(−1)) = 1,2642; PT1-Sprungantwort per Verschiebung',
  },
  {
    id: 'uk6-a8', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A8', titel: 'Übertragungsfunktion und Sprungantwort zuordnen', quellen: Q('A8'), punkte: 8,
    stichworte: 'zuordnung pt1 integrator pt2 totzeit sprungantwort kennwerte dämpfung',
    frage: [{ t: 'formel', text: 'G_A = 3/(1 + 2s),  G_B = 2/s,  G_C = 4/(s² + 0,4s + 1),  G_D = 2·e^(−2s)' },
      { t: 'p', text: 'Sprungantworten: (1) springt bei t = 2 s von 0 auf 2; (2) steigt sofort an, kein Überschwingen, nähert sich 3, 63 % nach 2 s; (3) Rampe mit Steigung 2; (4) startet waagrecht, schwingt gedämpft um den Endwert 4. Ordnen Sie zu und benennen Sie die Glieder mit ihren Kennwerten.' }],
    antwort: [
      { t: 'liste', items: [
        'G_A – (2): PT1-Glied, K = 3, T = 2 s (nach T = 2 s sind 63 % von 3 erreicht).',
        'G_B – (3): I-Glied, K_I = 2 (Rampe mit Steigung 2).',
        'G_C – (4): PT2-Glied, K = 4, T = 1 s, d = 0,4/2 = 0,2 (schwingend), Endwert K = 4.',
        'G_D – (1): Totzeitglied, K = 2, T_t = 2 s (Sprung um 2 bei t = 2 s).' ] },
      MIT,
      { t: 'link', ziel: 'pt2', text: 'Rechner PT2 & Dämpfung d' },
      { t: 'hinweis', text: 'Für G_C: Modus „K, T, d“ mit K = 4, T = 1, d = 0,2 (oder Modus Koeffizienten: b0 = 4, a2 = 1, a1 = 0,4, a0 = 1). Ergebnis Fall periodisch gedämpft, ü = 52,66 %, h(∞) = 4. Die anderen Glieder erkennst du von Hand. Karte: a/zuordnung-glieder.' },
      { t: 'link', ziel: 'a/zuordnung-glieder', text: 'Karte: Glieder zuordnen' },
    ],
    geprueft: 'App-Rechner pt2 (K=4, T=1, d=0,2: Pole −0,2 ± 0,9798j, ü 52,66 %), numpy roots([1,0.4,1])',
  },
  {
    id: 'uk6-a9', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A9', titel: 'Pol-Nullstellen-Plan', quellen: Q('A9'), punkte: 8,
    stichworte: 'pol nullstelle pn-plan stabilität dominanter pol komplexes polpaar',
    frage: [{ t: 'formel', text: 'G(s) = (s + 2)/((2s + 1)(s² + 6s + 25))' },
      { t: 'p', text: 'Bestimmen Sie Pole und Nullstellen, zeichnen Sie den PN-Plan und beurteilen Sie Stabilität und dominanten Pol.' }],
    antwort: [
      { t: 'formel', text: 'Nullstelle: s + 2 = 0 ⇒ s₀ = −2' },
      { t: 'formel', text: 'Pole: 2s + 1 = 0 ⇒ s₁ = −1/2' },
      { t: 'formel', text: 's² + 6s + 25 = 0 ⇒ s = −3 ± √(9 − 25) = −3 ± √(−16) = −3 ± 4j' },
      { t: 'svg', svg: SVG_A9, unterschrift: 'PN-Plan: × Pole, ○ Nullstelle' },
      { t: 'p', text: 'Alle Pole links der imaginären Achse (Re < 0) ⇒ stabil. Dominant ist s₁ = −1/2 (am nächsten an der imaginären Achse, langsamster Anteil e^(−t/2)). Das komplexe Paar klingt mit e^(−3t) schnell ab.' },
      MIT,
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Modus G(s): Zähler s+2, Nenner (2s+1)(s^2+6s+25) (die App multipliziert aus: 2s³+13s²+56s+25), bekannte Polstelle −1/2 (optional). Ergebnis: NS −2, Pole −3 ± 4j und −1/2, stabil.' },
      { t: 'link', ziel: 'a/pol-nullstellen-diagramm', text: 'Karte: Pol-Nullstellen-Diagramm' },
    ],
    geprueft: 'App-Rechner polynom (Modus gs), numpy roots([2,13,56,25]) = −3 ± 4j, −0,5',
  },
  {
    id: 'uk6-a10', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A10', titel: 'DGL → G(s), Nullstellen, Zeitkonstanten', quellen: Q('A10'), punkte: 10,
    stichworte: 'dgl übertragungsfunktion nullstellen pole zeitkonstante dominante zeitkonstante pq-formel',
    frage: [{ t: 'formel', text: '400·x_a‴ + 170·ẍ_a + 23·ẋ_a + x_a = 3·ẍ_e + 13·ẋ_e + 4·x_e' },
      { t: 'p', text: 'Bestimmen Sie G(s) und die Nullstellen. Zeigen Sie N(s) = (5s + 1)(8s + 1)(10s + 1), lesen Sie die Pole ab und nennen Sie die dominante Zeitkonstante.' }],
    antwort: [
      { t: 'formel', text: 'G(s) = X_a(s)/X_e(s) = (3s² + 13s + 4)/(400s³ + 170s² + 23s + 1)' },
      { t: 'formel', text: 's² + 13/3·s + 4/3 = 0 ⇒ s = −13/6 ± √(169/36 − 48/36) = (−13 ± 11)/6' },
      { t: 'formel', text: 's₀₁ = −1/3,  s₀₂ = −4' },
      { t: 'formel', text: '(5s + 1)(8s + 1) = 40s² + 13s + 1;  ·(10s + 1) = 400s³ + 170s² + 23s + 1 ✓  (Produkt 400, Summe 23)' },
      { t: 'formel', text: 'Pole: s = −1/5, −1/8, −1/10  ⇒  stabil' },
      { t: 'p', text: 'Dominante Zeitkonstante: 10 s (Pol −1/10 liegt am nächsten an der imaginären Achse).' },
      MIT,
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL → G(s)' },
      { t: 'hinweis', text: "Eingabe: 400x_a''' + 170x_a'' + 23x_a' + x_a = 3x_e'' + 13x_e' + 4x_e. Ergebnis G(s), NS −1/3 und −4, Pole −1/5, −1/8, −1/10, stabil. Rechenweg mit pq-Formel wie oben." },
    ],
    geprueft: 'App-Rechner dgl (NS −1/3, −4; Pole −1/5, −1/8, −1/10), numpy roots und Faktorprodukt (5s+1)(8s+1)(10s+1)',
  },
  {
    id: 'uk6-a11', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A11', titel: 'Pol im Ursprung', quellen: Q('A11'), punkte: 8,
    stichworte: 'polynomdivision pol im ursprung grenzstabil integrator bibo',
    frage: [{ t: 'formel', text: 'G(s) = 1/(2s³ + 7s² + 3s),  bekannte Polstelle s₁ = −1/2' },
      { t: 'p', text: 'Bestimmen Sie die übrigen Pole. Ist das System stabil? Was fällt schon am Nenner auf?' }],
    antwort: [
      { t: 'formel', text: '(2s³ + 7s² + 3s) : (2s + 1) = s² + 3s' },
      { t: 'liste', items: ['−(2s³ + s²) → Rest 6s² + 3s', '−(6s² + 3s) → Rest 0'] },
      { t: 'formel', text: 's² + 3s = s(s + 3)  ⇒  s₁ = −1/2,  s₂ = 0,  s₃ = −3' },
      { t: 'p', text: 'Pol bei 0: grenzstabil, also nicht asymptotisch und nicht BIBO-stabil (I-Verhalten, die Sprungantwort wächst als Rampe). Am Nenner sieht man es sofort: a₀ fehlt, man kann s ausklammern.' },
      MIT,
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Modus G(s): Zähler 1, Nenner 2s^3+7s^2+3s, bekannte Polstelle −1/2. Die App rechnet die Division zusätzlich mit (s + 1/2) (Rest 2s²+6s), zeigt aber auch die Variante mit (2s + 1) wie Mika/Prof. Ergebnis: Pole −1/2, 0, −3, Grenzfall.' },
    ],
    geprueft: 'App-Rechner polynom (Division durch 2s+1 = s²+3s, Pole −1/2; 0; −3), numpy roots([2,7,3,0])',
  },
  {
    id: 'uk6-a12', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A12', titel: 'Signalfluss mit Rückführung auf zweiten Summierer', quellen: Q('A12'), punkte: 8,
    stichworte: 'signalfluss hilfsgrößen rückführung summierer blockschaltbild gesamtübertragungsfunktion',
    frage: [{ t: 'p', text: 'Bestimmen Sie G = X/W mit Hilfsgrößen. Struktur: W → Summierer 1 (−X) → G₁ → Summierer 2 → G₂ → G₃ → X. Der Ausgang X wird auf Summierer 1 zurückgeführt (−) und über G₄ auf Summierer 2 (−).' },
      { t: 'svg', svg: SVG_A12, unterschrift: 'Signalflussbild A12' }],
    antwort: [
      { t: 'formel', text: 'H₁ = W − X,   H₂ = G₁·H₁ − G₄·X,   X = G₂G₃·H₂' },
      { t: 'formel', text: 'X = G₂G₃·(G₁·(W − X) − G₄·X)  ⇒  X·(1 + G₁G₂G₃ + G₂G₃G₄) = G₁G₂G₃·W' },
      { t: 'formel', text: 'G = G₁G₂G₃/(1 + G₁G₂G₃ + G₂G₃G₄)' },
      { t: 'p', text: 'Kontrolle: Zähler = Vorwärtsweg, Nenner = 1 + Summe der Schleifen (G₁G₂G₃ und G₂G₃G₄).' },
      MIT,
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss (Modus Hilfsgrößen)' },
      { t: 'hinweis', text: 'Gleichungen eingeben: H1 = W − X; H2 = G1·H1 − G4·X; X = G2G3·H2. Eingang W, Ausgang X. Ergebnis wie oben. Bild: im Rechner wahlweise die Bausteine bauen.' },
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen) gleiches G; numpy mit Zufallswerten: lineare Gleichung X = G2G3(G1(W−X) − G4X) erfüllt',
  },
  {
    id: 'uk6-a13', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A13', titel: 'R und C in Reihe im Querzweig', quellen: Q('A13'), punkte: 6,
    stichworte: 'rc netzwerk spannungsteiler lead lag pd-t1 sprungantwort anfangswert endwert',
    frage: [{ t: 'svg', svg: SVG_A13, unterschrift: 'Schaltung: R₁ in Reihe, im Querzweig R₂ in Reihe mit C, uₐ am Querzweig' },
      { t: 'p', text: 'Bestimmen Sie G(s) in der Form (1 + T₁s)/(1 + T₂s). Werte: R₁ = 3 kΩ, R₂ = 1 kΩ, C = 1 mF. Welche Werte hat die Sprungantwort bei t = 0⁺ und t → ∞?' }],
    antwort: [
      { t: 'formel', text: 'Z_q = R₂ + 1/(sC) = (1 + R₂Cs)/(sC)' },
      { t: 'formel', text: 'G = Z_q/(R₁ + Z_q) = (1 + R₂Cs)/(1 + (R₁ + R₂)Cs)' },
      { t: 'formel', text: 'R₂C = 1 kΩ · 1 mF = 1 s,  (R₁ + R₂)C = 4 s  ⇒  G(s) = (1 + s)/(1 + 4s)   (PD-T1, „Lag“)' },
      { t: 'formel', text: 'h(0⁺) = R₂/(R₁ + R₂) = 0,25   (C wirkt als Kurzschluss)' },
      { t: 'formel', text: 'h(∞) = 1   (C offen, kein Strom, kein Spannungsabfall an R₁)' },
      MIT,
      { t: 'link', ziel: 'netzwerk', text: 'Rechner RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Eingabe: Längsglied Z₁ = R1, Querglied Z₂ = R2+C. Werte: R1 = 3k, R2 = 1k, C = 1m. Ergebnis (1 + sR₂C)/(1 + (R₁C+R₂C)s) = (1 + s)/(1 + 4s). h(0⁺) und h(∞) liest du selbst aus G ab (Anfangs-/Endwertsatz: K_∞ = 1, 0⁺: Zähler/Nenner-Koeffizient von s = 1/4).' },
    ],
    geprueft: 'App-Rechner netzwerk (z1 = R1, z2 = R2+C, Werte 3k/1k/1m → (1+s)/(1+4s)); numpy: R₂C = 1 s, (R₁+R₂)C = 4 s',
  },
  {
    id: 'uk6-a14', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A14', titel: 'Hurwitz mit I-Regler', quellen: Q('A14'), punkte: 8,
    stichworte: 'hurwitz i-regler stabilitätsgrenze kritische schwingungsdauer kreis',
    frage: [{ t: 'formel', text: 'Strecke G_S = 2/((s + 1)(s + 2)),  I-Regler R = K_I/s,  Einheitsrückführung' },
      { t: 'p', text: 'Für welche K_I ist der Kreis stabil? Welche Schwingungsdauer ergibt sich an der Grenze?' }],
    antwort: [
      { t: 'formel', text: 'G_W = 2K_I/(s(s + 1)(s + 2) + 2K_I),  Nenner: s³ + 3s² + 2s + 2K_I' },
      { t: 'formel', text: 'H₁ = 3' },
      { t: 'formel', text: 'H₂ = 3·2 − 1·2K_I = 6 − 2K_I > 0  ⇒  K_I < 3' },
      { t: 'formel', text: 'H₃ = 2K_I·H₂ > 0  ⇒  K_I > 0' },
      { t: 'formel', text: '0 < K_I < 3' },
      { t: 'formel', text: 'K_I = 3: s³ + 3s² + 2s + 6 = (s + 3)(s² + 2),  Pole ±j√2' },
      { t: 'formel', text: 'T_krit = 2π/ω = 2π/√2 ≈ 4,44 s' },
      MIT,
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz' },
      { t: 'hinweis', text: 'Modus Polynom, Eingabe: s^3+3s^2+2s+2K_I (Parameter K_I wird erkannt). Ergebnis: H₁ = 3, H₂ = 6 − 2K_I, H₃ = 12K_I − 4K_I², stabil für 0 < K_I < 3. Die kritische Schwingungsdauer rechnest du selbst: Pole ±j√2 ⇒ T = 2π/√2.' },
    ],
    geprueft: 'App-Rechner hurwitz (0 < K_I < 3), numpy roots([1,3,2,6]) = −3, ±1,4142j; max Re der Pole für K_I = 0,5 / 2 / 2,9 negativ, 3,1 positiv',
  },
  {
    id: 'uk6-a15', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'A15', titel: 'PBZ mit Doppelpol', quellen: Q('A15'), punkte: 10,
    stichworte: 'pbz doppelpol sprungantwort aperiodischer grenzfall dämpfung',
    frage: [{ t: 'formel', text: 'G(s) = 4/(1 + 2s)²' },
      { t: 'p', text: 'Bestimmen Sie die Sprungantwort von G(s). Gegeben: 1/(s + a) ○—● e^(−at), 1/(s + a)² ○—● t·e^(−at). Welche Dämpfung hat das System?' }],
    antwort: [
      { t: 'formel', text: 'H = 4/(s(1 + 2s)²) = 1/(s(s + 1/2)²) = A/s + B/(s + 1/2) + C/(s + 1/2)²' },
      { t: 'formel', text: 'A = 1/(1/2)² = 4,   C = 1/s |_{s=−1/2} = −2' },
      { t: 'formel', text: 'Koeffizient von s²: A + B = 0 ⇒ B = −4' },
      { t: 'formel', text: 'H = 4/s − 4/(s + 1/2) − 2/(s + 1/2)²' },
      { t: 'formel', text: 'h(t) = 4 − 4e^(−t/2) − 2t·e^(−t/2)' },
      { t: 'p', text: 'Kontrolle: h(0) = 4 − 4 = 0 ✓, h(∞) = 4 = G(0) ✓. Doppelpol ⇒ d = 1, aperiodischer Grenzfall.' },
      MIT,
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Am besten Modus „PBZ“ mit H(s) = 1/(s(s+1/2)^2): liefert A = 4, B = −4, C = −2 genau wie oben. Modus „Sprung“ mit 4/(1+2s)^2 gibt dasselbe h(t), zerlegt aber mit (1+2s)-Nennern (A = 4, B = −8, C = −8), das passt nicht zu Mikas Schreibweise. Dämpfung: Karte/Rechner PT2 (K = 4, T = 2, d = 1).' },
      { t: 'link', ziel: 'pt2', text: 'Rechner PT2 & Dämpfung d' },
    ],
    geprueft: 'App-Rechner pbz (h(t) = 4 − 4e^(−t/2) − 2te^(−t/2)), numpy: Euler-Simulation von 4y″+4y′+y = 4 bei t = 10 gibt 3,83830 gegen 3,83829',
  },
  {
    id: 'uk6-p1', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'P1', titel: 'Jupyter-Zelle ausführen, %matplotlib inline', quellen: Q('Python 1'), punkte: 2,
    stichworte: 'jupyter notebook zelle ausführen shift enter matplotlib inline',
    frage: [{ t: 'p', text: 'Wie führt man eine Zelle im Jupyter Notebook aus? Wozu dient %matplotlib inline?' }],
    antwort: [
      { t: 'p', text: 'Mit Shift + Enter (oder „Run“). %matplotlib inline zeigt die Plots direkt im Notebook unter der Zelle an.' },
      { t: 'link', ziel: 'a/v02-python-grundlagen', text: 'Karte: Python-Grundlagen' },
    ],
    geprueft: 'Wissensfrage, Mikas Lösung stimmt (Shift+Enter, Inline-Plots)',
  },
  {
    id: 'uk6-p2', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'P2', titel: 'Python-Ausgabe: Pole prüfen', quellen: Q('Python 2'), punkte: 3,
    stichworte: 'python ausgabe dictionary schleife stabil pole print len',
    frage: [{ t: 'p', text: 'Was gibt das Programm aus?' },
      { t: 'formel', text: 'pole = {"s1": -1, "s2": -3, "s3": 2}\nstabil = True\nfor name in pole:\n    if pole[name] >= 0:\n        stabil = False\n        print(name, "liegt rechts")\nprint("stabil:", stabil)\nprint(len(pole))' }],
    antwort: [
      { t: 'p', text: 'Die Schleife läuft über die Schlüssel s1, s2, s3. Nur s3 = 2 ist ≥ 0: stabil wird False und es wird „s3 liegt rechts“ gedruckt. Danach die zwei letzten print-Zeilen.' },
      { t: 'formel', text: 's3 liegt rechts\nstabil: False\n3' },
      MIT,
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen' },
      { t: 'hinweis', text: 'Programm exakt abtippen (Einrückung beachten) und ausführen: Ausgabe s3 liegt rechts / stabil: False / 3.' },
    ],
    geprueft: 'Mit python3 ausgeführt: s3 liegt rechts, stabil: False, 3',
  },
  {
    id: 'uk6-p3', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'P3', titel: 'Lückentext: Regelkreis mit I-Regler in Python', quellen: Q('Python 3'), punkte: 5,
    stichworte: 'python lückentext control series feedback pole step plot ylabel show',
    frage: [{ t: 'formel', text: 'import numpy as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\n\nG_S = tf([2], np.polymul([1, 1], [1, <01>]))   # 2/((s+1)(s+2))\nK_I = 2\nR = tf([K_I], [1, <02>])                       # I-Regler K_I/s\nG_0 = <03>(R, G_S)                             # offener Kreis\nG_W = <04>(G_0, 1)                             # geschlossener Kreis\np = <05>(G_W)\nprint(np.<06>(p))                              # Realteile der Pole\nh, t = <07>(G_W)\nplt.<08>(t, h)\nplt.xlabel(\'t [s]\')\nplt.<09>(\'h(t)\')\nplt.<10>()' },
      { t: 'p', text: 'Ergänzen Sie die Lücken <01> bis <10>.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Lücke', 'Lösung'], zeilen: [['<01>', '2'], ['<02>', '0'], ['<03>', 'series'], ['<04>', 'feedback'], ['<05>', 'pole'], ['<06>', 'real'], ['<07>', 'step'], ['<08>', 'plot'], ['<09>', 'ylabel'], ['<10>', 'show']] },
      { t: 'p', text: 'Mit K_I = 2 < 3 sind alle Realteile negativ (siehe A14).' },
      MIT,
      { t: 'link', ziel: 'python-lueckentext', text: 'Lückentext Jupyter (Spickzettel „Welche Lücke?“)' },
      { t: 'hinweis', text: 'Im Lückentext-Trainer „UK6“ wählen: dieselben Lücken mit Lösung und Grund. Der Spickzettel dort hilft zusätzlich.' },
    ],
    geprueft: 'Lücken logisch geprüft (s²+3s+2 = (s+1)(s+2); Reihenschaltung → series, Einheitsrückführung → feedback(G_0, 1)); Pole für K_I = 2 mit numpy alle Re < 0',
  },
  {
    id: 'uk6-s1', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'S1', titel: 'Merker und Flankenauswertung', quellen: Q('SPS 1'), punkte: 2,
    stichworte: 'sps merker flanke p_trig flankenmerker',
    frage: [{ t: 'p', text: 'Was ist ein Merker (%M)? Was macht eine positive Flankenauswertung (P_TRIG)?' }],
    antwort: [
      { t: 'p', text: 'Merker: internes Speicherbit der SPS ohne Klemme, für Zwischenergebnisse (z. B. „Steuerung EIN“).' },
      { t: 'p', text: 'P_TRIG: Der Ausgang ist genau einen Zyklus lang 1, wenn das Signal von 0 auf 1 wechselt. Dazu braucht man einen Flankenmerker mit dem alten Zustand.' },
      { t: 'link', ziel: 'a/v10-flankenerkennung', text: 'Karte: Flankenerkennung' },
    ],
    geprueft: 'Wissensfrage, Mikas Lösung inhaltlich richtig',
  },
  {
    id: 'uk6-s2', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'S2', titel: 'Zähler CTUD', quellen: Q('SPS 2'), punkte: 2,
    stichworte: 'sps zähler ctud ctu ctd cu cd qu qd pv cv',
    frage: [{ t: 'p', text: 'Nennen Sie die Ein- und Ausgänge eines Auf-/Abwärtszählers CTUD und ihre Bedeutung.' }],
    antwort: [
      { t: 'liste', items: ['CU: aufwärts zählen (bei positiver Flanke)', 'CD: abwärts zählen (bei positiver Flanke)', 'R: Reset auf 0', 'LD: Vorgabewert laden', 'PV: Vorgabewert'] },
      { t: 'liste', items: ['QU = 1 bei CV ≥ PV', 'QD = 1 bei CV ≤ 0', 'CV: aktueller Zählwert'] },
      { t: 'link', ziel: 'a/v10-zaehler', text: 'Karte: Zähler' },
    ],
    geprueft: 'Wissensfrage, Mikas Lösung gegen Norm-CTUD (CU, CD, R, LD, PV; QU, QD, CV) geprüft; Flankenhinweis ergänzt',
  },
  {
    id: 'uk6-s3', bereich: 'uebungsklausur', klausur: 'UK6', nr: 'S3', titel: 'Fußgängerampel als Schrittkette', quellen: Q('SPS 3'), punkte: 6,
    stichworte: 'sps schrittkette ampel ton transition grafcet initialschritt',
    frage: [{ t: 'p', text: 'Entwerfen Sie eine Schrittkette: Grundstellung Autos grün, Fußgänger rot. Nach Tastendruck: Autos 3 s gelb, dann Autos rot und Fußgänger 10 s grün, dann Autos 2 s rot-gelb, zurück in die Grundstellung. Geben Sie Schritte, Transitionen und Aktionen an.' }],
    antwort: [
      { t: 'tabelle', kopf: ['Schritt', 'Aktionen', 'Transition zum nächsten Schritt'], zeilen: [
        ['S0 (Initialschritt)', 'Auto grün, Fuß rot', 'Taster = 1 → S1'],
        ['S1', 'Auto gelb, Fuß rot, TON 3 s starten', 'Zeit 3 s abgelaufen → S2'],
        ['S2', 'Auto rot, Fuß grün, TON 10 s', 'Zeit 10 s abgelaufen → S3'],
        ['S3', 'Auto rot + gelb, Fuß rot, TON 2 s', 'Zeit 2 s abgelaufen → S0'] ] },
      { t: 'p', text: 'Es ist immer genau ein Schritt aktiv. Die Zeiten laufen als TON, die im jeweiligen Schritt gestartet werden.' },
      { t: 'link', ziel: 'a/v11-schrittkette-elemente', text: 'Karte: Schrittkette, Elemente' },
      { t: 'link', ziel: 'a/v10-timer-ton', text: 'Karte: Timer TON' },
    ],
    geprueft: 'Entwurf logisch geprüft (vier Schritte, jede Transition mit Bedingung, Rückkehr in S0). Kein Rechner für Schrittketten',
  },
];
