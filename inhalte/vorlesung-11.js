// Vorlesung 11: SPS-Teil 3 – Schrittketten (AS/GRAFCET/S7-GRAPH), SCL/ST. Format: tools/inhalte-format.md
// Nur der Stoffteil (Folie 3–24). Übungsklausur ab Folie 25 ist nicht hier.
// Skizzen: nur currentColor, kein Skript, kein Link.

const n1 = (x) => (Math.round(x * 10) / 10).toString();
const txt = (x, y, s, anker = 'start', gr = 12) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${gr}" text-anchor="${anker}" fill="currentColor">${s}</text>`;
const lin = (x1, y1, x2, y2) =>
  `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="currentColor" stroke-width="1.5"/>`;
const rechteck = (x, y, b, h, dick = 1.5) =>
  `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="${dick}"/>`;
// Schritt: Kasten mit Name; Initialschritt: doppelter Rahmen
const schritt = (x, y, s, init = false) =>
  rechteck(x, y, 80, 30) + (init ? rechteck(x + 3, y + 3, 74, 24, 1) : '') + txt(x + 40, y + 20, s, 'middle', 13);
// Transition: kurzer waagerechter Strich auf der Linie
const trans = (x, y, s) => lin(x - 8, y, x + 8, y) + txt(x + 14, y + 4, s, 'start', 11);
const kopf = (b, h) => `<svg viewBox="0 0 ${b} ${h}" xmlns="http://www.w3.org/2000/svg">`;

// ---------- Skizze: Grundelemente (Folie 6) ----------
const svgElemente = kopf(360, 230) +
  schritt(30, 10, 'S1', true) + txt(125, 30, 'Initialschritt', 'start', 12) +
  lin(70, 40, 70, 60) + trans(70, 60, 'T1') + lin(70, 60, 70, 75) +
  schritt(30, 75, 'S2') + txt(125, 95, 'Schritt (Aktion)', 'start', 12) +
  lin(70, 105, 70, 125) + trans(70, 125, 'T2') + lin(70, 125, 70, 140) +
  schritt(30, 140, 'S3') + lin(70, 170, 70, 190) + trans(70, 190, 'T3') +
  txt(125, 125, 'Transition = Weiterschaltbed.', 'start', 12) +
  lin(70, 190, 70, 205) + `<circle cx="70" cy="212" r="7" fill="currentColor"/>` + txt(125, 216, 'Endschritt (Ablauf-Ende)', 'start', 12) +
  '</svg>';

// ---------- Skizze: Verzweigungen (Folie 7) ----------
const svgVerzweig = kopf(520, 230) +
  // alternativ (links): zwei Transitionen oben, zwei unten, einfache Linie
  txt(100, 14, 'Alternativ (ODER)', 'middle', 12) +
  lin(100, 20, 100, 36) + lin(55, 36, 145, 36) + lin(55, 36, 55, 44) + lin(145, 36, 145, 44) +
  lin(47, 50, 63, 50) + lin(137, 50, 153, 50) + txt(70, 48, 'T1a', 'start', 10) + txt(160, 48, 'T1b', 'start', 10) +
  lin(55, 50, 55, 62) + lin(145, 50, 145, 62) +
  schritt(15, 62, 'S2a').replace('width="80"', 'width="80"') + schritt(105, 62, 'S2b') +
  lin(55, 92, 55, 108) + lin(145, 92, 145, 108) +
  lin(47, 108, 63, 108) + lin(137, 108, 153, 108) + txt(70, 106, 'T2a', 'start', 10) + txt(160, 106, 'T2b', 'start', 10) +
  lin(55, 108, 55, 126) + lin(145, 108, 145, 126) + lin(55, 126, 145, 126) + lin(100, 126, 100, 140) +
  // parallel (rechts): gemeinsame Transition, Doppelstrich
  txt(400, 14, 'Parallel (UND, simultan)', 'middle', 12) +
  lin(400, 20, 400, 36) + lin(392, 36, 408, 36) + txt(414, 40, 'T3', 'start', 10) +
  lin(400, 36, 400, 44) + lin(340, 44, 460, 44) + lin(340, 47, 460, 47) +
  lin(355, 47, 355, 62) + lin(445, 47, 445, 62) + schritt(315, 62, 'S4a') + schritt(405, 62, 'S4b') +
  lin(355, 92, 355, 108) + lin(445, 92, 445, 108) + lin(340, 108, 460, 108) + lin(340, 111, 460, 111) +
  lin(400, 111, 400, 124) + lin(392, 124, 408, 124) + txt(414, 128, 'T4', 'start', 10) + lin(400, 124, 400, 140) +
  txt(260, 200, 'Doppelstrich = alle Zweige gleichzeitig; einfacher Strich = nur einer', 'middle', 11) +
  '</svg>';

// ---------- Skizze: Schrittkette Förderband mit Presse (Folie 16) ----------
const svgBand = (() => {
  const namen = ['S1 Init', 'S2 Band rechts', 'S3 Presse runter', 'S4 Presszeit 5 s', 'S5 Presse hoch', 'S6 Band weiter', 'S7 in Korb', 'S8 alles aus'];
  let s = kopf(330, 500);
  namen.forEach((nm, i) => {
    const y = 10 + i * 58;
    s += rechteck(60, y, 140, 28) + (i === 0 ? rechteck(63, y + 3, 134, 22, 1) : '') + txt(130, y + 19, nm, 'middle', 12);
    s += lin(130, y + 28, 130, y + 58 > 460 ? y + 46 : y + 58);
    if (i < 7) s += lin(122, y + 43, 138, y + 43) + txt(145, y + 47, 'T' + (i + 1), 'start', 11);
  });
  // Sprung T8 zurück zu S1
  s += lin(122, 453, 138, 453) + txt(145, 457, 'T8 (ohne Bed.)', 'start', 11) +
    lin(130, 438, 130, 470) + lin(130, 470, 30, 470) + lin(30, 470, 30, 24) + lin(30, 24, 60, 24) +
    `<polygon points="60,24 52,20 52,28" fill="currentColor"/>` + txt(20, 490, 'Sprung zurück nach S1', 'start', 11);
  return s + '</svg>';
})();

export const ANTWORTEN = [
  {
    id: 'v11-schrittkette-elemente',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'Schrittkette (Ablaufsprache AS): Elemente und Aufbau',
    quellen: 'V11 Folie 4–6',
    stichworte: 'schrittkette ablaufsteuerung ablaufsprache as sfc sequential flow chart sequential function chart schritt initialschritt transition weiterschaltbedingung endschritt wirkverbindung en 61131-3 grafcet',
    frage: 'Was ist eine Schrittkette? Nennen Sie die Elemente der Ablaufsprache und erklären Sie sie kurz.',
    antwort: [
      { t: 'p', text: 'Eine Schrittkette ist eine Ablaufsteuerung: Das Programm wird Schritt für Schritt abgearbeitet. Normiert in EN 61131-3: deutsch Ablaufsprache (AS), englisch Sequential Flow Chart (SFC).' },
      { t: 'tabelle', kopf: ['Element', 'Bedeutung'], zeilen: [
        ['Schritt (S1, S2, …, Sn)', 'Kasten; solange er aktiv ist, werden seine Aktionen ausgeführt'],
        ['Initialschritt', 'Startschritt, doppelter Rahmen; beim Start der Steuerung aktiv'],
        ['Transition (Si → Sj)', 'Querstrich; Weiterschaltbedingung: ist sie erfüllt, wird der nächste Schritt aktiv, der alte inaktiv'],
        ['Wirkverbindung', 'Verbindungslinie zwischen Schritt und Transition (Ablaufrichtung)'],
        ['Verzweigungen', 'alternativ (ODER) oder parallel (UND), siehe eigener Eintrag'],
        ['Endschritt', 'Ablauf-Ende (ausgefüllter Punkt)'],
      ] },
      { t: 'svg', svg: svgElemente, unterschrift: 'Grundelemente einer Schrittkette (Folie 6)' },
      { t: 'p', text: 'Regel: Schritt und Transition wechseln sich immer ab (Schritt – Transition – Schritt – …).' },
      { t: 'link', ziel: 'a/sps-sprachen', text: 'SPS-Programmiersprachen im Überblick' },
    ],
  },
  {
    id: 'v11-schrittkette-verzweigungen',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'Verzweigungen in der Schrittkette: alternativ, parallel, Schleife',
    quellen: 'V11 Folie 7',
    stichworte: 'verzweigung alternative verzweigung oder simultane verzweigung parallele verzweigung und schleife sprung alternative parallel branch loop selection divergence schrittkette',
    frage: 'Welche Verzweigungen gibt es in einer Schrittkette? Skizzieren Sie sie.',
    antwort: [
      { t: 'tabelle', kopf: ['Art', 'Verhalten', 'Zeichnung'], zeilen: [
        ['Alternative Verzweigung (ODER)', 'Es wird genau ein Zweig durchlaufen, je nachdem, welche Transition zuerst erfüllt ist', 'Einfachstrich, an jedem Zweig eine eigene Transition'],
        ['Simultane / parallele Verzweigung (UND)', 'Alle Zweige werden gleichzeitig aktiv und müssen am Ende alle fertig sein', 'Doppelstrich, eine gemeinsame Transition davor und danach'],
        ['Schleife', 'Rücksprung zu einem früheren Schritt (Wiederholung), über eine Alternative am Ende', 'Transition 6a: weiter; 6b: zurück'],
      ] },
      { t: 'svg', svg: svgVerzweig, unterschrift: 'Alternative und parallele Verzweigung (Folie 7)' },
      { t: 'hinweis', text: 'Bei der alternativen Verzweigung müssen sich die Transitionen gegenseitig ausschließen, sonst ist der Ablauf nicht eindeutig.' },
    ],
  },
  {
    id: 'v11-grafcet-s7graph',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'GRAFCET und Siemens S7-GRAPH',
    quellen: 'V11 Folie 5, 8, 11',
    stichworte: 'grafcet s7graph s7 graph siemens tia portal en 60848 en 61131-3 interlock verriegelung supervision überwachung schrittkette editor 1500 300 etapes transitions',
    frage: 'Was ist GRAFCET, was ist S7-GRAPH? Worin besteht der Unterschied?',
    antwort: [
      { t: 'tabelle', kopf: ['', 'GRAFCET', 'S7-GRAPH'], zeilen: [
        ['Was', 'herstellerunabhängige grafische Beschreibungssprache', 'Siemens-Sprache für Schrittketten im TIA-Portal'],
        ['Norm', 'EN 60848', 'setzt EN 61131-3 (AS) zum großen Teil um'],
        ['Name', 'GRAphe Fonctionnel de Commande Etapes/Transitions', '–'],
        ['Einsatz', 'Beschreiben und Planen; Export z. B. als ST, Import in die SPS-Software', 'Programmieren direkt in S1500 / S300 und höherwertigen Steuerungen'],
      ] },
      { t: 'p', text: 'S7-GRAPH hat die Elemente der Norm (Schritte mit Aktionen, Transitionen als Weiterschaltbedingungen) und zusätzlich:' },
      { t: 'liste', items: ['Interlock (Verriegelung): Bedingung, die den Schritt sperrt bzw. Aktionen nur bei Erfüllung freigibt', 'Supervision (Überwachung): Bedingung, die Fehler im Schritt meldet (z. B. Zeitüberschreitung)'] },
      { t: 'link', ziel: 'a/v11-schrittkette-elemente', text: 'Elemente einer Schrittkette' },
    ],
  },
  {
    id: 'v11-schrittkette-foerderband',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'Beispiel: Förderband mit Presse als Schrittkette (S7-GRAPH)',
    quellen: 'V11 Folie 12–17',
    stichworte: 'förderband presse schrittkette beispiel s7graph lichtschranke endschalter presszeit 5s ablauf initialschritt sprung s1 timer ls es',
    frage: 'Entwerfen Sie die Schrittkette für ein Förderband mit Presse: Bauteil auf Band, Pressen 5 s, Bauteil in den Korb.',
    antwort: [
      { t: 'p', text: 'Aufbau: Band mit Lichtschranke LS und Endschalter ES, Presse am Ende, fertiges Bauteil fällt in einen Korb.' },
      { t: 'liste', nummeriert: true, items: [
        'S1 Initialschritt: alles zurücksetzen, warten auf Bauteil (T1)',
        'S2 Bandlauf rechts (T2: Bauteil an Presse)',
        'S3 Presse fährt runter (T3: unterer Endschalter)',
        'S4 Presszeit 5 s abwarten (T4: Zeit abgelaufen)',
        'S5 Presse fährt hoch (T5: oberer Endschalter)',
        'S6 Band fährt weiter rechts',
        'S7 Bauteil in Korb befördern',
        'S8 alles ausschalten; T8 ohne Weiterschaltbedingung, Sprung zurück zu S1',
      ] },
      { t: 'svg', svg: svgBand, unterschrift: 'Schrittkette Förderband mit Presse (Folie 16)' },
      { t: 'hinweis', text: 'S8 wäre eigentlich nicht nötig, da in S1 ohnehin alles zurückgesetzt wird (Folie 17). Welche Sensoren genau als Transition dienen, steht nur auf den Bildfolien; hier sinngemäß ergänzt.' },
    ],
  },
  {
    id: 'v11-scl-grundlagen',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'SCL / Structured Text: Grundlagen, Syntax, Kommentare, Datentypen',
    quellen: 'V11 Folie 19–20, 24',
    stichworte: 'scl st structured text structured control language strukturierter text pascal hochsprache zuweisung := semikolon kommentar region datentypen bool int real dint time case insensitive en 61131-3 siemens',
    frage: 'Was ist SCL? Nennen Sie Merkmale der Sprache und die Syntax für Zuweisung und Kommentare.',
    antwort: [
      { t: 'liste', items: [
        'SCL = Structured Control Language, Siemens-Umsetzung von Structured Text (ST); Hochsprache nach EN 61131-3, ähnlich PASCAL',
        'nicht case-sensitiv (Groß-/Kleinschreibung egal)',
        'Zuweisung mit :=, jede Anweisung endet mit Semikolon ;',
        'Variablen/Tags in Anführungszeichen: "Ausgang_0"',
        'Alle Siemens-IEC-Bausteine (Zähler, Zeiten, …) sind selbst in SCL programmiert',
        'Bausteine aus FUP/KOP können in SCL aufgerufen (instanziiert) werden; SCL-Quellen lassen sich exportieren',
        'Schrittketten sind in SCL sehr übersichtlich',
      ] },
      { t: 'tabelle', kopf: ['Element', 'Schreibweise'], zeilen: [
        ['Zuweisung', 'A := B;'],
        ['Zeilenkommentar', '// Text'],
        ['Blockkommentar', '(* Text über mehrere Zeilen *)'],
        ['Gliederung (nur Siemens)', 'REGION Name … END_REGION (einklappbar)'],
        ['Verknüpfungen', 'AND, OR, NOT, XOR; Klammern ( )'],
      ] },
      { t: 'tabelle', kopf: ['Datentyp', 'Bedeutung'], zeilen: [
        ['BOOL', 'TRUE / FALSE (1 Bit)'],
        ['INT / DINT', 'Ganzzahl 16 / 32 Bit mit Vorzeichen'],
        ['UINT', 'Ganzzahl ohne Vorzeichen'],
        ['REAL', 'Gleitkommazahl 32 Bit'],
        ['TIME', 'Zeitdauer, z. B. T#5s'],
      ] },
      { t: 'hinweis', text: 'Die Datentyp-Tabelle steht nicht auf den Folien dieser Vorlesung, sondern ist übliches IEC-61131-3-Wissen (Zahlenformate: siehe Rechner).' },
      { t: 'link', ziel: 'sps-zahlen', text: 'Zahlenformate (UINT, INT, BCD)' },
    ],
  },
  {
    id: 'v11-scl-verknuepfungen-flipflops',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'SCL: Logikverknüpfungen, Selbsthaltung, RS- und SR-Flipflop',
    quellen: 'V11 Folie 21–22',
    stichworte: 'scl and or not xor verknüpfung selbsthaltung flipflop rs sr setzen rücksetzen vorrangig und vor oder set reset st structured text',
    frage: 'Programmieren Sie in SCL: Q = E0 UND E1; Selbsthaltung; RS-Flipflop (Setzen vorrangig) und SR-Flipflop (Rücksetzen vorrangig).',
    antwort: [
      { t: 'zwischen', text: 'Grundverknüpfungen' },
      { t: 'formel', text: '"Ausgang_0" := "Eingang_0" AND "Eingang_1";' },
      { t: 'formel', text: '"Ausgang_1" := "Eingang_0" OR NOT "Eingang_1";' },
      { t: 'formel', text: '"Ausgang_2" := "Eingang_0" XOR "Eingang_1";' },
      { t: 'zwischen', text: 'Setzen / Rücksetzen / Flipflops' },
      { t: 'formel', text: 'nur Setzen:    "A3" := "Set" OR "A3";' },
      { t: 'formel', text: 'nur Rücksetzen: "A4" := NOT "Reset" AND "A4";' },
      { t: 'formel', text: 'RS (Setzen vorrangig):    "A5" := "Set" OR "A5" AND NOT "Reset";' },
      { t: 'formel', text: 'SR (Rücksetzen vorrangig): "A6" := ("Set" OR "A6") AND NOT "Reset";' },
      { t: 'hinweis', text: 'UND bindet stärker als ODER. Beim RS-Flipflop sind deshalb keine Klammern nötig: "Set" OR ("A5" AND NOT "Reset"). Beim SR-Flipflop sind sie zwingend.' },
      { t: 'p', text: 'Merke: Die Ausgangsvariable steht rechts nochmals (Rückkopplung = Selbsthaltung). Wegen des zyklischen Programms hält der Wert den alten Zyklus fest.' },
      { t: 'link', ziel: 'a/sps-selbsthaltung', text: 'Selbsthaltung (Schaltung)' },
    ],
  },
  {
    id: 'v11-scl-flanken',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'SCL: Flankenerkennung (positive und negative Flanke)',
    quellen: 'V11 Folie 23',
    stichworte: 'flanke flankenerkennung positive flanke negative flanke fp fn merker einen zyklus impuls scl edge detection rising falling zyklische abarbeitung',
    frage: 'Wie erkennt man in SCL eine positive bzw. negative Flanke eines Eingangs?',
    antwort: [
      { t: 'p', text: 'Idee: neuen Zustand mit dem alten Zustand aus dem letzten Zyklus vergleichen, danach den alten Zustand nachführen.' },
      { t: 'zwischen', text: 'Positive Flanke (FP)' },
      { t: 'formel', text: '"Merker_0" := "neuer_Zustand_FP" AND NOT "alter_Zustand_FP";' },
      { t: 'formel', text: '"alter_Zustand_FP" := "neuer_Zustand_FP";' },
      { t: 'zwischen', text: 'Negative Flanke (FN)' },
      { t: 'formel', text: '"Merker_1" := NOT "neuer_Zustand_FN" AND "alter_Zustand_FN";' },
      { t: 'formel', text: '"alter_Zustand_FN" := "neuer_Zustand_FN";' },
      { t: 'p', text: 'Der Merker ist für genau einen Zyklus TRUE (FP = Flanke positiv, FN = Flanke negativ).' },
      { t: 'hinweis', text: 'Reihenfolge wichtig: erst Merker bilden, dann alten Zustand überschreiben. Umgekehrt ist der Merker nie TRUE.' },
    ],
  },
  {
    id: 'v11-scl-kontrollstrukturen',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'SCL: IF, CASE, FOR, WHILE (Kontrollstrukturen)',
    quellen: 'V11 Folie 19, 24 (Syntax ergänzt, IEC 61131-3)',
    stichworte: 'scl st if then elsif else end_if case of end_case for to do end_for while end_while repeat until kontrollstruktur verzweigung schleife bedingung anweisung structured text',
    frage: 'Schreiben Sie in SCL eine Bedingung (IF), eine Fallunterscheidung (CASE) und eine Schleife (FOR).',
    antwort: [
      { t: 'hinweis', text: 'Diese Syntax steht nicht auf den V11-Folien (dort nur Zuweisung, Logik, Flanken). Sie ist Standard in SCL/ST und passt für Klausuraufgaben mit Schrittketten.' },
      { t: 'zwischen', text: 'IF' },
      { t: 'formel', text: 'IF "Temp" > 80.0 THEN\n  "Heizung" := FALSE;\nELSIF "Temp" < 60.0 THEN\n  "Heizung" := TRUE;\nELSE\n  ;\nEND_IF;' },
      { t: 'zwischen', text: 'CASE' },
      { t: 'formel', text: 'CASE "Schritt" OF\n  1: "Band" := TRUE;\n  2, 3: "Band" := FALSE;\n  ELSE "Schritt" := 1;\nEND_CASE;' },
      { t: 'zwischen', text: 'Schleifen' },
      { t: 'formel', text: 'FOR #i := 0 TO 9 DO\n  "Summe" := "Summe" + "Feld"[#i];\nEND_FOR;' },
      { t: 'formel', text: 'WHILE "x" < 100 DO\n  "x" := "x" * 2;\nEND_WHILE;' },
      { t: 'p', text: 'Alle Blöcke enden mit END_…; und werden mit Semikolon abgeschlossen. Vergleiche: =, <>, <, >, <=, >=. Achtung: = vergleicht, := weist zu.' },
      { t: 'hinweis', text: 'Schleifen in der SPS nur mit begrenzter Laufzeit: eine Endlosschleife überschreitet die Zykluszeit (Watchdog, CPU stoppt).' },
    ],
  },
  {
    id: 'v11-scl-schrittkette-beispiel',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'Schrittkette in SCL programmieren (CASE-Muster)',
    quellen: 'V11 Folie 12–17, 24',
    stichworte: 'schrittkette scl case schrittvariable zustandsautomat ablaufsteuerung programm beispiel förderband presse st structured text schritt weiterschalten',
    frage: 'Programmieren Sie die Schrittkette „Förderband mit Presse“ in SCL.',
    antwort: [
      { t: 'p', text: 'Muster: eine Schrittvariable (INT) merkt den aktiven Schritt. CASE wählt die Aktion; in jedem Schritt wird bei erfüllter Transition die Schrittnummer erhöht.' },
      { t: 'formel', text: 'CASE "Schritt" OF\n  1: // Init\n    "Band" := FALSE; "Presse_ab" := FALSE; "Presse_auf" := FALSE;\n    IF "Start" THEN "Schritt" := 2; END_IF;\n  2: // Band rechts\n    "Band" := TRUE;\n    IF "ES_Presse" THEN "Schritt" := 3; END_IF;\n  3: // Presse runter\n    "Band" := FALSE; "Presse_ab" := TRUE;\n    IF "ES_unten" THEN "Schritt" := 4; END_IF;\n  4: // Presszeit 5 s (Timer "T_Press" mit PT := T#5s)\n    IF "T_Press".Q THEN "Schritt" := 5; END_IF;\n  5: // Presse hoch\n    "Presse_ab" := FALSE; "Presse_auf" := TRUE;\n    IF "ES_oben" THEN "Schritt" := 6; END_IF;\n  // … S6 bis S8 wie gehabt\n  8: "Schritt" := 1;   // Sprung zurück\nEND_CASE;' },
      { t: 'hinweis', text: 'Die Namen der Ein- und Ausgänge sind frei gewählt (auf den Folien nur als Bild). Jedem Schritt entspricht ein CASE-Zweig, jeder Transition ein IF mit Wechsel der Schrittnummer.' },
      { t: 'link', ziel: 'a/v11-schrittkette-foerderband', text: 'Dieselbe Schrittkette grafisch' },
    ],
  },
  {
    id: 'v11-scl-vs-fup-kop',
    bereich: 'vorlesung',
    vorlesung: 'V11',
    titel: 'SCL im Vergleich zu FUP / KOP / AWL / Schrittkette',
    quellen: 'V11 Folie 5, 19, 24',
    stichworte: 'scl fup kop awl as vergleich unterschied textuell grafisch programmiersprache 61131-3 funktionsplan kontaktplan anweisungsliste hochsprache sps sprachen',
    frage: 'Nennen Sie Unterschiede zwischen SCL und den grafischen SPS-Sprachen (FUP, KOP).',
    antwort: [
      { t: 'tabelle', kopf: ['Sprache', 'Art', 'Geeignet für'], zeilen: [
        ['FUP / KOP', 'grafisch (Gatter bzw. Strompfad)', 'Verknüpfungssteuerung, einfache Logik'],
        ['AWL', 'textuell, maschinennah', 'Anweisungen wie Assembler'],
        ['SCL / ST', 'textuell, Hochsprache (wie PASCAL)', 'Berechnungen, Schleifen, Fallunterscheidung, Schrittketten'],
        ['AS / S7-GRAPH', 'grafisch', 'Ablaufsteuerung (Schrittkette)'],
      ] },
      { t: 'liste', items: [
        'SCL: Zuweisung statt Linien, Kontrollstrukturen (IF, CASE, FOR), Datenfelder, Rechnen',
        'Module aus anderen Sprachen sind in SCL aufrufbar und umgekehrt',
        'Mehrere Sprachen im selben Projekt mischbar',
      ] },
      { t: 'link', ziel: 'a/sps-sprachen', text: 'SPS-Sprachen (Übersicht)' },
      { t: 'link', ziel: 'sps-logik', text: 'Rechner: Wahrheitstabelle → Logik' },
    ],
  },
];
