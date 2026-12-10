// Oberfläche Signalfluss: Bausteine zusammenklicken (Baum) oder Hilfsgrößen-Gleichungen eintippen.
// Rechnet bei jeder Änderung, Formel-Vorschau, Rückgängig, Beispiele aus K1–K3.
import { el } from './dom.js';
import { signalfluss, strukturText, gegenprobe } from '../rechner/signalfluss.js';
import { symText } from '../lib/signalfluss-algebra.js';
import { rechenweg, fazit, fehler, tasten } from './render.js';
import { strukturbildSvg } from '../lib/strukturbild.js';

const B = (name, vz) => (vz ? { typ: 'block', name, vz } : { typ: 'block', name });
const LEER = () => ({ typ: 'leer' });

const BEISPIELE_BAUM = [
  ['K1 A12', 'G', { typ: 'reihe', kinder: [
    { typ: 'gegen', vor: B('G1'), rueck: { typ: 'parallel', kinder: [B('G2'), B('G3', -1)] } },
    { typ: 'parallel', kinder: [B('G2'), B('G4')] }, B('K')] }],
  ['K2 A12 G_W', 'G_W', { typ: 'gegen', vor: { typ: 'reihe', kinder: [B('R'), B('G1'), B('G2')] }, rueck: B('1') }],
  ['K2 A12 G_Z', 'G_Z', { typ: 'reihe', kinder: [
    { typ: 'parallel', kinder: [B('1'), { typ: 'reihe', kinder: [B('A'), B('G1')], vz: -1 }] },
    { typ: 'gegen', vor: B('G2'), rueck: { typ: 'reihe', kinder: [B('R'), B('G1')] } }] }],
  ['K3 A12', 'G', { typ: 'reihe', kinder: [
    { typ: 'gegen', vor: { typ: 'parallel', name: 'G1', kinder: [B('G11'), B('G12')] },
      rueck: { typ: 'parallel', kinder: [B('1'), { typ: 'reihe', name: 'G2', kinder: [B('G21'), B('G22')] }] } },
    B('G2')] }],
  ['Ü11 A4', 'G', { typ: 'gegen', vor: { typ: 'reihe', kinder: [B('G1'), { typ: 'gegen', vor: B('G2'), rueck: B('G4') }, B('G3')] }, rueck: B('G5') }],
  ['Gegenkopplung', 'G', { typ: 'gegen', vor: B('G1'), rueck: B('G2') }],
  ['Mitkopplung', 'G', { typ: 'mit', vor: B('G1'), rueck: B('G2') }],
];

const BEISPIELE_HG = [
  ['K1 A12', 'U', 'Y', ['B = G1G2·A', 'C = G1G3·A', 'D = G1G4·A', 'A = U + C − B', 'Y = K(B + D)']],
  ['K2 A12', 'W, Z', 'X', ['E = W − X', 'H1 = R·E − A·Z', 'H2 = G1·H1 + Z', 'X = G2·H2']],
  ['K3 A12', 'U', 'V', ['E = U − H', 'A = G11·E + G12·E', 'V = G21G22·A', 'H = A + V']],
  ['Regelkreis + Störung', 'W, Z', 'X', ['E = W − X', 'Y = R·E', 'H = G1·Y + Z', 'X = G2·H']],
];

let zustand = {
  modus: 'bausteine', baum: LEER(), ergebnisName: 'G',
  gleichungen: [''], eingaenge: '', ausgang: '', werte: {},
};
try { Object.assign(zustand, JSON.parse(localStorage.getItem('signalfluss') || '{}')); } catch {}

const kopie = (x) => JSON.parse(JSON.stringify(x));
const zeile = (style, ...kids) => el('div', { class: 'tasten', style: 'margin:0;align-items:center;' + (style || '') }, ...kids);
const knopf = (text, onclick, extra = {}) => el('button', { type: 'button', onclick, ...extra }, text);

export function renderSignalfluss(view) {
  const box = el('div');
  view.append(box);
  let aktiv = null;
  let fokusNeu = null;
  const undo = [];

  function speichern() { try { localStorage.setItem('signalfluss', JSON.stringify(zustand)); } catch {} }
  function merken() {
    undo.push(schnappschuss());
    if (undo.length > 60) undo.shift();
  }
  function rueckgaengig() {
    const s = undo.pop();
    if (!s) return;
    Object.assign(zustand, s);
    speichern(); aufbau();
  }

  const vorschau = el('div', { class: 'vorschau' });
  const bild = el('div', { style: 'margin:8px 0 14px;padding:10px;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow-x:auto;color:var(--ink)' });
  const ergebnis = el('div');
  const werteBox = el('div');
  let werteKey = '';

  const schnappschuss = () => kopie({ baum: zustand.baum, gleichungen: zustand.gleichungen, ergebnisName: zustand.ergebnisName, eingaenge: zustand.eingaenge, ausgang: zustand.ausgang });

  /** Textfeld; beim Verlassen nach einer Änderung wird der Stand von vorher für „Rückgängig“ gemerkt. */
  function textfeld(wert, placeholder, oninput) {
    let vorher = null, vorherText = null;
    const inp = el('input', {
      type: 'text', value: wert || '', placeholder, autocomplete: 'off', autocorrect: 'off',
      autocapitalize: 'off', spellcheck: 'false',
      onfocus: () => { aktiv = inp; vorher = schnappschuss(); vorherText = inp.value; },
      onchange: () => {
        if (vorher && vorherText !== inp.value) { undo.push(vorher); if (undo.length > 60) undo.shift(); }
        vorher = schnappschuss(); vorherText = inp.value;
      },
      oninput: () => oninput(inp.value),
    });
    if (!aktiv) aktiv = inp;
    return inp;
  }

  // ---------- Baum ----------

  /** Ein Knoten des Baums. ort = { ersetzen(neu), loeschen(), inParallel, kind } */
  function knoten(k, ort) {
    const rahmen = el('div', { style: 'border-left:3px solid var(--line);padding:4px 0 4px 10px;margin:6px 0;' });
    const vzKnopf = ort.inParallel
      ? knopf(k.vz === -1 ? '−' : '+', () => { merken(); if (k.vz === -1) delete k.vz; else k.vz = -1; geaendert(true); },
        { style: 'min-width:44px;font-weight:700', title: 'Vorzeichen an der Summationsstelle' })
      : null;
    const weg = knopf('✕', () => { merken(); ort.loeschen(); geaendert(true); }, { title: 'Löschen (mit allem darin)' });

    if (k.typ === 'leer') {
      const neu = (obj) => () => { merken(); ort.ersetzen(obj); if (obj.typ === 'block') fokusNeu = obj; geaendert(true); };
      rahmen.append(zeile('',
        vzKnopf,
        knopf('Block', neu(B(''))),
        knopf('Reihe', neu({ typ: 'reihe', kinder: [LEER(), LEER()] })),
        knopf('Parallel', neu({ typ: 'parallel', kinder: [LEER(), LEER()] })),
        knopf('Gegenkopplung', neu({ typ: 'gegen', vor: LEER(), rueck: LEER() })),
        knopf('Mitkopplung', neu({ typ: 'mit', vor: LEER(), rueck: LEER() })),
        ort.wurzel ? null : weg));
      return rahmen;
    }

    if (k.typ === 'block') {
      const inp = textfeld(k.name, 'z. B. G1, H, R, K, 1', (v) => { k.name = v; geaendert(false); });
      if (fokusNeu === k) setTimeout(() => inp.focus(), 0);
      rahmen.append(zeile('flex-wrap:nowrap;',
        vzKnopf,
        el('label', { class: 'feld', style: 'margin:0;flex:1;min-width:100px' }, inp),
        weg));
      return rahmen;
    }

    // Struktur: Kopfzeile
    const istSchleife = k.typ === 'gegen' || k.typ === 'mit';
    const titel = { reihe: 'Reihe ·', parallel: 'Parallel ±', gegen: 'Gegenkopplung −', mit: 'Mitkopplung +' }[k.typ];
    const nameFeld = textfeld(k.name, ort.wurzel ? 'Ergebnis-Name (G)' : 'Name (optional)', (v) => {
      if (ort.wurzel) zustand.ergebnisName = v || 'G';
      k.name = v; geaendert(false);
    });
    nameFeld.style.height = '44px';
    nameFeld.style.fontSize = '17px';
    rahmen.append(zeile('',
      vzKnopf,
      el('b', { style: 'margin-right:4px' }, titel),
      istSchleife ? knopf('⇄ ' + (k.typ === 'gegen' ? 'Mit' : 'Gegen'), () => { merken(); k.typ = k.typ === 'gegen' ? 'mit' : 'gegen'; geaendert(true); }, { title: 'Vorzeichen der Rückführung tauschen' }) : null,
      el('label', { class: 'feld', style: 'margin:0;width:170px' }, nameFeld),
      weg));

    if (istSchleife) {
      const slot = (key, text) => [
        el('div', { class: 'vorschau', style: 'margin:6px 0 0' }, text),
        knoten(k[key], { ersetzen: (n) => { k[key] = n; }, loeschen: () => { k[key] = LEER(); } }),
      ];
      rahmen.append(...slot('vor', 'Vorwärtszweig G_V'), ...slot('rueck', 'Rückwärtszweig G_R (Rückführung)'));
    } else {
      k.kinder.forEach((c, i) => {
        rahmen.append(knoten(c, {
          inParallel: k.typ === 'parallel',
          ersetzen: (n) => { if (c.vz) n.vz = c.vz; k.kinder[i] = n; },
          loeschen: () => { k.kinder.splice(i, 1); },
        }));
      });
      rahmen.append(zeile('', knopf('+ Glied', () => { merken(); k.kinder.push(LEER()); geaendert(true); })));
    }
    return rahmen;
  }

  // ---------- Hilfsgrößen ----------

  function gleichungsListe() {
    const liste = el('div');
    // Immer eine leere Zeile am Ende: Wer die letzte füllt, bekommt sofort eine neue (ohne Neuaufbau, nichts geht verloren).
    if (zustand.gleichungen[zustand.gleichungen.length - 1]?.trim()) zustand.gleichungen.push('');
    const felder = [];
    function neueZeile(i) {
      const inp = textfeld(zustand.gleichungen[i], i === 0 ? 'z. B. A = U − B' : 'z. B. B = G1·A', (v) => {
        zustand.gleichungen[i] = v;
        if (i === zustand.gleichungen.length - 1 && v.trim()) { zustand.gleichungen.push(''); neueZeile(i + 1); }
        geaendert(false);
      });
      inp.enterKeyHint = 'next';
      inp.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        (felder[i + 1] || inp).focus();
      });
      felder[i] = inp;
      liste.append(zeile('flex-wrap:nowrap;margin-bottom:8px;',
        el('b', { style: 'min-width:28px;color:var(--muted);font-weight:600' }, `(${i + 1})`),
        el('label', { class: 'feld', style: 'margin:0;flex:1' }, inp),
        knopf('✕', () => {
          merken(); zustand.gleichungen.splice(i, 1);
          if (!zustand.gleichungen.length) zustand.gleichungen.push('');
          geaendert(true);
        }, { title: 'Gleichung löschen' })));
      if (fokusNeu === i) setTimeout(() => inp.focus(), 0);
    }
    zustand.gleichungen.forEach((_, i) => neueZeile(i));
    return liste;
  }

  /** Anfänger-Anleitung: vom Bild in der Aufgabe zu den Gleichungen. */
  function anleitungHg() {
    return el('details', { class: 'variante', style: 'padding:10px 16px;margin:0 0 14px' },
      el('summary', { style: 'cursor:pointer;color:var(--accent);font-weight:600' }, 'Anleitung: Vom Bild zu den Gleichungen (antippen)'),
      el('ol', { class: 'schritte' },
        el('li', {}, 'Im Bild jeden Kreis (Summationsstelle) mit einem Buchstaben benennen: A, B, C … Schreib die Buchstaben aufs Blatt neben das Bild.'),
        el('li', {}, 'Für jeden Kreis eine Gleichung: Buchstabe = alles, was hineinfließt, mit dem Vorzeichen am Pfeil. Beispiel: A = U − X.'),
        el('li', {}, 'Was hineinfließt, ist ein vorheriger Buchstabe mal alle Blöcke auf dem Weg dorthin. Weg rückwärts gegen die Pfeile gehen und die Blöcke einsammeln: G1G2·A heißt „A ging durch G1 und G2“.'),
        el('li', {}, 'Ein Abzweigpunkt (Punkt auf der Linie) rechnet nichts: Das Signal geht unverändert in alle Richtungen weiter.'),
        el('li', {}, 'Zum Schluss eine Gleichung für den Ausgang: Y = Blöcke · letzter Buchstabe. Eingang(e) und Ausgang oben eintragen.'),
        el('li', {}, 'Kontrolle unten: Jeder Block aus dem Bild muss in deinen Gleichungen vorkommen. Fehlt einer, fehlt ein Weg.')),
      el('div', { class: 'vorschau', style: 'margin:4px 0 0' },
        'Mini-Beispiel Regelkreis: Kreis E = W − X, dann Y = R·E, Kreis H = G1·Y + Z (Störung kommt dazu), Ausgang X = G2·H. Mit „Beispiele → Regelkreis + Störung“ ausprobieren.'));
  }

  // ---------- Rechnen ----------

  function eingabe() {
    return zustand.modus === 'hilfsgroessen'
      ? { modus: 'hilfsgroessen', gleichungen: zustand.gleichungen, eingaenge: zustand.eingaenge, ausgang: zustand.ausgang, werte: zustand.werte }
      : { modus: 'bausteine', baum: zustand.baum, ergebnisName: zustand.ergebnisName, werte: zustand.werte };
  }

  function rechne() {
    if (zustand.modus === 'bausteine') vorschau.textContent = 'Struktur: ' + strukturText(zustand.baum);
    else vorschau.textContent = '';
    if (zustand.modus === 'bausteine' && zustand.baum.typ !== 'leer') {
      bild.style.display = '';
      bild.innerHTML = '<div class="meta" style="margin:0 0 6px">Strukturbild aus deiner Eingabe – mit dem Bild in der Aufgabe vergleichen. Ist dort ein Abzweig mit anderen Zweigen verschränkt (K1, K3), zeigt die App die umgeformte Form (Block doppelt). Dann mit deiner Umformung vergleichen oder den Weg „Hilfsgrößen“ nehmen.</div>' + strukturbildSvg(zustand.baum); // eigener SVG-Text, Namen escaped
    } else { bild.style.display = 'none'; bild.replaceChildren(); }
    const leer = zustand.modus === 'bausteine' ? zustand.baum.typ === 'leer' : !zustand.gleichungen.some((g) => g.trim());
    if (leer) { ergebnis.replaceChildren(); werteBox.replaceChildren(); werteKey = ''; return; }
    try {
      const r = signalfluss(eingabe());
      ergebnis.replaceChildren(...[fazit(r.fazit, 'neutral'), gegenprobeBox(), rechenweg(r.schritte)].filter(Boolean));
      if (zustand.modus === 'hilfsgroessen' && r.bloecke?.length) {
        vorschau.textContent = `Kontrolle: Blöcke in deinen Gleichungen: ${r.bloecke.map(symText).join(', ')} – sind alle Blöcke aus dem Bild dabei?`;
      }
      zeigeWerte(r.bloecke || []);
    } catch (e) {
      ergebnis.replaceChildren(fehler(e.message));
    }
  }

  /** Gegenprobe mit der Eingabe im jeweils anderen Modus (nur wenn dort etwas steht). */
  function gegenprobeBox() {
    const hgLeer = !zustand.gleichungen.some((g) => g.trim());
    const anderer = zustand.modus === 'bausteine' ? 'Hilfsgrößen' : 'Bausteine';
    const box = (cls, text) => el('div', { class: 'gegenprobe ' + cls }, text);
    if (zustand.baum.typ === 'leer' || hgLeer) {
      return box('leer', `Gegenprobe: Dasselbe Bild zusätzlich im Modus „${anderer}“ eingeben. Die App vergleicht dann beide Wege automatisch.`);
    }
    const g = gegenprobe({ baum: zustand.baum, ergebnisName: zustand.ergebnisName }, { gleichungen: zustand.gleichungen, eingaenge: zustand.eingaenge, ausgang: zustand.ausgang });
    if (!g) return null;
    if (g.status === 'gleich') return box('ok', `✓ Gegenprobe: Bausteine und Hilfsgrößen ergeben dasselbe${g.name ? ' (' + symText(g.name) + ')' : ''}. Das Ergebnis stimmt fast sicher.`);
    if (g.status === 'verschieden') return box('bad', `✗ Gegenprobe: Bausteine und Hilfsgrößen ergeben Unterschiedliches. Vorzeichen an den Kreisen und Rückführungen prüfen; ein Weg ist falsch.`);
    return box('leer', `Gegenprobe nicht möglich: Im Modus „${anderer}“ stehen andere Blöcke (${(zustand.modus === 'bausteine' ? g.bloeckeH : g.bloeckeB).map(symText).join(', ')}). Wohl eine andere Aufgabe – dort „Neu“ und dasselbe Bild eingeben.`);
  }

  function zeigeWerte(bloecke) {
    const key = bloecke.join(',');
    if (key === werteKey) return;
    werteKey = key;
    if (!bloecke.length) { werteBox.replaceChildren(); return; }
    const offen = bloecke.some((n) => zustand.werte[n]);
    const det = el('details', { style: 'margin:0 0 16px' },
      el('summary', { style: 'cursor:pointer;color:var(--accent);padding:8px 0' }, 'Zahlen/Polynome für die Blöcke einsetzen (optional)'),
      el('div', { class: 'vorschau', style: 'margin:4px 0 8px' }, 'Wie auf dem Blatt eintippen, z. B. 1/(1+3s), 1/((1+5s)(1+7s)), 1/s, K. Rechnet erst, wenn alle Felder gefüllt sind.'),
      ...bloecke.map((n) => el('label', { class: 'feld' }, el('span', {}, symText(n) + '(s) ='),
        textfeld(zustand.werte[n], 'leer lassen = nur symbolisch', (v) => { zustand.werte[n] = v; speichern(); rechne(); }))));
    if (offen) det.open = true;
    werteBox.replaceChildren(det);
  }

  function geaendert(neuBauen) {
    speichern();
    if (neuBauen) aufbau(); else rechne();
  }

  // ---------- Aufbau ----------

  function aufbau() {
    aktiv = null;
    werteKey = '';
    const modusBtn = (m, t) => el('button', {
      type: 'button', class: zustand.modus === m ? 'on' : '',
      onclick: () => { zustand.modus = m; speichern(); aufbau(); },
    }, t);

    let inhalt;
    if (zustand.modus === 'bausteine') {
      const bsp = BEISPIELE_BAUM.map(([name, label, baum]) => knopf(name, () => {
        merken(); zustand.baum = kopie(baum); zustand.ergebnisName = label;
        if (label !== 'G') zustand.baum.name = label; speichern(); aufbau();
      }));
      inhalt = [
        el('div', { class: 'vorschau' }, 'Von außen nach innen bauen: auf □ tippen und Struktur wählen. Verzweigung vor einem Block, der auch vorwärts weiterläuft? Block in beiden Zweigen eintragen. Teilsystem benennen (z. B. G1) → später eingesetzt; ein Block „G1“ verweist darauf.'),
        zeile('margin-bottom:8px;',
          knopf('↶ Rückgängig', rueckgaengig),
          knopf('Neu', () => { merken(); zustand.baum = LEER(); zustand.ergebnisName = 'G'; speichern(); aufbau(); })),
        knoten(zustand.baum, { wurzel: true, ersetzen: (n) => { zustand.baum = n; }, loeschen: () => { zustand.baum = LEER(); } }),
        tasten(() => aktiv, ['G', 'H', 'R', 'K', '1', '₁', '₂', '·', '+', '−']),
        vorschau,
        bild,
        el('div', { class: 'beispiele' }, 'Beispiele:', bsp),
      ];
    } else {
      const bsp = BEISPIELE_HG.map(([name, ein, aus, gl]) => knopf(name, () => {
        merken(); zustand.eingaenge = ein; zustand.ausgang = aus; zustand.gleichungen = [...gl]; speichern(); aufbau();
      }));
      inhalt = [
        el('div', { class: 'vorschau', style: 'margin:0 0 12px' },
          '1. Hinter jede Summationsstelle und jeden Block eine Hilfsgröße schreiben (A, B, … oder H1, H2). ',
          '2. Pro Hilfsgröße eine Gleichung: was fließt hinein, Vorzeichen an der Summationsstelle beachten. ',
          '3. Eingänge und Ausgang eintragen. Großbuchstaben hintereinander = Produkt (G1G2·A, RW = R·W).'),
        anleitungHg(),
        el('label', { class: 'feld' }, el('span', {}, 'Eingänge (bei mehreren mit Komma, z. B. W, Z)'),
          textfeld(zustand.eingaenge, 'z. B. U oder W, Z', (v) => { zustand.eingaenge = v; geaendert(false); })),
        el('label', { class: 'feld' }, el('span', {}, 'Ausgang'),
          textfeld(zustand.ausgang, 'z. B. Y (leer = linke Seite der letzten Gleichung)', (v) => { zustand.ausgang = v; geaendert(false); })),
        el('div', { class: 'vorschau', style: 'margin:0 0 4px' }, 'Gleichungen (Enter = nächste Zeile; eine neue leere Zeile kommt von selbst)'),
        gleichungsListe(),
        vorschau,
        tasten(() => aktiv, ['=', '·', '−', '+', '(', ')', 'G', 'H', 'A', 'B', 'C', 'E', 'R', 'K']),
        zeile('margin-bottom:16px;', knopf('↶ Rückgängig', rueckgaengig),
          knopf('Neu', () => { merken(); zustand.gleichungen = ['']; zustand.eingaenge = ''; zustand.ausgang = ''; speichern(); aufbau(); })),
        el('div', { class: 'beispiele' }, 'Beispiele:', bsp),
      ];
    }

    box.replaceChildren(
      el('div', { class: 'seg' }, modusBtn('bausteine', 'Bausteine'), modusBtn('hilfsgroessen', 'Hilfsgrößen')),
      ...inhalt,
      werteBox,
      ergebnis
    );
    fokusNeu = null;
    rechne();
  }

  aufbau();
}
