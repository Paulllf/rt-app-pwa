// Suche über Rechner und Musterantworten. Tolerant für abgetippte Klausurfragen:
// Füllwörter weg, Wortendungen egal (Stamm), Synonyme, Sortierung nach Treffern (Titel zählt mehr).

export const norm = (s) => String(s).toLowerCase()
  .replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))
  .replace(/_/g, '')
  .replace(/[\s\-–—/,.;:!?„“"'()[\]{}]+/g, ' ').trim();

// Wörter aus Aufgabentexten, die nichts über das Thema sagen
const STOP = new Set(`a ab alle allen aller als also am an auch auf aus bei beim bitte bzw da damit dann das dass dem den der des die dies diese diesem dieser dieses du durch ein eine einem einen einer eines er es fur gegeben geben gibt hat ihr im in ist ja je jeweils kann konnen man mit nach nicht noch nun ob oder ohne sein seien sich sie sind so soll sollen uber um und unter von vom vor was welche welcher welches wenn wie wird wo zu zum zur zwei drei vier punkte punkt
erlautern erlauterung erklaren erklarung beschreiben beschreibung nennen nenne geben skizzieren skizze zeichnen zeichnung begrunden begrundung bestimmen ermitteln berechnen berechnung angeben stellen dar darstellen folgende folgenden folgendes aufgabe kurz kurze jeweilige wesentlichen unterschied unterschiede bedeutet bedeutung versteht versteh verstehen bezeichnet beispiel beispiele dabei hierbei bild abbildung zwischen system systems systeme wandeln umwandeln umrechnen gesucht gesuchte ordnung`.split(/\s+/));

/** Grober deutscher Wortstamm: typische Endungen ab, mindestens 4 Zeichen bleiben. */
export function stamm(w) {
  if (w.length <= 4) return w;
  for (const end of ['ungen', 'ung', 'heit', 'keit', 'ern', 'em', 'en', 'er', 'es', 'e', 'n', 's']) {
    if (w.endsWith(end) && w.length - end.length >= 4) return w.slice(0, -end.length);
  }
  return w;
}

// Synonyme / Schreibweisen: jedes Wort einer Gruppe findet auch die anderen (Vergleich über Stämme)
const GRUPPEN = [
  ['ubertragungsfunktion', 'g(s)', 'gs', 'bildbereich'],
  ['fuhrungsubertragungsfunktion', 'gw', 'fuhrungsgrosse', 'fuhrungsverhalten'],
  ['rampe', 'rampenformig', 'anstieg', 'parabel'],
  ['storubertragungsfunktion', 'gz', 'storgrosse', 'storung', 'stor'],
  ['regelabweichung', 'regelfehler', 'endwert', 'endwertsatz', 'stationar', 'bleibend'],
  ['polstelle', 'pole', 'pol', 'nennernullstelle'],
  ['nullstelle', 'nullstellen', 'zahlernullstelle'],
  ['sprungantwort', 'ubergangsfunktion', 'h(t)', 'sprung'],
  ['impulsantwort', 'gewichtsfunktion', 'g(t)', 'dirac', 'impuls'],
  ['ruckfuhrung', 'ruckkopplung', 'gegenkopplung', 'feedback'],
  ['mitkopplung', 'positive ruckkopplung'],
  ['steuerung', 'feedforward', 'open loop', 'offener wirkungsablauf'],
  ['regelung', 'closed loop', 'geschlossener wirkungsablauf', 'regelkreis'],
  ['stabil', 'stabilitat', 'hurwitz', 'bibo', 'instabil', 'grenzstabil'],
  ['linearisierung', 'linearisieren', 'arbeitspunkt', 'taylor', 'tangente', 'kennlinie'],
  ['dgl', 'differentialgleichung', 'differenzialgleichung'],
  ['laplace', 'laplacetransformation', 'rucktransformation', 'korrespondenz'],
  ['pbz', 'partialbruchzerlegung', 'partialbruch'],
  ['zustandsraum', 'zustandsraumdarstellung', 'rnf', 'regelungsnormalform', 'tf2ss'],
  ['signalfluss', 'signalflussbild', 'signalflussplan', 'blockschaltbild', 'strukturbild', 'wirkungsplan'],
  ['netzwerk', 'rc glied', 'rl glied', 'schaltung', 'tiefpass', 'hochpass', 'spannungsteiler'],
  ['sps', 'speicherprogrammierbare', 'steuerungstechnik', 'plc'],
  ['fup', 'funktionsplan', 'logikplan'],
  ['kop', 'kontaktplan'],
  ['awl', 'anweisungsliste'],
  ['zyklus', 'zykluszeit', 'zyklusuberwachung', 'watchdog'],
  ['bcd', 'zahlenformat', 'zahlendarstellung', 'hex', 'hexadezimal', 'binar', 'dual', 'zweierkomplement', 'int8', 'uint8'],
  ['pip', 'paket', 'installieren', 'bibliothek', 'interpreter', 'compiler'],
  ['ausgabe', 'output', 'print', 'programm'],
  ['dampfung', 'aperiodisch', 'schwingfall', 'kriechfall', 'grenzfall'],
  ['pid', 'regler'],
  ['nachstellzeit', 'tn', 'integrierzeit'],
  ['vorhaltzeit', 'tv', 'differenzierzeit'],
  ['flipflop', 'selbsthaltung', 'speicher', 'sr', 'rs'],
  ['kaskade', 'kaskadenregelung', 'kaskadenregler'],
  ['ziegler', 'nichols', 'schwingversuch', 'einstellregel'],
  ['matrix', 'matrizen', 'determinante', 'falk'],
];
const SYN = new Map();
for (const g of GRUPPEN) {
  const st = g.map((w) => stamm(norm(w).replace(/ /g, '')));
  for (const s of st) SYN.set(s, [...new Set([...(SYN.get(s) || []), ...st])]);
}

// Redewendungen aus Aufgabentexten → Fachbegriff
const PHRASEN = [[/\bgibt\b.*\baus\b|\bausgegeben\b/, 'ausgabe']];

/** Suchbegriffe aus einer Eingabe: Stämme ohne Füllwörter und einzelne Ziffern. */
export function begriffe(q) {
  const n = norm(q);
  const w = n.split(' ').filter((x) => x && !STOP.has(x) && !/^\d$/.test(x));
  for (const [re, b] of PHRASEN) if (re.test(n)) w.push(b);
  return [...new Set(w.map(stamm))];
}

/** Alternativen zu einem Begriff: Synonyme, auch für zusammengesetzte Wörter (Hexadezimalzahl → hexadezimal). */
function alternativen(b) {
  const alt = new Set(SYN.get(b) || [b]);
  alt.add(b);
  for (const [k, v] of SYN) if (k.length >= 5 && k !== b && b.startsWith(k)) v.forEach((x) => alt.add(x));
  return [...alt];
}

/**
 * eintraege: [{ titel, info, stichworte, bereich, fertig }]
 * Rückgabe: { voll: [...] (alle Begriffe getroffen), teil: [...] (mind. die Hälfte, nur wenn wenige volle Treffer) }
 */
export function sucheEintraege(eintraege, q) {
  const bs = begriffe(q);
  if (!bs.length) return { voll: [], teil: [], begriffe: bs };
  const idx = eintraege.map((e) => {
    const titel = norm(e.titel);
    const rest = norm(`${e.info ?? ''} ${e.stichworte ?? ''} ${e.bereich ?? ''}`);
    return { e, titel, rest, titelKompakt: titel.replace(/ /g, ''), restKompakt: rest.replace(/ /g, '') };
  });
  const bewertet = idx.map((x) => {
    let n = 0, punkte = 0;
    for (const b of bs) {
      const alt = alternativen(b);
      const trifft = (text, kompakt, a) => (a.length <= 3 ? new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text) : text.includes(a) || kompakt.includes(a));
      const inTitel = alt.some((a) => trifft(x.titel, x.titelKompakt, a));
      const inRest = inTitel || alt.some((a) => trifft(x.rest, x.restKompakt, a));
      if (inTitel || inRest) n++;
      const exaktTitel = trifft(x.titel, x.titelKompakt, b), exaktRest = exaktTitel || trifft(x.rest, x.restKompakt, b);
      punkte += exaktTitel ? 4 : inTitel ? 2 : exaktRest ? 1 : inRest ? 0.5 : 0;
    }
    if (n === bs.length && x.e.art !== 'wissen') punkte += 1; // Rechner leicht bevorzugen
    return { e: x.e, n, punkte };
  });
  const sortiert = (l) => l.sort((a, b) => b.punkte - a.punkte || (b.e.fertig ? 1 : 0) - (a.e.fertig ? 1 : 0)).map((x) => x.e);
  const voll = sortiert(bewertet.filter((x) => x.n === bs.length));
  const min = Math.max(1, Math.ceil(bs.length / 2));
  const teil = voll.length >= 3 ? [] : sortiert(bewertet.filter((x) => x.n < bs.length && x.n >= min)).slice(0, 12);
  return { voll, teil, begriffe: bs };
}
