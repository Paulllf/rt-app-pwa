// Oberfläche Python ausführen (P2 „Was gibt das Programm aus?“): Programm abtippen, offline ausführen, Ausgabe ansehen.
// Python läuft im Web Worker (ui/python-worker.js) mit Pyodide aus vendor/pyodide – kein Internet nötig.
import { el } from './dom.js';
import { ANTWORTEN } from '../inhalte/index.js';

const KEY = 'python-ausfuehren';
let zustand = { code: '', eingaben: '' };
try { Object.assign(zustand, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(zustand)); } catch {} };

// Beispiele: die Programme aus den Ausgabe-Karten (erster Codeblock jeder Karte)
const BEISPIELE = [['K1', 'python-ausgabe-k1'], ['Ü11', 'python-ausgabe-u11'], ['K2', 'python-ausgabe-k2'], ['K3', 'python-ausgabe-k3']]
  .map(([name, id]) => {
    const a = ANTWORTEN.find((x) => x.id === id);
    const code = a?.antwort.find((b) => b.t === 'formel')?.text;
    return code ? [name, code] : null;
  }).filter(Boolean);

const MONO = 'font:16px/1.5 ui-monospace,Menlo,monospace;';

// Ein Worker für die ganze Sitzung: Python lädt nur einmal (beim ersten Öffnen ein paar Sekunden)
let worker = null, status = 'aus', version = '';
const hoerer = new Set();
function starteWorker() {
  worker = new Worker(new URL('./python-worker.js', import.meta.url), { type: 'module' });
  status = 'laedt';
  worker.onmessage = (ev) => {
    const m = ev.data;
    if (m.typ === 'bereit') { status = 'bereit'; version = m.version; }
    if (m.typ === 'ladefehler') status = 'fehler';
    hoerer.forEach((f) => f(m));
  };
  worker.onerror = (e) => { status = 'fehler'; hoerer.forEach((f) => f({ typ: 'ladefehler', text: e.message || 'Worker-Fehler' })); };
}

/** Python-Fehlermeldung kürzen: nur die Zeilen zum eigenen Programm und die letzte Zeile. */
export function kurzFehler(text) {
  const z = String(text).trim().split('\n');
  const eigen = [];
  for (let i = 0; i < z.length; i++) {
    if (/File "<exec>"/.test(z[i])) { eigen.push(z[i].replace('File "<exec>", ', '').trim()); if (z[i + 1] && !/^\s*File /.test(z[i + 1])) eigen.push('  ' + z[i + 1].trim()); }
  }
  const letzte = (z.filter((x) => x.trim()).pop() || '').trim();
  const ohne = eigen.filter((x) => x.trim() !== letzte);
  return [...ohne, letzte].join('\n');
}

/** iPad-Tastatur: typografische Anführungszeichen, Minus und Tabs in normales Python übersetzen. */
export function saeubern(code) {
  return String(code).replace(/[“”„‟″]/g, '"').replace(/[‘’‚‛′]/g, "'").replace(/[−–]/g, '-').replace(/\t/g, '    ').replace(/\u00a0/g, ' ');
}

export function renderPython(view) {
  if (!worker) starteWorker();
  const statusZeile = el('div', { class: 'vorschau' });
  const ausgabe = el('pre', { class: 'py-aus' });
  const info = el('div', { class: 'vorschau' });
  let laeuft = false, zeilen = '', timer = null;

  function zeigeStatus() {
    statusZeile.textContent = status === 'bereit' ? `Python ${version} bereit (offline, läuft auf dem iPad).`
      : status === 'laedt' ? 'Python wird geladen … (beim ersten Mal einige Sekunden)'
      : status === 'fehler' ? 'Python konnte nicht geladen werden. App einmal mit Internet öffnen, damit alles gespeichert wird.' : '';
    los.disabled = status !== 'bereit' || laeuft;
    stopp.hidden = !laeuft;
  }

  function fertig(text) {
    laeuft = false; clearTimeout(timer);
    const n = zeilen.replace(/\n$/, '').split('\n').filter((_, i, a) => a.length > 1 || a[0] !== '').length;
    info.textContent = text ?? `Fertig: ${n} Ausgabezeile${n === 1 ? '' : 'n'}. Zeilen zählen und mit „Output von … Zeilen“ in der Aufgabe vergleichen.`;
    zeigeStatus();
  }

  const nachricht = (m) => {
    if (!view.isConnected) { hoerer.delete(nachricht); return; }
    if (m.typ === 'out' || m.typ === 'err') {
      zeilen += m.text + '\n';
      ausgabe.append(m.typ === 'err' ? el('span', { class: 'py-err' }, m.text + '\n') : m.text + '\n');
    }
    if (m.typ === 'fertig') fertig();
    if (m.typ === 'fehler') {
      ausgabe.append(el('span', { class: 'py-err' }, kurzFehler(m.text) + '\n'));
      fertig('Fehler im Programm (rot). Abgetippt wie auf dem Blatt? Einrückung mit 4 Leerzeichen, Doppelpunkt nach if/for/def.');
    }
    zeigeStatus();
  };
  hoerer.add(nachricht);

  const feld = el('textarea', {
    class: 'py-code', rows: '14', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off',
    placeholder: 'Programm aus der Aufgabe abtippen, z. B.\nliste = [1, 2, 3]\nfor x in liste:\n    print(x * 2)',
    oninput: () => { zustand.code = feld.value; speichern(); },
  });
  feld.value = zustand.code;
  // Tab-Taste (Tastatur am iPad) rückt 4 Leerzeichen ein; Enter übernimmt die Einrückung der Zeile
  feld.addEventListener('keydown', (ev) => {
    const a = feld.selectionStart, b = feld.selectionEnd;
    const setze = (t) => { feld.setRangeText(t, a, b, 'end'); zustand.code = feld.value; speichern(); };
    if (ev.key === 'Tab') { ev.preventDefault(); setze('    '); }
    if (ev.key === 'Enter') {
      const zeile = feld.value.slice(feld.value.lastIndexOf('\n', a - 1) + 1, a);
      let einzug = zeile.match(/^ */)[0];
      if (/:\s*$/.test(zeile)) einzug += '    ';
      ev.preventDefault(); setze('\n' + einzug);
    }
  });

  const einfuegen = (t) => () => { feld.focus(); feld.setRangeText(t, feld.selectionStart, feld.selectionEnd, 'end'); zustand.code = feld.value; speichern(); };
  const tasten = el('div', { class: 'tasten' }, ['    ', ':', '(', ')', '[', ']', '{', '}', '"', "'", '=', '#', 'print(', 'range(', 'len('].map((t) =>
    el('button', { type: 'button', onpointerdown: (e) => e.preventDefault(), onclick: einfuegen(t) }, t === '    ' ? '⇥ 4' : t)));

  const eingabeFeld = el('input', {
    type: 'text', value: zustand.eingaben, placeholder: 'nur falls das Programm input() nutzt: Werte mit ; trennen',
    autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
    oninput: () => { zustand.eingaben = eingabeFeld.value; speichern(); },
  });

  const los = el('button', { type: 'button', class: 'los py-los', onclick: () => {
    if (status !== 'bereit' || laeuft) return;
    laeuft = true; zeilen = ''; ausgabe.replaceChildren(); info.textContent = 'Läuft …';
    worker.postMessage({ code: saeubern(feld.value), eingaben: zustand.eingaben ? zustand.eingaben.split(';').map((s) => s.trim()) : [] });
    // Schutz vor Endlosschleifen: nach 10 s Stopp anbieten bzw. abbrechen
    timer = setTimeout(() => { if (laeuft) stoppen('Abgebrochen nach 10 s – Endlosschleife? (while-Bedingung prüfen)'); }, 10000);
    zeigeStatus();
  } }, '▶ Ausführen');
  const stopp = el('button', { type: 'button', class: 'py-stopp', onclick: () => stoppen('Gestoppt.') }, '■ Stopp');

  function stoppen(text) {
    worker.terminate();
    starteWorker(); // Python neu laden (ein paar Sekunden)
    fertig(text);
  }

  const bsp = BEISPIELE.map(([name, code]) => el('button', { type: 'button', onclick: () => {
    feld.value = code; zustand.code = code; speichern(); feld.focus();
  } }, name));

  view.append(
    el('div', { class: 'prof-box sicher' }, 'Erst selbst überlegen und die Ausgabe hinschreiben, dann hier zur Kontrolle ausführen. Abtippen kostet Zeit: nur bei unsicheren Stellen (Index, range, Dictionary) nutzen.'),
    statusZeile,
    el('label', { class: 'feld' }, el('span', {}, 'Programm (Einrückung zählt: 4 Leerzeichen; Enter rückt nach „:“ automatisch ein)'), feld),
    tasten,
    el('div', { class: 'tasten' }, los, stopp,
      el('button', { type: 'button', onclick: () => { feld.value = ''; zustand.code = ''; speichern(); ausgabe.replaceChildren(); info.textContent = ''; feld.focus(); } }, 'Neu')),
    el('details', { style: 'margin:0 0 12px' }, el('summary', { style: 'cursor:pointer;color:var(--muted)' }, 'Eingaben für input() (selten)'),
      el('label', { class: 'feld', style: 'margin-top:8px' }, eingabeFeld)),
    el('h3', { class: 'unter' }, 'Ausgabe'),
    ausgabe,
    info,
    el('div', { class: 'beispiele', style: 'margin-top:16px' }, 'Programme aus Altklausuren:', bsp),
    el('div', { class: 'vorschau' }, 'Nur Standard-Python (Listen, Dictionaries, Schleifen, Funktionen, math). numpy/control sind offline nicht dabei.'),
  );
  zeigeStatus();
}
