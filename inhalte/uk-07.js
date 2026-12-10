// Übungsklausur 07: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
const p = (text) => ({ t: 'p', text });
const f = (text) => ({ t: 'formel', text });
const h = (text) => ({ t: 'hinweis', text });
const z = (text) => ({ t: 'zwischen', text });
const l = (ziel, text) => ({ t: 'link', ziel, text });
const App = z('Mit der App');
const Q = 'Übungsklausur 7 (Mika) · ';

const SVG_A12 = '<svg viewBox="0 0 440 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">'
  + '<text x="4" y="94" fill="currentColor" stroke="none">W</text><line x1="20" y1="90" x2="48" y2="90"/><circle cx="58" cy="90" r="10"/>'
  + '<text x="40" y="115" fill="currentColor" stroke="none">−</text><line x1="68" y1="90" x2="105" y2="90"/><text x="80" y="82" fill="currentColor" stroke="none">E</text>'
  + '<rect x="105" y="75" width="44" height="30"/><text x="119" y="95" fill="currentColor" stroke="none">G₁</text>'
  + '<line x1="149" y1="90" x2="190" y2="90"/><circle cx="200" cy="90" r="10"/><text x="178" y="72" fill="currentColor" stroke="none">+</text>'
  + '<line x1="210" y1="90" x2="250" y2="90"/><rect x="250" y="75" width="44" height="30"/><text x="264" y="95" fill="currentColor" stroke="none">G₂</text>'
  + '<line x1="294" y1="90" x2="400" y2="90"/><text x="404" y="94" fill="currentColor" stroke="none">X</text><circle cx="335" cy="90" r="2.5" fill="currentColor"/>'
  + '<line x1="335" y1="90" x2="335" y2="30"/><line x1="335" y1="30" x2="294" y2="30"/><rect x="250" y="15" width="44" height="30"/><text x="264" y="35" fill="currentColor" stroke="none">G₄</text>'
  + '<line x1="250" y1="30" x2="200" y2="30"/><line x1="200" y1="30" x2="200" y2="80"/>'
  + '<line x1="335" y1="90" x2="335" y2="150"/><line x1="335" y1="150" x2="58" y2="150"/><line x1="58" y1="150" x2="58" y2="100"/></svg>';

const SVG_A13 = '<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor" stroke-width="1.5">'
  + '<circle cx="20" cy="30" r="3"/><line x1="23" y1="30" x2="70" y2="30"/><rect x="70" y="22" width="60" height="16" fill="currentColor"/><text x="92" y="16" fill="currentColor" stroke="none">L</text>'
  + '<line x1="130" y1="30" x2="260" y2="30"/><circle cx="200" cy="30" r="2.5" fill="currentColor"/><circle cx="260" cy="30" r="3"/>'
  + '<line x1="200" y1="30" x2="200" y2="70"/><line x1="182" y1="70" x2="218" y2="70"/><line x1="182" y1="80" x2="218" y2="80"/><line x1="200" y1="80" x2="200" y2="120"/>'
  + '<text x="224" y="80" fill="currentColor" stroke="none">C</text>'
  + '<circle cx="20" cy="120" r="3"/><line x1="23" y1="120" x2="257" y2="120"/><circle cx="200" cy="120" r="2.5" fill="currentColor"/><circle cx="260" cy="120" r="3"/>'
  + '<line x1="20" y1="40" x2="20" y2="108"/><polyline points="16,100 20,110 24,100"/><text x="4" y="80" fill="currentColor" stroke="none">uₑ</text>'
  + '<line x1="260" y1="40" x2="260" y2="108"/><polyline points="256,100 260,110 264,100"/><text x="268" y="80" fill="currentColor" stroke="none">uₐ</text></svg>';

export const ANTWORTEN = [
  {
    id: 'uk7-a1', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A1', titel: 'Heizkurve gegen Raumthermostat', quellen: Q + 'A1', punkte: 3,
    stichworte: 'steuerung regelung heizkurve thermostat fenster offen störung',
    frage: [p('Eine Heizung stellt die Vorlauftemperatur nur nach der Außentemperatur ein (Heizkurve). Eine zweite Heizung hat ein Raumthermostat. Was ist Steuerung, was Regelung? Was passiert jeweils, wenn ein Fenster offen steht?')],
    antwort: [
      p('Heizkurve = Steuerung: Die Raumtemperatur wird nicht gemessen, nur die Außentemperatur wird aufgeschaltet (offene Wirkungskette). Bei offenem Fenster kühlt der Raum aus, die Heizung reagiert nicht.'),
      p('Raumthermostat = Regelung: Die Raumtemperatur x wird gemessen und mit dem Sollwert w verglichen (geschlossener Kreis). Bei offenem Fenster sinkt x, e = w − x steigt, das Ventil öffnet, die Störung wird ausgeregelt (soweit die Stellgröße reicht).'),
      l('a/steuerung-regelung-beispiele', 'Karte Steuerung/Regelung: Beispiele'),
    ],
    geprueft: 'Wissensfrage, mit Musterlösung Mika und Karte verglichen ✓',
  },
  {
    id: 'uk7-a2', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A2', titel: 'Regeldifferenz und stationäre Genauigkeit', quellen: Q + 'A2', punkte: 3,
    stichworte: 'regeldifferenz bleibende regelabweichung stationär genau endwertsatz',
    frage: [p('Wie ist die Regeldifferenz definiert? Was bedeuten „bleibende Regelabweichung“ und „stationär genau“? Wie berechnet man den Endwert der Regeldifferenz?')],
    antwort: [
      f('e(t) = w(t) − x(t)   (bzw. w − r mit Rückführgröße r)'),
      p('Bleibende Regelabweichung: e∞ = lim(t→∞) e(t) ≠ 0. Stationär genau: e∞ = 0.'),
      f('e∞ = lim(s→0) s · E(s)   (Endwertsatz, gilt nur wenn der geschlossene Kreis stabil ist)'),
      f('mit E(s) = 1/(1 + G₀(s)) · W(s)'),
      l('a/stationaere-genauigkeit', 'Karte Stationäre Genauigkeit'),
      App,
      l('regelkreis', 'Rechner Regelkreis & Endwertsatz'),
      h('Nur nötig, wenn Zahlen gegeben sind; hier reine Wissensfrage.'),
    ],
    geprueft: 'Wissensfrage ✓',
  },
  {
    id: 'uk7-a3', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A3', titel: 'Gegenkopplung mit großer Kreisverstärkung', quellen: Q + 'A3', punkte: 4,
    stichworte: 'gegenkopplung kreisverstärkung 1/GR näherung empfindlichkeit messglied',
    frage: [p('Zeigen Sie, dass für |G_V·G_R| ≫ 1 gilt G ≈ 1/G_R. Rechnen Sie mit G_V = 1000 und G_R = 0,1. Wie ändert sich G, wenn G_V auf 500 fällt? Was folgt daraus?')],
    antwort: [
      f('G = G_V / (1 + G_V·G_R) = 1 / (1/G_V + G_R) ≈ 1/G_R   für großes G_V'),
      f('G_V = 1000: G = 1000/(1 + 100) = 1000/101 ≈ 9,90'),
      f('G_V = 500:  G = 500/(1 + 50) = 500/51 ≈ 9,80'),
      p('G_V halbiert sich, G ändert sich nur um ca. 1 % (9,90 → 9,80). Das Verhalten bestimmt die Rückführung G_R, nicht der Vorwärtszweig. Folge: Das Messglied (Rückführung) muss genau sein, das Stellglied darf ungenau sein.'),
      l('a/gegenkopplung-herleitung', 'Karte Gegenkopplung: Herleitung'),
    ],
    geprueft: 'python3: 1000/101 = 9,901, 500/51 = 9,804, Änderung 0,98 % ✓ (kein App-Rechner nötig)',
  },
  {
    id: 'uk7-a4', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A4', titel: 'Impulsantwort, Sprungantwort, Faltung', quellen: Q + 'A4', punkte: 5,
    stichworte: 'impulsantwort sprungantwort faltung pt1 pbz',
    frage: [p('G(s) = 3/(s + 2). Bestimmen Sie die Impulsantwort g(t) und die Sprungantwort y(t). Wie lautet allgemein der Zusammenhang zwischen u, g und y im Zeitbereich?')],
    antwort: [
      f('g(t) = ℒ⁻¹{G(s)} = 3e^(−2t)'),
      f('Y(s) = G(s) · 1/s = 3/(s(s + 2)) = (3/2)/s − (3/2)/(s + 2)'),
      f('y(t) = 1,5 · (1 − e^(−2t))'),
      f('y(t) = (g ∗ u)(t) = ∫₀ᵗ g(τ)·u(t − τ) dτ   ○—●   Y(s) = G(s)·U(s)'),
      App,
      l('pbz', 'Rechner PBZ & Sprungantwort'),
      { t: 'hinweis', text: 'Modus „Sprungantwort h(t)“, g = 3/(s+2). Ergebnis h(t) = (3/2)(1 − e^(−2t)). Die Impulsantwort g(t) = 3e^(−2t): Modus „Laplace-Rücktransformation“ mit 3/(s+2).' },
    ],
    geprueft: 'App-Rechner pbz (sprung: 3/(s+2) → (3/2)(1−e^(−2t))) ✓, numpy-Werte y(1) = 1,297 ✓',
  },
  {
    id: 'uk7-a5', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A5', titel: 'Integrationssatz', quellen: Q + 'A5', punkte: 5,
    stichworte: 'integrationssatz laplace i-glied integral',
    frage: [p('Geben Sie den Integrationssatz an. Berechnen Sie damit ℒ{∫₀ᵗ e^(−τ) dτ} und transformieren Sie zurück. Warum hat das I-Glied die Übertragungsfunktion K_I/s?')],
    antwort: [
      f('ℒ{∫₀ᵗ f(τ) dτ} = F(s)/s'),
      f('ℒ{∫₀ᵗ e^(−τ) dτ} = 1/(s + 1) · 1/s = 1/(s(s + 1)) = 1/s − 1/(s + 1)'),
      f('○—●   1 − e^(−t)'),
      p('Probe: ∫₀ᵗ e^(−τ) dτ = [−e^(−τ)]₀ᵗ = 1 − e^(−t) ✓'),
      f('I-Glied: y = K_I·∫₀ᵗ u dτ  →  Integrationssatz  →  Y(s) = K_I/s · U(s)  →  G(s) = K_I/s'),
      l('a/laplace-rechenregeln', 'Karte Laplace-Rechenregeln'),
      App,
      l('pbz', 'Rechner PBZ & Sprungantwort'),
      { t: 'hinweis', text: 'Modus „Laplace-Rücktransformation“, Ausdruck: 1/(s(s+1)). Ergebnis: 1 − e^(−t).' },
    ],
    geprueft: 'App-Rechner pbz (laplace: 1/(s(s+1)) → 1 − e^(−t)) ✓, Probe per Integral ✓',
  },
  {
    id: 'uk7-a6', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A6', titel: 'Totzeit und Parabel (Verschiebungssatz)', quellen: Q + 'A6', punkte: 6,
    stichworte: 'rücktransformation verschiebungssatz totzeit parabel sigma',
    frage: [p('F(s) = 2e^(−3s)/(s + 1) + 1/s³. Gegeben: 1/(s + a) ○—● e^(−at), 1/s³ ○—● t²/2, Verschiebungssatz.')],
    antwort: [
      p('Summand 1: Verschiebungssatz: e^(−3s)·F₁(s) ○—● f₁(t − 3)·σ(t − 3), mit F₁ = 2/(s + 1) ○—● 2e^(−t).'),
      f('2e^(−3s)/(s + 1)  ○—●  2e^(−(t−3))·σ(t − 3)'),
      f('1/s³  ○—●  t²/2'),
      f('f(t) = 2e^(−(t−3))·σ(t − 3) + t²/2'),
      h('Je Summand 3 Punkte. σ(t − 3) nicht vergessen, sonst fehlt die Verschiebung (Punktabzug).'),
      App,
      l('pbz', 'Rechner PBZ & Sprungantwort'),
      h('Modus „Inverse Laplace“, eintippen: 2e^(-3s)/(s+1) + 1/s^3 → f(t) = (1/2)t² + [2e^(−(t − 3))]·σ(t − 3). Der Rechenweg zeigt den Verschiebungssatz.'),
    ],
    geprueft: 'App-Rechner pbz (laplace, mit Totzeit) ✓',
  },
  {
    id: 'uk7-a7', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A7', titel: 'Behälter als I-Glied', quellen: Q + 'A7', punkte: 8,
    stichworte: 'behälter füllstand i-glied dgl bibo stabil abfluss pt1',
    frage: [p('Ein Behälter mit Querschnitt A = 2 m² wird mit q_zu gefüllt, es fließt nichts ab.'),
      { t: 'liste', items: ['Stellen Sie die DGL für die Füllhöhe h auf und bestimmen Sie G(s) = H(s)/Q_zu(s).', 'q_zu springt auf 0,1 m³/s. Wie hoch ist der Füllstand nach 20 s?', 'Ist das Glied BIBO-stabil?', 'Mit Abfluss q_ab = h/R ergibt sich welches Glied?'] }],
    antwort: [
      f('a) A·ḣ = q_zu  ⇒  2ḣ = q_zu  ⇒  2s·H(s) = Q_zu(s)  ⇒  G(s) = 1/(As) = 1/(2s)   (I-Glied)'),
      f('b) h(t) = (0,1/2)·t = 0,05·t  ⇒  h(20) = 0,05 · 20 = 1 m'),
      p('c) Nein. Pol bei s = 0, Strecke ohne Ausgleich: Bei beschränktem Eingang (Sprung) wächst der Füllstand unbegrenzt.'),
      f('d) A·ḣ = q_zu − h/R  ⇒  A·R·ḣ + h = R·q_zu  ⇒  G(s) = R/(1 + A·R·s) = R/(1 + 2R·s)   PT1 (Strecke mit Ausgleich)'),
      l('a/v05-bibo', 'Karte BIBO-Stabilität'),
      App,
      l('dgl', 'Rechner DGL → G(s)'),
      h('Für d): Eingabe  2R h\' + h = R q_zu  (Ausgang h, Eingang q_zu). Ergebnis G(s) = R/(2Rs + 1). Für a): „h“ und „q_zu“ als Namen, ohne Ausgleichsterm geht der Rechner nicht (kein Term ohne Ableitung links), dort von Hand: G = 1/(2s).'),
    ],
    geprueft: 'App-Rechner dgl für d) (R/(2Rs+1)) ✓; a)–c) von Hand: h(20) = 1 m ✓',
  },
  {
    id: 'uk7-a8', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A8', titel: 'PID-Kompensationsregler', quellen: Q + 'A8', punkte: 8,
    stichworte: 'pid kompensation tn tv g0 gw dämpfung kp pt2',
    frage: [p('Strecke G(s) = 2/((1 + 10s)(1 + 4s)(1 + s)). Ein PID-Regler R = K_P·(1 + T₁s)(1 + T₂s)/(T_N·s) soll die zwei größten Zeitkonstanten kürzen.'),
      { t: 'liste', items: ['Bestimmen Sie T_N und T_V (T_N = T₁ + T₂, T_V = T₁T₂/(T₁ + T₂)).', 'Bestimmen Sie G₀ und G_W.', 'Wählen Sie K_P so, dass G_W die Dämpfung d = 1 hat.'] }],
    antwort: [
      f('a) T₁ = 10, T₂ = 4:   T_N = 10 + 4 = 14 s,   T_V = 10·4/(10 + 4) = 40/14 = 20/7 ≈ 2,86 s'),
      f('b) G₀ = K_P·(1 + 10s)(1 + 4s)/(14s) · 2/((1 + 10s)(1 + 4s)(1 + s)) = 2K_P/(14s(1 + s))'),
      f('G_W = G₀/(1 + G₀) = 2K_P/(14s(1 + s) + 2K_P) = 2K_P/(14s² + 14s + 2K_P)'),
      f('c) d = 1 ⇔ a₁² = 4·a₂·a₀:   14² = 4·14·2K_P  ⇒  196 = 112·K_P  ⇒  K_P = 1,75'),
      p('Probe: 14s² + 14s + 3,5 = 0 ⇒ s = −0,5 (Doppelpol) ✓.'),
      h('Die gekürzten Pole −1/10 und −1/4 bleiben im vollen Kreis als Pole stehen (kompensiert, wirken aber nicht in G_W).'),
      App,
      l('pid', 'Rechner PID-Einstellregeln'),
      h('Verfahren „Kompensation“, Strecke 2/((1+10s)(1+4s)(1+s)), d = 1. Ergebnis T_n = 14, T_v = 20/7 ≈ 2,857, K_P = 1,75. Der Rechner rechnet d über Koeffizientenvergleich mit ω₀, nicht über a₁² = 4a₂a₀ wie Mika; gleiche Zahl.'),
    ],
    geprueft: 'App-Rechner pid (kompensation) ✓; numpy: Pole des vollen Kreises −0,5 (doppelt), −0,25, −0,1 ✓',
  },
  {
    id: 'uk7-a9', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A9', titel: 'Führungs- und Störverhalten herleiten', quellen: Q + 'A9', punkte: 8,
    stichworte: 'standardregelkreis führungsübertragungsfunktion störübertragungsfunktion empfindlichkeit herleitung',
    frage: [p('Standardregelkreis: W → Summierer (−) → R → G₁ → Summierer (+Z) → G₂ → X, Einheitsrückführung. Leiten Sie X und E in Abhängigkeit von W und Z her und benennen Sie die Übertragungsfunktionen.')],
    antwort: [
      f('E = W − X,   X = G₂·(G₁·R·E + Z),   G₀ = R·G₁·G₂'),
      f('X = G₀·(W − X) + G₂·Z  ⇒  X·(1 + G₀) = G₀·W + G₂·Z'),
      f('X = G₀/(1 + G₀) · W + G₂/(1 + G₀) · Z'),
      f('E = W − X = 1/(1 + G₀) · W − G₂/(1 + G₀) · Z'),
      f('G_W = G₀/(1 + G₀)  Führungsübertragungsfunktion (Z = 0)'),
      f('G_Z = G₂/(1 + G₀)  Störübertragungsfunktion (W = 0)'),
      p('1/(1 + G₀) heißt Empfindlichkeitsfunktion.'),
      l('a/standardregelkreis', 'Karte Standardregelkreis'),
      App,
      l('signalfluss', 'Rechner Signalfluss'),
      h('Modus „Hilfsgrößen“, Gleichungen (je eine Zeile): E = W − X · Y = R·E · H = G1·Y + Z · X = G2·H; Eingänge: W, Z; Ausgang: X. Ergebnis G_W = G₁G₂R/(1 + G₁G₂R), G_Z = G₂/(1 + G₁G₂R). E von Hand: E = W − X.'),
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen) → G_W, G_Z ✓ (Testfall Standardregelkreis)',
  },
  {
    id: 'uk7-a10', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A10', titel: 'DGL mit Pol-Nullstellen-Kürzung', quellen: Q + 'A10', punkte: 10,
    stichworte: 'dgl übertragungsfunktion nullstelle pole kürzung pt1 stabil',
    frage: [f('6 ẍ_a + 5 ẋ_a + x_a = 4 ẋ_e + 2 x_e'), p('Bestimmen Sie G(s), Nullstelle und Pole. Was fällt auf? Vereinfachen Sie G(s) und benennen Sie das Glied. Ist das System stabil?')],
    antwort: [
      f('6s²X_a + 5sX_a + X_a = 4sX_e + 2X_e  ⇒  [6s² + 5s + 1]·X_a = [4s + 2]·X_e'),
      f('G(s) = X_a/X_e = (4s + 2)/(6s² + 5s + 1)'),
      f('Nullstelle: 4s + 2 = 0  ⇒  s₀ = −1/2'),
      f('Pole: 6s² + 5s + 1 = (2s + 1)(3s + 1)  ⇒  s₁ = −1/2, s₂ = −1/3'),
      p('Auffällig: Nullstelle und Pol bei −1/2 kürzen sich.'),
      f('G(s) = 2(2s + 1)/((2s + 1)(3s + 1)) = 2/(1 + 3s)'),
      p('PT1-Glied mit K = 2, T = 3 s. Stabil (alle Pole links: −1/2, −1/3).'),
      App,
      l('dgl', 'Rechner DGL → G(s)'),
      h('Eingabe: 6x_a\'\' + 5x_a\' + x_a = 4x_e\' + 2x_e. Der Rechner liefert G, Nullstelle −1/2 und Pole −1/2, −1/3; das Kürzen und „PT1“ selbst dazuschreiben. Pole genauer: Rechner „Polynom & Polstellen“, Polynom 6s^2+5s+1.'),
      l('polynom', 'Rechner Polynom & Polstellen'),
    ],
    geprueft: 'App-Rechner dgl (Z = 4s+2, N = 6s²+5s+1, NS −1/2) ✓; numpy roots: −0,5, −0,333 ✓; G(jω) = 2/(1+3jω) an 3 Stellen ✓',
  },
  {
    id: 'uk7-a11', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A11', titel: 'Doppelter instabiler Pol', quellen: Q + 'A11', punkte: 8,
    stichworte: 'polstellen polynomdivision doppelpol instabil hurwitz',
    frage: [f('G(s) = 1/(40s³ − 36s² + 6s + 1),   bekannte Polstelle s₁ = −1/10.'), p('(Der Blattauftrag nennt nur G(s) und die bekannte Polstelle: alle Pole bestimmen und die Stabilität beurteilen.)')],
    antwort: [
      f('(40s³ − 36s² + 6s + 1) : (10s + 1) = 4s² − 4s + 1'),
      { t: 'liste', items: ['−(40s³ + 4s²)  →  Rest −40s² + 6s', '−(−40s² − 4s)  →  Rest 10s + 1', '−(10s + 1)  →  Rest 0'] },
      f('4s² − 4s + 1 = (2s − 1)²   ⇒   s₁ = −1/10,  s₂,₃ = +1/2 (doppelt)'),
      p('Instabil: Doppelpol rechts (h wächst mit t·e^(t/2)). Schon der Vorzeichenwechsel im Nenner (−36) zeigt es: Hurwitz H₁ = a₂ = −36 < 0.'),
      App,
      l('polynom', 'Rechner Polynom & Polstellen'),
      h('Modus Polynom: 40s^3-36s^2+6s+1, bekannte Nullstelle −1/10. Der Rechner zeigt beide Divisionen (durch s + 1/10 und, wie die Musterlösung, durch 10s + 1) und liefert −1/10, 1/2, 1/2 → nicht stabil.'),
      l('hurwitz', 'Rechner Hurwitz-Kriterium'),
    ],
    geprueft: 'App-Rechner polynom (bekannt −1/10 → −1/10, 1/2, 1/2, instabil) + hurwitz (H₁ = −36) ✓; numpy roots ✓',
  },
  {
    id: 'uk7-a12', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A12', titel: 'Mitkopplung innen, Gegenkopplung außen', quellen: Q + 'A12', punkte: 8,
    stichworte: 'mitkopplung gegenkopplung signalfluss g1 g2 g4 stabilität innerer kreis',
    frage: [{ t: 'svg', svg: SVG_A12, unterschrift: 'W → ⊖ → E → G₁ → ⊕ → G₂ → X; X zurück über G₄ auf das zweite ⊕ (+) und negativ auf das erste' },
      p('Bestimmen Sie G = X/W. Was kann man über die Stabilität des inneren Kreises allein sagen?')],
    antwort: [
      f('E = W − X,   X = G₂·(G₁·E + G₄·X)  ⇒  X·(1 − G₂G₄) = G₁G₂·E'),
      f('X·(1 − G₂G₄) = G₁G₂·(W − X)  ⇒  X·(1 − G₂G₄ + G₁G₂) = G₁G₂·W'),
      f('G = X/W = G₁G₂/(1 − G₂G₄ + G₁G₂)'),
      p('Der innere Kreis G₂/(1 − G₂G₄) ist eine Mitkopplung und kann allein instabil sein. Der äußere Kreis kann ihn trotzdem stabilisieren: Entscheidend sind die Nullstellen des Gesamtnenners 1 − G₂G₄ + G₁G₂.'),
      App,
      l('signalfluss', 'Rechner Signalfluss'),
      h('Modus „Hilfsgrößen“, Gleichungen: E = W − X · H = G1·E + G4·X · X = G2·H; Eingang W, Ausgang X. Ergebnis G = G₁G₂/(1 + G₁G₂ − G₂G₄), gleich der Musterlösung nur umsortiert.'),
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen) ✓; numerisch mit G₁ = 0,7, G₂ = 1,3, G₄ = 0,4 gegen lineares Gleichungssystem (numpy) ✓',
  },
  {
    id: 'uk7-a13', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A13', titel: 'LC-Glied', quellen: Q + 'A13', punkte: 6,
    stichworte: 'lc glied schwingkreis pt2 dämpfung eigenkreisfrequenz sprungantwort netzwerk',
    frage: [{ t: 'svg', svg: SVG_A13, unterschrift: 'L in Reihe, C parallel zum Ausgang u_a' },
      p('Bestimmen Sie DGL und G(s) (i_a = 0). Wie groß sind Dämpfung und Eigenkreisfrequenz für L = 0,25 H, C = 1 F? Wie sieht die Sprungantwort aus?')],
    antwort: [
      f('u_e = L·i̇ + u_a,   i = C·u̇_a  ⇒  LC·ü_a + u_a = u_e'),
      f('G(s) = 1/(LC·s² + 1)'),
      f('Ohne Widerstand: d = 0,   ω₀ = 1/√(LC) = 1/√0,25 = 2 s⁻¹'),
      f('Sprungantwort h(t) = 1 − cos(2t)'),
      p('Dauerschwingung zwischen 0 und 2 (grenzstabil, Pole ±2j), Periode 2π/ω₀ = π ≈ 3,14 s.'),
      App,
      l('netzwerk', 'Rechner RC/RL/RLC-Netzwerk'),
      h('Längsglied Z₁ = L, Querglied Z₂ = C. Ergebnis G = 1/(1 + s²LC), PT2-Glied. Zahlen und h(t) dann im Rechner PT2: Eingabe K = 1, T = 0,5, d = 0 (T² = LC = 0,25).'),
      l('pt2', 'Rechner PT2 & Dämpfung d'),
    ],
    geprueft: 'App-Rechner netzwerk (L/C → 1/(1+s²LC)) + pt2 (K=1, T=0,5, d=0: ω₀ = 2, h = 1 − cos 2t) ✓; numpy roots ±2j ✓',
  },
  {
    id: 'uk7-a14', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A14', titel: 'Zustandsraum → Übertragungsfunktion', quellen: Q + 'A14', punkte: 8,
    stichworte: 'zustandsraum regelungsnormalform übertragungsfunktion siso hurwitz',
    frage: [p('Ein System ist in Regelungsnormalform gegeben: A = [[0, 1, 0], [0, 0, 1], [−2, −7, −4]], b = [0, 0, 1]ᵀ, cᵀ = [6 1 0], d = 0. Bestimmen Sie G(s). Ist das System SISO oder MIMO? Prüfen Sie die Stabilität mit Hurwitz.')],
    antwort: [
      f('Letzte Zeile von A = [−a₀, −a₁, −a₂]  ⇒  a₀ = 2, a₁ = 7, a₂ = 4'),
      f('cᵀ = [b₀ b₁ b₂] = [6 1 0]  ⇒  Zähler b₁s + b₀ = s + 6'),
      f('G(s) = (s + 6)/(s³ + 4s² + 7s + 2)'),
      p('SISO: ein Eingang, ein Ausgang (b ist ein Spaltenvektor, cᵀ ein Zeilenvektor).'),
      f('Hurwitz: H₁ = a₂ = 4,  H₂ = 4·7 − 1·2 = 26,  H₃ = a₀·H₂ = 2·26 = 52  →  alle > 0  →  stabil'),
      App,
      l('hurwitz', 'Rechner Hurwitz-Kriterium'),
      h('Modus Polynom: s^3+4s^2+7s+2 → 4, 26, 52, stabil.'),
      l('zustandsraum', 'Rechner Zustandsraum (RNF)'),
      h('Der Rechner geht nur G(s) → A, b, cᵀ (Gegenrichtung). Zur Kontrolle: Zähler s+6, Nenner s^3+4s^2+7s+2 eingeben, A, b, cᵀ müssen die Aufgabenwerte ergeben.'),
    ],
    geprueft: 'App-Rechner hurwitz (4, 26, 52) ✓; zustandsraum Rückrichtung ergibt A, b, cᵀ der Aufgabe ✓; numpy: cᵀ(sI−A)⁻¹b = G(s) an 3 Stellen, Eigenwerte −0,349, −1,825 ± 1,547j ✓',
  },
  {
    id: 'uk7-a15', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'A15', titel: 'Parabel-Führungsgröße', quellen: Q + 'A15', punkte: 10,
    stichworte: 'bleibende regelabweichung endwertsatz sprung rampe parabel pi-regler hurwitz integratoren',
    frage: [p('Strecke G = 1/(s(1 + s)), PI-Regler R = 4(1 + 5s)/s, Einheitsrückführung.'),
      { t: 'liste', items: ['Prüfen Sie die Stabilität des geschlossenen Kreises.', 'Bestimmen Sie die bleibende Regelabweichung für Sprung, Rampe und Parabel w = t²/2 (also W = 1/s³).'] }],
    antwort: [
      f('G₀ = R·G = 4(1 + 5s)/(s²(1 + s))   (zwei Integratoren)'),
      f('Nenner des Kreises: s²(1 + s) + 4(1 + 5s) = s³ + s² + 20s + 4'),
      f('a) H₁ = 1,  H₂ = 1·20 − 1·4 = 16,  H₃ = a₀·H₂ = 4·16 = 64  →  stabil'),
      f('b) E = 1/(1 + G₀)·W = s²(1 + s)/(s³ + s² + 20s + 4) · W'),
      f('Sprung: e∞ = lim(s→0) s·E(s)·1/s = 0'),
      f('Rampe: e∞ = lim(s→0) s·E(s)·1/s² = 0'),
      f('Parabel: e∞ = lim(s→0) s·1/s³·s²(1 + s)/(s³ + s² + 20s + 4) = 1/4 = 0,25'),
      p('Merksatz: Zwei Integratoren regeln Sprung und Rampe genau aus, für die Parabel bräuchte man drei.'),
      App,
      l('regelkreis', 'Rechner Regelkreis & Endwertsatz'),
      h('R = 4(1+5s)/s, G1 = 1, G2 = 1/(s(1+s)) (oder G1 = 1/(s(1+s)), G2 = 1; beides gibt dasselbe). Ergebnis: Sprung 0, Rampe 0, Parabel 1/4, Typ 2, stabil. Der Rechner prüft die Stabilität über die Pole; Hurwitz-Werte zusätzlich im Rechner Hurwitz (Polynom s^3+s^2+20s+4 → 1, 16, 64).'),
      l('hurwitz', 'Rechner Hurwitz-Kriterium'),
    ],
    geprueft: 'App-Rechner regelkreis (Parabel 1/4, Typ 2) + hurwitz (1, 16, 64) ✓; numpy Pole −0,20, −0,40 ± 4,44j; Simulation e(200) ≈ 0,25 ✓',
  },
  {
    id: 'uk7-p1', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'P1', titel: 'Python-Datentypen', quellen: Q + 'P1', punkte: 2,
    stichworte: 'python datentypen int float str list dict bool',
    frage: [p('Nennen Sie vier Datentypen in Python mit je einem Beispiel.')],
    antwort: [
      f('int: 3    float: 3.0    str: "Regler"    list: [1, 2, 3]    (auch dict: {"P": 1}, bool: True)'),
      l('a/v02-python-grundlagen', 'Karte Python Grundlagen'),
    ],
    geprueft: 'Wissensfrage ✓',
  },
  {
    id: 'uk7-p2', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'P2', titel: 'Programmausgabe: while-Schleife', quellen: Q + 'P2', punkte: 3,
    stichworte: 'python while schleife ausgabe print division',
    frage: [{ t: 'formel', text: 'n = 1\nsumme = 0\nwhile summe < 10:\n    summe = summe + n\n    n = n + 2\nprint(n)\nprint(summe)\nprint(summe / 4)' }, p('Was gibt das Programm aus?')],
    antwort: [
      f('9\n16\n4.0'),
      p('Durchläufe: summe = 1, 4, 9, 16 (Abbruch bei ≥ 10), n = 3, 5, 7, 9. Der Operator / liefert immer eine Kommazahl (4.0).'),
      l('a/python-spickzettel', 'Karte Python-Spickzettel'),
      App,
      l('python-ausfuehren', 'Python ausführen'),
      h('Programm abtippen und ausführen: Ausgabe 9, 16, 4.0.'),
    ],
    geprueft: 'python3 ausgeführt: 9 / 16 / 4.0 ✓',
  },
  {
    id: 'uk7-p3', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'P3', titel: 'Lückentext: Zustandsraum in Python', quellen: Q + 'P3', punkte: 5,
    stichworte: 'python lückentext control ss ss2tf zero eigvals step grid show',
    frage: [{ t: 'formel', text: 'import numpy as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\nA = np.array([[0, 1, 0], [0, 0, 1], [-2, -7, <01>]])\nB = np.array([[0], [0], [<02>]])\nC = np.array([[6, 1, 0]])\nD = np.array([[<03>]])\nsys = <04>(A, B, C, D)\nG = <05>(sys)          # Zustandsraummodell in Übertragungsfunktion wandeln\nprint(G)\nprint(<06>(G))         # Nullstellen\nprint(np.linalg.<07>(A))  # Eigenwerte von A\ny, t = <08>(sys)\nplt.plot(t, y)\nplt.<09>()\nplt.<10>()' }],
    antwort: [
      f('<01> −4   <02> 1   <03> 0   <04> ss   <05> ss2tf   <06> zero   <07> eigvals   <08> step   <09> grid   <10> show'),
      p('Begründung: letzte Zeile von A = [−a₀, −a₁, −a₂] = [−2, −7, −4]; b = [0 0 1]ᵀ in Regelungsnormalform; keine Durchgangsmatrix, also D = 0; ss(A, B, C, D) baut das Zustandsraummodell, ss2tf macht daraus G(s); zero liefert die Nullstellen, np.linalg.eigvals die Eigenwerte (= Pole), step die Sprungantwort, grid das Gitter, show zeigt das Bild.'),
      l('a/python-spickzettel', 'Karte Python-Spickzettel'),
      l('python-lueckentext', 'Lückentext-Trainer'),
      h('Im Lückentext-Trainer „UK7“ wählen: dieselben Lücken mit Lösung und Grund. Der Spickzettel dort hilft zusätzlich.'),
    ],
    geprueft: 'A, b, c aus A14 (RNF) abgeglichen; numpy eigvals ✓; Python-Paket control lokal nicht installiert, daher nicht ausgeführt (Funktionsnamen aus der Vorlesung)',
  },
  {
    id: 'uk7-s1', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'S1', titel: 'Wertebereiche SINT, USINT, INT, UINT', quellen: Q + 'S1', punkte: 2,
    stichworte: 'sps wertebereich sint usint int uint datentypen',
    frage: [p('Geben Sie die Wertebereiche von SINT, USINT, INT und UINT an.')],
    antwort: [
      f('SINT (8 bit): −128 … 127     USINT: 0 … 255'),
      f('INT (16 bit): −32768 … 32767     UINT: 0 … 65535'),
      p('Vorzeichenbehaftet: −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1, ohne Vorzeichen: 0 … 2ⁿ − 1.'),
      l('a/v10-datentypen', 'Karte SPS-Datentypen'),
    ],
    geprueft: 'Wertebereiche nachgerechnet (2⁸, 2¹⁶) und mit Karte v10-datentypen verglichen ✓',
  },
  {
    id: 'uk7-s2', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'S2', titel: 'SCL: Verknüpfung und SR-Verhalten', quellen: Q + 'S2', punkte: 2,
    stichworte: 'scl and or not sr flipflop rücksetzen dominant selbsthaltung',
    frage: [p('Schreiben Sie in SCL: a) Y = (A ∧ B) ∨ C, b) ein SR-Verhalten (Rücksetzen dominant) für den Ausgang Q.')],
    antwort: [
      f('a) "Y" := ("A" AND "B") OR "C";'),
      f('b) "Q" := ("S" OR "Q") AND NOT "R";'),
      p('b) Setzen oder Halten, aber nur wenn nicht zurückgesetzt wird: R gewinnt (Rücksetzen dominant).'),
      h('Korrigiert gegenüber Mikas Lösung: Mika schreibt bei a) "A" AND NOT "B" – das passt nicht zur Aufgabe (A ∧ B, ohne Negation). Richtig ist ("A" AND "B") OR "C". Teil b) ist richtig.'),
      l('a/v11-scl-verknuepfungen-flipflops', 'Karte SCL: Verknüpfungen und Flipflops'),
    ],
    geprueft: 'Wahrheitstabelle von Hand: a) = A∧B∨C ✓, b) Setzen/Halten/Rücksetzen-dominant ✓',
  },
  {
    id: 'uk7-s3', bereich: 'uebungsklausur', klausur: 'UK7', nr: 'S3', titel: 'Füllstand mit Zweipunktverhalten', quellen: Q + 'S3', punkte: 6,
    stichworte: 'sps pumpe zweipunkt hysterese sr flipflop norm_x scale_x analog 27648 öffner not-aus',
    frage: [p('Eine Pumpe füllt einen Tank. Sensor MIN meldet 1, wenn der Füllstand unter der unteren Marke liegt, Sensor MAX meldet 1, wenn er über der oberen Marke liegt. Not-Aus ist ein Öffner.'),
      { t: 'liste', items: ['Belegungsliste und Netzwerk für die Pumpe.', 'Warum zwei Marken? Wie heißt dieses Verhalten?', 'Analoge Variante: Der Sensor liefert 0 … 27648 für 0 … 300 cm. Wie wird der Wert umgerechnet? Welche Höhe gehört zum Rohwert 13824?'] }],
    antwort: [
      { t: 'tabelle', kopf: ['Adresse', 'Name', 'Hinweis'], zeilen: [['%E0.0', 'MIN', 'Füllstand unter unterer Marke'], ['%E0.1', 'MAX', 'Füllstand über oberer Marke'], ['%E0.2', 'NotAus', 'Öffner (NC): im Normalbetrieb 1'], ['%A0.0', 'Pumpe', 'Ausgang']] },
      p('a) SR-Flipflop, Rücksetzen dominant: S = MIN, R = MAX ∨ ¬NotAus, Q = Pumpe.'),
      f('Pumpe := (MIN OR Pumpe) AND NOT (MAX OR NOT NotAus)'),
      p('b) Hysterese: Die Pumpe läuft von MIN bis MAX durch und schaltet nicht ständig hin und her (kein Flattern). Das ist ein Zweipunktregler mit Hysterese.'),
      f('c) NORM_X: Rohwert → 0,0 … 1,0;  SCALE_X: → 0 … 300 cm'),
      f('13824/27648 = 0,5  →  0,5 · 300 cm = 150 cm'),
      p('Vergleicher (z. B.): Pumpe ein bei < 50 cm, aus bei > 250 cm.'),
      l('a/v10-norm-scale', 'Karte NORM_X / SCALE_X'),
      l('a/v07-zweipunktregler', 'Karte Zweipunktregler'),
      App,
      l('sps-logik', 'Rechner Wahrheitstabelle → Logik'),
      h('Selbsthaltung (SR mit Rücksetzen dominant) dort unter „Selbsthaltung“. Der Not-Aus als Öffner: im Programm als normaler Eingang abfragen (1 = nicht gedrückt).'),
    ],
    geprueft: 'Von Hand und python3: 13824/27648·300 = 150 cm ✓; Logik der SR-Gleichung per Wahrheitstabelle ✓',
  },
];
