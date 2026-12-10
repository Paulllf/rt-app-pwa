// Übungsklausur 01: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Quelle: Mikas Übungsklausur 1 (Stil Ruhland), Aufgaben und Lösungen. Alle Rechenaufgaben nachgerechnet (App-Rechner + eigene Gegenprobe), siehe tests/uk-01.test.mjs.

// ---------- Hilfsfunktionen für Skizzen (nur currentColor, kein Skript) ----------
const n1 = (x) => (Math.round(x * 10) / 10).toString();
const T = (x, y, s, anker = 'start', gr = 12) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${gr}" text-anchor="${anker}" fill="currentColor">${s}</text>`;
const L = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="currentColor" ${extra || 'stroke-width="1.5"'}/>`;
const PF = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
  const px = -Math.sin(a) * 3, py = Math.cos(a) * 3;
  return L(x1, y1, bx, by) +
    `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx + px)},${n1(by + py)} ${n1(bx - px)},${n1(by - py)}" fill="currentColor"/>`;
};
const K = (x, y, b, h, s) =>
  `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
  T(x + b / 2, y + h / 2 + 5, s, 'middle', 14);
const O = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
const P = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor"/>`;
const KU = (pts) => `<polyline points="${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>`;
const svgRahmen = (vb, inhalt) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inhalt}</svg>`;

// A1: Steuerung
const svgSteuerung = svgRahmen('0 0 380 120',
  PF(10, 75, 80, 75) + T(15, 68, 'w') + K(80, 55, 90, 40, 'Steuerung') + PF(170, 75, 240, 75) + T(200, 68, 'y') +
  K(240, 55, 80, 40, 'Strecke') + PF(320, 75, 375, 75) + T(345, 68, 'x') + PF(280, 15, 280, 55) + T(290, 30, 'z'));

// A2: Regelung
const svgRegelung = svgRahmen('0 0 430 140',
  PF(10, 55, 61, 55) + T(15, 48, 'w') + O(70, 55) + T(52, 80, '−') + PF(79, 55, 130, 55) + T(100, 48, 'e') +
  K(130, 35, 80, 40, 'Regler') + PF(210, 55, 270, 55) + T(235, 48, 'y') + K(270, 35, 80, 40, 'Strecke') +
  PF(350, 55, 420, 55) + T(405, 48, 'x') + P(385, 55) + L(385, 55, 385, 110) + L(385, 110, 70, 110) + PF(70, 110, 70, 64) +
  PF(310, 8, 310, 35) + T(320, 22, 'z'));

// A3: Mitkopplung
const svgMit = svgRahmen('0 0 360 140',
  PF(10, 45, 61, 45) + T(15, 38, 'W') + O(70, 45) + T(52, 40, '+') + PF(79, 45, 130, 45) + T(100, 38, 'E') +
  K(130, 25, 70, 40, 'G<tspan font-size="10" dy="3">V</tspan>') + PF(200, 45, 340, 45) + T(320, 38, 'X') + P(270, 45) +
  L(270, 45, 270, 105) + PF(270, 105, 200, 105) + K(130, 85, 70, 40, 'G<tspan font-size="10" dy="3">R</tspan>') + L(130, 105, 70, 105) + PF(70, 105, 70, 54));

// A4: Sprung, Dirac, Rampe
const svgTest = svgRahmen('0 0 560 150',
  // Sprung
  L(30, 120, 30, 20) + L(20, 110, 170, 110) + T(172, 124, 't') + T(22, 16, 'σ(t)') +
  KU([[30, 40], [150, 40]]) + T(10, 44, '1') + KU([[10, 110], [30, 110]]) + L(30, 40, 30, 110) +
  // Dirac
  L(250, 120, 250, 20) + L(210, 110, 360, 110) + T(362, 124, 't') + T(240, 16, 'δ(t)') + PF(250, 110, 250, 30) + T(260, 50, 'Fläche 1') +
  // Rampe
  L(430, 120, 430, 20) + L(400, 110, 540, 110) + T(542, 124, 't') + T(420, 16, 'r(t)') + KU([[430, 110], [520, 30]]) + T(480, 90, 'Steigung 1'));

// A7: Sprungantwort PT2 K=2, T=5, d=0,6
const hPT2 = (t) => 2 * (1 - Math.exp(-0.12 * t) * (Math.cos(0.16 * t) + 0.75 * Math.sin(0.16 * t)));
const ptsPT2 = Array.from({ length: 61 }, (_, i) => [40 + i * 4.4, 140 - hPT2(i * 1) * 50]);
const svgPT2 = svgRahmen('0 0 340 170',
  L(40, 150, 40, 15) + L(30, 140, 320, 140) + T(322, 154, 't') + T(46, 14, 'h(t)') +
  L(40, 40, 310, 40, 'stroke-dasharray="4 3" stroke-width="1"') + T(12, 44, '2') + T(250, 33, 'Endwert K = 2') + KU(ptsPT2));

// A12: Kaskade (Aufgabenbild)
const svgKaskade = svgRahmen('0 0 650 170',
  PF(5, 60, 51, 60) + T(8, 52, 'W(s)') + O(60, 60) + T(46, 85, '−') + PF(69, 60, 110, 60) + K(110, 40, 50, 40, 'R₁') +
  PF(160, 60, 211, 60) + O(220, 60) + T(206, 85, '−') + PF(229, 60, 270, 60) + K(270, 40, 50, 40, 'R₂') +
  PF(320, 60, 360, 60) + K(360, 40, 50, 40, 'G₂') + L(410, 60, 440, 60) + P(440, 60) + T(430, 52, 'X<tspan font-size="9" dy="3">H</tspan>') +
  PF(440, 60, 470, 60) + K(470, 40, 50, 40, 'G₁') + L(520, 60, 560, 60) + P(560, 60) + PF(560, 60, 640, 60) + T(610, 52, 'X(s)') +
  L(440, 60, 440, 110) + L(440, 110, 220, 110) + PF(220, 110, 220, 69) + L(560, 60, 560, 150) + L(560, 150, 60, 150) + PF(60, 150, 60, 69));

// A13: RC-Tiefpass
const svgRC = svgRahmen('0 0 300 170',
  `<circle cx="30" cy="30" r="3" fill="none" stroke="currentColor"/><circle cx="270" cy="30" r="3" fill="none" stroke="currentColor"/>` +
  `<circle cx="30" cy="140" r="3" fill="none" stroke="currentColor"/><circle cx="270" cy="140" r="3" fill="none" stroke="currentColor"/>` +
  L(33, 30, 80, 30) + K(80, 20, 60, 20, '') + T(110, 14, 'R', 'middle') + L(140, 30, 267, 30) + P(200, 30) + L(200, 30, 200, 75) +
  L(185, 75, 215, 75) + L(185, 85, 215, 85) + L(200, 85, 200, 140) + T(222, 84, 'C') + L(33, 140, 267, 140) + P(200, 140) +
  PF(30, 50, 30, 120) + T(12, 90, 'uₑ') + PF(270, 50, 270, 120) + T(278, 90, 'uₐ'));

export const ANTWORTEN = [
  // ===================== Teil 1: Theorie =====================
  {
    id: 'uk1-a1', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A1',
    titel: 'Steuerung (open loop)',
    quellen: 'Übungsklausur 1 (Mika) · A1', punkte: 3,
    stichworte: 'steuerung offener wirkungsablauf open loop control feedforward signalflussgraph',
    frage: 'Was versteht man unter einer Steuerung? Zeichnen Sie einen Signalflussgraphen und erläutern Sie. Nennen Sie ein technisches Beispiel und den englischen Fachbegriff.',
    antwort: [
      { t: 'p', text: 'Steuerung = offener Wirkungsablauf: Die Führungsgröße w wirkt über die Steuerung als Stellgröße y auf die Strecke. Die Regelgröße x wird nicht zurückgeführt, Störungen z werden deshalb nicht ausgeglichen.' },
      { t: 'svg', svg: svgSteuerung, unterschrift: 'Signalflussgraph der Steuerung' },
      { t: 'p', text: 'Beispiel: Wasserhahn, Toaster mit Zeitschaltung. Englisch: open loop control (feedforward control).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/steuerung', text: 'Karte Steuerung' },
    ],
    geprueft: 'Mikas Lösung gegen PDF gelesen, inhaltlich korrekt ✓ (Wissensfrage, nichts zu rechnen)',
  },
  {
    id: 'uk1-a2', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A2',
    titel: 'Regelung (closed loop)',
    quellen: 'Übungsklausur 1 (Mika) · A2', punkte: 3,
    stichworte: 'regelung geschlossener wirkungskreis closed loop feedback control signalflussgraph regelkreis',
    frage: 'Was versteht man unter einer Regelung? Zeichnen Sie einen Signalflussgraphen und erläutern Sie. Nennen Sie ein technisches Beispiel und den englischen Fachbegriff.',
    antwort: [
      { t: 'p', text: 'Regelung = geschlossener Wirkungskreis: Die Regelgröße x wird gemessen und zurückgeführt. Soll-Ist-Vergleich e = w − x, der Regler bildet daraus die Stellgröße y, Störungen z werden ausgeregelt.' },
      { t: 'svg', svg: svgRegelung, unterschrift: 'Signalflussgraph der Regelung' },
      { t: 'p', text: 'Beispiel: Heizungsthermostat, Tempomat. Englisch: closed loop control (feedback control).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte Regelung' },
    ],
    geprueft: 'Mikas Lösung gegen PDF gelesen, inhaltlich korrekt ✓ (Wissensfrage)',
  },
  {
    id: 'uk1-a3', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A3',
    titel: 'Mitkopplung herleiten',
    quellen: 'Übungsklausur 1 (Mika) · A3', punkte: 4,
    stichworte: 'mitkopplung herleitung gegenkopplung vorzeichen kritisch rückkopplung pfeifen',
    frage: 'Leiten Sie die Formel der Mitkopplung her. Verwenden Sie im Vorwärtszweig G_V(s) und im Rückwärtszweig G_R(s). Zeichnen Sie zunächst die Struktur. Für welchen Wert des Produkts G_V·G_R wird die Mitkopplung kritisch? Nennen Sie ein Alltagsbeispiel für eine Mitkopplung.',
    antwort: [
      { t: 'svg', svg: svgMit, unterschrift: 'Struktur Mitkopplung (Rückführung mit +)' },
      { t: 'formel', text: 'E = W + G_R·X        X = G_V·E\nX = G_V·W + G_V·G_R·X\nX·(1 − G_V·G_R) = G_V·W' },
      { t: 'formel', text: 'G = X/W = G_V / (1 − G_V·G_R)' },
      { t: 'p', text: 'Kritisch bei G_V·G_R = 1: Der Nenner wird 0, die Verstärkung unendlich, das System schaukelt sich auf (instabil).' },
      { t: 'p', text: 'Alltagsbeispiel: Rückkopplungspfeifen zwischen Mikrofon und Lautsprecher.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/gegenkopplung-herleitung', text: 'Karte Gegenkopplung herleiten (Mitkopplung = Vorzeichenwechsel)' },
      { t: 'hinweis', text: 'Rechnung nachvollzogen und mit dem Signalfluss-Rechner (Bausteine, Mitkopplung) bestätigt: G = G_V/(1 − G_V·G_R).' },
    ],
    geprueft: 'Herleitung von Hand nachvollzogen ✓; App-Rechner signalfluss (Baustein „mit“) im Test',
  },
  {
    id: 'uk1-a4', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A4',
    titel: 'Sprung, Dirac, Rampe',
    quellen: 'Übungsklausur 1 (Mika) · A4', punkte: 5,
    stichworte: 'sprungfunktion dirac impuls rampe laplace ableitung zusammenhang',
    frage: 'Geben Sie die Definitionen der Sprungfunktion σ(t), des Dirac-Impulses δ(t) und der Rampenfunktion r(t) an und skizzieren Sie alle drei. Geben Sie jeweils die Laplace-Transformierte an. Wie hängen die drei Funktionen über Ableitungen zusammen?',
    antwort: [
      { t: 'formel', text: 'σ(t) = 1 für t ≥ 0, 0 für t < 0        σ(t) ○—● 1/s' },
      { t: 'formel', text: 'δ(t) = ∞ für t = 0, 0 sonst, ∫δ(t)dt = 1        δ(t) ○—● 1' },
      { t: 'formel', text: 'r(t) = t·σ(t)        r(t) ○—● 1/s²' },
      { t: 'svg', svg: svgTest, unterschrift: 'Sprung, Dirac-Impuls (Fläche 1), Rampe (Steigung 1)' },
      { t: 'formel', text: 'δ(t) = dσ/dt        σ(t) = dr/dt        (umgekehrt: Integrieren)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sprung-dirac', text: 'Karte Sprung und Dirac' },
      { t: 'hinweis', text: 'Die Karte behandelt Sprung und Dirac; die Rampe (r(t) = t·σ(t) ○—● 1/s²) steht nur hier. Im Zusammenhang gilt: jede Stufe weiter links ist die Ableitung der rechten.' },
    ],
    geprueft: 'Mikas Lösung gegen PDF gelesen, Korrespondenzen 1/s, 1, 1/s² korrekt ✓',
  },
  {
    id: 'uk1-a5', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A5',
    titel: 'Laplace-Regeln, Anfangs-/Endwertsatz',
    quellen: 'Übungsklausur 1 (Mika) · A5', punkte: 5,
    stichworte: 'laplace rechenregeln linearität differentiation integration verschiebung anfangswertsatz endwertsatz sprungantwort',
    frage: [
      { t: 'p', text: 'Nennen Sie vier Rechenregeln der Laplace-Transformation. Geben Sie zusätzlich den Anfangs- und den Endwertsatz an. Bestimmen Sie mit beiden Sätzen den Anfangswert h(0⁺) und den Endwert h(∞) der Sprungantwort von' },
      { t: 'formel', text: 'G(s) = 4 / (1 + 2s)' },
      { t: 'p', text: 'Unter welcher Voraussetzung darf der Endwertsatz angewendet werden?' },
    ],
    antwort: [
      { t: 'liste', items: [
        'Linearität: ℒ{a·f₁ + b·f₂} = a·F₁ + b·F₂',
        'Differentiation: ℒ{ḟ} = s·F(s) − f(0)',
        'Integration: ℒ{∫₀ᵗ f dτ} = F(s)/s',
        'Verschiebung: ℒ{f(t − T_t)} = e^(−s·T_t)·F(s)',
      ] },
      { t: 'formel', text: 'Anfangswertsatz: f(0⁺) = lim(s→∞) s·F(s)\nEndwertsatz:     f(∞)  = lim(s→0) s·F(s)' },
      { t: 'formel', text: 'Sprungantwort: H(s) = G(s)·1/s = 4 / (s·(1 + 2s))\nh(0⁺) = lim(s→∞) s·H(s) = lim(s→∞) 4/(1 + 2s) = 0\nh(∞)  = lim(s→0)  s·H(s) = lim(s→0)  4/(1 + 2s) = 4' },
      { t: 'p', text: 'Voraussetzung: Der Endwert muss existieren, d. h. alle Pole von s·F(s) liegen links der imaginären Achse (System stabil).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/laplace-rechenregeln', text: 'Karte Laplace-Rechenregeln' },
      { t: 'link', ziel: 'a/stationaere-genauigkeit', text: 'Karte Stationäre Genauigkeit (Endwertsatz)' },
      { t: 'hinweis', text: 'Zur Kontrolle: Rechner „PBZ & Sprungantwort“, Modus Sprungantwort, G(s) = 4/(1+2s) liefert h(t) = 4(1 − e^(−t/2)): h(0) = 0, h(∞) = 4.' },
    ],
    geprueft: 'h(0⁺) = 0, h(∞) = 4 von Hand und mit App-Rechner pbz (Sprungantwort) ✓',
  },
  {
    id: 'uk1-a6', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A6',
    titel: 'Inverse Laplace-Transformation',
    quellen: 'Übungsklausur 1 (Mika) · A6', punkte: 6,
    stichworte: 'inverse laplace rücktransformation cos sin korrespondenz',
    frage: [
      { t: 'p', text: 'Bestimmen Sie die inverse Laplace-Transformierte f(t) = ℒ⁻¹{F(s)} von' },
      { t: 'formel', text: 'F(s) = 3s/(s² + 16) + 8/(s² + 16)' },
      { t: 'p', text: 'mithilfe der Korrespondenzen cos(ωt) ○—● s/(s² + ω²) und sin(ωt) ○—● ω/(s² + ω²).' },
    ],
    antwort: [
      { t: 'formel', text: 'ω² = 16 ⇒ ω = 4' },
      { t: 'formel', text: '3·s/(s² + 16) ●—○ 3·cos(4t)' },
      { t: 'formel', text: '8/(s² + 16) = 2·4/(s² + 16) ●—○ 2·sin(4t)' },
      { t: 'formel', text: 'f(t) = 3·cos(4t) + 2·sin(4t)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Oben „Inverse Laplace“ antippen, F(s) eintippen: 3s/(s^2+16)+8/(s^2+16). Ergebnis: f(t) = 3cos(4t) + 2sin(4t).' },
    ],
    geprueft: 'App-Rechner pbz (Inverse Laplace) ✓; Gegenprobe: ℒ{3cos4t + 2sin4t} = (3s + 8)/(s² + 16) von Hand ✓',
  },
  {
    id: 'uk1-a7', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A7',
    titel: 'PT2-Glied: K, T, d, Pole, Sprungantwort',
    quellen: 'Übungsklausur 1 (Mika) · A7', punkte: 8,
    stichworte: 'pt2 dämpfung d zeitkonstante verstärkung pole sprungantwort überschwingen koeffizientenvergleich',
    frage: [
      { t: 'p', text: 'Gegeben ist das PT₂-Glied' },
      { t: 'formel', text: 'G(s) = 2 / (25s² + 6s + 1)' },
      { t: 'p', text: 'Bestimmen Sie durch Koeffizientenvergleich mit G(s) = K / (T²s² + 2dTs + 1) die Verstärkung K, die Zeitkonstante T und die Dämpfung d. Berechnen Sie die Pole. Skizzieren Sie die Sprungantwort qualitativ mit Endwert. Wie verhält sich die Sprungantwort für d > 1, d = 1, 0 < d < 1 und d = 0?' },
    ],
    antwort: [
      { t: 'formel', text: 'Koeffizientenvergleich:  K = 2\nT² = 25 ⇒ T = 5\n2dT = 6 ⇒ d = 6/(2·5) = 0,6' },
      { t: 'formel', text: 'Pole: 25s² + 6s + 1 = 0\ns = (−6 ± √(36 − 100)) / 50 = (−6 ± j8) / 50\ns₁,₂ = −0,12 ± j·0,16' },
      { t: 'p', text: 'Konjugiert komplex, Re < 0: stabil, gedämpft schwingend.' },
      { t: 'svg', svg: svgPT2, unterschrift: 'Sprungantwort: Endwert K = 2, Überschwingen, Start mit Steigung 0' },
      { t: 'liste', items: [
        'd > 1: aperiodisch (zwei reelle Pole)',
        'd = 1: aperiodischer Grenzfall (Doppelpol)',
        '0 < d < 1: gedämpfte Schwingung mit Überschwingen',
        'd = 0: Dauerschwingung (grenzstabil)',
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pt2', text: 'Rechner PT2 & Dämpfung d' },
      { t: 'hinweis', text: 'Modus Koeffizienten: b₀ = 2, a₂ = 25, a₁ = 6, a₀ = 1. Ergebnis K = 2, T = 5, d = 0,6, Pole −0,12 ± j·0,16, Kurve mit Endwert 2 (Überschwingen 9,48 %).' },
    ],
    geprueft: 'App-Rechner pt2 ✓; Gegenprobe Pole per Durand-Kerner in python3 (−0,12 ± 0,16j) ✓',
  },
  {
    id: 'uk1-a8', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A8',
    titel: 'Linearisierung von √(t³), Fehler',
    quellen: 'Übungsklausur 1 (Mika) · A8', punkte: 8,
    stichworte: 'linearisierung arbeitspunkt tangente linearisierungsfehler wurzel taylor',
    frage: [
      { t: 'p', text: 'Gegeben sei die nichtlineare Funktion' },
      { t: 'formel', text: 'f(t) = √(t³).' },
      { t: 'p', text: 'Linearisieren Sie die Funktion um den Arbeitspunkt t₀ = 4 mit f̃(t) = f(t₀) + ḟ(t₀)·Δt und Δt = t − t₀. Geben Sie die Formel für den Linearisierungsfehler an. Wie groß ist der Fehler im Arbeitspunkt und bei t = 9? Geben Sie den Fehler bei t = 9 auch relativ in Prozent an.' },
    ],
    antwort: [
      { t: 'formel', text: 'f(t) = √(t³) = t^(3/2)        f(4) = 4^(3/2) = 8\nḟ(t) = 3/2·t^(1/2)            ḟ(4) = 3/2·2 = 3' },
      { t: 'formel', text: 'f̃(t) = 8 + 3·(t − 4) = 3t − 4' },
      { t: 'formel', text: 'Fehler: Δf(t) = f(t) − f̃(t) = t^(3/2) − 3t + 4\nIm Arbeitspunkt: Δf(4) = 0\nBei t = 9: f(9) = 27, f̃(9) = 23 ⇒ Δf(9) = 27 − 23 = 4\nrelativ: 4/27 ≈ 14,8 %' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'linearisierung', text: 'Rechner Linearisierung' },
      { t: 'hinweis', text: 'f(t): sqrt(t^3), Arbeitspunkt t₀: 4, Stelle für Fehler: 9. Ergebnis f̃(t) = 3t − 4, Fehler bei 9: 4 (relativ 14,81 %).' },
    ],
    geprueft: 'App-Rechner linearisierung (mit Stelle 9) ✓; python3: f(9) = 27, f̃(9) = 23, 14,81 % ✓',
  },
  {
    id: 'uk1-a9', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A9',
    titel: 'Hurwitz-Kriterium, zwei Polynome',
    quellen: 'Übungsklausur 1 (Mika) · A9', punkte: 8,
    stichworte: 'hurwitz kriterium stabilität nennerpolynom determinante',
    frage: [
      { t: 'p', text: 'Wofür benötigt man das Hurwitz-Kriterium? Was muss für die Erfüllung des Kriteriums gegeben sein? Prüfen Sie mit dem Hurwitz-Kriterium die Stabilität der Systeme mit den Nennerpolynomen' },
      { t: 'formel', text: 'N_A(s) = 2s³ + 9s² + 13s + 6    und    N_B(s) = s³ + s² + 4s + 30.' },
    ],
    antwort: [
      { t: 'p', text: 'Zweck: Stabilitätsprüfung ohne die Pole zu berechnen. Bedingung: alle aᵢ > 0 und alle Hurwitz-Determinanten H₁ … Hₙ > 0.' },
      { t: 'formel', text: 'n = 3:  H₁ = a₂,  H₂ = a₂·a₁ − a₃·a₀,  H₃ = a₀·H₂' },
      { t: 'formel', text: 'N_A: H₁ = 9,  H₂ = 9·13 − 2·6 = 105,  H₃ = 6·105 = 630\nalle > 0 ⇒ stabil' },
      { t: 'formel', text: 'N_B: H₁ = 1,  H₂ = 1·4 − 1·30 = −26 < 0 ⇒ instabil' },
      { t: 'hinweis', text: 'Kontrolle (muss nicht hingeschrieben werden): N_B = (s + 3)(s² − 2s + 10), Pole 1 ± 3j, also rechts der imaginären Achse.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz-Kriterium' },
      { t: 'hinweis', text: 'Modus Polynom, N_A: 2s^3+9s^2+13s+6 → H = 9, 105, 630, stabil. N_B: s^3+s^2+4s+30 → H₂ = −26, instabil.' },
      { t: 'link', ziel: 'a/hurwitz-kriterium', text: 'Karte Hurwitz-Kriterium (Wofür, Voraussetzung)' },
    ],
    geprueft: 'App-Rechner hurwitz ✓; Gegenprobe Polstellen numerisch (N_A: −2, −1,5, −1; N_B: −3, 1 ± 3j) ✓',
  },
  {
    id: 'uk1-a10', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A10',
    titel: 'DGL → G(s), Nullstellen',
    quellen: 'Übungsklausur 1 (Mika) · A10', punkte: 10,
    stichworte: 'differentialgleichung laplace übertragungsfunktion nullstellen stabilität pole',
    frage: [
      { t: 'p', text: 'Gegeben sei folgende Differentialgleichung (DGL):' },
      { t: 'formel', text: "90·xₐ‴(t) + 73·xₐ″(t) + 16·xₐ′(t) + xₐ(t) = 11·xₑ″(t) + 45·xₑ′(t) + 4·xₑ(t)" },
      { t: 'p', text: 'Berechnen Sie die Laplace-Transformierte der DGL und bilden Sie die Übertragungsfunktion G(s) = Xₐ(s)/Xₑ(s) = Z(s)/N(s). Berechnen Sie die Nullstellen (Z(s) = 0). Wie müssten Sie weiter vorgehen, um die Stabilität des Systems zu prüfen? Was muss generell erfüllt sein, damit ein System stabil ist?' },
    ],
    antwort: [
      { t: 'formel', text: '(90s³ + 73s² + 16s + 1)·Xₐ(s) = (11s² + 45s + 4)·Xₑ(s)\nG(s) = (11s² + 45s + 4) / (90s³ + 73s² + 16s + 1)' },
      { t: 'formel', text: 'Z(s) = 0:  s² + 45/11·s + 4/11 = 0\ns = −45/22 ± √(2025/484 − 176/484) = −45/22 ± 43/22\ns₀₁ = −1/11,   s₀₂ = −4' },
      { t: 'p', text: 'Weiter: die Pole berechnen (N(s) = 0) oder das Hurwitz-Kriterium auf N(s) anwenden. Ein System ist stabil, wenn alle Pole Re < 0 haben (linke Halbebene). Die Nullstellen sind für die Stabilität egal.' },
      { t: 'hinweis', text: 'Kontrolle (muss nicht hingeschrieben werden): N(s) = (2s + 1)(5s + 1)(9s + 1), Pole −1/2, −1/5, −1/9, also stabil.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL → G(s)' },
      { t: 'hinweis', text: "Eingabe: 90x_a''' + 73x_a'' + 16x_a' + x_a = 11x_e'' + 45x_e' + 4x_e. Ergebnis: Z = 11s² + 45s + 4, N = 90s³ + 73s² + 16s + 1, Nullstellen −1/11 und −4." },
      { t: 'link', ziel: 'a/stabilitaet-bedingung', text: 'Karte Stabilität: Bedingung' },
    ],
    geprueft: 'App-Rechner dgl ✓; python3: Nullstellen −4, −0,0909; Pole −0,5, −0,2, −0,1111; (2s+1)(5s+1)(9s+1) ausmultipliziert ✓',
  },
  {
    id: 'uk1-a11', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A11',
    titel: 'Polstellen mit Polynomdivision',
    quellen: 'Übungsklausur 1 (Mika) · A11', punkte: 8,
    stichworte: 'polstellen polynomdivision bekannte polstelle pq stabilität vorzeichenwechsel',
    frage: [
      { t: 'p', text: 'Gegeben sei die Übertragungsfunktion' },
      { t: 'formel', text: 'G(s) = 3 / (12s³ + 44s² − 17s − 4).' },
      { t: 'p', text: 'Ermitteln Sie die Polstellen. Verwenden Sie die bekannte Polstelle s₁ = −4 und berechnen Sie die übrigen Pole mit einer Polynomdivision. Was können Sie über die Stabilität sagen? Hätten Sie das auch ohne Rechnung erkennen können?' },
    ],
    antwort: [
      { t: 'formel', text: '(12s³ + 44s² − 17s − 4) : (s + 4) = 12s² − 4s − 1\n−(12s³ + 48s²)\n        −4s² − 17s\n      −(−4s² − 16s)\n              −s − 4\n            −(−s − 4)\n                   0' },
      { t: 'formel', text: '12s² − 4s − 1 = 0  ⇒  s = (4 ± √(16 + 48)) / 24 = (4 ± 8) / 24\ns₁ = −4,   s₂ = −1/6,   s₃ = +1/2' },
      { t: 'p', text: 'Pol bei +1/2 liegt rechts der imaginären Achse: instabil.' },
      { t: 'p', text: 'Ohne Rechnung: Die Koeffizienten haben wechselnde Vorzeichen (−17, −4); die notwendige Bedingung „alle aᵢ > 0“ ist verletzt.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Polynom: 12s^3+44s^2-17s-4, bekannte Nullstelle/Polstelle: -4. Zeigt die Polynomdivision, Rest 12s² − 4s − 1 und die Pole −4, 1/2, −1/6 (nicht stabil).' },
    ],
    geprueft: 'App-Rechner polynom ✓; python3 (Durand-Kerner): −4, −1/6, 1/2; (s+4)(12s²−4s−1) ausmultipliziert ✓',
  },
  {
    id: 'uk1-a12', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A12',
    titel: 'Kaskadenregelung: G_W mit Hilfsgrößen',
    quellen: 'Übungsklausur 1 (Mika) · A12', punkte: 8,
    stichworte: 'kaskade kaskadenregelung signalflussbild hilfsgröße führungsübertragungsfunktion innerer kreis',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes Signalflussbild:' },
      { t: 'svg', svg: svgKaskade, unterschrift: 'W → ○ → R₁ → ○ → R₂ → G₂ → X_H → G₁ → X; innerer Kreis: X_H negativ zurück, äußerer Kreis: X negativ zurück' },
      { t: 'p', text: 'Berechnen Sie die Führungsübertragungsfunktion G_W(s) = X(s)/W(s). Führen Sie Hilfsgrößen ein, der Lösungsweg soll ersichtlich sein. Um welche Struktur handelt es sich? Nennen Sie zwei Vorteile dieser Struktur und die Reihenfolge, in der die Regler eingestellt werden.' },
    ],
    antwort: [
      { t: 'formel', text: 'Hilfsgrößen:\nE = W − X\nW_H = R₁·E\nX_H = R₂·G₂·(W_H − X_H)\nX = G₁·X_H' },
      { t: 'formel', text: 'Innerer Kreis: X_H = R₂G₂/(1 + R₂G₂)·W_H\nX = G₁·X_H = R₁R₂G₁G₂/(1 + R₂G₂)·(W − X)' },
      { t: 'formel', text: 'X·(1 + R₁R₂G₁G₂/(1 + R₂G₂)) = R₁R₂G₁G₂/(1 + R₂G₂)·W\nG_W = X/W = R₁R₂G₁G₂ / (1 + R₂G₂ + R₁R₂G₁G₂)' },
      { t: 'p', text: 'Struktur: Kaskadenregelung (innen Folgeregler R₂ für die Hilfsregelgröße X_H, außen Führungsregler R₁).' },
      { t: 'p', text: 'Vorteile: Störungen im inneren Kreis werden ausgeregelt, bevor sie X erreichen; die Hilfsgröße lässt sich begrenzen; bessere Dynamik. Einstellung von innen nach außen (erst R₂, dann R₁).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss' },
      { t: 'hinweis', text: 'Modus Hilfsgrößen, eine Gleichung pro Zeile: E = W - X / A = R1·E / H = R2G2·(A - H) / X = G1·H. Eingang: W, Ausgang: X. (A steht für W_H, H für X_H, weil die App Namen wie WH als Produkt W·H liest.) Ergebnis G = G₁G₂R₁R₂ / (1 + G₂R₂ + G₁G₂R₁R₂).' },
      { t: 'link', ziel: 'a/v07-kaskadenregler', text: 'Karte Kaskadenregler (Vorlesung)' },
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen) ✓; Gegenprobe: Auswertung der Gleichungen mit Zufallswerten (lineares Gleichungssystem) ✓',
  },
  {
    id: 'uk1-a13', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A13',
    titel: 'RC-Netzwerk (Tiefpass), PT1',
    quellen: 'Übungsklausur 1 (Mika) · A13', punkte: 6,
    stichworte: 'netzwerk rc pt1 widerstand kondensator dgl übertragungsfunktion zeitkonstante sprungantwort',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes elektrisches Netzwerk (iₐ = 0):' },
      { t: 'svg', svg: svgRC, unterschrift: 'R in Reihe, C parallel zum Ausgang uₐ' },
      { t: 'p', text: 'Stellen Sie die DGL auf und berechnen Sie die Übertragungsfunktion G(s) = Uₐ(s)/Uₑ(s). Um welches Übertragungsglied handelt es sich? Wie groß ist die Zeitkonstante für R = 10 kΩ und C = 100 µF, und welchen Wert hat uₐ nach t = T, wenn uₑ von 0 auf 10 V springt?' },
    ],
    antwort: [
      { t: 'formel', text: 'uₑ = R·i + uₐ,   i = C·u̇ₐ\n⇒ DGL: R·C·u̇ₐ + uₐ = uₑ' },
      { t: 'formel', text: 'Laplace: R·C·s·Uₐ + Uₐ = Uₑ\nG(s) = Uₐ/Uₑ = 1 / (1 + R·C·s)        ⇒ PT1-Glied' },
      { t: 'formel', text: 'T = R·C = 10⁴ Ω · 10⁻⁴ F = 1 s\nuₐ(T) = 10 V·(1 − e⁻¹) ≈ 6,32 V   (63 %)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'netzwerk', text: 'Rechner RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Längsglied Z₁: R, Querglied Z₂ (parallel zum Ausgang): C. Ergebnis G(s) = 1/(1 + sRC), PT1, T = RC. Zahlenwerte (T = 1 s, 6,32 V) von Hand: 10·(1 − e⁻¹).' },
    ],
    geprueft: 'App-Rechner netzwerk ✓; python3: 10·(1 − e⁻¹) = 6,3212 V ✓',
  },
  {
    id: 'uk1-a14', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A14',
    titel: 'P-Regler: Hurwitz, K_P,krit, Ziegler-Nichols PI',
    quellen: 'Übungsklausur 1 (Mika) · A14', punkte: 8,
    stichworte: 'hurwitz p-regler kritische verstärkung schwingungsdauer ziegler nichols pi regler stabilitätsgrenze',
    frage: [
      { t: 'p', text: 'Die Strecke G_S(s) = 2 / ((s + 1)(s + 2)(s + 3)) wird mit einem P-Regler R(s) = K_P in einem Standardregelkreis (Einheitsrückführung) geregelt.' },
      { t: 'liste', items: [
        'a) Bestimmen Sie mit dem Hurwitz-Kriterium den Bereich von K_P, für den der geschlossene Kreis stabil ist.',
        'b) Bestimmen Sie die kritische Verstärkung K_P,krit, die Pole an der Stabilitätsgrenze und die kritische Schwingungsdauer T_krit.',
        'c) Bestimmen Sie die Einstellwerte eines PI-Reglers nach Ziegler-Nichols (K_P = 0,45·K_P,krit, T_N = 0,85·T_krit).',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) Stabilitätsbereich' },
      { t: 'formel', text: 'G_W = 2K_P / (s³ + 6s² + 11s + 6 + 2K_P)\na₃ = 1, a₂ = 6, a₁ = 11, a₀ = 6 + 2K_P\nH₁ = 6 > 0\nH₂ = 6·11 − (6 + 2K_P) = 60 − 2K_P > 0 ⇒ K_P < 30\nH₃ = a₀·H₂ > 0 ⇒ K_P > −3\n⇒ −3 < K_P < 30' },
      { t: 'zwischen', text: 'b) Kritische Verstärkung' },
      { t: 'formel', text: 'K_P,krit = 30:  s³ + 6s² + 11s + 66 = (s + 6)(s² + 11)\nPole: −6 und ±j·√11\nT_krit = 2π/ω = 2π/√11 ≈ 1,89 s' },
      { t: 'zwischen', text: 'c) PI-Regler nach Ziegler-Nichols' },
      { t: 'formel', text: 'K_P = 0,45·30 = 13,5\nT_N = 0,85·1,89 ≈ 1,61 s' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz-Kriterium (a)' },
      { t: 'hinweis', text: 'Modus Regelkreis (P-Regler): Zähler 2, Nenner (s+1)(s+2)(s+3). Die App nennt den Reglerfaktor K_R statt K_P. Ergebnis: stabil für −3 < K_R < 30.' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen (b)' },
      { t: 'hinweis', text: 'Polynom s^3+6s^2+11s+66, bekannte Nullstelle -6 → Pole −6, ±j·3,3166. T_krit = 2π/√11 von Hand (die Frequenz ω = √11 ist der Imaginärteil).' },
      { t: 'link', ziel: 'pid', text: 'Rechner PID-Einstellregeln (c)' },
      { t: 'hinweis', text: 'Verfahren Ziegler-Nichols, Regler PI, K_kr = 30, T_kr = 1,8944 (Zahl, die App nimmt kein π). Ergebnis K_P = 13,5, T_n = 1,61.' },
    ],
    geprueft: 'App-Rechner hurwitz, polynom, pid ✓; python3: Re(Pole) wechselt bei K = −3 und 30 das Vorzeichen, 2π/√11 = 1,8945, 0,85·T = 1,6103 ✓',
  },
  {
    id: 'uk1-a15', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'A15',
    titel: 'Bleibende Regelabweichung P/PI, Endwertsatz',
    quellen: 'Übungsklausur 1 (Mika) · A15', punkte: 10,
    stichworte: 'bleibende regelabweichung endwertsatz p-regler pi-regler sprung rampe stationär genau stabilität',
    frage: [
      { t: 'p', text: 'Die Strecke G(s) = 4 / ((1 + 2s)(1 + 5s)) wird in einem Standardregelkreis (Einheitsrückführung, keine Störung) geregelt.' },
      { t: 'liste', items: [
        'a) P-Regler mit K_P = 2: Bestimmen Sie den offenen Kreis G₀(s) und mit dem Endwertsatz die bleibende Regelabweichung für einen Einheitssprung von w(t). Wie groß ist sie für eine Rampe?',
        'b) PI-Regler R(s) = K_P·(1 + T_N·s)/(T_N·s) mit K_P = 2, T_N = 5: Bestimmen Sie die bleibende Regelabweichung für Sprung und Rampe.',
        'c) Prüfen Sie für a) und b), ob der geschlossene Kreis stabil ist. Warum ist das für den Endwertsatz wichtig?',
        'd) Formulieren Sie die allgemeine Regel, wann ein Regelkreis stationär genau ist.',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) P-Regler' },
      { t: 'formel', text: 'G₀ = 2·4/((1 + 2s)(1 + 5s)) = 8 / ((1 + 2s)(1 + 5s))\nE = W/(1 + G₀)\nSprung: e∞ = lim(s→0) s·1/s·1/(1 + G₀) = 1/(1 + 8) = 1/9 ≈ 0,11\nRampe:  e∞ = lim(s→0) 1/(s·(1 + G₀)) → ∞' },
      { t: 'zwischen', text: 'b) PI-Regler' },
      { t: 'formel', text: 'G₀ = 2·(1 + 5s)/(5s) · 4/((1 + 2s)(1 + 5s)) = 8 / (5s·(1 + 2s))\nE = 5s(1 + 2s)/(5s(1 + 2s) + 8)·W\nSprung: e∞ = lim(s→0) 5s(1 + 2s)/(5s(1 + 2s) + 8) = 0\nRampe:  e∞ = lim(s→0) 5(1 + 2s)/(5s(1 + 2s) + 8) = 5/8 = 0,625' },
      { t: 'zwischen', text: 'c) Stabilität' },
      { t: 'formel', text: 'a) N₀ + Z₀ = (1 + 2s)(1 + 5s) + 8 = 10s² + 7s + 9\nb) N₀ + Z₀ = 5s(1 + 2s) + 8 = 10s² + 5s + 8\nGrad 2, alle Koeffizienten > 0 ⇒ beide stabil' },
      { t: 'p', text: 'Der Endwertsatz gilt nur, wenn der Endwert existiert, also bei stabilem geschlossenem Kreis.' },
      { t: 'zwischen', text: 'd) Allgemeine Regel' },
      { t: 'p', text: 'Im offenen Kreis muss ein Modell des Führungssignals enthalten sein: Ein Sprung braucht einen Integrator (1/s), eine Rampe zwei (1/s²).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'regelkreis', text: 'Rechner Regelkreis & Endwertsatz' },
      { t: 'hinweis', text: 'a) R: 2, G1: 4/((1+2s)(1+5s)), G2: 1 → Sprung 1/9, Rampe ∞, geschlossener Kreis stabil. b) R: 2(1+5s)/(5s) (sonst gleich) → Sprung 0, Rampe 5/8, stabil (Pole −0,25 ± 0,859j).' },
      { t: 'link', ziel: 'a/stationaere-genauigkeit', text: 'Karte Stationäre Genauigkeit' },
    ],
    geprueft: 'App-Rechner regelkreis ✓; python3: Pole 10s²+7s+9 und 10s²+5s+8, Euler-Simulation des Fehlers: Sprung 0,1111, Rampe 0,6250 ✓',
  },

  // ===================== Teil 2: Python =====================
  {
    id: 'uk1-p1', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'P1',
    titel: 'pip install, import numpy as np',
    quellen: 'Übungsklausur 1 (Mika) · P1', punkte: 2,
    stichworte: 'python pip install numpy import np paket installieren',
    frage: 'Wie wird in Python ein Paket installiert? Geben Sie den Befehl für das Paket „numpy“ an. Wie lautet die Zeile, mit der numpy unter dem Kürzel np importiert wird?',
    antwort: [
      { t: 'formel', text: 'In der Konsole:  pip install numpy\nImport:          import numpy as np' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/python-interpreter-pip', text: 'Karte Python: Interpreter und pip' },
    ],
    geprueft: 'Mikas Lösung gegen PDF gelesen ✓ (Wissensfrage)',
  },
  {
    id: 'uk1-p2', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'P2',
    titel: 'Ausgabe: for-Schleife mit range(1, len, 2)',
    quellen: 'Übungsklausur 1 (Mika) · P2', punkte: 3,
    stichworte: 'python ausgabe for range schleife liste summe print',
    frage: [
      { t: 'p', text: 'Notieren Sie die Ausgabe des folgenden Programms, so wie sie in der Konsole erscheint.' },
      { t: 'formel', text: 'werte = [3, 8, 1, 9, 4, 7]\nsumme = 0\nfor i in range(1, len(werte), 2):\n    summe = summe + werte[i]\n    print(i, werte[i])\nprint("Summe:", summe)' },
    ],
    antwort: [
      { t: 'p', text: 'range(1, 6, 2) liefert i = 1, 3, 5, also die Werte werte[1] = 8, werte[3] = 9, werte[5] = 7.' },
      { t: 'formel', text: '1 8\n3 9\n5 7\nSumme: 24' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Rechner Python ausführen' },
      { t: 'hinweis', text: 'Das Programm genau so abtippen (Einrückung beachten), ausführen. Die Ausgabe muss obige vier Zeilen sein.' },
    ],
    geprueft: 'Mit python3 wirklich ausgeführt: Ausgabe identisch ✓',
  },
  {
    id: 'uk1-p3', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'P3',
    titel: 'Lückentext: Regelkreis mit control und matplotlib',
    quellen: 'Übungsklausur 1 (Mika) · P3', punkte: 5,
    stichworte: 'python lückentext control tf series feedback pole step plot show array',
    frage: [
      { t: 'p', text: 'Ergänzen Sie die fehlenden Stellen <01>–<10>.' },
      { t: 'formel', text: 'import numpy as np\nimport <01>\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\n\n# Strecke G(s) = 2/((2s+1)(5s+1)), P-Regler K_P = 4\nzaehler = np.<02>([2])\nnenner  = np.array([10, <03>, 1])\nG_s = <04>(zaehler, nenner)\nR_s = tf([4], [1])\n\n# Offener Kreis (Reihenschaltung) und geschlossener Kreis\nG_0 = <05>(R_s, G_s)\nG_W = <06>(G_0, 1)\n\n# Pole des geschlossenen Kreises\nprint(<07>(G_W))\n\n# Sprungantwort plotten\nh, t = step(G_W)\nplt.plot(<08>, <09>, label="Sprungantwort", color="red")\nplt.grid()\nplt.<10>()' },
    ],
    antwort: [
      { t: 'liste', items: [
        '<01> control',
        '<02> array',
        '<03> 7   [(2s + 1)(5s + 1) = 10s² + 7s + 1]',
        '<04> tf',
        '<05> series',
        '<06> feedback',
        '<07> pole',
        '<08> t',
        '<09> h',
        '<10> show',
      ] },
      { t: 'hinweis', text: 'step liefert (h, t): h = Antwort, t = Zeit. Geplottet wird x gegen y, also plt.plot(t, h).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-lueckentext', text: 'Rechner Lückentext Jupyter (Spickzettel „Welche Lücke?“)' },
      { t: 'hinweis', text: 'Im Lückentext-Trainer „UK1“ wählen: dieselben Lücken mit Lösung und Grund. Der Spickzettel dort hilft zusätzlich.' },
    ],
    geprueft: 'Polynom (2s+1)(5s+1) = 10s²+7s+1 von Hand und python3 ✓; Lückentext selbst nicht lauffähig geprüft (numpy/control hier nicht installiert), Bausteine gegen App-Spickzettel gelesen',
  },

  // ===================== Teil 3: SPS =====================
  {
    id: 'uk1-s1', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'S1',
    titel: 'Arbeitsweise der SPS, Zykluszeit',
    quellen: 'Übungsklausur 1 (Mika) · S1', punkte: 2,
    stichworte: 'sps zyklus pae paa zykluszeit arbeitsweise',
    frage: 'Erläutern Sie die Arbeitsweise einer Speicherprogrammierbaren Steuerung (SPS). Wie nennt man die Zeitspanne, die das SPS-Programm für einen Durchlauf benötigt?',
    antwort: [
      { t: 'p', text: 'Zyklische Arbeitsweise: Eingänge lesen (Prozessabbild der Eingänge, PAE) → Programm abarbeiten → Ausgänge schreiben (Prozessabbild der Ausgänge, PAA) → von vorn.' },
      { t: 'p', text: 'Die Dauer eines Durchlaufs heißt Zykluszeit.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-zyklus', text: 'Karte SPS-Zyklus' },
    ],
    geprueft: 'Mikas Lösung gegen PDF gelesen ✓ (Wissensfrage)',
  },
  {
    id: 'uk1-s2', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'S2',
    titel: 'Wahrheitstabelle Y = (A ∧ ¬B) ∨ C',
    quellen: 'Übungsklausur 1 (Mika) · S2', punkte: 2,
    stichworte: 'sps wahrheitstabelle und oder negation fup gatter logik',
    frage: 'Stellen Sie die Wahrheitstabelle für Y = (A ∧ B̄) ∨ C auf. Beschreiben Sie, aus welchen Gattern das zugehörige FUP-Netzwerk besteht.',
    antwort: [
      { t: 'tabelle', kopf: ['A', 'B', 'C', 'Y'], zeilen: [
        ['0', '0', '0', '0'], ['0', '0', '1', '1'], ['0', '1', '0', '0'], ['0', '1', '1', '1'],
        ['1', '0', '0', '1'], ['1', '0', '1', '1'], ['1', '1', '0', '0'], ['1', '1', '1', '1'],
      ] },
      { t: 'p', text: 'FUP: UND-Gatter mit A und negiertem Eingang B (Kreis am Eingang), dessen Ausgang zusammen mit C in ein ODER-Gatter geht. Ausgang des ODER-Gatters ist Y.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-logik', text: 'Rechner Wahrheitstabelle → Logik' },
      { t: 'hinweis', text: 'Modus Formel: (A & !B) | C, Ausgang Y. Zeigt Wahrheitstabelle und FUP; Ergebnis Y = C + A·¬B.' },
    ],
    geprueft: 'App-Rechner sps-logik (Formel) ✓; Tabelle in python3 durchgerechnet ✓',
  },
  {
    id: 'uk1-s3', bereich: 'uebungsklausur', klausur: 'UK1', nr: 'S3',
    titel: 'Bitfolge 1110.0110: UINT, INT, BCD, Hex',
    quellen: 'Übungsklausur 1 (Mika) · S3', punkte: 6,
    stichworte: 'sps bitfolge uint int zweierkomplement bcd pseudotetrade hex hexadezimal',
    frage: 'Gegeben ist die Bitfolge 1110.0110. Rechnen Sie sie in das Dezimalsystem um und interpretieren Sie sie als 1) UINT 8 bit, 2) INT 8 bit (Zweierkomplement), 3) BCD-Zahl 8 bit, 4) Hexadezimalzahl. Was fällt bei 3) auf? Rechnen Sie bei 3) alternativ mit 0101.1001.',
    antwort: [
      { t: 'formel', text: '1) UINT: 128 + 64 + 32 + 4 + 2 = 230\n2) INT:  −128 + 64 + 32 + 4 + 2 = −26   (= 230 − 256)\n3) BCD:  1110 = 14 > 9 ⇒ Pseudotetrade, keine gültige BCD-Zahl\n4) Hex:  1110 = E, 0110 = 6 ⇒ E6₁₆' },
      { t: 'formel', text: 'Alternative 0101.1001:  BCD  5 | 9 = 59\n(zum Vergleich UINT = 89, Hex 59₁₆)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-zahlen', text: 'Rechner Zahlenformate' },
      { t: 'hinweis', text: 'Bits: 1110.0110 eintippen → UINT 230, Hex 0xE6, INT −26, BCD ungültig (Pseudotetrade E). Dann 0101.1001 → BCD 59.' },
    ],
    geprueft: 'App-Rechner sps-zahlen ✓; python3: 0b11100110 = 230, −26, 0xE6 ✓',
  },
];
