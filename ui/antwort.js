// Darstellung einer Musterantwort (Wissensfrage) aus app/inhalte/*.js.
// Blocktypen siehe tools/inhalte-format.md
import { el } from './dom.js';

function block(b) {
  switch (b.t) {
    case 'p': return el('p', {}, b.text);
    case 'liste': return el(b.nummeriert ? 'ol' : 'ul', {}, b.items.map((i) => el('li', {}, i)));
    case 'formel': return el('div', { class: 'formel' }, b.text);
    case 'tabelle': return el('div', { class: 'tab-wrap' }, el('table', { class: 'tab' },
      b.kopf ? el('thead', {}, el('tr', {}, b.kopf.map((k) => el('th', {}, k)))) : null,
      el('tbody', {}, b.zeilen.map((z) => el('tr', {}, z.map((c) => el('td', {}, c)))))));
    case 'svg': {
      // Skizzen sind eigener, geprüfter Inhalt aus app/inhalte (kein fremder Text)
      const fig = el('figure', { class: 'skizze' });
      const box = el('div');
      box.innerHTML = b.svg;
      fig.append(box);
      if (b.unterschrift) fig.append(el('figcaption', {}, b.unterschrift));
      return fig;
    }
    case 'hinweis': return el('div', { class: 'hinweis' }, b.text);
    case 'zwischen': return el('h3', { class: 'zwischen' }, b.text);
    case 'link': return el('a', { class: 'rechner-link', href: '#/' + b.ziel }, '→ ' + b.text);
    default: return el('p', {}, b.text || '');
  }
}

const bloecke = (x) => (Array.isArray(x) ? x : [{ t: 'p', text: x }]);

export function renderAntwort(view, a) {
  const PROF = { sicher: '★ kommt sicher (Tipp Prof)', nicht: '✗ kommt laut Prof nicht' };
  if (a.prof) view.append(el('div', { class: 'prof-box ' + a.prof }, PROF[a.prof] + (a.profText ? ': ' + a.profText : '')));
  view.append(...[
    el('div', { class: 'meta' }, [a.quellen, a.punkte ? a.punkte + ' P' : null].filter(Boolean).join(' · ')),
    a.frage && !Array.isArray(a.frage) ? el('div', { class: 'frage' }, el('b', {}, 'Aufgabe: '), a.frage) : null,
    Array.isArray(a.frage) ? el('div', { class: 'frage antwort' }, el('b', {}, 'Aufgabe'), bloecke(a.frage).map(block)) : null,
    // Übungsklausur: Lösung erst auf Antippen (zum Üben), Rest wie gewohnt
    a.bereich === 'uebungsklausur'
      ? el('details', { class: 'loesung' }, el('summary', {}, 'Lösung zeigen'), el('div', { class: 'antwort' }, a.antwort.map(block)))
      : el('div', { class: 'antwort' }, a.antwort.map(block)),
  ].filter(Boolean));
}

/** Ganzer Text einer Antwort für die Suche. */
export function antwortText(a) {
  const t = (b) => [b.text, ...(b.items || []), ...(b.kopf || []), ...((b.zeilen || []).flat()), b.unterschrift].filter(Boolean).join(' ');
  const frage = a.frage ? bloecke(a.frage).map(t) : [];
  return [a.titel, ...frage, a.stichworte, a.quellen, ...a.antwort.map(t)].filter(Boolean).join(' ');
}
