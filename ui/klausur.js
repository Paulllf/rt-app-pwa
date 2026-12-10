// Klausur-Navigator: Kacheln A1–A15, P1–P3, S1–S3 auf der Startseite und je eine Seite „So gehst du vor“.
import { el } from './dom.js';
import { KLAUSUR, FALLEN } from '../inhalte/klausur-navi.js';

/** Kompakte Nummern-Kacheln für die Startseite. */
export function klausurKacheln() {
  const gruppen = ['Theorie', 'Python', 'SPS'];
  return el('section', { class: 'klausur' },
    el('h2', {}, 'Klausur: Aufgabennummer antippen'),
    el('p', { class: 'klausur-info' }, 'Die Nummern sind in allen Altklausuren gleich belegt. Antippen → was zu tun ist und der passende Rechner. Grün umrandet = kommt sicher (Tipp Prof).'),
    el('a', { class: 'los', href: 'fertigschrift.html' }, '✍ Fertigschrift A1, A2, A3, A5 – abschreibfertig wie auf dem Abgabeblatt'),
    gruppen.map((g) => el('div', { class: 'nr-grid' },
      KLAUSUR.filter((k) => k.teil === g).map((k) => el('a', { class: 'nr' + (k.prof ? ' prof-sicher' : ''), href: '#/k/' + k.nr },
        el('b', {}, k.nr), el('span', {}, k.kurz))))));
}

export function findeKlausur(nr) {
  return KLAUSUR.find((k) => k.nr === nr);
}

/** Seite einer Aufgabennummer. */
export function renderKlausur(view, k) {
  const i = KLAUSUR.indexOf(k);
  const vor = KLAUSUR[i - 1], nach = KLAUSUR[i + 1];
  view.append(...[
    el('div', { class: 'meta' }, `${k.teil} · ${k.pkt} Punkte${k.prof ? ' · ★ kommt sicher (Tipp Prof)' : ''}`),
    ['A1', 'A2', 'A3', 'A5'].includes(k.nr) ? el('a', { class: 'los', href: 'fertigschrift.html#' + k.nr.toLowerCase() }, '✍ Fertigschrift: so aufs Blatt schreiben') : null,
    k.varianten.length > 1 ? el('p', { class: 'klausur-info' }, 'Welche Variante steht auf deinem Blatt? Am Aufgabentext erkennen:') : null,
    k.varianten.map((v, j) => el('div', { class: 'variante' },
      el('div', { class: 'erkennen' }, el('b', {}, (k.varianten.length > 1 ? `Variante ${j + 1}: ` : 'Erkennst du an: ')), v.erkennen),
      v.schritte.length ? el('ol', { class: 'schritte' }, v.schritte.map((s) => el('li', {}, s))) : null,
      el('a', { class: 'los', href: '#/' + v.ziel }, '→ ' + v.zielText))),
    FALLEN[k.nr] ? el('div', { class: 'fallen' },
      el('b', {}, '⚠ Typische Fallen – vor dem Abgeben prüfen'),
      el('ul', {}, FALLEN[k.nr].map((f) => el('li', {}, f)))) : null,
    el('p', { class: 'klausur-info' }, 'Passt nichts davon? Oben ein Stichwort aus der Aufgabe suchen (z. B. „Endwertsatz“, „Kaskade“, „BCD“).'),
    el('div', { class: 'blaettern' },
      vor ? el('a', { href: '#/k/' + vor.nr }, '‹ ' + vor.nr) : el('span'),
      el('a', { href: '#/' }, 'Übersicht'),
      nach ? el('a', { href: '#/k/' + nach.nr }, nach.nr + ' ›') : el('span')),
  ].flat().filter(Boolean));
}
