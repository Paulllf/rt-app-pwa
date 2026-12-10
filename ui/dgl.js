// Oberfläche DGL → G(s): ein Feld für die ganze DGL, Schnelltasten für Striche, rechnet beim Tippen.
import { el } from './dom.js';
import { dgl } from '../rechner/dgl.js';
import { dglLoesen } from '../rechner/dgl-loesen.js';
import { rechenweg, fazit, fehler, tasten } from './render.js';

const BEISPIELE = [
  ['K1 A10', "96y''' + 68y'' + 15y' + y = 7x'' + 8x' + x"],
  ['K2 A10', "960x_a''' + 332x_a'' + 33x_a' + x_a = 15x_e'' + 46x_e' + 3x_e"],
  ['K3 A10', "1638x_a''' + 451x_a'' + 38x_a' + x_a = 17x_e'' + 86x_e' + 5x_e"],
  ['allgemein: Feder-Masse-Dämpfer', "m x'' + d x' + c x = F"],
];

let zustand = { dgl: '', modus: 'gs', loesDgl: '', anfang: '', signal: 'sprung', hoehe: '' };

const BEISPIELE_LOESEN = [
  ['UK4 A5', { loesDgl: "x' + 2x = 6", anfang: 'x(0) = 1', signal: 'sprung', hoehe: '' }],
  ['2. Ordnung', { loesDgl: "y'' + 3y' + 2y = 0", anfang: "y(0) = 1; y'(0) = 0", signal: 'sprung', hoehe: '' }],
  ['mit Eingang u', { loesDgl: "y'' + 3y' + 2y = u", anfang: "y(0) = 0; y'(0) = 1", signal: 'sprung', hoehe: '2' }],
];
try { Object.assign(zustand, JSON.parse(localStorage.getItem('dgl') || '{}')); } catch {}

export function renderDgl(view) {
  const box = el('div');
  view.append(box);
  function speichern() { try { localStorage.setItem('dgl', JSON.stringify(zustand)); } catch {} }

  const ergebnis = el('div');
  function rechne() {
    if (zustand.modus === 'loesen') {
      if (!String(zustand.loesDgl).trim()) { ergebnis.replaceChildren(); return; }
      try {
        const r = dglLoesen({ dgl: zustand.loesDgl, anfang: zustand.anfang, signal: zustand.signal, hoehe: zustand.hoehe });
        ergebnis.replaceChildren(fazit(r.fazit, 'neutral'), rechenweg(r.schritte));
      } catch (e) { ergebnis.replaceChildren(fehler(e.message)); }
      return;
    }
    if (!zustand.dgl.trim()) { ergebnis.replaceChildren(); return; }
    try {
      const r = dgl(zustand);
      ergebnis.replaceChildren(fazit(r.fazit, 'neutral'), rechenweg(r.schritte));
    } catch (e) {
      ergebnis.replaceChildren(fehler(e.message));
    }
  }

  function aufbau() {
    const mbtn = (m, t) => el('button', { type: 'button', class: (zustand.modus || 'gs') === m ? 'on' : '', onclick: () => { zustand.modus = m; speichern(); aufbau(); } }, t);
    const leiste = el('div', { class: 'seg' }, mbtn('gs', 'DGL → G(s)'), mbtn('loesen', 'DGL lösen (Anfangswerte)'));
    if (zustand.modus === 'loesen') {
      let aktiv = null;
      const f = (key, label, ph) => {
        const i = el('input', { type: 'text', value: zustand[key] ?? '', placeholder: ph, autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false',
          onfocus: () => { aktiv = i; }, oninput: () => { zustand[key] = i.value; speichern(); rechne(); } });
        if (!aktiv) aktiv = i;
        return el('label', { class: 'feld' }, el('span', {}, label), i);
      };
      const sbtn = (v, t) => el('button', { type: 'button', class: zustand.signal === v ? 'on' : '', onclick: () => { zustand.signal = v; speichern(); aufbau(); } }, t);
      const bspL = BEISPIELE_LOESEN.map(([name, w]) => el('button', { type: 'button', onclick: () => { Object.assign(zustand, w); speichern(); aufbau(); } }, name));
      box.replaceChildren(
        leiste,
        f('loesDgl', 'DGL (rechts eine Zahl = Sprung dieser Höhe, oder eine Eingangsgröße wie u)', "z. B. x' + 2x = 6"),
        f('anfang', 'Anfangswerte (leer = alle 0)', "z. B. x(0) = 1; x'(0) = 0"),
        el('div', { class: 'vorschau' }, 'Nur wenn rechts eine Eingangsgröße (u, x_e …) steht: welches Signal?'),
        el('div', { class: 'seg' }, sbtn('sprung', 'Sprung'), sbtn('dirac', 'Dirac δ'), sbtn('rampe', 'Rampe t')),
        f('hoehe', 'Höhe/Gewicht des Eingangs (leer = 1)', 'z. B. 2'),
        tasten(() => aktiv, ["'", "''", '(0) = ', ';', '=', '+', '−']),
        el('div', { class: 'beispiele' }, 'Beispiele:', bspL),
        ergebnis
      );
      rechne();
      return;
    }
    const inp = el('input', {
      type: 'text', value: zustand.dgl, placeholder: "z. B. 96y''' + 68y'' + 15y' + y = 7x'' + 8x' + x",
      autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false',
      oninput: () => { zustand.dgl = inp.value; speichern(); rechne(); },
    });
    const bsp = BEISPIELE.map(([name, t]) => el('button', {
      type: 'button', onclick: () => { zustand.dgl = t; speichern(); aufbau(); },
    }, name));
    box.replaceChildren(
      leiste,
      el('label', { class: 'feld' }, el('span', {}, 'DGL: Ausgangsgröße links, Eingangsgröße rechts'), inp),
      el('div', { class: 'vorschau' }, "Ableitung mit Strich: ẋ = x' · ẍ = x'' · x⃛ = x'''. Fehlende Glieder einfach weglassen. Buchstaben als Koeffizienten gehen auch, mit Leerzeichen oder · getrennt: m x'' + d x' + c x = F."),
      tasten(() => inp, ["'", "''", "'''", 'x_a', 'x_e', 'y', 'x', '=', '+', '−']),
      el('div', { class: 'beispiele' }, 'Beispiele:', bsp),
      ergebnis
    );
    rechne();
  }
  aufbau();
}
