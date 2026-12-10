// Vorlesung 10: SPS Teil II, Analogwertverarbeitung, PID-Regler – Format: tools/inhalte-format.md
// Skizzen: nur currentColor, kein Skript, kein Link.

// ---------- Hilfsfunktionen für Skizzen ----------
const txt = (x, y, s, anker = 'start', gr = 12) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${gr}" text-anchor="${anker}" fill="currentColor">${s}</text>`;
const lin = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.5" ${extra}/>`;
const gestr = (x1, y1, x2, y2) => lin(x1, y1, x2, y2, 'stroke-dasharray="4 3" stroke-width="1"');
const kopf = (b, h) => `<svg viewBox="0 0 ${b} ${h}" xmlns="http://www.w3.org/2000/svg">`;
// Digitalsignal: startet bei 0, wechselt bei den Zeiten in ev (x-Koordinaten), bis xEnde
const signal = (x0, yU, yO, ev, xEnde) => {
  let d = `M${x0},${yU}`, hoch = false;
  for (const x of ev) { d += ` H${x} V${hoch ? yU : yO}`; hoch = !hoch; }
  d += ` H${xEnde}`;
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`;
};
// Maßpfeil für die Zeit PT zwischen xa und xb auf Höhe y
const mass = (xa, xb, y) =>
  lin(xa, y, xb, y) + lin(xa, y - 4, xa, y + 4) + lin(xb, y - 4, xb, y + 4) + txt((xa + xb) / 2, y - 5, 'PT', 'middle', 11);

// senkrechte Hilfslinien durch beide Signale
const gestrichelt_ = (xs) => xs.map((x) => gestr(x, 25, x, 160));
const zeit = (ein, aus, pt, hilf = []) => {
  const X0 = 40, XE = 380;
  return kopf(410, 175) +
    lin(X0, 10, X0, 65) + lin(X0, 65, XE + 15, 65) + txt(6, 34, 'IN', 'start', 12) +
    lin(X0, 100, X0, 160) + lin(X0, 160, XE + 15, 160) + txt(6, 124, 'Q', 'start', 12) + txt(XE + 12, 78, 't', 'end', 11) +
    gestrichelt_(hilf).join('') +
    signal(X0, 65, 25, ein, XE) + signal(X0, 160, 115, aus, XE) +
    pt.map(([a, b]) => mass(a, b, 105)).join('') + '</svg>';
};

// ---------- Skizze: Flanken (Folie 4) ----------
const svgFlanke = kopf(430, 215) +
  lin(40, 10, 40, 90) + lin(40, 90, 410, 90) + txt(6, 34, 'Signal', 'start', 11) + txt(8, 22, 'S', 'start', 11) + txt(30, 34, '1', 'end', 11) + txt(30, 94, '0', 'end', 11) +
  txt(414, 104, 't', 'end', 11) +
  signal(40, 90, 30, [130, 270], 400) +
  txt(130, 14, 'positive Flanke', 'middle', 11) + txt(270, 14, 'negative Flanke', 'middle', 11) +
  gestr(130, 20, 130, 150) + gestr(270, 20, 270, 150) +
  lin(40, 120, 40, 150) + txt(6, 140, 'P_TRIG', 'start', 10) +
  `<path d="M40,150 H130 V122 H142 V150 H400" fill="none" stroke="currentColor" stroke-width="2"/>` +
  lin(40, 180, 40, 210) + txt(6, 198, 'N_TRIG', 'start', 10) +
  `<path d="M40,210 H270 V182 H282 V210 H400" fill="none" stroke="currentColor" stroke-width="2"/>` +
  gestr(270, 150, 270, 210) + '</svg>';

// TP: PT = 60 (x-Einheiten). IN lang, dann zwei kurze Impulse; Q bleibt PT lang, Retrigger wird ignoriert
const svgTP = zeit([60, 190, 240, 252, 262, 274], [60, 120, 240, 300], [[60, 120], [240, 300]], [60, 190, 240]);
// TON: PT = 50
const svgTON = zeit([60, 200, 240, 260, 300, 370], [110, 200, 350, 370], [[60, 110], [300, 350]], [60, 110, 200, 300, 350]);
// TOF: PT = 50; kurze Lücke im IN (15) < PT -> Q bleibt
const svgTOF = zeit([50, 110, 190, 230, 245, 300], [50, 160, 190, 350], [[110, 160], [300, 350]], [50, 110, 160, 190, 300, 350]);

export const ANTWORTEN = [
  // ============ Flankenerkennung ============
  {
    id: 'v10-flankenerkennung',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Flankenerkennung (positive/negative Flanke, P_TRIG, N_TRIG)',
    quellen: 'V10 Folie 2, 4, 44–45',
    stichworte: 'flanke flankenerkennung positive negative steigende fallende flanke p_trig n_trig r_trig f_trig edge detection rising falling impuls einmal auswerten taster verklemmt clk pulse impulsdiagramm',
    frage: 'Was ist eine Flankenerkennung? Zeichnen Sie das Impulsdiagramm für die positive und die negative Flanke und nennen Sie ein Anwendungsbeispiel.',
    antwort: [
      { t: 'p', text: 'Eine Flanke ist der Signalwechsel eines binären Signals. Positive Flanke: Wechsel 0 → 1. Negative Flanke: Wechsel 1 → 0. Die Flankenerkennung liefert nur für genau einen SPS-Zyklus eine 1, danach wieder 0 (auch wenn das Signal 1 bleibt).' },
      { t: 'svg', svg: svgFlanke, unterschrift: 'Oben: Eingang. Mitte: P_TRIG (Ausgang Q = 1 für einen Zyklus bei 0→1). Unten: N_TRIG (bei 1→0).' },
      { t: 'tabelle', kopf: ['Baustein', 'Erkennt', 'Eingang'], zeilen: [['P_TRIG', 'positive Flanke (0 → 1)', 'CLK'], ['N_TRIG', 'negative Flanke (1 → 0)', 'CLK']] },
      { t: 'p', text: 'Folie 4: P_TRIG vor dem Setzeingang S eines SR-Flipflops. Ausgang Q des P_TRIG geht auf S. Das FF wird damit nur beim Drücken (Flanke) gesetzt, nicht dauernd.' },
      { t: 'hinweis', text: 'Anwendung (Folie 44): Wendeschützschaltung. Klemmt ein Taster (Dauer-1), würde ein Pegel immer wieder neu setzen. Mit Flankenerkennung wird der Tastendruck nur einmal ausgewertet.' },
      { t: 'link', ziel: 'a/v09-sps-flipflop-dominanz', text: 'Vorher: Flipflops SR/RS und Dominanz' },
    ],
  },

  // ============ Zeitglieder ============
  {
    id: 'v10-timer-tp',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Zeitglied TP: Impuls erzeugen',
    quellen: 'V10 Folie 5',
    stichworte: 'tp timer impuls erzeugen impulsgeber pulse zeitglied entprellung tasterprellen preset time pt et elapsed time impulsdiagramm iec timer s7',
    frage: 'Zeichnen Sie das Impulsdiagramm eines TP-Zeitglieds (PT = konstant) und erklären Sie die Funktion. Nennen Sie ein Beispiel.',
    antwort: [
      { t: 'p', text: 'TP (Time Pulse, „Impuls erzeugen“): Bei positiver Flanke an IN geht Q auf 1 und bleibt genau die Zeit PT auf 1, egal wie lange IN anliegt. Weitere Flanken während der Laufzeit werden ignoriert (nicht nachtriggerbar). ET (Elapsed Time) zählt von 0 bis PT.' },
      { t: 'svg', svg: svgTP, unterschrift: 'TP: Q-Impuls hat immer die Länge PT, auch wenn IN kürzer oder länger ist; Prellen von IN wird unterdrückt.' },
      { t: 'tabelle', kopf: ['Anschluss', 'Bedeutung'], zeilen: [['IN', 'Starteingang (positive Flanke startet)'], ['PT', 'Preset Time, z. B. T#5s'], ['Q', 'Ausgang, 1 während der Laufzeit'], ['ET', 'abgelaufene Zeit (Elapsed Time)']] },
      { t: 'hinweis', text: 'Merksatz TP: Flanke rauf → Q = 1 für genau PT. Beispiel Folie 5: Tasterprellen (Entprellung).' },
      { t: 'link', ziel: 'a/v10-timer-ton', text: 'Weiter: TON Einschaltverzögerung' },
    ],
  },
  {
    id: 'v10-timer-ton',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Zeitglied TON: Einschaltverzögerung',
    quellen: 'V10 Folie 6',
    stichworte: 'ton timer einschaltverzögerung on-delay anzugsverzögert verzögerung zeitglied pt et ölpumpe motor impulsdiagramm iec timer s7',
    frage: 'Zeichnen Sie das Impulsdiagramm eines TON-Zeitglieds und erklären Sie die Funktion.',
    antwort: [
      { t: 'p', text: 'TON (Timer On-Delay): Q geht erst PT nach dem Einschalten von IN auf 1. Fällt IN vor Ablauf von PT wieder auf 0, wird ET zurückgesetzt und Q bleibt 0. Fällt IN auf 0, geht Q sofort auf 0.' },
      { t: 'svg', svg: svgTON, unterschrift: 'TON: Q folgt IN verzögert um PT bei steigender Flanke; ein zu kurzer Impuls (< PT) erscheint nicht an Q.' },
      { t: 'liste', items: ['IN = 1: ET läuft von 0 bis PT', 'ET = PT (und IN noch 1): Q = 1', 'IN = 0: ET = 0 und Q = 0 (sofort)'] },
      { t: 'hinweis', text: 'Merksatz TON: Einschalten verzögert, Ausschalten sofort. Beispiel Folie 6: Ölpumpe läuft erst an, dann wird der Motor eingeschaltet.' },
      { t: 'link', ziel: 'a/v10-timer-tof', text: 'Weiter: TOF Ausschaltverzögerung' },
    ],
  },
  {
    id: 'v10-timer-tof',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Zeitglied TOF: Ausschaltverzögerung',
    quellen: 'V10 Folie 7',
    stichworte: 'tof timer ausschaltverzögerung off-delay abfallverzögert nachlauf lüfter nachlaufender lüfter zeitglied pt et impulsdiagramm iec timer s7',
    frage: 'Zeichnen Sie das Impulsdiagramm eines TOF-Zeitglieds und nennen Sie ein Anwendungsbeispiel.',
    antwort: [
      { t: 'p', text: 'TOF (Timer Off-Delay): Q geht sofort mit IN auf 1. Fällt IN auf 0, bleibt Q noch die Zeit PT auf 1 und fällt dann auf 0. Wird IN in der Nachlaufzeit wieder 1, wird ET zurückgesetzt und Q bleibt 1.' },
      { t: 'svg', svg: svgTOF, unterschrift: 'TOF: Q geht sofort mit IN auf 1 und fällt erst PT nach der fallenden Flanke von IN ab. Die kurze IN-Lücke (< PT) wird überbrückt.' },
      { t: 'liste', items: ['IN: 0 → 1: Q = 1 sofort, ET = 0', 'IN: 1 → 0: ET läuft von 0 bis PT, Q bleibt 1', 'ET = PT: Q = 0'] },
      { t: 'hinweis', text: 'Merksatz TOF: Einschalten sofort, Ausschalten verzögert. Beispiel Folie 7: nachlaufender Lüfter.' },
      { t: 'tabelle', kopf: ['', 'TP', 'TON', 'TOF'], zeilen: [['Name', 'Impuls', 'Einschaltverzögerung', 'Ausschaltverzögerung'], ['Q = 1 bei', 'pos. Flanke, Dauer PT', 'IN = 1 für Zeit PT', 'IN = 1 bis PT nach IN = 0'], ['Beispiel', 'Entprellung', 'Ölpumpe, dann Motor', 'Lüfter Nachlauf']] },
      { t: 'link', ziel: 'a/sps-luefter', text: 'Aufgabe mit Zeitglied: Lüfter' },
    ],
  },

  // ============ Zähler ============
  {
    id: 'v10-zaehler',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Zähler (CTU, CTD, CTUD): Ein- und Ausgänge',
    quellen: 'V10 Folie 8–10, 12',
    stichworte: 'zähler counter ctu ctd ctud count up down vorwärts rückwärts cu cd r ld pv qu qd cv current value preset value reset load ladeeingang rücksetzeingang',
    frage: 'Nennen Sie die Ein- und Ausgänge eines Vorwärts-/Rückwärtszählers und erklären Sie, wann die Ausgänge gesetzt werden.',
    antwort: [
      { t: 'p', text: 'Zähler zählen positive Flanken. Der Baustein „Vorwärts und rückwärts zählen“ (CTUD, Counter Up/Down) hat folgende Anschlüsse:' },
      { t: 'tabelle', kopf: ['Anschluss', 'Art', 'Bedeutung'], zeilen: [
        ['CU', 'Eingang BOOL', 'Count Up: jede positive Flanke zählt CV um 1 hoch'],
        ['CD', 'Eingang BOOL', 'Count Down: jede positive Flanke zählt CV um 1 runter'],
        ['R', 'Eingang BOOL', 'Reset: CV = 0'],
        ['LD', 'Eingang BOOL', 'Load: CV = PV'],
        ['PV', 'Eingang Ganzzahl', 'Preset Value: Vorgabewert'],
        ['QU', 'Ausgang BOOL', 'Ergebnis Up'],
        ['QD', 'Ausgang BOOL', 'Ergebnis Down'],
        ['CV', 'Ausgang Ganzzahl', 'Current Value: aktueller Zählwert'],
      ] },
      { t: 'zwischen', text: 'Wann sind die Ausgänge 1?' },
      { t: 'formel', text: 'QU = 1, wenn CV ≥ PV' },
      { t: 'formel', text: 'QD = 1, wenn CV ≤ 0' },
      { t: 'p', text: 'Für andere Zählbereiche (z. B. „Zähler = 5“ oder „zwischen 2 und 4“) werden Vergleicher (≥, ≤, ==) hinter CV geschaltet.' },
      { t: 'hinweis', text: 'Folie 8 benennt die Ausgänge QU/QD, nicht Q. Reiner Vorwärtszähler heißt CTU (nur CU, R, PV, Q, CV), reiner Rückwärtszähler CTD (CD, LD, PV, Q, CV).' },
      { t: 'link', ziel: 'a/v10-vergleicher', text: 'Weiter: Vergleicher hinter dem Zähler' },
    ],
  },

  // ============ Vergleicher ============
  {
    id: 'v10-vergleicher',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Vergleicher (>, ≥, <, ≤, ==) in der SPS',
    quellen: 'V10 Folie 11–12',
    stichworte: 'vergleicher vergleich comparator größer kleiner gleich ungleich == >= <= datentyp int verknüpfung und zwischen bereich zählwert',
    frage: 'Wie prüft man in der SPS, ob ein Zählwert zwischen 2 und 4 (einschließlich) liegt?',
    antwort: [
      { t: 'tabelle', kopf: ['Vergleicher', 'Bedeutung', 'Ausgang = 1, wenn'], zeilen: [['>', 'größer', 'IN1 > IN2'], ['>=', 'größer gleich', 'IN1 ≥ IN2'], ['<', 'kleiner', 'IN1 < IN2'], ['<=', 'kleiner gleich', 'IN1 ≤ IN2'], ['==', 'gleich', 'IN1 = IN2']] },
      { t: 'p', text: 'Jedem Vergleicher muss ein Datentyp (z. B. INT) zugewiesen werden. Der Ausgang ist BOOL und kann mit logischen Gliedern (UND, ODER) verknüpft werden.' },
      { t: 'zwischen', text: 'Beispiel Folie 12 (Zählwert CV im Wort MW62)' },
      { t: 'liste', items: ['Kleiner −2: CV < −2', 'Größer 6: CV > 6', 'Zwischen 2 und 4 (inklusive): (CV >= 2) UND (CV <= 4), Vergleicher mit UND (&) verknüpft'] },
      { t: 'hinweis', text: 'Für „zwischen“ immer zwei Vergleiche mit UND. Mit ODER wäre jede Zahl erfüllt.' },
    ],
  },

  // ============ Hardware ============
  {
    id: 'v10-hardware-no-nc',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Hardware: Schließer (NO) und Öffner (NC) als Eingang, Sensoren',
    quellen: 'V10 Folie 13–15, 50',
    stichworte: 'schließer öffner no nc normally open normally closed taster sensor endschalter lichtschranke schwimmer kabelbruch drahtbruch notaus hardware eingang signal',
    frage: 'Erklären Sie Schließer und Öffner als Eingangsgröße. Warum werden Endschalter oft als Öffner ausgeführt?',
    antwort: [
      { t: 'tabelle', kopf: ['', 'Schließer (NO)', 'Öffner (NC)'], zeilen: [['Englisch', 'Normally Open', 'Normally Closed'], ['unbetätigt', 'Signal 0', 'Signal 1'], ['betätigt', 'Signal 1', 'Signal 0']] },
      { t: 'zwischen', text: 'Beispiele für Sensoren' },
      { t: 'liste', items: ['Schließer: Tank mit Schwimmer; ab einer Füllhöhe betätigt der Schwimmer den Kontakt, Signal 1.', 'Öffner: Lichtschranke; liefert 1, bis ein Gegenstand den Strahl unterbricht.'] },
      { t: 'hinweis', text: 'Endschalter und Not-Aus sind oft Öffner (NC): Bei Kabelbruch fällt das Signal auf 0, genau wie bei Betätigung. Der Fehler wird erkannt (ausfallsicher). Bei einem Schließer bliebe ein Kabelbruch unbemerkt. Factory IO (Folie 50): grüne Knöpfe = Schließer, rote Knöpfe und Not-Aus = Öffner.' },
      { t: 'link', ziel: 'a/sps-schliesser-oeffner', text: 'Mehr dazu: Schließer/Öffner' },
    ],
  },

  // ============ Zahlendarstellung ============
  {
    id: 'v10-zahlendarstellung',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Zahlendarstellung: Bit, Byte, Word, DWord, Binär/Hex, LSB/MSB',
    quellen: 'V10 Folie 16–20',
    stichworte: 'zahlendarstellung bit byte word dword lword 8 16 32 64 binär hex hexadezimal dezimal lsb msb wertigkeit zweierpotenz umrechnen 10000001 129 booleschen',
    frage: 'Wie viele Bit haben Byte, Word und DWord? Wandeln Sie 1000.0001 (binär) in Dezimal um.',
    antwort: [
      { t: 'tabelle', kopf: ['Name', 'Bit', 'Byte'], zeilen: [['Bit (BOOL)', '1', '–'], ['Byte', '8', '1'], ['Word', '16', '2'], ['DWord', '32', '4'], ['LWord', '64', '8']] },
      { t: 'liste', items: ['LSB (Least Significant Bit): Bit ganz rechts, Wertigkeit 2⁰ = 1.', 'MSB (Most Significant Bit): Bit ganz links, höchste Wertigkeit.', 'Die Stelle k eines Bits hat die Wertigkeit 2ᵏ (von rechts ab k = 0).', 'Hex: 4 Bit = 1 Hex-Zeichen, also 1 Byte = 2 Hex-Zeichen (0…9, A…F; A = 10, F = 15).'] },
      { t: 'zwischen', text: 'Beispiel 1000.0001 (8 Bit)' },
      { t: 'formel', text: '1·2⁷ + 0·2⁶ + … + 0·2¹ + 1·2⁰ = 128 + 1 = 129' },
      { t: 'p', text: 'Hex: 1000 = 8, 0001 = 1, also 0x81 = 8·16 + 1 = 129. 8 Bit decken 0…255 ab (0000.0000 bis 1111.1111; Maximum 2⁸ − 1 = 255).' },
      { t: 'hinweis', text: 'Wie ein Bitmuster gedeutet wird, hängt vom Datentyp ab (vorzeichenlos, mit Vorzeichen, Gleitpunkt).' },
      { t: 'link', ziel: 'sps-zahlen', text: 'Rechner: Zahlenformate (UINT, INT, BCD)' },
      { t: 'link', ziel: 'a/sps-zahlen-bitfolge', text: 'Musterantwort: Bitfolge deuten' },
    ],
  },
  {
    id: 'v10-datentypen',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Datentypen in der Siemens-SPS (INT, UINT, DINT, REAL, BCD)',
    quellen: 'V10 Folie 21–30',
    stichworte: 'datentypen siemens sps bool byte word dword lword char bcd16 bcd32 sint usint int uint dint udint lint ulint real lreal gleitpunkt festpunkt vorzeichen time string array struct fließkomma',
    frage: 'Nennen Sie die Datentypen INT, UINT, DINT und REAL mit Bitbreite und Eigenschaft.',
    antwort: [
      { t: 'tabelle', kopf: ['Typ', 'Bit', 'Eigenschaft'], zeilen: [
        ['BOOL', '1', 'TRUE / FALSE'],
        ['BYTE / WORD / DWORD / LWORD', '8 / 16 / 32 / 64', 'reine Bitmuster'],
        ['SINT / INT / DINT / LINT', '8 / 16 / 32 / 64', 'Ganzzahl mit Vorzeichen'],
        ['USINT / UINT / UDINT / ULINT', '8 / 16 / 32 / 64', 'Ganzzahl ohne Vorzeichen'],
        ['REAL / LREAL', '32 / 64', 'Gleitpunktzahl'],
        ['BCD16 / BCD32', '16 / 32', 'je 4 Bit eine Dezimalziffer (bis 999 bzw. 9 999 999)'],
        ['CHAR', '8', 'ein Zeichen'],
        ['TIME, DATE, TIME_OF_DAY, S5TIME', '–', 'Zeittypen, z. B. T#5s'],
      ] },
      { t: 'formel', text: 'Gleitpunkt: x = s · m · bᵉ  (s Vorzeichen, m Mantisse, b Basis, e Exponent)' },
      { t: 'hinweis', text: 'Folie 27 nennt die Basis 10; REAL/LREAL nach IEEE 754 rechnen tatsächlich mit Basis 2. Als Merkregel für die Klausur genügt: s·m·bᵉ.' },
      { t: 'p', text: 'Wertebereiche (nachgerechnet): UINT 0 … 2¹⁶ − 1 = 65535; INT −2¹⁵ … 2¹⁵ − 1 = −32768 … 32767 (Zweierkomplement); USINT 0 … 255; SINT −128 … 127.' },
      { t: 'link', ziel: 'sps-zahlen', text: 'Rechner: Zahlenformate' },
    ],
  },

  // ============ Analogwertverarbeitung ============
  {
    id: 'v10-analog-messbereiche',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Analogwertverarbeitung: A/D-Wandlung, Messbereiche, Nennbereich 0…27648',
    quellen: 'V10 Folie 31–37',
    stichworte: 'analog analogwert adc dac a/d wandler analogeingang analogkarte kanal spannung strom 4-20 ma 0-10 v 27648 nennbereich übersteuerung überlauf unterlauf untersteuerung unipolar bipolar drahtbruch auflösung ew',
    frage: 'Wie wird ein analoges Eingangssignal von einer SPS verarbeitet? Welchen Digitalwert liefert 10 V bzw. 20 mA, und was bedeutet unipolar/bipolar?',
    antwort: [
      { t: 'p', text: 'Kette: Prozessgröße → Sensor → Analogeingangskarte (A/D-Wandler, ADC) → Digitalwert im Eingangswort (z. B. EW800, 16 Bit) → Verarbeitung in der SPS → D/A-Wandler (DAC) → Stellglied. Jeder Kanal ist einzeln konfigurierbar. Auflösung des ADC: 8 bis 15 Bit + Vorzeichen.' },
      { t: 'liste', items: ['Spannung: ±500 mV, ±5 V, ±10 V', 'Strom: ±20 mA, 4 … 20 mA (erlaubt Drahtbruchdetektion: unter 4 mA = Fehler)', 'Signalform richtet sich nach Sensor bzw. Aktor.'] },
      { t: 'tabelle', kopf: ['Bereich', 'Digitalwert (dezimal)'], zeilen: [
        ['Überlauf', '32512 … 32767 (7FFF hex)'],
        ['Übersteuerung', '27649 … 32511'],
        ['Nennbereich', '−27648 … +27648 (hex 9400 … 6C00)'],
        ['Untersteuerung', '−32512 … −27649'],
        ['Unterlauf', '−32768 … −32513 (8000 hex)'],
      ] },
      { t: 'zwischen', text: 'Zuordnung im Nennbereich' },
      { t: 'tabelle', kopf: ['Digitalwert', '±10 V', '±20 mA'], zeilen: [['27648', '10 V', '20 mA'], ['20736', '7,5 V', '14,998 mA'], ['13824', '5 V', '10 mA'], ['0', '0 V', '0 mA'], ['−27648', '−10 V', '−20 mA']] },
      { t: 'liste', items: ['Unipolar: 0 … 27648, z. B. 0 … 10 V.', 'Bipolar: −27648 … +27648, z. B. −10 V … +10 V.'] },
      { t: 'hinweis', text: 'Foliendruckfehler Folie 37: „Nennbereich bis +27468“ muss +27648 heißen. „Überlauf > 32767“ und „Unterlauf < 32768“ sind ungenau: Überlauf ab 32512 (bis 32767), Unterlauf bis −32768. Tabelle Folie 36 zeigt dagegen die richtigen Grenzen (32511 / 27649).' },
      { t: 'link', ziel: 'a/v10-norm-scale', text: 'Weiter: Normieren und Skalieren (Rechenbeispiel)' },
    ],
  },
  {
    id: 'v10-norm-scale',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'Normieren (NORM_X) und Skalieren (SCALE_X), Rechenbeispiel',
    quellen: 'V10 Folie 38–39, 59',
    stichworte: 'norm_x scale_x normieren skalieren scale baustein legacy abbildung 0 1 prozent min max value füllhöhe tank cm 27648 4-20 ma umrechnen formel lineare interpolation',
    frage: 'Der Analogeingang liefert EW = 13824 (Nennbereich 0 … 27648). Rechnen Sie auf eine Füllhöhe 0 … 300 cm um und erklären Sie NORM_X und SCALE_X.',
    antwort: [
      { t: 'p', text: 'NORM_X bildet den Wertebereich [MIN, MAX] auf 0,0 … 1,0 ab (Real). SCALE_X bildet 0,0 … 1,0 auf einen frei wählbaren Bereich [MIN, MAX] ab, z. B. 0 … 300 cm. Beide sind linear und parametrierbar.' },
      { t: 'formel', text: 'NORM_X:  OUT = (VALUE − MIN) / (MAX − MIN)' },
      { t: 'formel', text: 'SCALE_X:  OUT = VALUE · (MAX − MIN) + MIN' },
      { t: 'zwischen', text: 'Rechenbeispiel: EW = 13824, Füllhöhe 0 … 300 cm' },
      { t: 'formel', text: 'NORM_X (MIN = 0, MAX = 27648):  13824 / 27648 = 0,5' },
      { t: 'formel', text: 'SCALE_X (MIN = 0, MAX = 300):  0,5 · (300 − 0) + 0 = 150 cm' },
      { t: 'p', text: 'Kontrolle: 13824 entspricht der Mitte des Nennbereichs, also 5 V bei 0 … 10 V und damit die halbe Höhe.' },
      { t: 'zwischen', text: 'Variante 4 … 20 mA' },
      { t: 'p', text: 'Bei 4 … 20 mA entspricht 4 mA dem Wert 0 und 20 mA dem Wert 27648 (Siemens-Standard, steht nicht auf der Folie). Mit I = 12 mA:' },
      { t: 'formel', text: '(12 − 4) / (20 − 4) = 0,5  →  Digitalwert 0,5 · 27648 = 13824' },
      { t: 'hinweis', text: 'Folie 39 schreibt „Abbildung auf 0…100 %“, tatsächlich liefert NORM_X 0,0 … 1,0 (so auch das Diagramm auf der Folie). Die Reihenfolge in der Praxis: NORM_X (Int → Real), dann SCALE_X (Real → physikalischer Bereich). Der „Scale“-Baustein (Legacy, Folie 38) hat BIPOLAR, HI_LIM, LO_LIM und RET_VAL (Fehler).' },
      { t: 'link', ziel: 'a/v10-analog-messbereiche', text: 'Davor: Messbereiche und Nennbereich' },
    ],
  },

  // ============ PID-Regler ============
  {
    id: 'v10-pid-compact',
    bereich: 'vorlesung',
    vorlesung: 'V10',
    titel: 'PID-Regler in der SPS (Siemens PID_Compact): Anschlüsse SP, PV, Output',
    quellen: 'V10 Folie 3, 56, 59–61, 63–64',
    stichworte: 'pid pid_compact compact-pid siemens regler sps setpoint sp process value pv output führungsgröße w regelgröße x stellgröße y input input_per output_per ob30 zyklischer interrupt optimierung freelance abb störgrößenaufschaltung level control',
    frage: 'Wie wird in der Siemens-SPS ein PID-Regler eingesetzt? Ordnen Sie die Anschlüsse SP, PV und Output den Größen im Regelkreis zu.',
    antwort: [
      { t: 'tabelle', kopf: ['Anschluss', 'Englisch', 'Regelkreisgröße'], zeilen: [
        ['Setpoint', 'Setpoint (SP)', 'Führungsgröße w(t), Sollwert'],
        ['Input', 'Process Value (PV)', 'Regelgröße x(t), Istwert'],
        ['Output', 'Output (OUT)', 'Stellgröße y(t)'],
      ] },
      { t: 'p', text: 'Der Baustein PID_Compact (Instanz-DB, z. B. DB2) bildet Regeldifferenz e = w − x und den PID-Algorithmus. Anschlüsse: Setpoint, Input (Real) oder Input_PER (Rohwert der Analogkarte), Output (Real), Output_PER (Analogkarte) oder Output_PWM; dazu State, Error, ErrorBits.' },
      { t: 'liste', items: [
        'Aufruf in einem zyklischen Interrupt (OB30), damit die Abtastzeit konstant ist, nicht im Hauptprogramm OB1.',
        'Der Istwert (z. B. Füllhöhe) wird zuvor mit NORM_X und SCALE_X in eine physikalische Größe umgerechnet (Folie 59: 0 … 10 → 0 … 300 cm).',
        'PID-Parameter werden mit der Inbetriebnahme (Optimierung) bestimmt (Folie 60–61).',
      ] },
      { t: 'hinweis', text: 'Factory IO Level Control (Folie 56): SP = eingestellter Sollwert w(t) = const, PV = Regelgröße x(t). ABB Freelance (Folie 63–64): Ausgang OUT = Stellgröße y(t), Eingang PV = Prozessgröße x(t); der PID-Block hat P-, I- und D-Anteil, Störgrößenaufschaltung und Ventilkennlinie.' },
      { t: 'link', ziel: 'a/v10-norm-scale', text: 'Vorher: Normieren und Skalieren' },
    ],
  },
];
