// Oberfläche PT2 & Dämpfung: K, T, d oder Koeffizienten von G(s) → Fall, Pole, h(t), Kurve.
// Darunter immer der Vergleich aller Fälle (d = 2 / 1 / 0,5 / 0,2 / 0 / −0,1), Tipp des Profs: „PT2 mit verschiedenen D anschauen“.
import { el } from './dom.js';
import { pt2 } from '../rechner/pt2.js';
import { pt2h, kurvenSvg, fmtZahl } from '../lib/pt2.js';
import { rechenweg, fazit, fehler } from './render.js';

const BEISPIELE = [
  ['V05: 1/(s² + 25)', { modus: 'koeff', b0: '1', a2: '1', a1: '0', a0: '25' }],
  ['4/(s² + 5s + 4)', { modus: 'koeff', b0: '4', a2: '1', a1: '5', a0: '4' }],
  ['1/(2s² + s + 2)', { modus: 'koeff', b0: '1', a2: '2', a1: '1', a0: '2' }],
];

let zustand = { modus: 'ktd', K: '1', T: '1', d: '0,5', b0: '', a2: '', a1: '', a0: '' };
try { Object.assign(zustand, JSON.parse(localStorage.getItem('pt2') || '{}')); } catch {}

/** Zeitachse: bis ~5 Perioden bzw. bis die langsamste Zeitkonstante abgeklungen ist. */
function tEnde(T, d) {
  if (d <= -1) return 2 * T;
  if (d < 0) { // bis die Hüllkurve ≈ 6·K erreicht, mindestens 1, höchstens 3 Perioden
    const per = 2 * Math.PI * T / Math.sqrt(1 - d * d);
    return Math.min(3 * per, Math.max(per, Math.log(6) * T / -d));
  }
  if (d > 1) return Math.min(60 * T, 5 * T * (d + Math.sqrt(d * d - 1)));
  if (d >= 0.15) return 10 * T / Math.max(d, 0.35);
  return 25 * T;
}

export function renderPt2(view) {
  const box = el('div');
  const ergebnis = el('div');
  view.append(box);
  const speichern = () => { try { localStorage.setItem('pt2', JSON.stringify(zustand)); } catch {} };

  function rechne() {
    ergebnis.replaceChildren();
    let r;
    try { r = pt2(zustand); } catch (e) { ergebnis.append(fehler(e.message)); return; }
    const { K, T, d } = r;
    const tMax = tEnde(T, d);
    const ys = [];
    for (let i = 0; i <= 200; i++) ys.push(pt2h((tMax * i) / 200, { K, T, d }));
    const groesst = Math.max(...ys.map((y) => Math.abs(y)));
    const yMax = Math.max(1.15 * Math.abs(K), 1.05 * groesst);
    const marken = r.kenn.tmax ? [{ t: r.kenn.tmax, text: `t_max = ${fmtZahl(r.kenn.tmax)}` }] : [];
    const bild = el('figure', { class: 'skizze' });
    bild.innerHTML = kurvenSvg({ kurven: [{ f: (t) => pt2h(t, { K, T, d }), name: `d = ${fmtZahl(d)}` }], tMax, yMax, yMin: Math.min(0, 1.05 * Math.min(...ys)), K, marken });
    ergebnis.append(
      fazit(r.fazit, d > 0 ? 'ok' : 'bad'),
      bild,
      rechenweg(r.schritte),
      vergleich(K || 1, T),
    );
  }

  function feld(key, label, ph) {
    const inp = el('input', {
      type: 'text', value: zustand[key] ?? '', placeholder: ph, inputmode: 'decimal', autocomplete: 'off',
      oninput: () => { zustand[key] = inp.value; speichern(); rechne(); },
    });
    return el('label', { class: 'feld' }, el('span', {}, label), inp);
  }

  function aufbau() {
    const modusBtn = (m, t) => el('button', { type: 'button', class: zustand.modus === m ? 'on' : '', onclick: () => { zustand.modus = m; speichern(); aufbau(); } }, t);
    const felder = zustand.modus === 'ktd'
      ? [el('div', { class: 'vorschau' }, 'G(s) = K / (T²s² + 2dT·s + 1)'), feld('K', 'K (Verstärkung)', 'z. B. 1'), feld('T', 'T (Zeitkonstante, ω₀ = 1/T)', 'z. B. 1'), feld('d', 'd (Dämpfung)', 'z. B. 0,5'),
        el('div', { class: 'tasten' }, ['2', '1', '0,7', '0,5', '0,2', '0', '-0,2'].map((w) => el('button', { type: 'button', onclick: () => { zustand.d = w; speichern(); aufbau(); } }, `d = ${w.replace('-', '−')}`)))]
      : [el('div', { class: 'vorschau' }, 'G(s) = b₀ / (a₂·s² + a₁·s + a₀)'), feld('b0', 'b₀ (Zähler)', 'z. B. 4'), feld('a2', 'a₂ (vor s²)', 'z. B. 1'), feld('a1', 'a₁ (vor s)', 'z. B. 5'), feld('a0', 'a₀ (ohne s)', 'z. B. 4')];
    box.replaceChildren(
      el('div', { class: 'seg' }, modusBtn('ktd', 'K, T, d'), modusBtn('koeff', 'G(s) aus der Aufgabe')),
      ...felder,
      el('div', { class: 'beispiele' }, 'Beispiele:', BEISPIELE.map(([n, w]) => el('button', { type: 'button', onclick: () => { Object.assign(zustand, w); speichern(); aufbau(); } }, n))),
      ergebnis,
    );
    rechne();
  }
  aufbau();
}

/** Alle Fälle als kleine Einzelbilder, gleiche K und T. */
function vergleich(K, T) {
  const faelle = [[2, 'd = 2: aperiodisch'], [1, 'd = 1: aperiod. Grenzfall'], [0.5, 'd = 0,5: gedämpft'], [0.2, 'd = 0,2: schwach gedämpft'], [0, 'd = 0: grenzstabil'], [-0.1, 'd = −0,1: instabil']];
  const fig = el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px' },
    faelle.map(([d, name]) => {
      const tMax = 16 * T;
      const ys = Array.from({ length: 161 }, (_, i) => pt2h((tMax * i) / 160, { K, T, d }));
      const f = el('figure', { class: 'skizze', style: 'margin:0' });
      f.innerHTML = kurvenSvg({ kurven: [{ f: (t) => pt2h(t, { K, T, d }) }], tMax, yMax: Math.max(1.2 * K, 1.05 * Math.max(...ys)), yMin: Math.min(0, 1.05 * Math.min(...ys)), K });
      f.append(el('figcaption', {}, name));
      return f;
    }));
  return el('div', {},
    el('h2', {}, 'Vergleich: gleiches K und T, verschiedene Dämpfung d'),
    fig,
    el('ul', {},
      el('li', {}, 'd > 1: kriecht ohne Überschwingen auf K (langsam). Zwei reelle Pole links.'),
      el('li', {}, 'd = 1: aperiodischer Grenzfall, schnellster Anstieg ohne Überschwingen. Doppelpol links.'),
      el('li', {}, '0 < d < 1: schwingt über K hinaus und klingt ab. Je kleiner d, desto stärker das Überschwingen. Konjugiert komplexe Pole links.'),
      el('li', {}, 'd = 0: Dauerschwingung zwischen 0 und 2K, grenzstabil. Pole auf der imaginären Achse.'),
      el('li', {}, 'd < 0: Schwingung wird immer größer, instabil. Pole rechts.')),
    el('div', { class: 'vorschau' }, 'Alle stabilen Fälle starten mit Steigung 0 (S-Form) und enden bei K (Endwertsatz: G(0) = K).'));
}
