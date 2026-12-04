// Klausur-Navigator: Aufgabennummer antippen → passender Rechner oder passende Karte, mit „So gehst du vor“.
// Die Nummern sind in allen Altklausuren (K1 2022, K2 2022, K3 2023) gleich belegt. Pro Nummer stehen die Varianten,
// die der Prof bisher gestellt hat (und die nach den Klausurtipps zu erwarten sind). ziel = Route ohne „#/“.
// Eigener Text, keine Folieninhalte.

export const KLAUSUR = [
  { teil: 'Theorie', nr: 'A1', pkt: 3, kurz: 'Steuerung', varianten: [
    { erkennen: '„Was versteht man unter einer Steuerung? … Signalflussgraph … englischen Sprachraum?“',
      ziel: 'a/steuerung', zielText: 'Karte Steuerung',
      schritte: ['Definition abschreiben (2–3 Sätze).', 'Signalflussgraph abzeichnen und die Signale benennen.', 'Englisch: open loop control.'] },
    { erkennen: 'Steht dort „Regelung“ statt „Steuerung“ (Reihenfolge getauscht)?', ziel: 'a/regelung', zielText: 'Karte Regelung', schritte: [] },
  ] },
  { teil: 'Theorie', nr: 'A2', pkt: 3, kurz: 'Regelung', varianten: [
    { erkennen: '„Was versteht man unter einer Regelung? … Signalflussgraph … englischen Sprachraum?“',
      ziel: 'a/regelung', zielText: 'Karte Regelung',
      schritte: ['Definition abschreiben.', 'Regelkreis mit w, e, y, x und z abzeichnen.', 'Englisch: closed loop control.'] },
  ] },
  { teil: 'Theorie', nr: 'A3', pkt: 4, kurz: 'Beispiele / Gegenkopplung', varianten: [
    { erkennen: '„Nennen Sie … ein reales Beispiel …“, „Welches grundlegende Element …“, „Regelung → Steuerung“',
      ziel: 'a/steuerung-regelung-beispiele', zielText: 'Karte Beispiele Steuerung/Regelung',
      schritte: ['Je ein Beispiel für Steuerung und Regelung.', 'Element: die Rückführung.', 'Ein Beispiel, wo die Rückführung ausfällt (Sensor defekt).'] },
    { erkennen: '„Leiten Sie die Formel der Gegenkopplung her … Vorzeichenwechsel?“',
      ziel: 'a/gegenkopplung-herleitung', zielText: 'Karte Gegenkopplung herleiten',
      schritte: ['Struktur zeichnen.', 'Herleitung Zeile für Zeile abschreiben.', 'Vorzeichenwechsel → Mitkopplung, G = G_V/(1 − G_V·G_R).'] },
  ] },
  { teil: 'Theorie', nr: 'A4', pkt: 5, kurz: 'Sprung/Dirac oder LTI', varianten: [
    { erkennen: '„Sprungfunktion σ(t) … Dirac-Impuls δ(t) … Zusammenhang?“',
      ziel: 'a/sprung-dirac', zielText: 'Karte Sprung und Dirac', schritte: ['Beide Definitionen abschreiben.', 'Beide Diagramme zeichnen.', 'Zusammenhang: δ ist die Ableitung von σ.'] },
    { erkennen: '„LTI-System … Wofür steht LTI … zwei Eigenschaften … Gleichung“',
      ziel: 'a/lti-system', zielText: 'Karte LTI-System', schritte: ['LTI ausschreiben.', 'Linearität und Zeitinvarianz je mit Gleichung.'] },
  ] },
  { teil: 'Theorie', nr: 'A5', pkt: 5, kurz: 'Laplace-Regeln', varianten: [
    { erkennen: '„Rechenregeln der Laplace-Transformation … Nennen Sie 4 … DGL im Bildbereich“',
      ziel: 'a/laplace-rechenregeln', zielText: 'Karte Laplace-Rechenregeln',
      schritte: ['4 Regeln aufzählen.', 'Differentiationssatz als die Regel für DGL nennen und begründen.', 'Wird zusätzlich der Endwertsatz gefragt: Karte „Stationäre Genauigkeit“.'] },
  ] },
  { teil: 'Theorie', nr: 'A6', pkt: 6, kurz: 'inverse Laplace', varianten: [
    { erkennen: '„Bestimmen Sie die inverse Laplace-Transformierte f(t) von F(s) = …“',
      ziel: 'pbz', zielText: 'Rechner PBZ & Sprungantwort („Inverse Laplace“)',
      schritte: ['Oben „Inverse Laplace“ antippen.', 'F(s) so eintippen, wie es auf dem Blatt steht, z. B. 2s/(s^2-7)+3/(s^2-7) oder 6/(2+8s)+5/s.', 'Rechenweg „Summanden zuordnen“ abschreiben, Ergebnis f(t) unterstreichen.'] },
  ] },
  { teil: 'Theorie', nr: 'A7', pkt: 8, kurz: 'Grundglieder / PID', varianten: [
    { erkennen: '„Nennen Sie 5 grundlegende Übertragungsglieder … Sprungantwort“',
      ziel: 'a/grundglieder', zielText: 'Karte Grundglieder', schritte: ['5 Glieder mit G(s) abschreiben.', 'Die 5 Sprungantworten abzeichnen.'] },
    { erkennen: '„Sprungantwort eines idealen und eines realen PID-Reglers … welcher Anteil reagiert empfindlich“',
      ziel: 'a/pid-ideal-real', zielText: 'Karte PID ideal und real',
      schritte: ['Beide G(s) abschreiben, beide Sprungantworten zeichnen.', 'P, I, D je ein Satz.', 'Empfindlich: der D-Anteil (Ableitung eines Sprungs = Dirac-Impuls).', 'Wird nach Grenzstabilität gefragt: steht unten auf derselben Karte.'] },
    { erkennen: 'Mehrere Regler (P, I, PI, PD, PID) skizzieren', ziel: 'a/regler-sprungantworten', zielText: 'Karte Regler-Sprungantworten im Überblick', schritte: [] },
  ] },
  { teil: 'Theorie', nr: 'A8', pkt: 8, kurz: 'Zuordnung / Signalfluss-Regeln / PT2', varianten: [
    { erkennen: '„Ordnen Sie … Übertragungsfunktion (1. bis 4.) und Sprungantwort (A bis D) zu“',
      ziel: 'a/zuordnung-glieder', zielText: 'Karte Zuordnung (Erkennungsmerkmale)',
      schritte: ['Zuerst jede G(s) der Aufgabe am Nenner erkennen (kein s → P, nur s → I, 1 + Ts → PT1, s² → PT2).', 'Dann jede Kurve A–D an der Form erkennen.', 'Nummern und Buchstaben aus DEINER Aufgabe hinschreiben, nie aus einer Altklausur abschreiben.'] },
    { erkennen: 'PT2-Glied mit verschiedenen Dämpfungen d, Kurven zuordnen oder K, T, d bestimmen',
      ziel: 'pt2', zielText: 'Rechner PT2 & Dämpfung d',
      schritte: ['Koeffizienten von G(s) eintippen → K, T, d, Fall, Pole.', 'Für die Zuordnung die Vergleichskurven aller d unten im Rechner ansehen.'] },
    { erkennen: 'Reihe, Parallel, Gegen- und Mitkopplung mit Rechnung und Zeichnung', ziel: 'a/signalfluss-grundregeln', zielText: 'Karte Signalfluss-Grundregeln', schritte: [] },
    { erkennen: 'Nichtlineare Funktion um einen Arbeitspunkt linearisieren', ziel: 'linearisierung', zielText: 'Rechner Linearisierung', schritte: ['Funktion und Arbeitspunkt eintippen, Tangente und Fehler abschreiben.'] },
  ] },
  { teil: 'Theorie', nr: 'A9', pkt: 8, kurz: 'Regelkreis / Hurwitz allgemein', varianten: [
    { erkennen: '„Zeichnen Sie einen Standardregelkreis … benennen Sie“', ziel: 'a/standardregelkreis', zielText: 'Karte Standardregelkreis', schritte: ['Bild abzeichnen, alle Größen benennen.'] },
    { erkennen: '„Wofür benötigt man das Hurwitz-Kriterium … n = 3 und n = 4 … Unterdeterminanten“',
      ziel: 'a/hurwitz-kriterium', zielText: 'Karte Hurwitz-Kriterium', schritte: ['Wofür: 1 Satz.', 'H₁ … H₃ und H₁ … H₄ mit Matrix abschreiben.', 'Bedingung: alle Hᵢ > 0 und aₙ > 0.'] },
    { erkennen: 'G(s) in Zustandsraum (RNF) überführen', ziel: 'zustandsraum', zielText: 'Rechner Zustandsraum (RNF)', schritte: ['Zähler und Nenner eintippen, A, b, cᵀ, d und Dimensionen abschreiben.'] },
  ] },
  { teil: 'Theorie', nr: 'A10', pkt: 10, kurz: 'DGL → G(s)', varianten: [
    { erkennen: '„Gegeben sei folgende Differentialgleichung … Laplace-Transformierte … Nullstellen (Z(s) = 0)“',
      ziel: 'dgl', zielText: 'Rechner DGL → G(s)',
      schritte: ['DGL eintippen, Punkte als Striche: 96y\'\'\' + 68y\'\' + 15y\' + y = 7x\'\' + 8x\' + x (x_a, x_e geht auch).', 'Laplace-Zeile, G(s) und Nullstellen (pq-Formel) abschreiben.', 'Die Fragen zur Stabilität: Karte „Stabilität: Was muss erfüllt sein?“ (Link unten).'] },
    { erkennen: 'Wissensteil „Wie müssten Sie weiter vorgehen … Merksatz“', ziel: 'a/stabilitaet-bedingung', zielText: 'Karte Stabilität (Merksatz)', schritte: [] },
  ] },
  { teil: 'Theorie', nr: 'A11', pkt: 8, kurz: 'Polstellen + Polynomdivision', prof: true, varianten: [
    { erkennen: '„Ermitteln Sie die Polstellen … bekannte Polstelle s₁ = … Polynomdivision … Stabilität?“',
      ziel: 'polynom', zielText: 'Rechner Polynom & Polstellen',
      schritte: ['Nenner eintippen (z. B. 30s^3+s^2-6s-1), bekannte Polstelle eintippen (z. B. -1/3).', 'Polynomdivision, pq-Formel und die Polstellen abschreiben.', 'Stabilität: alle Pole Realteil < 0 → stabil, sonst instabil.'] },
  ] },
  { teil: 'Theorie', nr: 'A12', pkt: 8, kurz: 'Signalflussbild', varianten: [
    { erkennen: '„Gegeben sei folgendes Signalflussbild … Gesamtübertragungsfunktion“ (auch G_W und G_Z)',
      ziel: 'signalfluss', zielText: 'Rechner Signalfluss → Modus „Hilfsgrößen“',
      schritte: ['Modus „Hilfsgrößen“ wählen, die Anleitung „Bild → Gleichungen“ aufklappen.', 'Jeden Kreis (Summenpunkt) im Bild mit A, B, C … beschriften.', 'Pro Kreis eine Gleichung: „was hineinfließt“, Vorzeichen vom Pfeil.', 'Eingang(e) und Ausgang eintragen, dann Rechenweg abschreiben.'] },
  ] },
  { teil: 'Theorie', nr: 'A13', pkt: 6, kurz: 'RC/RL-Netzwerk', prof: true, varianten: [
    { erkennen: '„Es sei folgendes elektrisches Netzwerk gegeben … DGL … G(s) = Ua/Ue“',
      ziel: 'netzwerk', zielText: 'Rechner RC/RL-Netzwerk',
      schritte: ['Oben im Rechner die Schaltung antippen, die wie in der Aufgabe aussieht.', 'DGL und G(s) abschreiben, Gliedtyp (PT1/DT1) nennen.'] },
  ] },
  { teil: 'Theorie', nr: 'A14', pkt: 8, kurz: 'Hurwitz K_R / ZRD / Matrizen', varianten: [
    { erkennen: 'Regelstrecke G_S(s) + P-Regler R(s) = K_R, „Für welche Werte von K_R stabil?“',
      ziel: 'hurwitz', zielText: 'Rechner Hurwitz („Regelkreis mit K_R“)',
      schritte: ['Oben „Regelkreis mit K_R“ antippen, Zähler und Nenner von G_S eintippen.', 'G_W, Koeffizienten, H₁ … Hₙ und den K_R-Bereich abschreiben.'] },
    { erkennen: 'G(s) in Zustandsraumdarstellung (RNF) überführen, Dimensionen, SISO/MIMO',
      ziel: 'zustandsraum', zielText: 'Rechner Zustandsraum (RNF)', schritte: ['Zähler und Nenner eintippen.', 'Normieren, A, b, cᵀ, d, Dimensionen, SISO und das MIMO-Bild abschreiben.'] },
    { erkennen: 'Matrizen A·B, B·A, Determinante, Inverse',
      ziel: 'matrix', zielText: 'Rechner Matrizen', schritte: ['Jeden Teil einzeln: Produkt, Determinante, Inverse. Zeilen mit ; trennen (z. B. 3 7; 5 9; 4 5).', 'Falk-Schema und Ergebnis abschreiben.'] },
  ] },
  { teil: 'Theorie', nr: 'A15', pkt: 10, kurz: 'Endwertsatz / PBZ', prof: true, varianten: [
    { erkennen: 'Regelkreis mit Störgröße, G_W, G_Z, Regelabweichung für Sprung, Rampe, Parabel, Störsprung',
      ziel: 'regelkreis', zielText: 'Rechner Regelkreis & Endwertsatz',
      schritte: ['R, G₁ und G₂ wie auf dem Blatt eintippen, z. B. 1/s, 1/(1+3s), 1/(1+5s)(1+7s).', 'Die Box „Das gehört aufs Blatt“ abschreiben – nur die gefragten Zeilen.', 'Wissensfragen („Was bedeutet …“, „Sachverhalt offener Kreis“) stehen in der Box unter „Grund“.'] },
    { erkennen: 'Reihenschaltung zweier PT1-Glieder, PBZ, Sprungantwort h(t)',
      ziel: 'pbz', zielText: 'Rechner PBZ & Sprungantwort („PBZ + h(t)“)',
      schritte: ['G(s) eintippen, z. B. 1/((1+7s)(1+8s)).', 'PBZ, H(s) und h(t) abschreiben.', 'Warum PBZ: Karte „Warum Partialbruchzerlegung“.'] },
  ] },
  { teil: 'Python', nr: 'P1', pkt: 2, kurz: 'Interpreter / pip', varianten: [
    { erkennen: '„Compiler oder Interpreter?“, „Pakete nachinstallieren“, „Befehl für control“',
      ziel: 'a/python-interpreter-pip', zielText: 'Karte Interpreter und pip', schritte: ['Interpreter; pip; pip install control.'] },
  ] },
  { teil: 'Python', nr: 'P2', pkt: 4, kurz: 'Was gibt das Programm aus?', varianten: [
    { erkennen: '„Notieren Sie … die Ausgabe des Programmes … Output von n Zeilen“',
      ziel: 'a/python-spickzettel', zielText: 'Python-Spickzettel',
      schritte: ['Programm Zeile für Zeile durchgehen, jede print-Zeile = eine Ausgabezeile.', 'Unsicher bei Index, range, len, append, Dictionary? Im Spickzettel nachsehen.', 'Am Ende Zeilen zählen: muss zur Angabe „Output von n Zeilen“ passen.', 'Achtung: Die Karten „Programm-Ausgabe K1/K2/K3“ gelten nur für genau diese Programme.'] },
  ] },
  { teil: 'Python', nr: 'P3', pkt: 5, kurz: 'Lückentext Jupyter', varianten: [
    { erkennen: '„Ergänzen Sie die fehlenden Stellen (<01>-<10>) im Programm“',
      ziel: 'python-lueckentext', zielText: 'Lückentext Jupyter (Spickzettel „Welche Lücke?“)',
      schritte: ['Für jede Lücke im Spickzettel das Muster suchen (import, tf, zero, pole, step, show …).', 'Zahlen-Lücken: Koeffizienten aus G(s) der Aufgabe ablesen.'] },
  ] },
  { teil: 'SPS', nr: 'S1', pkt: 2, kurz: 'Zyklus / Zykluszeit', prof: true, varianten: [
    { erkennen: '„Arbeitsweise einer SPS … Zeitspanne für einen Durchlauf“',
      ziel: 'a/sps-zyklus', zielText: 'Karte SPS-Zyklus', schritte: ['PAE → Programm → PAA, Zykluszeit.'] },
    { erkennen: 'Zusätzlich „Zykluszeit überschritten / Zykluszeitverletzung“', ziel: 'a/sps-zykluszeitverletzung', zielText: 'Karte Zykluszeitverletzung', schritte: [] },
  ] },
  { teil: 'SPS', nr: 'S2', pkt: 4, kurz: 'IEC-Sprachen / Bausteine', prof: true, varianten: [
    { erkennen: '„SPS-Programmiersprachen nach IEC 61131-3 … Abkürzung und volle Bezeichnung“',
      ziel: 'a/sps-sprachen', zielText: 'Karte IEC 61131-3', schritte: ['Alle 5 mit Abkürzung und Namen.'] },
    { erkennen: 'FUP-Bausteine erklären (&, ≥1, XOR …) oder Logikgatter mit Wahrheitstabelle',
      ziel: 'a/sps-fup-bausteine', zielText: 'Karte FUP-Bausteine', schritte: ['Funktion je Baustein, Wahrheitstabelle für 2 Eingänge.'] },
    { erkennen: 'Bit, Byte, Word, DWord', ziel: 'a/sps-bits-bytes', zielText: 'Karte Bits und Bytes', schritte: [] },
  ] },
  { teil: 'SPS', nr: 'S3', pkt: 4, kurz: 'Zahlenformate (Binär, Hex)', prof: true, varianten: [
    { erkennen: 'Bitfolge als UINT, INT, BCD, Hex; Hex → Binär; Dezimal → Zweierkomplement',
      ziel: 'sps-zahlen', zielText: 'Rechner Zahlenformate',
      schritte: ['Bitfolge so eintippen wie im Text (z. B. 1001.1011), für Hex oben „Hex → Bit/Dez“, für z. B. −90 „Dezimal → Bit/Hex“.', 'UINT, INT, BCD und Hex mit Rechenweg abschreiben.'] },
  ] },
];
