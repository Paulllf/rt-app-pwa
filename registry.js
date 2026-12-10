// Alle Inhalte der App. Neue Rechner/Seiten hier eintragen, dann tauchen sie in Navigation und Suche auf.
// bereich: theorie | python | sps | vorlesung | uebungsklausur · fertig: false → „kommt bald“

export const BEREICHE = [
  { id: 'theorie', titel: 'Theorie', info: 'Rechner für Aufgaben 1–15' },
  { id: 'python', titel: 'Python', info: 'Ausgabe-Fragen, Lückentexte' },
  { id: 'sps', titel: 'SPS', info: 'Logik, Zahlenformate' },
  { id: 'vorlesung', titel: 'Vorlesung', info: 'Nachschlagen V01–V11' },
  { id: 'uebungsklausur', titel: 'Übungsklausuren', info: 'Mögliche Klausuraufgaben mit Lösung und App-Eingabe' },
];

// Übungsklausuren (Einträge in app/inhalte/uk-*.js, Feld klausur). Von Mika mit KI erzeugt, von uns nachgerechnet.
export const UEBUNGSKLAUSUREN = [
  { id: '02N', titel: 'Nachklausur 02N (28.02.2023) – echte Klausur, Lösung inoffiziell' },
  { id: 'UK1', titel: 'Übungsklausur 1' },
  { id: 'UK2', titel: 'Übungsklausur 2' },
  { id: 'UK3', titel: 'Übungsklausur 3' },
  { id: 'UK4', titel: 'Übungsklausur 4' },
  { id: 'UK5', titel: 'Übungsklausur 5' },
  { id: 'UK6', titel: 'Übungsklausur 6' },
  { id: 'UK7', titel: 'Übungsklausur 7' },
  { id: 'UK8', titel: 'Übungsklausur 8' },
];

// Vorlesungen für die Gruppierung im Bereich „Vorlesung“ (Einträge in app/inhalte/vorlesung-*.js)
export const VORLESUNGEN = [
  { id: 'V01', titel: 'Einführung in die Regelungstechnik' },
  { id: 'V02', titel: 'Laplace-Transformation, Einführung Python' },
  { id: 'V03', titel: 'Signalflussplan, Frequenzbereich, Übertragungsglieder' },
  { id: 'V04', titel: 'Regelstrecken, Regler, Reglerentwurf' },
  { id: 'V05', titel: 'Stationäre Genauigkeit, Stabilität, Gütefunktionen' },
  { id: 'V06', titel: 'Reglerentwurf, Einstellregeln für PID-Regler' },
  { id: 'V07', titel: 'Besondere Strukturen (Störgrößenaufschaltung, Kaskade, Vorfilter)' },
  { id: 'V08', titel: 'Hurwitz-Kriterium, Zustandsraumdarstellung' },
  { id: 'V09', titel: 'SPS: Aufbau, zyklische Arbeitsweise, Programmierung' },
  { id: 'V10', titel: 'SPS Teil II: Flanken, Zeitglieder, Zähler, Analogwerte, PID' },
  { id: 'V11', titel: 'SPS Teil III: Schrittketten (GRAFCET), SCL' },
];

export const EINTRAEGE = [
  { id: 'hurwitz', bereich: 'theorie', titel: 'Hurwitz-Kriterium', info: 'H₁…Hₙ mit Rechenweg, K_R-Bereich',
    stichworte: 'stabilität stabil determinante unterdeterminante kr k_r p-regler geschlossener kreis', fertig: true },
  { id: 'polynom', bereich: 'theorie', titel: 'Polynom & Polstellen', info: 'Polynomdivision, pq-Formel, Pole/Nullstellen', prof: 'sicher', profText: 'Ü11 A3 (Nullstellen/Polstellen mit Polynomdivision) kommt immer dran, nur andere Zahlen',
    stichworte: 'nullstellen pole polstellen polynomdivision pq abc mitternachtsformel wurzel produktdarstellung bekannte polstelle stabil a11 zero pole', fertig: true },
  { id: 'dgl', bereich: 'theorie', titel: 'DGL → G(s)', info: 'Laplace, Nullstellen von Z(s) – und DGL mit Anfangswerten lösen',
    stichworte: 'differentialgleichung laplace übertragungsfunktion differentiationssatz zähler nenner nullstellen a10 stabilität anfangswert anfangsbedingung x(0) dgl lösen lösung zeitbereich', fertig: true },
  { id: 'regelkreis', bereich: 'theorie', titel: 'Regelkreis & Endwertsatz', info: 'G₀, G_W, G_Z, bleibende Regelabweichung, Vorfilter',
    stichworte: 'endwertsatz führung störung sprung rampe parabel regelabweichung stationär genau integrator typ führungsübertragungsfunktion störübertragungsfunktion vorfilter vorsteuerung g_wun i-regler', fertig: true },
  { id: 'signalfluss', bereich: 'theorie', titel: 'Signalfluss', info: 'Bausteine oder Hilfsgrößen → G, G_W, G_Z',
    stichworte: 'blockschaltbild signalflussbild gegenkopplung mitkopplung hilfsgröße reihe parallel rückführung störgrößenaufschaltung führungsübertragungsfunktion störübertragungsfunktion gesamtübertragungsfunktion übertragungsfunktion a12', fertig: true },
  { id: 'pbz', bereich: 'theorie', titel: 'PBZ & Sprungantwort', info: 'Partialbruchzerlegung, h(t), inverse Laplace (A6)',
    stichworte: 'partialbruch partialbruchzerlegung rücktransformation korrespondenz pt1 h(t) sprungantwort inverse laplace cosh sinh zuhaltemethode koeffizientenvergleich', fertig: true },
  { id: 'netzwerk', bereich: 'theorie', titel: 'RC/RL/RLC-Netzwerk (Schaltung)', info: 'DGL + G(s) symbolisch, Spannungsteiler, DT1/PT1/PT2',
    stichworte: 'widerstand kondensator spule impedanz dt1 pt1 pt2 rc rl rlc schwingkreis maschengleichung spannungsteiler elektrisches netzwerk übertragungsfunktion schaltung längsglied querglied a13', fertig: true },
  { id: 'zustandsraum', bereich: 'theorie', titel: 'Zustandsraum (RNF)', info: 'A, b, cᵀ, d aus G(s) – und rückwärts: G(s), det(sI − A), Eigenwerte',
    stichworte: 'regelungsnormalform rnf zustandsraumdarstellung matrix systemmatrix tf2ss ss2tf ss siso mimo durchgangsmatrix beobachtungsnormalform bnf eigenwerte eigenwert charakteristisches polynom det(si-a) si-a rückwärts', fertig: true },
  { id: 'matrix', bereich: 'theorie', titel: 'Matrizen', info: 'Produkt, Determinante, Inverse',
    stichworte: 'sarrus laplace-entwicklung multiplikation determinante inverse produkt dimension adjunkte', fertig: true },
  { id: 'linearisierung', bereich: 'theorie', titel: 'Linearisierung', info: 'Tangente im Arbeitspunkt, Fehler',
    stichworte: 'arbeitspunkt taylor tangente fehler wurzel', fertig: true },
  { id: 'pid', bereich: 'theorie', titel: 'PID-Einstellregeln', info: 'T-Summe, CHR, Ziegler-Nichols, Kompensation',
    stichworte: 'chien hrones reswick ziegler nichols t-summe kompensation regler einstellen tu tg verzugszeit ausgleichszeit summenzeitkonstante kennwerte', fertig: true },
  { id: 'pt2', bereich: 'theorie', titel: 'PT2 & Dämpfung d', info: 'Fall, Pole (pq), h(t) mit Kurve, alle d im Vergleich',
    stichworte: 'pt2 pt-2 dämpfung d grenzfall aperiodisch schwingend überschwingen grenzstabil dauerschwingung instabil kennkreisfrequenz omega0 zeitkonstante sprungantwort kurve feder masse', fertig: true },
  { id: 'python-ausfuehren', bereich: 'python', titel: 'Python ausführen', info: 'Programm abtippen → Ausgabe (offline, P2 zur Kontrolle)',
    stichworte: 'python ausführen programm ausgabe output print was gibt das programm aus interpreter liste dictionary range schleife p2 aufgabe 2 pyodide', fertig: true },
  { id: 'python-lueckentext', bereich: 'python', titel: 'Lückentext Jupyter', info: 'K1–K3 mit Lösung, Trainer, Spickzettel „Welche Lücke?“',
    stichworte: 'python lückentext jupyter notebook numpy control tf zero pole step tf2ss ss expand sympy plt show ylabel koeffizienten p3 aufgabe 3 lücke spickzettel', fertig: true },
  { id: 'sps-logik', bereich: 'sps', prof: 'nicht', profText: 'FUP-Netzwerk zeichnen und Lüfteraufgabe kommen nicht. Die Bausteine (&, ≥1, XOR …) aber verstehen und erklären können', titel: 'Wahrheitstabelle → Logik', info: 'Tabelle antippen → DNF, KV, FUP, Adressen; Selbsthaltung',
    stichworte: 'und oder nicht xor nand nor gatter fup kop wahrheitstabelle logiktabelle kv diagramm minterm dnf lüfter ampel selbsthaltung verriegelung sr rs aus vor ein hebebühne %e %a adresse', fertig: true },
  { id: 'sps-zahlen', bereich: 'sps', titel: 'Zahlenformate', info: 'UINT, INT (Zweierkomplement), BCD, Hex – Binär ↔ Dez ↔ Hex', prof: 'sicher', profText: 'Bitkombination in Hex umschreiben, Binärzahl errechnen = dritte SPS-Aufgabe (4 P)',
    stichworte: 'uint int bcd zweierkomplement pseudotetrade tetrade bitfolge binär dezimal hex hexadezimal hexadezimalzahl dualzahl umrechnen bitkombination vorzeichen', fertig: true },
];
