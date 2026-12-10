// Oberfläche SPS-Zahlenformate: Bitfolge → UINT/INT/BCD oder Dezimalzahl → Bitmuster (rechnet beim Tippen).
import { el } from './dom.js';
import { spsZahlen } from '../rechner/sps-zahlen.js';
import { rechenweg, fazit, fehler, tasten } from './render.js';

const BEISPIELE = {
  bits: [['K3 SPS A3', '1001.1011'], ['K3 A3 BCD', '0100.0010'], ['16 Bit', '1111.1111.1111.1110']],
  dezimal: [['−101', '-101', 8], ['42', '42', 8], ['1234 (16 Bit)', '1234', 16]],
  hex: [['0x9B', '0x9B'], ['0x0A', '0x0A'], ['0x7EC9 (16 Bit)', '0x7EC9']],
};
BEISPIELE.bits.push(['Ü10 A00: 1010.1010', '1010.1010'], ['Ü10 A00 16 Bit', '0111.1110.1100.1001'], ['4 Bit: 1011', '1011']);

/** Tabelle Bin–Dez–Hex 0…16 wie V10 Folie 17 (zum Nachschlagen / für die Formelsammlung). */
function hexTabelle() {
  const zeilen = [];
  for (let i = 0; i <= 16; i++) {
    const bin = i === 16 ? '1‘0000' : i.toString(2).padStart(4, '0');
    zeilen.push(el('tr', {}, el('td', {}, bin), el('td', {}, String(i)), el('td', {}, '0x' + i.toString(16).toUpperCase().padStart(2, '0'))));
  }
  const st = 'padding:4px 14px;text-align:right;font:15px/1.4 ui-monospace,Menlo,monospace;';
  const tab = el('table', { style: 'border-collapse:collapse;margin:6px 0' },
    el('tr', {}, ...['Bin', 'Dez', 'Hex'].map((h) => el('th', { style: st + 'border-bottom:1px solid var(--line)' }, h))), ...zeilen);
  tab.querySelectorAll('td').forEach((td) => { td.style.cssText = st; });
  return el('details', { style: 'margin:12px 0' },
    el('summary', { style: 'cursor:pointer;color:var(--accent);padding:8px 0' }, 'Tabelle Bin – Dez – Hex (0 … 16), wie V10 Folie 17'),
    tab,
    el('div', { class: 'vorschau' }, '1 Hex-Symbol = 4 Bit, 1 Byte = 2 Hex-Symbole. Schreibweise im Skript: 0x0A. In TIA/S7: 16#0A.'));
}

let zustand = { modus: 'bits', bits: '', zahl: '', breite: 8, hex: '' };
try { Object.assign(zustand, JSON.parse(localStorage.getItem('sps-zahlen') || '{}')); } catch {}

export function renderSpsZahlen(view) {
  const box = el('div');
  view.append(box);
  const ergebnis = el('div');
  let inp = null;

  function speichern() { try { localStorage.setItem('sps-zahlen', JSON.stringify(zustand)); } catch {} }

  function rechne() {
    const leer = !String(zustand[zustand.modus === 'bits' ? 'bits' : zustand.modus === 'hex' ? 'hex' : 'zahl'] || '').trim();
    if (leer) { ergebnis.replaceChildren(); return; }
    try {
      const r = spsZahlen(zustand);
      const art = zustand.modus === 'bits' && r.bcd === null ? 'bad' : 'neutral';
      ergebnis.replaceChildren(fazit(r.fazit, art), rechenweg(r.schritte));
    } catch (e) {
      ergebnis.replaceChildren(fehler(e.message));
    }
  }

  function aufbau() {
    const key = zustand.modus === 'bits' ? 'bits' : zustand.modus === 'hex' ? 'hex' : 'zahl';
    const modusBtn = (m, t) => el('button', {
      type: 'button', class: zustand.modus === m ? 'on' : '',
      onclick: () => { zustand.modus = m; speichern(); aufbau(); },
    }, t);
    inp = el('input', {
      type: 'text', value: zustand[key], autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false',
      inputmode: zustand.modus === 'bits' ? 'decimal' : 'text',
      ...(zustand.modus === 'hex' ? { autocapitalize: 'characters' } : {}),
      placeholder: zustand.modus === 'bits' ? 'z. B. 1001.1011' : zustand.modus === 'hex' ? 'z. B. 0x9B' : 'z. B. −101',
      oninput: () => { zustand[key] = inp.value; speichern(); rechne(); },
    });
    const feld = el('label', { class: 'feld' },
      el('span', {}, zustand.modus === 'bits' ? 'Bitfolge (4, 8, 16 oder 32 Bit, Punkt als Trenner erlaubt)' : zustand.modus === 'hex' ? 'Hexzahl (0x9B, 16#9B oder 9B)' : 'Dezimalzahl (ganzzahlig)'), inp);

    const breite = zustand.modus === 'dezimal'
      ? el('div', { class: 'seg' }, [8, 16].map((b) => el('button', {
          type: 'button', class: zustand.breite === b ? 'on' : '',
          onclick: () => { zustand.breite = b; speichern(); aufbau(); },
        }, `${b} Bit`)))
      : '';

    const bsp = BEISPIELE[zustand.modus].map(([name, x, b]) => el('button', {
      type: 'button',
      onclick: () => { zustand[key] = x; if (b) zustand.breite = b; speichern(); aufbau(); },
    }, name));

    box.replaceChildren(
      el('div', { class: 'seg' }, modusBtn('bits', 'Bitfolge → Dez/Hex'), modusBtn('dezimal', 'Dezimal → Bit/Hex'), modusBtn('hex', 'Hex → Bit/Dez')),
      feld,
      breite,
      tasten(() => inp, zustand.modus === 'bits' ? ['0', '1', '.'] : zustand.modus === 'hex' ? ['0x', 'A', 'B', 'C', 'D', 'E', 'F'] : ['−']),
      el('div', { class: 'beispiele' }, 'Beispiele:', bsp),
      hexTabelle(),
      ergebnis
    );
    rechne();
  }

  aufbau();
}
