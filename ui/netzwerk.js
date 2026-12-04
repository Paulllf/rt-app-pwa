// Oberfläche RC/RL/RLC-Netzwerk: Z₁ (Längsglied) und Z₂ (Querglied) wählen oder tippen,
// optional Zahlenwerte → Schaltbild, Fazit, Rechenweg (rechnet beim Tippen).
import { el } from './dom.js';
import { netzwerk } from '../rechner/netzwerk.js';
import { symName } from '../lib/netzwerk-algebra.js';
import { parseImpedanz, namenVergeben } from '../lib/netzwerk-parse.js';
import { schaltbildSvg } from '../lib/schaltbild.js';
import { rechenweg, fazit, fehler, tasten } from './render.js';

const BEISPIELE = [
  ['Ü11 A2', 'L', 'R'],
  ['Ü11 A2 mit C statt L (= K1 A13)', 'C', 'R'],
  ['K2/K3 A13', 'R', 'L'],
  ['RC-Tiefpass', 'R', 'C'],
  ['LR', 'L', 'R'],
  ['RLC → u_C (PT2)', 'R+L', 'C'],
  ['Ü01 Netzwerk 1', 'R1', 'R3‖(R2+C)'],
  ['Ü01 Netzwerk 2', 'R', 'L‖C'],
  ['Ü01 Netzwerk 3', 'R+C', 'R‖C'],
];
// Die Schaltungen, die in Klausuren/Übungen vorkommen: Bild antippen statt Längs-/Querglied selbst bestimmen.
const GALERIE = [['C', 'R'], ['R', 'C'], ['L', 'R'], ['R', 'L'], ['R+L', 'C']];
const BAUSTEINE = ['R', 'L', 'C', 'R+L', 'R+C', 'L+C', 'R+L+C', 'R‖L', 'R‖C', 'L‖C'];

let zustand = { z1: 'C', z2: 'R', werte: {} };
try { Object.assign(zustand, JSON.parse(localStorage.getItem('netzwerk') || '{}')); } catch {}
if (!zustand.werte || typeof zustand.werte !== 'object') zustand.werte = {};

/** Schaltbild mit echten Schaltzeichen (R leer, L gefüllt, C zwei Platten), passt sich der Eingabe an. */
function schaltbild(z1, z2) {
  const b1 = parseImpedanz(z1), b2 = parseImpedanz(z2);
  namenVergeben([b1, b2]);
  const d = el('div');
  d.style.cssText = 'max-width:560px;margin:0 0 12px;color:inherit';
  d.innerHTML = schaltbildSvg(b1, b2).svg;
  return d;
}

export function renderNetzwerk(view) {
  const box = el('div');
  view.append(box);
  let aktiv = null;
  let symboleAlt = '';

  function speichern() { try { localStorage.setItem('netzwerk', JSON.stringify(zustand)); } catch {} }

  const bild = el('div');
  const werteBox = el('div');
  const ergebnis = el('div');

  function feld(key, label, placeholder) {
    const inp = el('input', {
      type: 'text', value: zustand[key], placeholder, autocomplete: 'off', autocorrect: 'off',
      autocapitalize: 'characters', spellcheck: 'false',
      onfocus: () => { aktiv = inp; },
      oninput: () => { zustand[key] = inp.value; speichern(); rechne(); },
    });
    if (!aktiv) aktiv = inp;
    const wahl = el('div', { class: 'tasten' }, BAUSTEINE.map((b) => el('button', {
      type: 'button',
      onclick: () => { inp.value = b; zustand[key] = b; speichern(); aktiv = inp; rechne(); },
    }, b)));
    return [el('label', { class: 'feld' }, el('span', {}, label), inp), wahl];
  }

  function werteFelder(syms) {
    const key = syms.join(',');
    if (key === symboleAlt) return;
    symboleAlt = key;
    werteBox.replaceChildren(
      syms.length ? el('div', { class: 'vorschau' }, 'Zahlenwerte (optional, z. B. 100, 4,7k, 10µ, 0,5) – leer lassen = nur Formel:') : '',
      ...syms.map((s) => el('label', { class: 'feld' }, el('span', {}, symName(s) + (s[0] === 'R' ? ' in Ω' : s[0] === 'L' ? ' in H' : ' in F')),
        el('input', {
          type: 'text', inputmode: 'decimal', value: zustand.werte[s] ?? '', autocomplete: 'off', spellcheck: 'false',
          oninput: (ev) => { zustand.werte[s] = ev.target.value; speichern(); rechne(); },
        })))
    );
  }

  function rechne() {
    if (!zustand.z1.trim() || !zustand.z2.trim()) { ergebnis.replaceChildren(); bild.replaceChildren(); return; }
    try {
      const r = netzwerk(zustand);
      bild.replaceChildren(schaltbild(zustand.z1, zustand.z2));
      werteFelder(r.symbole);
      ergebnis.replaceChildren(fazit(r.fazit, 'neutral'), rechenweg(r.schritte));
    } catch (e) {
      ergebnis.replaceChildren(fehler(e.message));
    }
  }

  function aufbau() {
    aktiv = null;
    symboleAlt = '';
    const bsp = BEISPIELE.map(([name, a, b]) => el('button', {
      type: 'button',
      onclick: () => { zustand.z1 = a; zustand.z2 = b; speichern(); aufbau(); },
    }, name));
    const galerie = el('div', { class: 'galerie' }, GALERIE.map(([a, b]) => {
      const k = el('button', {
        type: 'button', class: 'galerie-bild' + (zustand.z1 === a && zustand.z2 === b ? ' on' : ''),
        onclick: () => { zustand.z1 = a; zustand.z2 = b; speichern(); aufbau(); },
      });
      k.innerHTML = schaltbildSvg(...(() => { const x = [parseImpedanz(a), parseImpedanz(b)]; namenVergeben(x); return x; })()).svg; // eigener SVG-Text
      k.append(el('span', {}, `Z₁ = ${a}, Z₂ = ${b}`));
      return k;
    }));
    box.replaceChildren(
      el('div', { class: 'vorschau', style: 'margin:0 0 6px' }, 'Welche Schaltung steht auf dem Blatt? Antippen. Merke: oben in der Leitung zwischen uₑ und uₐ = Längsglied Z₁, senkrecht nach unten (parallel zu uₐ) = Querglied Z₂.'),
      galerie,
      el('div', { class: 'beispiele' }, 'Beispiele:', bsp),
      bild,
      ...feld('z1', 'Z₁ – Längsglied (oben, in Reihe zwischen uₑ und uₐ)', 'z. B. C oder R+L'),
      ...feld('z2', 'Z₂ – Querglied (senkrecht, parallel zum Ausgang uₐ)', 'z. B. R oder L‖C'),
      el('div', { class: 'vorschau' }, '+ = Reihe, ‖ = parallel (‖ bindet stärker), Klammern erlaubt. Gleiche Bauteile werden R₁, R₂ … nummeriert.'),
      tasten(() => aktiv, ['R', 'L', 'C', '+', '‖', '(', ')', '1', '2', '3']),
      werteBox,
      ergebnis
    );
    rechne();
  }

  aufbau();
}
