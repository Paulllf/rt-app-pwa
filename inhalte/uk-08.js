// Übungsklausur 08: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Quelle: Übungsklausur 8 (Mika), Lösungen nachgerechnet (App-Rechner + numpy), siehe tests/uk-08.test.mjs.

// ---------- kleine Zeichenhilfen (nur currentColor, kein Skript) ----------
const n1 = (x) => (Math.round(x * 10) / 10).toString();
const txt = (x, y, s, anker = 'start', gr = 11) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${gr}" text-anchor="${anker}" fill="currentColor">${s}</text>`;
const lin = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="currentColor" ${/stroke-width/.test(extra) ? '' : 'stroke-width="1.5"'} ${extra}/>`;
const gestr = (x1, y1, x2, y2) => lin(x1, y1, x2, y2, 'stroke-dasharray="4 3" stroke-width="1"');
const pfeil = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
  const px = -Math.sin(a) * 3, py = Math.cos(a) * 3;
  return lin(x1, y1, bx, by) +
    `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx + px)},${n1(by + py)} ${n1(bx - px)},${n1(by - py)}" fill="currentColor"/>`;
};
const kasten = (x, y, b, h, s) =>
  `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
  txt(x + b / 2, y + h / 2 + 4, s, 'middle', 14);
const kreis = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
const punkt = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor"/>`;
const kurve = (pts, extra = '') => `<polyline points="${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2" ${extra}/>`;
const kreuz = (x, y) => lin(x - 4, y - 4, x + 4, y + 4) + lin(x - 4, y + 4, x + 4, y - 4);
const verlauf = (f, t0, t1, ox, oy, sx, sy, schritte = 80, extra = '') => {
  const p = [];
  for (let i = 0; i <= schritte; i++) { const t = t0 + (t1 - t0) * i / schritte; p.push([ox + t * sx, oy - f(t) * sy]); }
  return kurve(p, extra);
};
const SVG = (breite, hoehe, inhalt) => `<svg viewBox="0 0 ${breite} ${hoehe}" xmlns="http://www.w3.org/2000/svg">${inhalt}</svg>`;

// A2: Sprungantwort eines Regelkreises (PT2, d = 0,3) mit Gütekriterien
const D2 = 0.3, W2 = 1, SIG = D2 * W2, WD = W2 * Math.sqrt(1 - D2 * D2);
const h2 = (t) => 1 - Math.exp(-SIG * t) * (Math.cos(WD * t) + SIG / WD * Math.sin(WD * t));
const GX = (t) => 40 + t * 17, GY = (v) => 140 - v * 70;
const TPK = Math.PI / WD, TAN = 1.96;
const SVG_GUETE = SVG(300, 170,
  pfeil(40, 140, 285, 140) + pfeil(40, 140, 40, 10) + txt(283, 154, 't') + txt(46, 16, 'x(t)') +
  `<rect x="40" y="${n1(GY(1.05))}" width="240" height="${n1(GY(0.95) - GY(1.05))}" fill="currentColor" fill-opacity="0.12"/>` +
  gestr(40, GY(1), 280, GY(1)) + txt(36, GY(1) + 4, '1', 'end') +
  txt(282, GY(1.05) - 3, 'Toleranzband ±5 %', 'end', 10) +
  verlauf(h2, 0, 14, 40, 140, 17, 70) +
  gestr(GX(TAN), 140, GX(TAN), GY(1)) + txt(GX(TAN), 154, 'T_an', 'middle') +
  gestr(GX(10.5), GY(1), GX(10.5), 140) + txt(GX(10.5), 154, 'T_aus', 'middle') +
  gestr(GX(TPK), GY(h2(TPK)), GX(TPK) + 24, GY(h2(TPK))) +
  pfeil(GX(TPK) + 20, GY(1), GX(TPK) + 20, GY(h2(TPK)) + 1) + txt(GX(TPK) + 26, (GY(1) + GY(h2(TPK))) / 2 + 4, 'x_ü', 'start'));

// A4: Rechteckimpuls und Antwort des PT1
const SVG_RECHTECK = SVG(300, 190,
  pfeil(40, 70, 285, 70) + pfeil(40, 70, 40, 8) + txt(283, 84, 't') + txt(46, 14, 'u(t)') +
  kurve([[40, 70], [40, 20], [100, 20], [100, 70], [280, 70]]) + txt(36, 24, '5', 'end') + txt(100, 84, '2', 'middle') +
  pfeil(40, 165, 285, 165) + pfeil(40, 165, 40, 95) + txt(283, 179, 't') + txt(46, 103, 'y(t)') +
  verlauf((t) => 5 * (1 - Math.exp(-t)) / 5 * 3, 0, 2, 40, 165, 30, 14, 40) +
  verlauf((t) => 5 * (Math.exp(-(t - 2)) - Math.exp(-t)) / 5 * 3, 2, 8, 40, 165, 30, 14, 60) +
  gestr(100, 165, 100, 165 - 3 * 0.8647 * 14) + txt(100, 179, '2', 'middle') + txt(105, 165 - 3 * 0.8647 * 14 - 4, 'y(2) = 5·(1 − e⁻²) ≈ 4,32', 'start', 10));

// A7: Sprungantworten G1 (aperiodisch) und G2 (schwingend)
const h71 = (t) => 1 - 3 * Math.exp(-t / 3) + 2 * Math.exp(-t / 2);
const S7 = Math.sqrt(5) / 6;
const h72 = (t) => 1 - Math.exp(-t / 6) * (Math.cos(S7 * t) + (1 / 6) / S7 * Math.sin(S7 * t));
const SVG_PT2 = SVG(300, 165,
  pfeil(40, 140, 285, 140) + pfeil(40, 140, 40, 8) + txt(283, 154, 't [s]') + txt(46, 14, 'h(t)') +
  gestr(40, 40, 280, 40) + txt(36, 44, '1', 'end') +
  verlauf(h71, 0, 30, 40, 140, 7.5, 100) + verlauf(h72, 0, 30, 40, 140, 7.5, 100, 120, 'stroke-dasharray="6 3"') +
  txt(100, 100, 'G₁: d = 1,02 aperiodisch (durchgezogen)', 'start', 10) + txt(100, 114, 'G₂: d = 0,41 schwingend (gestrichelt)', 'start', 10) +
  txt(135, 26, 'G₂ überschwingt ≈ 25 %', 'start', 10));

// A9: Wurzelortskurve s² + 4s + K
const SVG_WOK = SVG(300, 190,
  pfeil(20, 95, 285, 95) + pfeil(200, 185, 200, 8) + txt(283, 109, 'Re') + txt(206, 14, 'Im') +
  kreuz(200, 95) + kreuz(80, 95) + txt(200, 112, '0', 'middle') + txt(80, 112, '−4', 'middle') + txt(140, 112, '−2', 'middle') +
  lin(80, 95, 140, 95, 'stroke-width="3"') + lin(200, 95, 140, 95, 'stroke-width="3"') +
  lin(140, 95, 140, 12, 'stroke-width="3"') + lin(140, 95, 140, 180, 'stroke-width="3"') +
  punkt(140, 95) + txt(146, 72, 'K = 4: −2 doppelt', 'start', 9) + lin(142, 93, 160, 76, 'stroke-width="0.8"') +
  punkt(140, 50) + txt(134, 53, 'K = 13: −2 + 3j', 'end', 9) + punkt(140, 140) + txt(134, 143, 'K = 13: −2 − 3j', 'end', 9) +
  punkt(170, 95) + txt(170, 86, '−1', 'middle', 9) + punkt(110, 95) + txt(110, 86, '−3 (K = 3)', 'middle', 9) +
  pfeil(122, 101, 102, 101) + pfeil(182, 101, 162, 101));

// A12: Störgrößenaufschaltung (Bild der Aufgabe)
const SVG_A12 = SVG(360, 170,
  txt(8, 118, 'W', 'start', 13) + pfeil(20, 112, 45, 112) + kreis(54, 112) + txt(46, 133, '−', 'middle', 12) +
  pfeil(63, 112, 92, 112) + txt(76, 104, 'E', 'middle', 11) + kasten(92, 98, 36, 28, 'R') +
  pfeil(128, 112, 168, 112) + kreis(177, 112) + txt(170, 100, '−', 'middle', 12) + txt(148, 104, 'U', 'middle', 11) +
  pfeil(186, 112, 215, 112) + kasten(215, 98, 36, 28, 'G') + pfeil(251, 112, 286, 112) + kreis(295, 112) + txt(305, 101, '+', 'middle', 12) +
  pfeil(304, 112, 345, 112) + txt(345, 104, 'X', 'end', 13) + punkt(325, 112) +
  lin(325, 112, 325, 152) + lin(325, 152, 54, 152) + pfeil(54, 152, 54, 122) +
  txt(180, 12, 'Z', 'middle', 13) + lin(180, 18, 180, 32) + punkt(180, 32) + lin(180, 32, 110, 32) + lin(180, 32, 295, 32) +
  pfeil(110, 32, 110, 48) + kasten(92, 48, 36, 28, 'A') + lin(110, 76, 110, 90) + lin(110, 90, 177, 90) + pfeil(177, 90, 177, 103) +
  pfeil(295, 32, 295, 48) + kasten(277, 48, 36, 28, 'G<tspan dy="3" font-size="9">d</tspan>') + pfeil(295, 76, 295, 103));

// A13: R1 in Reihe, R2 und L parallel zum Ausgang
const SVG_A13 = SVG(300, 140,
  `<circle cx="20" cy="30" r="3" fill="none" stroke="currentColor"/><circle cx="20" cy="120" r="3" fill="none" stroke="currentColor"/>` +
  `<circle cx="280" cy="30" r="3" fill="none" stroke="currentColor"/><circle cx="280" cy="120" r="3" fill="none" stroke="currentColor"/>` +
  lin(23, 30, 60, 30) + kasten(60, 20, 50, 20, '') + txt(85, 15, 'R₁', 'middle', 12) + lin(110, 30, 277, 30) +
  lin(150, 30, 150, 55) + kasten(140, 55, 20, 36, '') + txt(168, 76, 'R₂', 'start', 12) + lin(150, 91, 150, 120) +
  lin(220, 30, 220, 55) + `<rect x="212" y="55" width="16" height="36" fill="currentColor"/>` + txt(236, 76, 'L', 'start', 12) + lin(220, 91, 220, 120) +
  lin(23, 120, 277, 120) + punkt(150, 30) + punkt(220, 30) + punkt(150, 120) + punkt(220, 120) +
  txt(6, 80, 'uₑ', 'start', 12) + txt(284, 80, 'uₐ', 'start', 12));

export const ANTWORTEN = [
  {
    id: 'uk8-a1',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A1',
    titel: 'Vor- und Nachteile der Steuerung',
    quellen: 'Übungsklausur 8 (Mika) · A1',
    punkte: 3,
    stichworte: 'steuerung vorteile nachteile open loop control feedforward regelung stör störung modellfehler',
    frage: [
      { t: 'p', text: 'Nennen Sie je zwei Vor- und Nachteile einer Steuerung gegenüber einer Regelung und den englischen Begriff.' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Vorteile der Steuerung' },
      { t: 'liste', items: [
        'einfach und billig, kein Sensor für x (Regelgröße) nötig',
        'kann an einer stabilen Strecke nicht instabil werden (keine Rückführung)',
        'reagiert sofort, es muss keine Abweichung abgewartet werden',
      ] },
      { t: 'zwischen', text: 'Nachteile der Steuerung' },
      { t: 'liste', items: [
        'Störungen z(t) und Modellfehler werden nicht ausgeglichen (offener Wirkungsfluss)',
        'Die Strecke muss genau bekannt sein (Steuerung = Umkehrung der Strecke, y = S⁻¹(w))',
      ] },
      { t: 'p', text: 'Englisch: open loop control, auch feedforward control.' },
      { t: 'hinweis', text: 'Nicht vertauschen: Regelung = closed loop control / feedback control.' },
      { t: 'link', ziel: 'a/steuerung', text: 'Karte: Steuerung (feedforward / open loop control)' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte: Regelung (feedback / closed loop control)' },
    ],
    geprueft: 'Wissensfrage, gegen Karten „Steuerung“ und „Regelung“ abgeglichen ✓',
  },
  {
    id: 'uk8-a2',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A2',
    titel: 'Gütekriterien der Führungssprungantwort',
    quellen: 'Übungsklausur 8 (Mika) · A2',
    punkte: 3,
    stichworte: 'anregelzeit ausregelzeit überschwingweite toleranzband sprungantwort regelkreis gütekriterien bleibende regelabweichung',
    frage: [
      { t: 'p', text: 'Skizzieren Sie die Sprungantwort eines Regelkreises und kennzeichnen Sie Anregelzeit, Ausregelzeit, Überschwingweite und Toleranzband.' },
    ],
    antwort: [
      { t: 'svg', svg: SVG_GUETE, unterschrift: 'Führungssprungantwort x(t) mit Toleranzband ±5 % um den Endwert 1' },
      { t: 'liste', items: [
        'Anregelzeit T_an: Zeit, bis x zum ersten Mal den Sollwert (Endwert) erreicht',
        'Ausregelzeit T_aus: Zeit, bis x endgültig im Toleranzband (z. B. ±5 %) bleibt',
        'Überschwingweite x_ü: größte Überschreitung des Endwerts',
        'Dazu: bleibende Regelabweichung e∞ (Abstand des Endwerts vom Sollwert)',
      ] },
      { t: 'hinweis', text: 'Achsen beschriften (t, x(t)), den Sollwert 1 markieren und das Toleranzband als Streifen um 1 zeichnen.' },
      { t: 'link', ziel: 'a/kennwerte-sprungantwort', text: 'Karte: Kennwerte aus der Sprungantwort (T_U, T_G, K_S)' },
    ],
    geprueft: 'Wissensfrage; Skizze aus PT2 d = 0,3 gerechnet, Begriffe gegen Mikas Lösung ✓',
  },
  {
    id: 'uk8-a3',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A3',
    titel: 'Mitkopplung mit Zahlen',
    quellen: 'Übungsklausur 8 (Mika) · A3',
    punkte: 4,
    stichworte: 'mitkopplung rückkopplung pluszeichen stabil instabil pol signalfluss G_V G_R',
    frage: [
      { t: 'p', text: 'G_V = 2/(1 + s) wird mitgekoppelt (Pluszeichen) über G_R. Bestimmen Sie G für G_R = 0,25 und für G_R = 1. Ist das System jeweils stabil?' },
    ],
    antwort: [
      { t: 'formel', text: 'Mitkopplung:  G = G_V / (1 − G_V·G_R)\n  = 2/(1 + s) / (1 − 2/(1 + s)·G_R)\n  = 2 / (1 + s − 2·G_R)' },
      { t: 'zwischen', text: 'G_R = 0,25' },
      { t: 'formel', text: 'G = 2 / (1 + s − 0,5) = 2 / (s + 0,5)\nPol: s = −0,5 (Re < 0) → stabil' },
      { t: 'zwischen', text: 'G_R = 1' },
      { t: 'formel', text: 'G = 2 / (1 + s − 2) = 2 / (s − 1)\nPol: s = +1 (Re > 0) → instabil' },
      { t: 'hinweis', text: 'Falle: Bei Mitkopplung steht im Nenner 1 − G_V·G_R (Minus!), bei Gegenkopplung 1 + G_V·G_R.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Signalfluss-Rechner (Bausteine)' },
      { t: 'hinweis', text: 'Modus „Bausteine“: Mitkopplung wählen, vorwärts = G1, rückwärts = G2 (im Modus „Hilfsgrößen“ gehen auch GV und GR als Namen). Werte einsetzen: G1 = 2/(1+s), G2 = 0,25, danach G2 = 1. Ergebnis (2)/(s + 0,5) bzw. (2)/(s − 1). Stabilität: Pole selbst ablesen.' },
    ],
    geprueft: 'App-Rechner signalfluss (Bausteine, Mitkopplung mit Zahlenwerten) + numpy roots ✓',
  },
  {
    id: 'uk8-a4',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A4',
    titel: 'Rechteckimpuls mit Sprungfunktionen und PT1-Antwort',
    quellen: 'Übungsklausur 8 (Mika) · A4',
    punkte: 5,
    stichworte: 'rechteckimpuls sprungfunktion verschiebungssatz laplace pt1 antwort linearität sigma',
    frage: [
      { t: 'p', text: 'u(t) = 5 für 0 ≤ t < 2, sonst 0. Schreiben Sie u(t) mit Sprungfunktionen und bestimmen Sie U(s). Wie lautet die Antwort eines PT1-Glieds G = 1/(1 + s)?' },
    ],
    antwort: [
      { t: 'zwischen', text: 'u(t) mit Sprüngen' },
      { t: 'formel', text: 'u(t) = 5·σ(t) − 5·σ(t − 2)' },
      { t: 'zwischen', text: 'Laplace-Transformation (Linearität + Verschiebungssatz)' },
      { t: 'formel', text: 'σ(t) ○—● 1/s,   σ(t − T) ○—● e^(−Ts)·1/s\nU(s) = 5/s − 5/s·e^(−2s) = 5/s·(1 − e^(−2s))' },
      { t: 'zwischen', text: 'Antwort des PT1-Glieds G = 1/(1 + s)' },
      { t: 'p', text: 'Sprungantwort des PT1: h(t) = 1 − e^(−t). Linearität: Die Antwort auf 5σ(t) ist 5·h(t), auf −5σ(t − 2) ist −5·h(t − 2) (zeitverschoben).' },
      { t: 'formel', text: 'y(t) = 5·(1 − e^(−t)) − 5·(1 − e^(−(t−2)))·σ(t − 2)\n\nfür 0 ≤ t < 2:  y(t) = 5·(1 − e^(−t))   (Anstieg bis y(2) = 5·(1 − e⁻²) ≈ 4,32)\nfür t ≥ 2:      y(t) = 5·(e^(−(t−2)) − e^(−t)) = 5·(e² − 1)·e^(−t)   (exponentielles Abklingen gegen 0)' },
      { t: 'svg', svg: SVG_RECHTECK, unterschrift: 'oben u(t), unten y(t) des PT1-Glieds' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'PBZ & Sprungantwort (nur für h(t) des PT1)' },
      { t: 'hinweis', text: 'Modus „Inverse Laplace“, Y(s) = U(s)·G(s) eintippen: 5/(s(1+s)) - 5e^(-2s)/(s(1+s)) → y(t) = 5(1 − e^(−t)) − [5(1 − e^(−(t − 2)))]·σ(t − 2). Nur h(t): Modus „PBZ + h(t)“, g = 1/(1+s).' },
    ],
    geprueft: 'h(t) mit App-Rechner pbz; y(t) numerisch (numpy, Faltung) gegengerechnet ✓. Rechteckimpuls mit pbz (Inverse Laplace, Totzeit) ✓',
  },
  {
    id: 'uk8-a5',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A5',
    titel: 'Anfangs- und Endwertsatz am PT2-Glied',
    quellen: 'Übungsklausur 8 (Mika) · A5',
    punkte: 5,
    stichworte: 'anfangswertsatz endwertsatz grenzwertsatz pt2 sprungantwort anfangssteigung h(0) h(unendlich)',
    frage: [
      { t: 'p', text: 'G(s) = 5/(s² + 3s + 2). Bestimmen Sie für die Sprungantwort h(0⁺), h(∞) und die Anfangssteigung ḣ(0⁺) mit den Grenzwertsätzen. Wann darf der Endwertsatz angewendet werden?' },
    ],
    antwort: [
      { t: 'formel', text: 'Sprungantwort im Bildbereich:  H(s) = G(s)/s' },
      { t: 'formel', text: 'Anfangswert:  h(0⁺) = lim(s→∞) s·H(s) = lim(s→∞) G(s) = lim 5/(s² + 3s + 2) = 0' },
      { t: 'formel', text: 'Endwert:  h(∞) = lim(s→0) s·H(s) = lim(s→0) G(s) = 5/2 = 2,5' },
      { t: 'formel', text: 'Anfangssteigung:  ḣ(0⁺) = lim(s→∞) s·ℒ{ḣ} = lim(s→∞) s·(s·H(s)) = lim(s→∞) s·G(s)\n  = lim(s→∞) 5s/(s² + 3s + 2) = 0' },
      { t: 'p', text: 'Waagrechter Start, typisch für PT2 (S-förmiger Anstieg).' },
      { t: 'zwischen', text: 'Wann darf der Endwertsatz angewendet werden?' },
      { t: 'p', text: 'Nur wenn der Endwert existiert: alle Pole von s·H(s) = G(s) müssen in der linken Halbebene liegen. Hier: s² + 3s + 2 = (s + 1)(s + 2), Pole −1 und −2, beide links ✓.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pt2', text: 'PT2 & Dämpfung d' },
      { t: 'hinweis', text: 'Modus „Koeffizienten“: b₀ = 5, a₂ = 1, a₁ = 3, a₀ = 2. Der Rechenweg endet mit „Endwert“: h(∞) = G(0) = 2,5, h(0) = 0 und Steigung 0 (S-Form); Pole −1 und −2 stehen im Abschnitt „Pole“. Die Formulierung mit lim s·H(s) schreibst du selbst dazu.' },
    ],
    geprueft: 'App-Rechner pt2 (Koeffizienten) + numpy roots ✓',
  },
  {
    id: 'uk8-a6',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A6',
    titel: 'Rücktransformation mit gedämpftem Sinus',
    quellen: 'Übungsklausur 8 (Mika) · A6',
    punkte: 6,
    stichworte: 'rücktransformation inverse laplace gedämpfter sinus quadratische ergänzung korrespondenz e hoch',
    frage: [
      { t: 'p', text: 'F(s) = 10/(s(s + 5)) + 3/(s² + 4s + 13)   mit   1/(s(s + a)) ○—● (1/a)·(1 − e^(−at))   und   ω/((s + a)² + ω²) ○—● e^(−at)·sin(ωt).' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Summand 1' },
      { t: 'formel', text: '10 · 1/(s(s + 5)) ●—○ 10 · (1/5)·(1 − e^(−5t)) = 2·(1 − e^(−5t))' },
      { t: 'zwischen', text: 'Summand 2: quadratische Ergänzung' },
      { t: 'formel', text: 's² + 4s + 13 = (s + 2)² + 9 = (s + 2)² + 3²\n3/((s + 2)² + 3²) ●—○ e^(−2t)·sin(3t)   (a = 2, ω = 3, Zähler passt schon)' },
      { t: 'formel', text: 'f(t) = 2·(1 − e^(−5t)) + e^(−2t)·sin(3t)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'PBZ & Sprungantwort (Modus „Laplace“)' },
      { t: 'hinweis', text: 'Modus „Inverse Laplace“, Ausdruck: 10/(s(s+5))+3/(s^2+4s+13). Ergebnis f(t) = 2(1 − e^(−5t)) + e^(−2t)·sin(3t). Der Rechner zeigt für Summand 2 einen Umweg über „PBZ mit A = 0“; für die Klausur reicht die quadratische Ergänzung wie oben.' },
    ],
    geprueft: 'App-Rechner pbz (Laplace) ✓; numpy: F(2) numerisch aus f(t) = 0,83429 = F(2) ✓',
  },
  {
    id: 'uk8-a7',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A7',
    titel: 'PT2 aperiodisch oder schwingend?',
    quellen: 'Übungsklausur 8 (Mika) · A7',
    punkte: 8,
    stichworte: 'pt2 dämpfung d zeitkonstante T pole aperiodisch schwingend sprungantwort überschwingen',
    frage: [
      { t: 'p', text: 'G₁ = 1/((1 + 2s)(1 + 3s))  und  G₂ = 1/(6s² + 2s + 1). Bestimmen Sie jeweils T, d und die Pole. Beschreiben und skizzieren Sie die Sprungantworten.' },
    ],
    antwort: [
      { t: 'p', text: 'Vergleich mit der Normalform G = K/(T²s² + 2dT·s + 1).' },
      { t: 'zwischen', text: 'G₁' },
      { t: 'formel', text: '(1 + 2s)(1 + 3s) = 1 + 5s + 6s²  →  G₁ = 1/(6s² + 5s + 1)\nT² = 6  →  T = √6 ≈ 2,45 s\n2dT = 5  →  d = 5/(2·√6) ≈ 1,02 > 1  →  aperiodisch\nPole: aus den Faktoren s = −1/2 und s = −1/3 (reell, links) → stabil' },
      { t: 'zwischen', text: 'G₂' },
      { t: 'formel', text: 'T² = 6  →  T = √6 ≈ 2,45 s\n2dT = 2  →  d = 2/(2·√6) = 1/√6 ≈ 0,41 < 1  →  gedämpft schwingend\nPole: s = (−2 ± √(4 − 24))/12 = −1/6 ± j·√20/12 ≈ −0,17 ± 0,37j' },
      { t: 'p', text: 'Beide starten waagrecht (Steigung 0) und enden bei h(∞) = K = 1. G₁ nähert sich ohne Überschwingen (S-Form). G₂ schwingt über: ü = e^(−π·d/√(1−d²)) ≈ 24,5 % (Mika: „etwa 25 %“).' },
      { t: 'svg', svg: SVG_PT2, unterschrift: 'Sprungantworten von G₁ (aperiodisch) und G₂ (schwingend)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pt2', text: 'PT2 & Dämpfung d' },
      { t: 'hinweis', text: 'Modus „Koeffizienten“. G₁: das Produkt vorher ausmultiplizieren, dann b₀ = 1, a₂ = 6, a₁ = 5, a₀ = 1. G₂: b₀ = 1, a₂ = 6, a₁ = 2, a₀ = 1. Der Rechner zeigt T, d, Pole (pq-Formel), h(t) und das Überschwingen ü.' },
    ],
    geprueft: 'App-Rechner pt2 (G₁, G₂) + numpy roots, Überschwingen e^(−π d/√(1−d²)) ✓. App kann kein Produkt (1+2s)(1+3s) direkt, vorher ausmultiplizieren',
  },
  {
    id: 'uk8-a8',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A8',
    titel: 'Ziegler-Nichols und T-Summen-Regel',
    quellen: 'Übungsklausur 8 (Mika) · A8',
    punkte: 8,
    stichworte: 'ziegler nichols t-summe tsumme pi pid regler einstellregeln K_krit T_krit schwingversuch',
    frage: [
      { t: 'p', text: 'a) Ein Schwingversuch ergibt K_P,krit = 12 und T_krit = 5 s. Bestimmen Sie P-, PI- und PID-Regler nach Ziegler-Nichols.' },
      { t: 'p', text: 'b) Die Strecke ist G = 2/((1 + 2s)(1 + 4s)(1 + 6s)). Bestimmen Sie T_Σ und nach der T-Summen-Regel (normal) einen PI- und einen PID-Regler.' },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) Ziegler-Nichols (Folie V06 S. 31)' },
      { t: 'tabelle', kopf: ['Regler', 'K_P', 'T_n', 'T_v'], zeilen: [
        ['P', '0,5·K_krit = 6', '–', '–'],
        ['PI', '0,45·K_krit = 5,4', '0,85·T_krit = 4,25 s', '–'],
        ['PID', '0,6·K_krit = 7,2', '0,5·T_krit = 2,5 s', '0,12·T_krit = 0,6 s'],
      ] },
      { t: 'zwischen', text: 'b) T-Summen-Regel, normal' },
      { t: 'formel', text: 'K_S = 2,   T_Σ = 2 + 4 + 6 = 12 s' },
      { t: 'formel', text: 'PI:   K_P = 0,5/K_S = 0,25,   T_n = 0,5·T_Σ = 6 s' },
      { t: 'formel', text: 'PID:  K_P = 1/K_S = 0,5,   T_n = 0,66·T_Σ ≈ 7,92 s,   T_v = 0,167·T_Σ ≈ 2,0 s' },
      { t: 'hinweis', text: 'Bei der T-Summen-Regel ist T_Σ die Summe aller Zeitkonstanten der Strecke, K_S der Wert bei s = 0 (hier 2, der Zähler). Literatur: T_v = 0,125·T_krit bei Ziegler-Nichols, die App rechnet nach Folie mit 0,12.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pid', text: 'PID-Einstellregeln' },
      { t: 'hinweis', text: 'a) Verfahren „Ziegler-Nichols“, K_kr = 12, T_kr = 5, Regler P, PI, PID einzeln wählen. b) Verfahren „T-Summe, normal“, K_S = 2, T_Σ = 12 (T_Σ vorher selbst addieren), Regler PI und PID.' },
    ],
    geprueft: 'App-Rechner pid (zn, tsumme-normal) ✓; Handrechnung 0,6·12 = 7,2 … ✓',
  },
  {
    id: 'uk8-a9',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A9',
    titel: 'Wurzelortskurve',
    quellen: 'Übungsklausur 8 (Mika) · A9',
    punkte: 8,
    stichworte: 'wurzelortskurve wok pole geschlossener kreis K einheitsrückführung stabil schwingen s(s+4)',
    frage: [
      { t: 'p', text: 'G₀ = K/(s(s + 4)) mit Einheitsrückführung. Bestimmen Sie die Pole des geschlossenen Kreises für K = 0, 3, 4, 13 und skizzieren Sie die Wurzelortskurve. Für welche K > 0 ist der Kreis stabil? Ab welchem K schwingt er?' },
    ],
    antwort: [
      { t: 'formel', text: 'G_W = G₀/(1 + G₀) = K/(s² + 4s + K)   →   Nenner: s² + 4s + K = 0' },
      { t: 'formel', text: 'pq-Formel (p = 4, q = K):  s₁,₂ = −2 ± √(4 − K)' },
      { t: 'tabelle', kopf: ['K', 'Pole'], zeilen: [
        ['0', '0 und −4 (Pole von G₀)'],
        ['3', '−2 ± 1 = −1 und −3'],
        ['4', '−2 (doppelt)'],
        ['13', '−2 ± √(−9) = −2 ± 3j'],
      ] },
      { t: 'svg', svg: SVG_WOK, unterschrift: 'Wurzelortskurve: Äste starten bei 0 und −4, treffen sich bei −2, dann senkrecht (Re = −2) nach oben und unten' },
      { t: 'p', text: 'Stabil für alle K > 0 (beide Pole haben immer Re < 0: reell links, oder Re = −2). Schwingen (konjugiert komplex): 4 − K < 0, also K > 4.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen' },
      { t: 'hinweis', text: 'Es gibt keinen WOK-Rechner. Pole je K einzeln mit dem Polynom-Rechner: s^2+4s+3, s^2+4s+4, s^2+4s+13 (für K = 0: s^2+4s). Skizze und „K > 4 schwingt“ selbst. Die Theorie steht in der Vorlesungskarte Wurzelortskurve.' },
      { t: 'link', ziel: 'a/v05-wurzelortskurve', text: 'Karte: Wurzelortskurve (V05)' },
    ],
    geprueft: 'App-Rechner polynom (K = 3, 4, 13) + numpy roots für K = 0, 3, 4, 13 ✓. Skizze: kein Rechner',
  },
  {
    id: 'uk8-a10',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A10',
    titel: 'DGL mit komplexen Nullstellen',
    quellen: 'Übungsklausur 8 (Mika) · A10',
    punkte: 10,
    stichworte: 'differentialgleichung dgl g(s) nullstellen komplexe nullstellen stabil statische verstärkung produktdarstellung',
    frage: [
      { t: 'formel', text: '10·x⃛ₐ + 17·ẍₐ + 8·ẋₐ + xₐ = ẍₑ + 2·ẋₑ + 10·xₑ' },
      { t: 'p', text: 'Bestimmen Sie G(s) und die Nullstellen. Zeigen Sie N(s) = (s + 1)(2s + 1)(5s + 1) und beurteilen Sie die Stabilität. Wie groß ist die statische Verstärkung?' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Laplace-Transformation (Anfangswerte 0)' },
      { t: 'formel', text: '10s³Xₐ + 17s²Xₐ + 8sXₐ + Xₐ = s²Xₑ + 2sXₑ + 10Xₑ\n[10s³ + 17s² + 8s + 1]·Xₐ = [s² + 2s + 10]·Xₑ' },
      { t: 'formel', text: 'G(s) = Xₐ/Xₑ = (s² + 2s + 10) / (10s³ + 17s² + 8s + 1)' },
      { t: 'zwischen', text: 'Nullstellen: Z(s) = s² + 2s + 10 = 0' },
      { t: 'formel', text: 's₀₁,₀₂ = −1 ± √(1 − 10) = −1 ± √(−9) = −1 ± 3j   (konjugiert komplex)' },
      { t: 'zwischen', text: 'Nenner' },
      { t: 'formel', text: '(s + 1)(2s + 1) = 2s² + 3s + 1\n(2s² + 3s + 1)(5s + 1) = 10s³ + 2s² + 15s² + 3s + 5s + 1 = 10s³ + 17s² + 8s + 1 ✓' },
      { t: 'p', text: 'Pole: −1, −1/2, −1/5, alle links der imaginären Achse → stabil. Die komplexen Nullstellen sagen nichts über die Stabilität.' },
      { t: 'formel', text: 'Statische Verstärkung:  K = G(0) = 10/1 = 10' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'DGL → G(s)' },
      { t: 'hinweis', text: 'Eingabe (Ausgang links, Eingang rechts): 10x_a\'\'\' + 17x_a\'\' + 8x_a\' + x_a = x_e\'\' + 2x_e\' + 10x_e. Der Rechner liefert G(s), die Nullstellen −1 ± 3j (pq-Formel) und im Abschnitt „Zusatz“ die Pole −1, −1/2, −1/5. Die Produktprobe und K = G(0) schreibst du selbst.' },
    ],
    geprueft: 'App-Rechner dgl ✓; numpy roots (Pole, Nullstellen), polymul = 10s³+17s²+8s+1 ✓',
  },
  {
    id: 'uk8-a11',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A11',
    titel: 'Pole auf der imaginären Achse, Hurwitz',
    quellen: 'Übungsklausur 8 (Mika) · A11',
    punkte: 8,
    stichworte: 'polynomdivision horner pole imaginäre achse grenzstabil hurwitz H2 null dauerschwingung',
    frage: [
      { t: 'p', text: 'G(s) = 2/(s³ + 3s² + 9s + 27), bekannte Polstelle s₁ = −3. Bestimmen Sie die übrigen Pole und bestätigen Sie das Ergebnis mit Hurwitz.' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Polynomdivision durch (s + 3)' },
      { t: 'formel', text: '(s³ + 3s² + 9s + 27) : (s + 3) = s² + 9\n−(s³ + 3s²)\n        9s + 27\n      −(9s + 27)\n               0' },
      { t: 'p', text: 'Horner-Schema mit s₁ = −3: 1 | 3 − 3 = 0 | 9 − 0 = 9 | 27 − 27 = 0.' },
      { t: 'formel', text: 's² + 9 = 0  →  s₂,₃ = ±3j\nPole: s₁ = −3, s₂,₃ = ±3j' },
      { t: 'p', text: 'Zwei Pole auf der imaginären Achse: grenzstabil (nicht asymptotisch stabil), ungedämpfte Dauerschwingung mit ω = 3 s⁻¹.' },
      { t: 'zwischen', text: 'Hurwitz (N(s) = s³ + 3s² + 9s + 27)' },
      { t: 'formel', text: 'a₃ = 1, a₂ = 3, a₁ = 9, a₀ = 27 (alle > 0)\nH₁ = a₂ = 3 > 0\nH₂ = 3·9 − 1·27 = 0   → nicht > 0\nH₃ = a₀·H₂ = 0' },
      { t: 'p', text: 'H₂ = 0 → Stabilitätsgrenze, bestätigt die Pole auf der imaginären Achse.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Polynom & Polstellen (Polynomdivision)' },
      { t: 'link', ziel: 'hurwitz', text: 'Hurwitz-Kriterium' },
      { t: 'hinweis', text: 'Polynom: s^3+3s^2+9s+27, bekannte Wurzel: −3 → s² + 9, Pole ±3j. Hurwitz: dasselbe Polynom → H₁ = 3, H₂ = 0, H₃ = 0, „Grenzfall“.' },
    ],
    geprueft: 'App-Rechner polynom (bekannte Wurzel −3) + hurwitz; numpy roots und polydiv ✓',
  },
  {
    id: 'uk8-a12',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A12',
    titel: 'Störgrößenaufschaltung mit Störmodell',
    quellen: 'Übungsklausur 8 (Mika) · A12',
    punkte: 8,
    stichworte: 'störgrößenaufschaltung störgröße G_W G_Z hilfsgrößen signalflussplan A ideal G_d',
    frage: [
      { t: 'svg', svg: SVG_A12, unterschrift: 'Nachgezeichnet: Z wirkt über G_d (+) auf den Ausgang und wird über A am Reglerausgang abgezogen (−)' },
      { t: 'p', text: 'Die Störung Z wirkt über G_d auf den Ausgang. Sie wird gemessen und über A vom Reglerausgang abgezogen. Bestimmen Sie G_W und G_Z. Wie muss A ideal gewählt werden?' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Hilfsgrößen-Gleichungen' },
      { t: 'formel', text: 'E = W − X\nU = R·E − A·Z\nX = G·U + G_d·Z' },
      { t: 'formel', text: 'X = R·G·(W − X) − G·A·Z + G_d·Z\nX·(1 + R·G) = R·G·W + (G_d − G·A)·Z' },
      { t: 'formel', text: 'G_W = X/W (Z = 0) = R·G / (1 + R·G)\nG_Z = X/Z (W = 0) = (G_d − G·A) / (1 + R·G)' },
      { t: 'zwischen', text: 'Ideale Aufschaltung' },
      { t: 'formel', text: 'G_Z = 0  ⇔  G_d − G·A = 0  ⇒  A = G_d / G' },
      { t: 'p', text: 'Das Führungsverhalten G_W bleibt unverändert (A kommt dort nicht vor).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Signalfluss-Rechner (Hilfsgrößen)' },
      { t: 'hinweis', text: 'Modus „Hilfsgrößen“, Gleichungen: E = W − X / U = R E − A Z / X = G U + Gd Z; Eingänge: W, Z; Ausgang: X. Ergebnis G_W = GR/(1 + GR) und G_Z = (G_d − GA)/(1 + GR). Das ideale A = G_d/G (G_Z = 0 setzen) schreibst du selbst.' },
      { t: 'link', ziel: 'a/v07-stoergroessenaufschaltung', text: 'Karte: Störgrößenaufschaltung (V07)' },
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen); numpy: Gleichungssystem an Zufallswerten gelöst = Formel ✓',
  },
  {
    id: 'uk8-a13',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A13',
    titel: 'R parallel L im Querzweig',
    quellen: 'Übungsklausur 8 (Mika) · A13',
    punkte: 6,
    stichworte: 'rl netzwerk schaltung impedanz spannungsteiler dt1 spule widerstand parallel querzweig G(s)',
    frage: [
      { t: 'svg', svg: SVG_A13, unterschrift: 'Nachgezeichnet: R₁ in Reihe, R₂ und L parallel zum Ausgang' },
      { t: 'p', text: 'Bestimmen Sie G(s) mit Impedanzen. Werte: R₁ = R₂ = 10 Ω, L = 1 H. Welches Glied ergibt sich? Welche Werte hat h(t) bei 0⁺ und ∞?' },
    ],
    antwort: [
      { t: 'formel', text: 'Z_q = R₂ ‖ sL = sL·R₂ / (R₂ + sL)' },
      { t: 'formel', text: 'G = Z_q / (R₁ + Z_q) = sL·R₂ / (R₁R₂ + sL·(R₁ + R₂))' },
      { t: 'formel', text: 'durch R₁R₂ teilen:  G(s) = (L/R₁)·s / (1 + L·(R₁ + R₂)/(R₁R₂)·s)' },
      { t: 'formel', text: 'Zahlen:  G(s) = 0,1·s / (1 + 0,2·s)   →  DT1-Glied, T = 0,2 s' },
      { t: 'formel', text: 'h(0⁺) = lim(s→∞) G(s) = 0,1/0,2 = 0,5   (= R₂/(R₁+R₂); L sperrt anfangs, Spannungsteiler)\nh(∞) = lim(s→0) G(s) = 0   (L schließt R₂ kurz)' },
      { t: 'hinweis', text: 'Schreibweise der Musterlösung: DT1 = K·sT/(1 + sT) mit K = R₂/(R₁+R₂) = 0,5 und T = L/R₁ + L/R₂ = 0,2 s. Spule: u_L = L·di/dt, Z_L = sL.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'netzwerk', text: 'RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Z₁ (Längsglied) = R1, Z₂ (Querglied) = R2 || L. Danach Werte einsetzen: R1 = 10, R2 = 10, L = 1. Ergebnis: G(s) = 0,1s/(1 + 0,2s), DT1-Glied. h(0⁺) = 0,5 und h(∞) = 0 liest du aus G(s) mit den Grenzwertsätzen selbst ab.' },
    ],
    geprueft: 'App-Rechner netzwerk (R1 / R2 || L, mit Werten) ✓; numpy: |Z/(R1+Z)| = |0,1jω/(1+0,2jω)| bei 3 Frequenzen ✓',
  },
  {
    id: 'uk8-a14',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A14',
    titel: 'Matrizen und Gleichungssystem',
    quellen: 'Übungsklausur 8 (Mika) · A14',
    punkte: 8,
    stichworte: 'matrix produkt dimension transponiert inverse determinante gleichungssystem Mx=b',
    frage: [
      { t: 'formel', text: 'A = ⎡ 1   2 ⎤      B = ⎡ 2  0 ⎤      M = ⎡ 2  1 ⎤      b = ⎡  4 ⎤\n    ⎢ 0   1 ⎥          ⎣ 1  3 ⎦          ⎣ 5  3 ⎦          ⎣ 11 ⎦\n    ⎣ 3  −1 ⎦' },
      { t: 'liste', items: [
        'a) A·B mit Dimension. Ist B·A definiert?',
        'b) Aᵀ',
        'c) Lösen Sie M·x = b über M⁻¹.',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) A·B' },
      { t: 'formel', text: '(3×2)·(2×2) = (3×2)\nA·B = ⎡ 1·2+2·1   1·0+2·3 ⎤   ⎡ 4   6 ⎤\n      ⎢ 0·2+1·1   0·0+1·3 ⎥ = ⎢ 1   3 ⎥\n      ⎣ 3·2−1·1   3·0−1·3 ⎦   ⎣ 5  −3 ⎦' },
      { t: 'p', text: 'B·A: (2×2)·(3×2): innere Zahlen 2 ≠ 3 → nicht definiert.' },
      { t: 'zwischen', text: 'b) Transponierte' },
      { t: 'formel', text: 'Aᵀ = ⎡ 1  0   3 ⎤\n     ⎣ 2  1  −1 ⎦      (2×3)' },
      { t: 'zwischen', text: 'c) M·x = b' },
      { t: 'formel', text: 'det M = 2·3 − 5·1 = 1\nM⁻¹ = 1/det · ⎡  3  −1 ⎤ = ⎡  3  −1 ⎤\n              ⎣ −5   2 ⎦   ⎣ −5   2 ⎦' },
      { t: 'formel', text: 'x = M⁻¹·b = ⎡ 3·4 − 1·11   ⎤ = ⎡ 12 − 11   ⎤ = ⎡ 1 ⎤\n            ⎣ −5·4 + 2·11 ⎦   ⎣ −20 + 22 ⎦   ⎣ 2 ⎦' },
      { t: 'hinweis', text: 'Probe: M·x = (2·1 + 1·2, 5·1 + 3·2) = (4, 11) = b ✓' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'matrix', text: 'Matrizen' },
      { t: 'hinweis', text: 'a) Modus „Produkt“: A = 1 2; 0 1; 3 -1 und B = 2 0; 1 3 (die App meldet „B·A nicht definiert“ gleich mit). c) Modus „Inverse“: M = 2 1; 5 3 → det 1, M⁻¹ = [[3, −1], [−5, 2]]. Aᵀ und M⁻¹·b rechnest du selbst; die App hat keine Transponierte und kein Gleichungssystem.' },
    ],
    geprueft: 'App-Rechner matrix (Produkt, Inverse) ✓; numpy A@B, A.T, inv, solve ✓',
  },
  {
    id: 'uk8-a15',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'A15',
    titel: 'Sprungantwort bei komplexen Polen (PBZ)',
    quellen: 'Übungsklausur 8 (Mika) · A15',
    punkte: 10,
    stichworte: 'sprungantwort komplexe pole partialbruchzerlegung pbz pt2 schwingend gedämpfte schwingung cos sin',
    frage: [
      { t: 'p', text: 'G(s) = 10/(s² + 2s + 10). Bestimmen Sie K, T, d und die Pole. Berechnen Sie h(t) mit PBZ  10/(s(s² + 2s + 10)) = A/s + (Bs + C)/(s² + 2s + 10)  und den Korrespondenzen (s + a)/((s + a)² + ω²) ○—● e^(−at)·cos ωt,  ω/((s + a)² + ω²) ○—● e^(−at)·sin ωt.' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Kennwerte' },
      { t: 'formel', text: 'G = 10/(s² + 2s + 10) = 1/(0,1s² + 0,2s + 1)\nK = 1\nT² = 0,1  →  T = 1/√10 ≈ 0,32 s\n2dT = 0,2  →  d = 0,2/(2·0,3162) ≈ 0,32 (< 1: schwingend)\nPole: s = −1 ± √(1 − 10) = −1 ± 3j' },
      { t: 'zwischen', text: 'PBZ von H(s) = G(s)/s' },
      { t: 'formel', text: '10 = A·(s² + 2s + 10) + (B·s + C)·s\nA = 10/10 = 1   (s = 0 einsetzen)\ns²:  0 = A + B  →  B = −1\ns¹:  0 = 2A + C  →  C = −2' },
      { t: 'formel', text: 'H(s) = 1/s − (s + 2)/(s² + 2s + 10)\n     = 1/s − (s + 1)/((s + 1)² + 3²) − (1/3)·3/((s + 1)² + 3²)' },
      { t: 'formel', text: 'h(t) = 1 − e^(−t)·cos(3t) − (1/3)·e^(−t)·sin(3t)' },
      { t: 'p', text: 'Probe: h(0) = 1 − 1 − 0 = 0 ✓, h(∞) = 1 ✓. Gedämpfte Schwingung mit Überschwingen (ü ≈ 35 %).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pt2', text: 'PT2 & Dämpfung d (K, T, d, Pole)' },
      { t: 'link', ziel: 'pbz', text: 'PBZ & Sprungantwort (h(t))' },
      { t: 'hinweis', text: 'PT2, Modus „Koeffizienten“: b₀ = 10, a₂ = 1, a₁ = 2, a₀ = 10 → K = 1, T = 0,3162, d = 0,3162, Pole −1 ± 3j, ü = 35,1 %. PBZ, Modus „Sprungantwort“, g = 10/(s^2+2s+10) → A = 1, B = −1, C = −2 und h(t) wie oben.' },
    ],
    geprueft: 'App-Rechner pt2 + pbz ✓; numpy: h(t) erfüllt h″ + 2h′ + 10h = 10, h(0) = 0, Maximum 1,351 ✓',
  },
  {
    id: 'uk8-p1',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'P1',
    titel: 'Python: len, range, append',
    quellen: 'Übungsklausur 8 (Mika) · Python 1',
    punkte: 2,
    stichworte: 'python len range append liste',
    frage: [
      { t: 'p', text: 'Was machen len(), range(2, 8, 2) und liste.append(x)?' },
    ],
    antwort: [
      { t: 'liste', items: [
        'len(): Anzahl der Elemente (z. B. len([1, 2, 4]) → 3)',
        'range(2, 8, 2): Zahlenfolge 2, 4, 6 (Start 2, Ende 8 ausgeschlossen, Schritt 2)',
        'liste.append(x): hängt x hinten an die Liste an',
      ] },
      { t: 'link', ziel: 'a/python-spickzettel', text: 'Python-Spickzettel (Listen, range, Dictionary)' },
    ],
    geprueft: 'Wissensfrage; list(range(2, 8, 2)) = [2, 4, 6] mit python3 ✓',
  },
  {
    id: 'uk8-p2',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'P2',
    titel: 'Python: Ausgabe der Funktion verstaerkung',
    quellen: 'Übungsklausur 8 (Mika) · Python 2',
    punkte: 3,
    stichworte: 'python ausgabe funktion for schleife append sum liste index negativ',
    frage: [
      { t: 'p', text: 'Was gibt das Programm aus?' },
      { t: 'formel', text: 'def verstaerkung(k, liste):\n    ergebnis = []\n    for x in liste:\n        ergebnis.append(k * x)\n    return ergebnis\n\nwerte = verstaerkung(3, [1, 2, 4])\nprint(werte)\nprint(werte[-1] - werte[0])\nprint(sum(werte))' },
    ],
    antwort: [
      { t: 'formel', text: '[3, 6, 12]\n9\n21' },
      { t: 'liste', items: [
        'Die Schleife multipliziert jedes Element mit k = 3: [1·3, 2·3, 4·3] = [3, 6, 12]',
        'werte[-1] ist das letzte Element (12), werte[0] das erste (3): 12 − 3 = 9',
        'sum(werte) = 3 + 6 + 12 = 21',
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen (Kontrolle)' },
      { t: 'hinweis', text: 'Programm abtippen und ausführen: drei Zeilen Ausgabe, 3 Punkte.' },
    ],
    geprueft: 'Mit python3 ausgeführt: [3, 6, 12] / 9 / 21 ✓',
  },
  {
    id: 'uk8-p3',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'P3',
    titel: 'Python-Lückentext: Wurzelortskurve und Sprungantwort mit control',
    quellen: 'Übungsklausur 8 (Mika) · Python 3',
    punkte: 5,
    stichworte: 'python lückentext control feedback pole rlocus zero step xlabel ylabel show tf wurzelortskurve',
    frage: [
      { t: 'p', text: 'Füllen Sie die Lücken <01> bis <10> aus.' },
      { t: 'formel', text: 'import numpy as np\nfrom control.matlab import *\nimport matplotlib.pyplot as plt\n\nG_0 = tf([1], [1, <01>, 0])      # 1/(s(s+4))\nfor K in [3, 4, 13]:\n    G_W = <02>(K * G_0, <03>)\n    print(K, <04>(G_W))          # Pole des Kreises\n<05>(G_0)                       # Wurzelortskurve zeichnen\nz = <06>(G_0)                    # Nullstellen\nh, t = <07>(feedback(13 * G_0, 1))\nplt.plot(t, h)\nplt.<08>(\'t [s]\')\nplt.<09>(\'h(t)\')\nplt.<10>()' },
    ],
    antwort: [
      { t: 'tabelle', kopf: ['Lücke', 'Lösung', 'Warum'], zeilen: [
        ['<01>', '4', 'Nenner s·(s + 4) = s² + 4s + 0 → [1, 4, 0]'],
        ['<02>', 'feedback', 'schließt den Kreis: feedback(offener Kreis, Rückführung)'],
        ['<03>', '1', 'Einheitsrückführung (Rückführung = 1)'],
        ['<04>', 'pole', 'Pole des geschlossenen Kreises'],
        ['<05>', 'rlocus', 'Wurzelortskurve zeichnen'],
        ['<06>', 'zero', 'Nullstellen'],
        ['<07>', 'step', 'Sprungantwort; liefert h, t (control.matlab: Ausgang zuerst)'],
        ['<08>', 'xlabel', 'Beschriftung x-Achse'],
        ['<09>', 'ylabel', 'Beschriftung y-Achse'],
        ['<10>', 'show', 'Diagramm anzeigen'],
      ] },
      { t: 'hinweis', text: 'Reihenfolge merken: h, t = step(G_s), aber plt.plot(t, h). Im Lückentext-Trainer „UK8“ wählen: dieselben Lücken mit Lösung.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-lueckentext', text: 'Lückentext Jupyter (Spickzettel „Welche Lücke?“)' },
      { t: 'link', ziel: 'a/python-spickzettel', text: 'Python-Spickzettel' },
      { t: 'hinweis', text: 'Hier kein Rechner nötig: im Spickzettel nachsehen, welche Funktion wozu gehört (feedback, pole, zero, step).' },
    ],
    geprueft: 'Lückenlogik mit python-control-Syntax geprüft; Pole je K mit numpy (−1/−3, −2/−2, −2±3j) ✓. control nicht installiert, daher nicht ausgeführt',
  },
  {
    id: 'uk8-s1',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'S1',
    titel: 'SR- und RS-Flipflop',
    quellen: 'Übungsklausur 8 (Mika) · SPS 1',
    punkte: 2,
    stichworte: 'sps sr rs flipflop rücksetzen dominant setzen dominant aus vor ein abschaltung sicherheit',
    frage: [
      { t: 'p', text: 'Was ist der Unterschied zwischen SR- und RS-Flipflop? Welches nimmt man für sicherheitsrelevante Abschaltungen?' },
    ],
    antwort: [
      { t: 'tabelle', kopf: ['S', 'R', 'SR (Rücksetzen dominant)', 'RS (Setzen dominant)'], zeilen: [
        ['1', '1', 'Q = 0', 'Q = 1'],
        ['1', '0', 'Q = 1', 'Q = 1'],
        ['0', '1', 'Q = 0', 'Q = 0'],
        ['0', '0', 'Q bleibt', 'Q bleibt'],
      ] },
      { t: 'p', text: 'Unterschied: Wer gewinnt, wenn S = R = 1? Beim SR-Flipflop das Rücksetzen (Q = 0), beim RS-Flipflop das Setzen (Q = 1).' },
      { t: 'p', text: 'Für sicherheitsrelevante Abschaltungen: SR-Flipflop (Merkregel „Aus vor Ein“).' },
      { t: 'link', ziel: 'a/v09-sps-flipflop-dominanz', text: 'Karte: SR-/RS-Flipflop (V09)' },
      { t: 'link', ziel: 'a/sps-selbsthaltung', text: 'Karte: Selbsthaltung, „Aus vor Ein“' },
    ],
    geprueft: 'Wissensfrage, gegen Karte V09 Folie 42–43 und Selbsthaltung abgeglichen ✓',
  },
  {
    id: 'uk8-s2',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'S2',
    titel: 'Analogwerte: Füllstand aus Rohwert',
    quellen: 'Übungsklausur 8 (Mika) · SPS 2',
    punkte: 2,
    stichworte: 'sps analogwert norm_x scale_x füllstand 27648 4-20 ma drahtbruch rohwert nennbereich',
    frage: [
      { t: 'p', text: 'Ein Füllstandssensor (0 … 10 V für 0 … 300 cm) liefert den Rohwert 13824. Welcher Füllstand ist das? Welche Bausteine rechnen um? Welchen Vorteil hat ein 4-…-20-mA-Signal?' },
    ],
    antwort: [
      { t: 'formel', text: 'Nennbereich 0 … 27648:  13824 / 27648 = 0,5   →   0,5 · 300 cm = 150 cm' },
      { t: 'p', text: 'Umrechnung mit NORM_X (Rohwert → 0,0 … 1,0) und SCALE_X (0,0 … 1,0 → 0 … 300 cm).' },
      { t: 'formel', text: 'NORM_X:  OUT = (VALUE − MIN)/(MAX − MIN) = (13824 − 0)/(27648 − 0) = 0,5\nSCALE_X: OUT = VALUE·(MAX − MIN) + MIN = 0,5·(300 − 0) + 0 = 150 cm' },
      { t: 'p', text: '4 … 20 mA: Ein Drahtbruch (0 mA) ist vom Messwert 0 (= 4 mA) unterscheidbar. (Lebender Nullpunkt.)' },
      { t: 'link', ziel: 'a/v10-norm-scale', text: 'Karte: NORM_X und SCALE_X, Rechenbeispiel (V10)' },
      { t: 'link', ziel: 'a/v10-analog-messbereiche', text: 'Karte: Analog-Messbereiche (V10)' },
    ],
    geprueft: 'Handrechnung 13824/27648 = 0,5 → 150 cm, python3 ✓; gegen Karte v10-norm-scale (gleiches Beispiel) ✓',
  },
  {
    id: 'uk8-s3',
    bereich: 'uebungsklausur',
    klausur: 'UK8',
    nr: 'S3',
    titel: 'Garagentor (Belegungsliste, SR-Netzwerke)',
    quellen: 'Übungsklausur 8 (Mika) · SPS 3',
    punkte: 6,
    stichworte: 'sps garagentor selbsthaltung sr flipflop belegungsliste öffner schließer lichtschranke endschalter verriegelung motor auf zu',
    frage: [
      { t: 'p', text: 'Taster AUF und ZU (Schließer), STOP (Öffner), Endschalter oben und unten (Öffner, 0 in der Endlage), Lichtschranke (Öffner, 0 bei Unterbrechung). Nach kurzem Tastendruck fährt das Tor selbstständig bis in die Endlage. Hoch und Runter dürfen nie gleichzeitig laufen. Bei unterbrochener Lichtschranke darf das Tor nicht schließen. Erstellen Sie Belegungsliste und Netzwerke für Motor_Auf und Motor_Zu.' },
    ],
    antwort: [
      { t: 'zwischen', text: 'Belegungsliste' },
      { t: 'tabelle', kopf: ['Name', 'Adresse', 'Art'], zeilen: [
        ['AUF', '%E0.0', 'Taster, Schließer (NO)'],
        ['ZU', '%E0.1', 'Taster, Schließer (NO)'],
        ['STOP', '%E0.2', 'Taster, Öffner (NC)'],
        ['ES_oben', '%E0.3', 'Endschalter, Öffner (NC), 0 in der Endlage'],
        ['ES_unten', '%E0.4', 'Endschalter, Öffner (NC), 0 in der Endlage'],
        ['LS', '%E0.5', 'Lichtschranke, Öffner (NC), 0 bei Unterbrechung'],
        ['Motor_Auf', '%A0.0', 'Ausgang'],
        ['Motor_Zu', '%A0.1', 'Ausgang'],
      ] },
      { t: 'zwischen', text: 'Netzwerke: je ein SR-Flipflop (Rücksetzen dominant)' },
      { t: 'tabelle', kopf: ['Netzwerk', 'S (Setzen)', 'R1 (Rücksetzen, dominant)'], zeilen: [
        ['Motor_Auf', 'AUF ∧ ¬Motor_Zu', '¬STOP ∨ ¬ES_oben'],
        ['Motor_Zu', 'ZU ∧ ¬Motor_Auf ∧ LS', '¬STOP ∨ ¬ES_unten ∨ ¬LS'],
      ] },
      { t: 'liste', items: [
        'Selbsthaltung durch das Flipflop: nach kurzem Tastendruck bleibt der Motor an (Unterschied zur Hebebühne, die nur bei gedrücktem Taster fährt).',
        'Gegenseitige Verriegelung: ¬Motor_Zu im Setzzweig von Motor_Auf, ¬Motor_Auf im Setzzweig von Motor_Zu.',
        'Öffner (STOP, Endschalter, LS) werden im Rücksetzzweig negiert: 0 = ausgelöst → ¬ = 1 → Rücksetzen. Bei Drahtbruch geht der Motor aus (Drahtbruchschutz).',
        '„Aus vor Ein“: SR ist rücksetzdominant. In der Endlage (ES = 0) startet AUF/ZU nicht, weil R = 1 gewinnt.',
        'Lichtschranke: nur im Netzwerk Motor_Zu. LS = 0 (unterbrochen) → kein Setzen und Rücksetzen.',
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'sps-logik', text: 'SPS-Logik' },
      { t: 'link', ziel: 'a/sps-selbsthaltung', text: 'Karte: Selbsthaltung, „Aus vor Ein“' },
      { t: 'hinweis', text: 'Der Rechner („Selbsthaltung“) kennt nur die Hebebühne mit Tippbetrieb; ein Garagentor mit selbsthaltenden Motorausgängen rechnet er nicht. Die zwei Setz-/Rücksetz-Gleichungen kannst du im Modus „Formel“ prüfen: z. B. !STOP | !ES_oben (Ausgang Motor_Auf) und ZU & !Motor_Auf & LS (Ausgang S_Zu). Das Netzwerk (SR-Kasten, Adressen) schreibst du wie oben.' },
    ],
    geprueft: 'Formeln der Zweige mit App-Rechner sps-logik (Modus Formel) und simuliertem SR-Verhalten in tests/uk-08.test.mjs geprüft ✓. Netzwerk Garagentor selbst: kein Rechner',
  },
];
