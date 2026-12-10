// Übungsklausur 03: Aufgaben mit Lösung und App-Eingabe. Format: tools/inhalte-format.md (Abschnitt Übungsklausuren).
// Quelle: Übungsklausur 3 (Mika, Stil Ruhland). Alle Rechenaufgaben mit App-Rechner und numpy nachgerechnet.

const S = 'stroke="currentColor"';
const T = (x, y, t, extra = '') => `<text x="${x}" y="${y}" font-family="sans-serif" font-size="11" fill="currentColor" ${extra}>${t}</text>`;
const L = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S} stroke-width="1.5" ${extra}/>`;
const PATH = (d, extra = '') => `<path d="${d}" fill="none" ${S} stroke-width="1.8" ${extra}/>`;
const BOX = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" ${S} stroke-width="1.5"/>` + T(x + w / 2, y + h / 2 + 4, t, 'text-anchor="middle"');
const SUM = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="none" ${S} stroke-width="1.5"/>`;
const DOT = (x, y) => `<circle cx="${x}" cy="${y}" r="2.5" fill="currentColor"/>`;
const ARR = (x, y, dir) => {
  const d = { r: `${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}`, l: `${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}`, u: `${x},${y} ${x - 3.5},${y + 7} ${x + 3.5},${y + 7}`, d: `${x},${y} ${x - 3.5},${y - 7} ${x + 3.5},${y - 7}` }[dir];
  return `<polygon points="${d}" fill="currentColor"/>`;
};

const SVG_A3 = `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg">
${T(10, 14, 'Reihe')}${L(10, 70, 40, 70)}${ARR(40, 70, 'r')}${BOX(40, 55, 50, 30, 'G₁')}${L(90, 70, 130, 70)}${ARR(130, 70, 'r')}${BOX(130, 55, 50, 30, 'G₂')}${L(180, 70, 215, 70)}${ARR(215, 70, 'r')}
${T(300, 14, 'Parallel')}${L(290, 70, 320, 70)}${DOT(320, 70)}${L(320, 35, 320, 105)}${L(320, 35, 345, 35)}${ARR(345, 35, 'r')}${BOX(345, 20, 50, 30, 'G₁')}${L(395, 35, 450, 35)}${L(450, 35, 450, 61)}${ARR(450, 61, 'd')}
${L(320, 105, 345, 105)}${ARR(345, 105, 'r')}${BOX(345, 90, 50, 30, 'G₂')}${L(395, 105, 450, 105)}${L(450, 105, 450, 79)}${ARR(450, 79, 'u')}${SUM(450, 70)}${T(459, 52, '+')}${T(459, 98, '+')}${L(459, 70, 500, 70)}${ARR(500, 70, 'r')}
</svg>`;

function plotRahmen(x0, titel) {
  return T(x0 + 55, 12, titel, 'text-anchor="middle" font-weight="bold"') + L(x0, 115, x0, 20) + ARR(x0, 18, 'u') + L(x0, 115, x0 + 118, 115) + ARR(x0 + 120, 115, 'r') + T(x0 - 6, 24, 'h', 'text-anchor="end"') + T(x0 + 118, 130, 't', 'text-anchor="end"');
}
const SVG_A7 = `<svg viewBox="0 0 780 140" xmlns="http://www.w3.org/2000/svg">
${plotRahmen(10, 'Totzeit')}${PATH('M10 115 L50 115 L50 55 L125 55')}${T(6, 58, '1', 'text-anchor="end"')}${T(50, 128, 'Tₜ', 'text-anchor="middle"')}
${plotRahmen(165, 'DT₁')}${PATH('M165 40 Q185 105 285 112')}${T(161, 44, 'T_D/T', 'text-anchor="end"')}${T(190, 128, 'T', 'text-anchor="middle"')}${L(190, 112, 190, 118)}
${plotRahmen(320, 'PI')}${L(320, 80, 320, 80)}${PATH('M320 115 L320 80 L435 30')}${PATH('M320 80 L295 91', 'stroke-dasharray="4 3"')}${T(302, 74, 'K_P', 'text-anchor="end"')}
${plotRahmen(475, 'PD')}${PATH('M475 115 L475 35')}${ARR(475, 33, 'u')}${T(482, 38, 'K_P·T_V·δ')}${PATH('M475 70 L595 70')}${T(471, 74, 'K_P', 'text-anchor="end"')}
${plotRahmen(630, 'IT₁')}${PATH('M630 115 Q670 112 745 50')}${PATH('M655 115 L745 38', 'stroke-dasharray="4 3"')}${T(655, 128, 'T', 'text-anchor="middle"')}
</svg>`;

const SVG_A8 = `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg">
${T(130, 12, 'Amplitudengang |G| in dB', 'text-anchor="middle" font-weight="bold"')}${L(40, 20, 40, 160)}${L(40, 160, 250, 160)}${L(40, 40, 250, 40, 'stroke-opacity="0.25"')}${L(40, 90, 250, 90, 'stroke-opacity="0.25"')}
${T(34, 44, '20', 'text-anchor="end"')}${T(34, 94, '0', 'text-anchor="end"')}${T(34, 144, '−20', 'text-anchor="end"')}
${PATH('M40 40 L110 40 L250 140', 'stroke-dasharray="5 3"')}${PATH('M40 41 C90 42 100 44 110 47.5 C130 60 150 80 180 91 L250 141')}${L(110, 160, 110, 165)}${L(180, 160, 180, 165)}${L(40, 160, 40, 165)}
${T(40, 178, '0,2', 'text-anchor="middle"')}${T(110, 178, 'ω_E = 2', 'text-anchor="middle"')}${T(180, 178, '20', 'text-anchor="middle"')}${T(250, 178, 'ω in 1/s', 'text-anchor="end"')}${T(120, 56, '17 dB', '')}${T(180, 76, '−20 dB/Dek.')}
${T(420, 12, 'Phasengang φ in °', 'text-anchor="middle" font-weight="bold"')}${L(310, 20, 310, 160)}${L(310, 160, 540, 160)}${L(310, 40, 540, 40, 'stroke-opacity="0.25"')}${L(310, 90, 540, 90, 'stroke-opacity="0.25"')}${L(310, 140, 540, 140, 'stroke-opacity="0.25"')}
${T(304, 44, '0', 'text-anchor="end"')}${T(304, 94, '−45', 'text-anchor="end"')}${T(304, 144, '−90', 'text-anchor="end"')}
${PATH('M310 40 L380 40 L450 140 L520 140', 'stroke-dasharray="5 3"')}${PATH('M310 41 C360 42 390 50 410 62 C430 77 440 84 450 90 C460 96 470 103 490 118 C505 129 515 134 540 139')}${L(380, 160, 380, 165)}${L(450, 160, 450, 165)}${L(520, 160, 520, 165)}
${T(380, 178, '0,2', 'text-anchor="middle"')}${T(450, 178, '2', 'text-anchor="middle"')}${T(520, 178, '20', 'text-anchor="middle"')}${T(540, 178, 'ω', 'text-anchor="end"')}${T(462, 80, '−45° bei ω_E')}
</svg>`;

const SVG_A12 = `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg">
${T(8, 104, 'W')}${L(24, 100, 51, 100)}${ARR(51, 100, 'r')}${SUM(60, 100)}${T(46, 118, '−')}${L(69, 100, 120, 100)}${DOT(100, 100)}${ARR(120, 100, 'r')}${BOX(120, 85, 44, 30, 'G₁')}${L(164, 100, 191, 100)}${ARR(191, 100, 'r')}${SUM(200, 100)}${T(188, 118, '−')}
${L(209, 100, 220, 100)}${ARR(220, 100, 'r')}${BOX(220, 85, 44, 30, 'G₂')}${L(264, 100, 310, 100)}${DOT(290, 100)}${ARR(310, 100, 'r')}${BOX(310, 85, 44, 30, 'G₃')}${L(354, 100, 391, 100)}${ARR(391, 100, 'r')}${SUM(400, 100)}${T(408, 84, '+')}
${L(409, 100, 490, 100)}${DOT(450, 100)}${ARR(490, 100, 'r')}${T(496, 104, 'X')}
${L(100, 100, 100, 35)}${L(100, 35, 240, 35)}${ARR(240, 35, 'r')}${BOX(240, 20, 44, 30, 'G₅')}${L(284, 35, 400, 35)}${L(400, 35, 400, 91)}${ARR(400, 91, 'd')}
${L(290, 100, 290, 155)}${L(290, 155, 264, 155)}${ARR(264, 155, 'l')}${BOX(220, 140, 44, 30, 'G₄')}${L(220, 155, 200, 155)}${L(200, 155, 200, 109)}${ARR(200, 109, 'u')}
${L(450, 100, 450, 190)}${L(450, 190, 60, 190)}${L(60, 190, 60, 109)}${ARR(60, 109, 'u')}
${T(104, 70, 'H₁')}${T(172, 94, 'H₂', 'text-anchor="middle"')}${T(280, 94, 'Y', 'text-anchor="middle"')}
</svg>`;

const SVG_A13 = `<svg viewBox="0 0 410 180" xmlns="http://www.w3.org/2000/svg">
${DOT(20, 30)}${L(20, 30, 100, 30)}<rect x="100" y="20" width="60" height="20" fill="none" ${S} stroke-width="1.5"/>${T(130, 15, 'R₁', 'text-anchor="middle"')}${L(160, 30, 380, 30)}
${L(200, 30, 200, 60)}<rect x="190" y="60" width="20" height="50" fill="none" ${S} stroke-width="1.5"/>${T(220, 90, 'R₂')}${L(200, 110, 200, 150)}
${DOT(200, 30)}${DOT(300, 30)}${L(300, 30, 300, 75)}${L(285, 75, 315, 75)}${L(285, 85, 315, 85)}${L(300, 85, 300, 150)}${T(322, 84, 'C')}${DOT(300, 150)}${DOT(200, 150)}
${L(20, 150, 380, 150)}${DOT(20, 150)}${DOT(380, 30)}${DOT(380, 150)}
${T(28, 95, 'uₑ')}${T(388, 95, 'uₐ')}${L(20, 45, 20, 135)}${ARR(20, 135, 'd')}${L(375, 45, 375, 135)}${ARR(375, 135, 'd')}
</svg>`;

const SVG_A15 = `<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg">
${T(6, 64, 'W')}${L(22, 60, 55, 60)}${ARR(55, 60, 'r')}${SUM(64, 60)}${T(50, 78, '−')}${T(88, 50, 'E')}${L(73, 60, 100, 60)}${ARR(100, 60, 'r')}${BOX(100, 45, 50, 30, 'R(s)')}${L(150, 60, 180, 60)}${ARR(180, 60, 'r')}${BOX(180, 45, 70, 30, '1/(1+4s)')}${L(250, 60, 300, 60)}${ARR(300, 60, 'r')}${SUM(310, 60)}${T(318, 46, '+')}${L(319, 60, 350, 60)}${ARR(350, 60, 'r')}${BOX(350, 45, 60, 30, '2/(1+s)')}${L(410, 60, 520, 60)}${DOT(470, 60)}${ARR(520, 60, 'r')}${T(526, 64, 'X')}
${T(310, 12, 'Z', 'text-anchor="middle"')}${L(310, 16, 310, 44)}${ARR(310, 51, 'd')}
${L(470, 60, 470, 130)}${L(470, 130, 64, 130)}${L(64, 130, 64, 69)}${ARR(64, 69, 'u')}
</svg>`;

export const ANTWORTEN = [
  // ---------------------------------------------------------------- Theorie
  {
    id: 'uk3-a1', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A1',
    titel: 'Steuerung: G_St = 1/G_S, Gründe, Englisch',
    quellen: 'Übungsklausur 3 (Mika) · A1', punkte: 3,
    stichworte: 'steuerung inverse strecke x = w gründe englisch open loop feedforward',
    frage: 'Wie muss eine Steuerung G_St(s) gewählt werden, damit bei bekannter Strecke G_S(s) genau x = w gilt? Nennen Sie zwei Gründe, warum das in der Praxis nicht gelingt. Wie heißt die Steuerung auf Englisch?',
    antwort: [
      { t: 'formel', text: 'x = G_S · G_St · w = w   ⇒   G_St(s) = 1 / G_S(s)  (Inverse der Strecke)' },
      { t: 'p', text: 'Gründe, warum es nicht gelingt:' },
      { t: 'liste', items: [
        'Die Strecke ist nie exakt bekannt bzw. sie ändert sich (Alterung, Parameter).',
        'Störungen z werden nicht erfasst (keine Rückführung, nichts korrigiert).',
        'Die Inverse ist oft nicht realisierbar (Zählergrad > Nennergrad, nicht kausal).',
      ] },
      { t: 'p', text: 'Englisch: open loop control (auch: feedforward control).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/steuerung', text: 'Karte Steuerung' },
    ],
    geprueft: 'Mikas Lösung gegen Festgestellte Fakten (open loop / feedforward) ✓. Kein Rechner nötig.',
  },
  {
    id: 'uk3-a2', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A2',
    titel: 'Regelung: Vorteile, Nachteil, Englisch',
    quellen: 'Übungsklausur 3 (Mika) · A2', punkte: 3,
    stichworte: 'regelung vorteile nachteile steuerung englisch closed loop feedback',
    frage: 'Nennen Sie je zwei Vorteile und einen Nachteil einer Regelung gegenüber einer Steuerung. Wie heißt die Regelung auf Englisch?',
    antwort: [
      { t: 'p', text: 'Vorteile:' },
      { t: 'liste', items: ['Störungen werden ausgeregelt.', 'Modellfehler und Parameteränderungen der Strecke werden ausgeglichen.'] },
      { t: 'p', text: 'Nachteil: Der Regelkreis kann instabil werden bzw. schwingen (außerdem ist eine Messeinrichtung nötig).' },
      { t: 'p', text: 'Englisch: closed loop control (auch: feedback control).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/regelung', text: 'Karte Regelung' },
    ],
    geprueft: 'Gegen Festgestellte Fakten (closed loop / feedback) ✓. Kein Rechner nötig.',
  },
  {
    id: 'uk3-a3', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A3',
    titel: 'Reihen- und Parallelschaltung G₁ = 2/(1+3s), G₂ = 1/s',
    quellen: 'Übungsklausur 3 (Mika) · A3', punkte: 4,
    stichworte: 'reihenschaltung parallelschaltung gesamtübertragungsfunktion bruch skizze',
    frage: [
      { t: 'p', text: 'Gegeben sind G₁(s) = 2/(1 + 3s) und G₂(s) = 1/s. Skizzieren Sie die Reihen- und die Parallelschaltung (Ausgänge addiert) und berechnen Sie jeweils die Gesamtübertragungsfunktion als einen Bruch.' },
    ],
    antwort: [
      { t: 'svg', svg: SVG_A3, unterschrift: 'Links Reihe, rechts Parallel (Ausgänge addiert)' },
      { t: 'formel', text: 'Reihe:    G = G₁ · G₂ = 2/(1 + 3s) · 1/s = 2 / (s(1 + 3s)) = 2 / (3s² + s)' },
      { t: 'formel', text: 'Parallel: G = G₁ + G₂ = 2/(1 + 3s) + 1/s\n             = (2s + 1·(1 + 3s)) / (s(1 + 3s))\n             = (5s + 1) / (3s² + s)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/signalfluss-grundregeln', text: 'Karte Signalfluss-Grundregeln' },
      { t: 'hinweis', text: 'Rechner „Signalfluss → Bausteine“ geht auch, ist aber hier langsamer als die Hand (zwei Brüche). Die Probe steht in den Tests.' },
    ],
    geprueft: 'numpy: Polynom-Zähler/Nenner beider Schaltungen an s = 0,7 und s = 2+j ausgewertet ✓. App-Test (Signalfluss-Bausteine) ✓.',
  },
  {
    id: 'uk3-a4', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A4',
    titel: 'Zusammenhang g(t), h(t), G(s); G = 2/(1+4s)',
    quellen: 'Übungsklausur 3 (Mika) · A4', punkte: 5,
    stichworte: 'impulsantwort sprungantwort übertragungsfunktion zusammenhang ableitung integral pt1',
    frage: 'Wie hängen Impulsantwort g(t), Sprungantwort h(t) und Übertragungsfunktion G(s) zusammen (im Zeit- und im Bildbereich)? Berechnen Sie g(t) und h(t) für G(s) = 2/(1 + 4s) und zeigen Sie damit den Zusammenhang.',
    antwort: [
      { t: 'zwischen', text: 'Zusammenhang' },
      { t: 'formel', text: 'Zeitbereich:  g(t) = dh/dt,   h(t) = ∫₀ᵗ g(τ) dτ\nBildbereich:  G(s) = L{g(t)}  (Dirac δ(t) ↔ 1),   H(s) = G(s)/s  (Sprung σ(t) ↔ 1/s)' },
      { t: 'zwischen', text: 'Rechnung für G(s) = 2/(1 + 4s)' },
      { t: 'formel', text: 'G(s) = 2/(1 + 4s) = (1/2)/(s + 1/4)\ng(t) = (2/4)·e^(−t/4) = 0,5·e^(−t/4)\n\nH(s) = G(s)/s = 2/(s(1 + 4s)) = (1/2)/(s(s + 1/4))\nh(t) = 2·(1 − e^(−t/4))' },
      { t: 'formel', text: 'Probe: dh/dt = 2 · (1/4)·e^(−t/4) = 0,5·e^(−t/4) = g(t) ✓' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Modus „Sprungantwort“, g(s): 2/(1+4s) → h(t) = 2(1 − e^(−t/4)). g(t) ist die Ableitung davon (von Hand). Oder Modus „Inverse Laplace“ mit 2/(1+4s) für g(t).' },
    ],
    geprueft: 'App-Rechner pbz (Sprung: h = 2(1−e^(−t/4))) ✓; numpy: Differenzenquotient von h = g ✓.',
  },
  {
    id: 'uk3-a5', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A5',
    titel: 'Laplace-Regeln, Totzeit, Sprungantwort e^(−2s)/(1+5s)',
    quellen: 'Übungsklausur 3 (Mika) · A5', punkte: 5,
    stichworte: 'laplace rechenregeln totzeit verschiebungssatz sprungantwort e^(-2s) pt1',
    frage: 'Nennen Sie vier Rechenregeln der Laplace-Transformation. Welche Regel beschreibt ein Totzeitglied? Bestimmen Sie die Sprungantwort von G(s) = e^(−2s)/(1 + 5s) im Zeitbereich.',
    antwort: [
      { t: 'liste', items: [
        'Linearität: L{a·f + b·g} = a·F(s) + b·G(s)',
        'Differentiation: L{ḟ(t)} = s·F(s) − f(0)',
        'Integration: L{∫₀ᵗ f dτ} = F(s)/s',
        'Verschiebung (Totzeit): L{f(t − Tₜ)} = e^(−sTₜ)·F(s)',
      ] },
      { t: 'p', text: 'Das Totzeitglied beschreibt der Verschiebungssatz.' },
      { t: 'formel', text: 'H(s) = G(s)/s = e^(−2s) / (s(1 + 5s))\nOhne Totzeit:  1/(s(1 + 5s)) = (1/5)/(s(s + 1/5))  ↔  1 − e^(−t/5)\nVerschiebungssatz (Tₜ = 2):\nh(t) = (1 − e^(−(t−2)/5)) · σ(t − 2)     also h(t) = 0 für t < 2' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/laplace-rechenregeln', text: 'Karte Laplace-Rechenregeln' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ & Sprungantwort' },
      { t: 'hinweis', text: 'Modus „PBZ + h(t)“, G(s) eintippen: e^(-2s)/(1+5s). Der Rechner rechnet erst ohne Totzeit h(t) = 1 − e^(−t/5) und ersetzt dann t durch (t − 2) mit σ(t − 2) (Verschiebungssatz).' },
    ],
    geprueft: 'App-Rechner pbz (Sprung mit Totzeit e^(-2s)/(1+5s)) ✓; numpy: Euler-Simulation PT1 mit um 2 s verzögertem Sprung stimmt mit der Formel überein ✓.',
  },
  {
    id: 'uk3-a6', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A6',
    titel: 'Inverse Laplace: (s+2)/((s+2)²+25) + 10/((s+2)²+25)',
    quellen: 'Übungsklausur 3 (Mika) · A6', punkte: 6,
    stichworte: 'inverse laplace rücktransformation cos sin exponentiell gedämpft schwingung',
    frage: [
      { t: 'p', text: 'Bestimmen Sie die inverse Laplace-Transformierte von' },
      { t: 'formel', text: 'F(s) = (s + 2)/((s + 2)² + 25) + 10/((s + 2)² + 25)' },
      { t: 'p', text: 'mit  e^(−at)·cos(ωt) ○—● (s + a)/((s + a)² + ω²)  und  e^(−at)·sin(ωt) ○—● ω/((s + a)² + ω²).' },
    ],
    antwort: [
      { t: 'formel', text: 'Vergleich: a = 2, ω = 5\n\n(s + 2)/((s + 2)² + 25)  ●—○  e^(−2t)·cos(5t)\n10/((s + 2)² + 25) = 2 · 5/((s + 2)² + 25)  ●—○  2·e^(−2t)·sin(5t)\n\nf(t) = e^(−2t)·(cos(5t) + 2·sin(5t))' },
      { t: 'hinweis', text: 'Der Trick: 10 = 2·ω, also den Zähler auf ω = 5 bringen und den Faktor 2 vorziehen.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'pbz', text: 'Rechner PBZ („Inverse Laplace“)' },
      { t: 'hinweis', text: 'Modus „Inverse Laplace“, Eingabe: (s+2)/((s+2)^2+25)+10/((s+2)^2+25). Ergebnis f(t) = e^(−2t)·cos(5t) + 2e^(−2t)·sin(5t).' },
    ],
    geprueft: 'App-Rechner pbz (Inverse Laplace) ✓; numpy: numerisches Laplace-Integral von f(t) bei s = 0,5 / 1 / 3 gleich F(s) ✓.',
  },
  {
    id: 'uk3-a7', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A7',
    titel: 'Totzeit, DT₁, PI, PD, IT₁: G(s) und Sprungantwort',
    quellen: 'Übungsklausur 3 (Mika) · A7', punkte: 8,
    stichworte: 'totzeit dt1 pi pd it1 übertragungsglieder sprungantwort skizze grundglieder',
    frage: 'Nennen Sie für die folgenden Übertragungsglieder die Übertragungsfunktion und zeichnen Sie die schematische Sprungantwort (Einheitssprung, beschriftet): Totzeitglied, DT₁-Glied, PI-Glied, PD-Glied, IT₁-Glied.',
    antwort: [
      { t: 'tabelle', kopf: ['Glied', 'G(s)', 'h(t)'], zeilen: [
        ['Totzeit', 'e^(−Tₜ·s)', 'σ(t − Tₜ)'],
        ['DT₁', 'T_D·s / (1 + T·s)', '(T_D/T)·e^(−t/T)'],
        ['PI', 'K_P·(1 + 1/(Tₙ·s))', 'K_P + K_P·t/Tₙ'],
        ['PD', 'K_P·(1 + T_V·s)', 'K_P·σ(t) + K_P·T_V·δ(t)'],
        ['IT₁', 'K / (s(1 + T·s))', 'K·(t − T·(1 − e^(−t/T)))'],
      ] },
      { t: 'svg', svg: SVG_A7, unterschrift: 'Sprungantworten h(t) bei Einheitssprung (gestrichelt: Tangente/Asymptote)' },
      { t: 'hinweis', text: 'PI: Die Gerade schneidet die t-Achse bei −Tₙ. IT₁: nähert sich der Geraden K·(t − T). PD: Dirac-Pfeil bei t = 0 mit Gewicht K_P·T_V.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/grundglieder', text: 'Karte Grundglieder' },
      { t: 'link', ziel: 'a/regler-sprungantworten', text: 'Karte Regler-Sprungantworten (PI, PD)' },
      { t: 'link', ziel: 'a/v04-totzeit-it1', text: 'Karte Totzeit und IT₁ (V04)' },
    ],
    geprueft: 'Formeln gegen Mikas Lösung geprüft (PDF-Seite angesehen), IT₁ und DT₁ per Rücktransformation (PBZ-Rechner, K/(s(1+Ts))) plausibilisiert. Kein Rechenwerkzeug nötig.',
  },
  {
    id: 'uk3-a8', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A8',
    titel: 'PT₁ 10/(1+0,5s): Frequenzgang, dB, Eckfrequenz, Bode',
    quellen: 'Übungsklausur 3 (Mika) · A8', punkte: 8,
    stichworte: 'frequenzgang betrag phase db eckfrequenz bode asymptoten pt1 amplitudengang phasengang',
    frage: [
      { t: 'p', text: 'Gegeben ist das PT₁-Glied G(s) = 10/(1 + 0,5s).' },
      { t: 'liste', items: [
        'a) Geben Sie den Frequenzgang G(jω) sowie Betrag |G(jω)| und Phase φ(ω) an.',
        'b) Bestimmen Sie die Verstärkung in dB und die Eckfrequenz ω_E.',
        'c) Berechnen Sie Betrag (auch in dB) und Phase bei ω = ω_E.',
        'd) Skizzieren Sie das Bode-Diagramm mit Asymptoten (Amplituden- und Phasengang).',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) Frequenzgang (s = jω)' },
      { t: 'formel', text: 'G(jω) = 10 / (1 + 0,5jω)\n|G(jω)| = 10 / √(1 + 0,25·ω²)\nφ(ω) = −arctan(0,5·ω)' },
      { t: 'zwischen', text: 'b) Verstärkung und Eckfrequenz' },
      { t: 'formel', text: '20·log₁₀(10) = 20 dB\nω_E = 1/T = 1/0,5 = 2 s⁻¹' },
      { t: 'zwischen', text: 'c) bei ω = ω_E = 2' },
      { t: 'formel', text: '|G(j2)| = 10/√(1 + 0,25·4) = 10/√2 ≈ 7,07\n20·log₁₀(7,07) ≈ 17 dB  (= 20 dB − 3 dB)\nφ(2) = −arctan(1) = −45°' },
      { t: 'zwischen', text: 'd) Bode-Diagramm' },
      { t: 'svg', svg: SVG_A8, unterschrift: 'Bode-Diagramm (Asymptoten gestrichelt, echte Kurve durchgezogen)' },
      { t: 'p', text: 'Amplitude: waagrecht bei 20 dB bis ω_E, danach −20 dB/Dekade. Phase: 0° bis ω_E/10, dann Abfall auf −90° bei 10·ω_E, bei ω_E genau −45°.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/v03-bode-diagramm', text: 'Karte Bode-Diagramm (V03)' },
      { t: 'hinweis', text: 'Kein App-Rechner für Frequenzgang/Bode. Mit dem Taschenrechner die Werte aus a)–c) einsetzen. Zeitkonstante/Verstärkung zur Kontrolle: Rechner PT2 geht nur für PT2.' },
    ],
    geprueft: 'numpy: |G(j2)| = 7,0711, 16,99 dB, φ = −45,0°; 20·log10(10) = 20 dB ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk3-a9', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A9',
    titel: 'Hurwitz n = 4 allgemein, N_A und N_B prüfen',
    quellen: 'Übungsklausur 3 (Mika) · A9', punkte: 8,
    stichworte: 'hurwitz matrix unterdeterminanten n=4 stabilität allgemein',
    frage: [
      { t: 'p', text: 'Geben Sie für den Nennergrad n = 4 die Hurwitz-Matrix und die Unterdeterminanten H₁ bis H₄ allgemein an. Prüfen Sie damit' },
      { t: 'formel', text: 'N_A(s) = s⁴ + 10s³ + 35s² + 50s + 24     und     N_B(s) = s⁴ + 2s³ + 3s² + 10s + 8.' },
    ],
    antwort: [
      { t: 'formel', text: 'N(s) = a₄s⁴ + a₃s³ + a₂s² + a₁s + a₀\n\n      | a₃  a₄  0   0  |\nH  =  | a₁  a₂  a₃  a₄ |\n      | 0   a₀  a₁  a₂ |\n      | 0   0   0   a₀ |\n\nH₁ = a₃\nH₂ = a₃a₂ − a₄a₁\nH₃ = a₃a₂a₁ − a₄a₁² − a₃²a₀\nH₄ = a₀·H₃' },
      { t: 'formel', text: 'N_A: a₄ = 1, a₃ = 10, a₂ = 35, a₁ = 50, a₀ = 24\nH₁ = 10\nH₂ = 10·35 − 1·50 = 300\nH₃ = 10·35·50 − 1·50² − 10²·24 = 17500 − 2500 − 2400 = 12600\nH₄ = 24·12600 = 302400\nAlle Hᵢ > 0  ⇒  stabil' },
      { t: 'formel', text: 'N_B: a₄ = 1, a₃ = 2, a₂ = 3, a₁ = 10, a₀ = 8\nH₁ = 2\nH₂ = 2·3 − 1·10 = −4 < 0  ⇒  instabil' },
      { t: 'hinweis', text: 'Zur Probe: Pole von N_B sind −1, −2 und 0,5 ± 1,94j (rechts!). Pole von N_A: −1, −2, −3, −4. Bei H₂ < 0 darf man sofort aufhören (Rest ausrechnen kostet nur Zeit).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'hurwitz', text: 'Rechner Hurwitz' },
      { t: 'hinweis', text: 'Modus „Polynom“, Eingabe: s^4+10s^3+35s^2+50s+24, danach s^4+2s^3+3s^2+10s+8. Die App zeigt H₃ mit Laplace-Entwicklung (D₁, D₂) und kommt auf dasselbe H₃ = 12600 bzw. −72 (H₄ = −576). Die allgemeine Matrix (a₃ … a₀) schreibt man selbst hin.' },
      { t: 'link', ziel: 'a/hurwitz-kriterium', text: 'Karte Hurwitz-Kriterium' },
    ],
    geprueft: 'App-Rechner hurwitz (H = 10/300/12600/302400 und 2/−4/−72/−576) ✓; numpy: Determinanten der 4×4-Matrix und np.roots ✓.',
  },
  {
    id: 'uk3-a10', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A10',
    titel: 'DGL → G(s), Nullstellen, statische Verstärkung, Stabilität',
    quellen: 'Übungsklausur 3 (Mika) · A10', punkte: 10,
    stichworte: 'differentialgleichung übertragungsfunktion nullstellen statische verstärkung stabilität pole',
    frage: [
      { t: 'p', text: 'Gegeben sei folgende DGL:' },
      { t: 'formel', text: '84·x⃛ₐ(t) + 68·ẍₐ(t) + 15·ẋₐ(t) + xₐ(t) = 9·ẍₑ(t) + 55·ẋₑ(t) + 6·xₑ(t)' },
      { t: 'p', text: 'Bilden Sie die Übertragungsfunktion und berechnen Sie die Nullstellen. Bestimmen Sie die statische Verstärkung. Wie gehen Sie weiter vor, um die Stabilität zu prüfen, und was muss generell erfüllt sein? (x⃛ₐ = dritte Ableitung)' },
    ],
    antwort: [
      { t: 'formel', text: 'Laplace (Anfangswerte 0):  84s³·Xₐ + 68s²·Xₐ + 15s·Xₐ + Xₐ = 9s²·Xₑ + 55s·Xₑ + 6·Xₑ\n(84s³ + 68s² + 15s + 1)·Xₐ = (9s² + 55s + 6)·Xₑ\n\nG(s) = Xₐ/Xₑ = (9s² + 55s + 6) / (84s³ + 68s² + 15s + 1)' },
      { t: 'formel', text: 'Nullstellen: 9s² + 55s + 6 = 0   | : 9\ns² + (55/9)·s + 6/9 = 0\ns₁,₂ = −55/18 ± √((55/18)² − 6/9) = −55/18 ± √(3025/324 − 216/324) = (−55 ± 53)/18\ns₀₁ = −1/9,   s₀₂ = −6' },
      { t: 'formel', text: 'Statische Verstärkung: K = G(0) = 6/1 = 6' },
      { t: 'p', text: 'Stabilität: Pole = Nullstellen des Nenners 84s³ + 68s² + 15s + 1 berechnen (oder Hurwitz auf den Nenner). Stabil genau dann, wenn alle Pole Re{s} < 0 haben (linke Halbebene). Die Nullstellen sind für die Stabilität egal.' },
      { t: 'hinweis', text: 'Zur Kontrolle: Nenner = (2s + 1)(6s + 1)(7s + 1), Pole −1/2, −1/6, −1/7, also stabil.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'dgl', text: 'Rechner DGL → G(s)' },
      { t: 'hinweis', text: "Eingabe: 84x_a'''+68x_a''+15x_a'+x_a=9x_e''+55x_e'+6x_e (drei Striche = dritte Ableitung von x_a). Die App liefert G(s), Nullstellen −1/9 und −6, Pole −1/2, −1/6, −1/7 und die Stabilitätsaussage. Achtung: Mit vier Strichen bei x_a (falsch abgetippt) wäre das System instabil." },
    ],
    geprueft: 'App-Rechner dgl (G, Nullstellen −1/9, −6, Pole −1/2, −1/6, −1/7) ✓; numpy np.roots ✓. Mikas Lösung stimmt (PDF-Bild: dritte Ableitung bei x_a).',
  },
  {
    id: 'uk3-a11', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A11',
    titel: 'Polynomdivision 40s³+18s²−3s−1, s₁ = −1/5',
    quellen: 'Übungsklausur 3 (Mika) · A11', punkte: 8,
    stichworte: 'polynomdivision polstelle pole stabilität bekannte nullstelle pq',
    frage: [
      { t: 'p', text: 'Gegeben sei' },
      { t: 'formel', text: 'G(s) = 1 / (40s³ + 18s² − 3s − 1)' },
      { t: 'p', text: 'mit der bekannten Polstelle s₁ = −1/5. Bestimmen Sie die übrigen Pole mit einer Polynomdivision und beurteilen Sie die Stabilität.' },
    ],
    antwort: [
      { t: 'formel', text: '(40s³ + 18s² − 3s − 1) : (5s + 1) = 8s² + 2s − 1\n−(40s³ +  8s²)\n──────────────\n        10s² − 3s\n      −(10s² + 2s)\n      ─────────────\n              −5s − 1\n            −(−5s − 1)\n            ──────────\n                    0' },
      { t: 'formel', text: '8s² + 2s − 1 = 0\ns₂,₃ = (−2 ± √(4 + 32)) / 16 = (−2 ± 6)/16\ns₂ = 1/4,   s₃ = −1/2\n\nPole: s₁ = −1/5,  s₂ = +1/4,  s₃ = −1/2' },
      { t: 'p', text: 'Der Pol s₂ = +1/4 liegt in der rechten Halbebene: das System ist instabil. (Schon an den negativen Koeffizienten −3 und −1 erkennbar.)' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'polynom', text: 'Rechner Polynom & Polstellen' },
      { t: 'hinweis', text: 'Modus „Polynom“, Eingabe: 40s^3+18s^2-3s-1, bekannte Nullstelle: -1/5. Die App zeigt die Division sowohl durch (s + 1/5) (Rest 40s² + 10s − 5) als auch durch (5s + 1) wie der Prof (Rest 8s² + 2s − 1).' },
    ],
    geprueft: 'App-Rechner polynom (Rest 8s²+2s−1, Pole −1/5, 1/4, −1/2, instabil) ✓; numpy polydiv/roots ✓.',
  },
  {
    id: 'uk3-a12', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A12',
    titel: 'Signalflussbild mit G₁…G₅, innerer Kreis zuerst',
    quellen: 'Übungsklausur 3 (Mika) · A12', punkte: 8,
    stichworte: 'signalflussbild hilfsgrößen übertragungsfunktion innerer kreis gegenkopplung g5 vorwärtszweig',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes Signalflussbild:' },
      { t: 'svg', svg: SVG_A12, unterschrift: 'Von W: Summationsstelle (−X), dann G₁, Summationsstelle (−G₄), G₂, G₃, Summationsstelle (+). G₅ parallel zu G₁G₂G₃ ab dem Abzweig nach der ersten Summationsstelle. Rückführung von X auf die erste Summationsstelle.' },
      { t: 'p', text: 'Berechnen Sie die Übertragungsfunktion G(s) = X/W mit Hilfsgrößen. Der Lösungsweg soll ersichtlich sein. Schließen Sie zuerst den inneren Kreis.' },
    ],
    antwort: [
      { t: 'formel', text: 'Hilfsgrößen:\nH₁ = W − X\nH₂ = G₁·H₁ − G₄·Y\nY  = G₂·H₂\nX  = G₃·Y + G₅·H₁' },
      { t: 'formel', text: 'Innerer Kreis (Y einsetzen):\nY = G₂·(G₁H₁ − G₄Y)   ⇒   Y·(1 + G₂G₄) = G₁G₂·H₁\nY = G₁G₂/(1 + G₂G₄) · H₁' },
      { t: 'formel', text: 'X = G₃·Y + G₅·H₁ = [G₁G₂G₃/(1 + G₂G₄) + G₅]·H₁\n  = [G₁G₂G₃ + G₅(1 + G₂G₄)]/(1 + G₂G₄) · (W − X)' },
      { t: 'formel', text: 'X·[1 + (G₁G₂G₃ + G₅(1 + G₂G₄))/(1 + G₂G₄)] = (G₁G₂G₃ + G₅(1 + G₂G₄))/(1 + G₂G₄) · W\n\nG = X/W = [G₁G₂G₃ + G₅(1 + G₂G₄)] / [1 + G₂G₄ + G₁G₂G₃ + G₅(1 + G₂G₄)]' },
      { t: 'hinweis', text: 'Ausmultipliziert (so gibt es die App aus): G = (G₅ + G₁G₂G₃ + G₂G₄G₅) / (1 + G₅ + G₂G₄ + G₁G₂G₃ + G₂G₄G₅).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'signalfluss', text: 'Rechner Signalfluss' },
      { t: 'hinweis', text: 'Reiter „Hilfsgrößen“, Gleichungen: H1 = W − X · H2 = G1·H1 − G4·Y · Y = G2·H2 · X = G3·Y + G5·H1; Eingang W, Ausgang X. Oder Reiter „Bausteine“: Gegenkopplung (vorwärts: Parallel aus [Reihe G₁, Gegenkopplung(G₂, G₄), G₃] und G₅; rückwärts: 1). Die Bausteine rechnen genau „innerer Kreis zuerst“.' },
    ],
    geprueft: 'App-Rechner signalfluss (Hilfsgrößen und Bausteine, gleiches Ergebnis wie Mika) ✓; numpy: lineares Gleichungssystem mit Zufallswerten für G₁…G₅ ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk3-a13', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A13',
    titel: 'RC-Netzwerk: R₁ in Reihe, R₂ ‖ C am Ausgang',
    quellen: 'Übungsklausur 3 (Mika) · A13', punkte: 6,
    stichworte: 'netzwerk spannungsteiler impedanzen pt1 r1 r2 c parallel k t',
    frage: [
      { t: 'p', text: 'Gegeben sei folgendes Netzwerk (iₐ = 0):' },
      { t: 'svg', svg: SVG_A13, unterschrift: 'R₁ in Reihe; R₂ und C parallel; uₐ liegt an C (und R₂)' },
      { t: 'p', text: 'Bestimmen Sie G(s) = Uₐ(s)/Uₑ(s) mit dem Spannungsteiler und Impedanzen. Bringen Sie das Ergebnis in die Form K/(1 + Ts) und bestimmen Sie K und T für R₁ = R₂ = 2 kΩ und C = 1 mF.' },
    ],
    antwort: [
      { t: 'formel', text: 'Z_q = R₂ ‖ 1/(sC) = R₂ / (1 + R₂Cs)\n\nG = Z_q/(R₁ + Z_q) = [R₂/(1 + R₂Cs)] / [R₁ + R₂/(1 + R₂Cs)]\n  = R₂ / (R₁(1 + R₂Cs) + R₂)\n  = R₂ / (R₁ + R₂ + R₁R₂C·s)\n  = [R₂/(R₁ + R₂)] / [1 + R₁R₂C/(R₁ + R₂)·s]      (PT₁)' },
      { t: 'formel', text: 'K = R₂/(R₁ + R₂) = 2000/4000 = 0,5\nT = R₁R₂C/(R₁ + R₂) = 2000·2000·0,001/4000 = 1 s\n\nG(s) = 0,5/(1 + s)' },
      { t: 'hinweis', text: 'Probe s = 0: Kondensator offen, nur Spannungsteiler R₂/(R₁ + R₂) = 0,5 ✓.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'netzwerk', text: 'Rechner RC/RL/RLC-Netzwerk' },
      { t: 'hinweis', text: 'Längsglied Z₁: R1, Querglied Z₂: R2||C (zwei Querelemente parallel mit „||“). Werte: R1 = 2k, R2 = 2k, C = 1m. Ergebnis G = R₂/(R₁+R₂+sR₁R₂C), K = 0,5, T = 1 s.' },
    ],
    geprueft: 'App-Rechner netzwerk (G, K = 0,5, T = 1 s) ✓; numpy: |G(jω)| aus komplexen Impedanzen gegen 0,5/(1+jω) bei ω = 0,1, 1, 5 ✓.',
  },
  {
    id: 'uk3-a14', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A14',
    titel: 'Zustandsraum RNF von (3s+6)/(2s³+12s²+22s+12)',
    quellen: 'Übungsklausur 3 (Mika) · A14', punkte: 8,
    stichworte: 'zustandsraum regelungsnormalform a b c d dimensionen eigenwerte sprungfähig',
    frage: [
      { t: 'p', text: 'Gegeben sei G(s) = (3s + 6)/(2s³ + 12s² + 22s + 12). Überführen Sie das System in die Zustandsraumdarstellung in Regelungsnormalform. Geben Sie A, b, cᵀ und d an. Welche Dimensionen haben sie? Wann wäre d ≠ 0? Welche Eigenwerte hat A (Hinweis: s³ + 6s² + 11s + 6 = (s + 1)(s + 2)(s + 3))?' },
    ],
    antwort: [
      { t: 'formel', text: 'Durch 2 teilen (Nenner normieren, höchste Potenz = 1):\nG(s) = (1,5s + 3)/(s³ + 6s² + 11s + 6)\na₀ = 6, a₁ = 11, a₂ = 6;   b₀ = 3, b₁ = 1,5, b₂ = 0' },
      { t: 'formel', text: '      |  0    1    0 |        | 0 |\nA  =  |  0    0    1 |    b = | 0 |    cᵀ = [3  1,5  0]    d = 0\n      | −6  −11  −6 |        | 1 |' },
      { t: 'p', text: 'Dimensionen: A (3×3), b (3×1), cᵀ (1×3), d (1×1) (SISO, n = 3).' },
      { t: 'p', text: 'd ≠ 0 wäre es, wenn Zählergrad = Nennergrad (sprungfähiges System, Durchgriff).' },
      { t: 'p', text: 'Eigenwerte von A = Pole von G(s) = Nullstellen von s³ + 6s² + 11s + 6: λ₁ = −1, λ₂ = −2, λ₃ = −3.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'zustandsraum', text: 'Rechner Zustandsraum (RNF)' },
      { t: 'hinweis', text: 'Zähler: 3s+6, Nenner: 2s^3+12s^2+22s+12. Die App teilt durch 2 und gibt A, b, cᵀ, d, die Dimensionen und die SISO-Einordnung aus. Eigenwerte: Rechner Polynom mit s^3+6s^2+11s+6.' },
    ],
    geprueft: 'App-Rechner zustandsraum (A, b, cᵀ = [3, 3/2, 0], d = 0) ✓; numpy: eig(A) = −1, −2, −3 und cᵀ(sI−A)⁻¹b = G(s) bei s = 1 und 2+j ✓.',
  },
  {
    id: 'uk3-a15', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'A15',
    titel: 'Regelkreis R · 1/(1+4s) · Z · 2/(1+s): P- und PI-Regler',
    quellen: 'Übungsklausur 3 (Mika) · A15', punkte: 10,
    stichworte: 'regelkreis bleibende regelabweichung p-regler pi-regler störung sprung endwertsatz stabilität integrator',
    frage: [
      { t: 'p', text: 'Gegeben sei der Regelkreis' },
      { t: 'svg', svg: SVG_A15, unterschrift: 'Z greift zwischen G₁ = 1/(1+4s) und G₂ = 2/(1+s) an (positiv)' },
      { t: 'liste', items: [
        'a) Stellen Sie E(s) in Abhängigkeit von W(s) und Z(s) auf.',
        'b) P-Regler K_P = 4,5: Bestimmen Sie die bleibende Regelabweichung für einen Einheitssprung von w (mit z = 0) und für einen Einheitssprung von z (mit w = 0).',
        'c) PI-Regler mit K_P = 4,5, Tₙ = 4: Bestimmen Sie beide bleibenden Regelabweichungen erneut.',
        'd) Prüfen Sie in b) und c) die Stabilität des geschlossenen Kreises. Wo muss ein Integrator sitzen, damit eine Sprungstörung vollständig ausgeregelt wird?',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) E(s)' },
      { t: 'formel', text: 'G₀ = R·G₁·G₂ = R · 2/((1 + 4s)(1 + s)),   G₂ = 2/(1 + s)\nX = G₂·(Z + R·G₁·E),   E = W − X\nE·(1 + G₀) = W − G₂·Z\n\nE(s) = 1/(1 + G₀)·W(s) − G₂/(1 + G₀)·Z(s)' },
      { t: 'zwischen', text: 'b) P-Regler, R = 4,5' },
      { t: 'formel', text: 'G₀(0) = 4,5·2 = 9\nw-Sprung: e∞ = 1/(1 + G₀(0)) = 1/10 = 0,1\nz-Sprung: e∞ = −G₂(0)/(1 + G₀(0)) = −2/10 = −0,2' },
      { t: 'zwischen', text: 'c) PI-Regler, R = 4,5·(1 + 4s)/(4s)' },
      { t: 'formel', text: 'G₀ = 4,5(1 + 4s)/(4s) · 2/((1 + 4s)(1 + s)) = 9/(4s(1 + s))   ((1 + 4s) kürzt sich)\nw: e∞ = lim s→0 s·[4s(1 + s)/(4s(1 + s) + 9)]·1/s = 0\nz: e∞ = lim s→0 s·[−8s/(4s(1 + s) + 9)]·1/s = 0' },
      { t: 'zwischen', text: 'd) Stabilität' },
      { t: 'formel', text: 'P:  N₀ + Z₀ = (1 + 4s)(1 + s) + 9 = 4s² + 5s + 10\nPI: 4s(1 + s) + 9 = 4s² + 4s + 9\nGrad 2, alle Koeffizienten > 0  ⇒  beide Kreise stabil' },
      { t: 'p', text: 'Der Integrator muss vor der Störeingriffsstelle sitzen (im Regler oder in G₁), nicht dahinter in G₂.' },
      { t: 'hinweis', text: 'Beim PI-Regler kürzt sich (1 + 4s) wegen Tₙ = 4 = T₁ der Strecke. Das charakteristische Polynom der ungekürzten Form hat zusätzlich den Pol −1/4 (links, ebenfalls stabil).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'regelkreis', text: 'Rechner Regelkreis & Endwertsatz' },
      { t: 'hinweis', text: 'R: 4,5 (P) bzw. 4,5(1+4s)/(4s) (PI); G1: 1/(1+4s); G2: 2/(1+s). Ergebnis: P e∞ Sprung 0,1 und Störsprung −0,2; PI beide 0; Pole 4s²+5s+10 bzw. 4s²+4s+9 links. Rampen und Parabeln ignorieren, die Aufgabe fragt nur Sprung.' },
    ],
    geprueft: 'App-Rechner regelkreis (P: 0,1 / −0,2, PI: 0 / 0, stabil) ✓; numpy: Endwerte aus den Polynomen und np.roots der charakteristischen Polynome ✓.',
  },

  // ---------------------------------------------------------------- Python
  {
    id: 'uk3-p1', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'P1',
    titel: 'Import ohne Präfix, „pip“',
    quellen: 'Übungsklausur 3 (Mika) · P1', punkte: 2,
    stichworte: 'python import control matlab tf pip paketmanager',
    frage: 'Wie lautet die Importzeile, damit Funktionen wie tf() ohne Präfix aufgerufen werden können? Wofür steht „pip“?',
    antwort: [
      { t: 'formel', text: 'from control.matlab import *' },
      { t: 'p', text: 'pip = „pip installs packages“ (Paketmanager von Python, installiert Pakete, z. B. pip install control).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/python-interpreter-pip', text: 'Karte Interpreter und pip' },
    ],
    geprueft: 'Gegen Musterlösungen K1–K3 (Importzeilen, pip) ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk3-p2', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'P2',
    titel: 'Ausgabe: Dictionary regler',
    quellen: 'Übungsklausur 3 (Mika) · P2', punkte: 3,
    stichworte: 'python ausgabe dictionary dict for len print schlüssel',
    frage: [
      { t: 'p', text: 'Notieren Sie die Ausgabe des folgenden Programms.' },
      { t: 'formel', text: 'regler = {"P": 1, "PI": 2, "PID": 3}\nregler["PD"] = 4\nfor name in regler:\n    print(name, regler[name])\nprint(len(regler))' },
    ],
    antwort: [
      { t: 'formel', text: 'P 1\nPI 2\nPID 3\nPD 4\n4' },
      { t: 'hinweis', text: 'Ein Dictionary behält die Einfügereihenfolge: der neue Schlüssel „PD“ steht hinten. len = Anzahl der Einträge = 4. Mit einem Leerzeichen zwischen Name und Zahl (print mit Komma).' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen (zur Kontrolle)' },
      { t: 'hinweis', text: 'Programm abtippen (Einrückung mit 4 Leerzeichen) und ausführen.' },
    ],
    geprueft: 'Mit python3 ausgeführt: identische Ausgabe ✓ (Test ruft python3 auf).',
  },
  {
    id: 'uk3-p3', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'P3',
    titel: 'Lückentext: polymul, tf, feedback, pole, roots, step',
    quellen: 'Übungsklausur 3 (Mika) · P3', punkte: 5,
    stichworte: 'python lückentext polymul feedback pole roots step ylabel title show tf',
    frage: [
      { t: 'p', text: 'Ergänzen Sie die fehlenden Stellen <01>–<10>.' },
      { t: 'formel', text: `import numpy as np
import control
from control.matlab import *
import matplotlib.pyplot as plt

# Nenner (s+1)(s+2)(s+3) ausmultiplizieren
nenner = np.<01>(np.polymul([1, 1], [1, 2]), [1, <02>])
print(nenner)  # Ausgabe: [ 1  6 11  6]

# Strecke G(s) = 2/((s+1)(s+2)(s+3))
G_s = tf([<03>], nenner)

# Geschlossener Kreis mit P-Regler K_P = 30
K_P = 30
G_W = <04>(K_P*G_s, 1)

# Pole des geschlossenen Kreises
print(<05>(G_W))

# Nullstellen des Polynoms s^3 + 6s^2 + 11s + 66
print(np.<06>([1, 6, 11, 66]))

# Sprungantwort
h, t = <07>(G_W)
plt.plot(t, h)
plt.<08>('h(t)')
plt.<09>('Sprungantwort K_P = 30')
plt.<10>()` },
    ],
    antwort: [
      { t: 'tabelle', kopf: ['Lücke', 'Lösung', 'Warum'], zeilen: [
        ['<01>', 'polymul', 'Zwei Polynome multiplizieren: (s+1)(s+2) mal (s+3)'],
        ['<02>', '3', 'dritter Faktor (s+3)'],
        ['<03>', '2', 'Zähler der Strecke 2/(...)'],
        ['<04>', 'feedback', 'Gegenkopplung mit Rückführung 1: feedback(K_P·G_s, 1)'],
        ['<05>', 'pole', 'Pole des Systems'],
        ['<06>', 'roots', 'Nullstellen eines Polynoms in numpy'],
        ['<07>', 'step', 'Sprungantwort, liefert h und t'],
        ['<08>', 'ylabel', 'Achsenbeschriftung y („h(t)“)'],
        ['<09>', 'title', 'Titel'],
        ['<10>', 'show', 'Diagramm anzeigen'],
      ] },
      { t: 'hinweis', text: 'Bonus (Mika): Der geschlossene Kreis hat das Polynom s³ + 6s² + 11s + 66 mit Polen −6 und ±j3,32: Dauerschwingung (K_P = 30 ist K_P,krit). Das stimmt: 6·11 = 6 + 2·K_P ⇒ K_P,krit = 30.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/python-spickzettel', text: 'Spickzettel: Welche Lücke gehört wohin?' },
      { t: 'link', ziel: 'python-ausfuehren', text: 'Python ausführen (zur Kontrolle, nur Standard-Python, kein numpy/control)' },
    ],
    geprueft: 'numpy: polymul gibt [1 6 11 6] ✓; Pole des Kreises −6, ±j3,3166 ✓ (np.roots von [1,6,11,66]). python-control ist nicht installiert (nur Lücken geprüft, Syntax gegen Musterlösungen K1–K3).',
  },

  // ---------------------------------------------------------------- SPS
  {
    id: 'uk3-s1', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'S1',
    titel: 'Adresse %A4.6 „Motor_Ein“, Byte/Word/DWord',
    quellen: 'Übungsklausur 3 (Mika) · S1', punkte: 2,
    stichworte: 'sps adresse %a4.6 ausgang byte word dword bit',
    frage: 'Erklären Sie die Adresse %A4.6 „Motor_Ein“. Wie viele Bit haben BYTE, WORD und DWORD?',
    antwort: [
      { t: 'formel', text: '%A4.6 „Motor_Ein“\n%A  = Ausgang\n4   = Byteadresse\n6   = Bitadresse (Bit 6 von Byte 4)\n„Motor_Ein“ = Variablenname (symbolischer Name)' },
      { t: 'formel', text: 'BYTE = 8 Bit,  WORD = 16 Bit,  DWORD = 32 Bit' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-adressen', text: 'Karte Adressierung' },
      { t: 'link', ziel: 'a/sps-bits-bytes', text: 'Karte Bits und Bytes' },
    ],
    geprueft: 'Gegen Karte sps-adressen / sps-bits-bytes (Ü11 S1) ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk3-s2', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'S2',
    titel: 'Zeitglieder TP, TON, TOF mit Beispielen',
    quellen: 'Übungsklausur 3 (Mika) · S2', punkte: 2,
    stichworte: 'sps zeitglieder tp ton tof impuls einschaltverzögerung ausschaltverzögerung beispiel',
    frage: 'Erläutern Sie die Zeitglieder TP, TON und TOF und nennen Sie je ein Anwendungsbeispiel.',
    antwort: [
      { t: 'tabelle', kopf: ['Glied', 'Verhalten', 'Beispiel'], zeilen: [
        ['TP (Impuls)', 'Bei positiver Flanke an IN: Q = 1 für die feste Zeit PT, egal wie lange IN anliegt', 'Entprellen, Hupe 2 s'],
        ['TON (Einschaltverzögerung)', 'Q wird erst 1, wenn IN die Zeit PT ununterbrochen 1 war. Fällt IN weg, sofort Q = 0', 'Ölpumpe läuft vor dem Motor an'],
        ['TOF (Ausschaltverzögerung)', 'Q folgt IN sofort auf 1, fällt erst PT nach IN = 0 ab', 'Lüfternachlauf'],
      ] },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/v10-timer-tp', text: 'Karte TP (V10)' },
      { t: 'link', ziel: 'a/v10-timer-ton', text: 'Karte TON (V10)' },
      { t: 'link', ziel: 'a/v10-timer-tof', text: 'Karte TOF (V10)' },
    ],
    geprueft: 'Gegen Karten v10-timer-tp/ton/tof und sps-theorie (TON/TOF-Beschreibung) ✓. Mikas Lösung stimmt.',
  },
  {
    id: 'uk3-s3', bereich: 'uebungsklausur', klausur: 'UK3', nr: 'S3',
    titel: 'Förderband mit Start, Stopp (Öffner), Not-Aus, Lüfternachlauf 10 s',
    quellen: 'Übungsklausur 3 (Mika) · S3', punkte: 6,
    stichworte: 'sps förderband start stopp not-aus öffner schließer belegungsliste sr flipflop tof lüfter nachlauf',
    frage: [
      { t: 'p', text: 'Ein Förderband wird mit einem Start-Taster (Schließer), einem Stopp-Taster (Öffner) und einem Not-Aus (Öffner) bedient. Der Motor soll nach Start laufen, bis Stopp oder Not-Aus betätigt wird. Ein Kühllüfter soll nach dem Abschalten des Motors noch 10 s nachlaufen.' },
      { t: 'liste', items: [
        'a) Erstellen Sie eine Belegungsliste (Ein- und Ausgänge mit Adresse).',
        'b) Entwerfen Sie das Netzwerk für den Motor. Welches Flipflop verwenden Sie und warum?',
        'c) Welches Zeitglied verwenden Sie für den Lüfter und wie wird es beschaltet?',
      ] },
    ],
    antwort: [
      { t: 'zwischen', text: 'a) Belegungsliste' },
      { t: 'tabelle', kopf: ['Adresse', 'Name', 'Typ'], zeilen: [
        ['%E0.0', 'Start', 'Taster, Schließer (NO)'],
        ['%E0.1', 'Stopp', 'Taster, Öffner (NC): Ruhezustand = 1'],
        ['%E0.2', 'NotAus', 'Öffner (NC): Ruhezustand = 1'],
        ['%A0.0', 'Motor', 'Ausgang'],
        ['%A0.1', 'Luefter', 'Ausgang'],
      ] },
      { t: 'zwischen', text: 'b) Motor: SR-Flipflop (Rücksetzen dominant)' },
      { t: 'formel', text: 'S  = Start (%E0.0)\nR  = NICHT Stopp ODER NICHT NotAus     (Öffner geben im Ruhezustand 1, gedrückt 0)\nQ  = Motor (%A0.0)\n\nSCL: "Motor" := ("Start" OR "Motor") AND "Stopp" AND "NotAus";' },
      { t: 'p', text: 'Grund für Rücksetzen dominant: Merkregel „Aus vor Ein“. Bei gleichzeitigem Start und Stopp bleibt der Motor aus.' },
      { t: 'zwischen', text: 'c) Lüfter: TOF (Ausschaltverzögerung)' },
      { t: 'formel', text: 'IN = Motor (%A0.0),  PT = T#10s,  Q → Lüfter (%A0.1)\nDer Lüfter läuft mit dem Motor an und 10 s nach dem Abschalten weiter.' },
      { t: 'zwischen', text: 'Mit der App' },
      { t: 'link', ziel: 'a/sps-selbsthaltung', text: 'Karte Selbsthaltung / „Aus vor Ein“' },
      { t: 'link', ziel: 'a/v09-sps-flipflop-dominanz', text: 'Karte SR-/RS-Flipflop' },
      { t: 'link', ziel: 'a/v10-timer-tof', text: 'Karte TOF' },
      { t: 'link', ziel: 'a/sps-schliesser-oeffner', text: 'Karte Schließer/Öffner' },
    ],
    geprueft: 'Logik per Wahrheitstabelle durchgespielt (Selbsthaltung aus SCL-Zeile = SR-FF mit R = ¬Stopp ∨ ¬NotAus) im Test ✓; TOF-Verhalten gegen Karte v10-timer-tof ✓. Kein FUP-Zeichner in der App.',
  },
];
