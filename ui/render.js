// Gemeinsame Darstellung für alle Rechner: Fazit-Box und nummerierter Rechenweg.
import { el } from './dom.js';

export function matrix(m, indent) {
  const cols = m[0]?.length || 1;
  const g = el('div', { class: 'mat' + (indent ? ' indent' : '') }, m.flat().map((x) => el('div', {}, x)));
  g.style.gridTemplateColumns = `repeat(${cols}, auto)`;
  return g;
}

/** Falk-Schema: B oben rechts, A unten links, C = A·B im Kreuzungsfeld, getrennt durch ein Achsenkreuz. */
export function falk({ A, B, C }) {
  return el('div', { class: 'falk' },
    el('div', { class: 'falk-leer' }), el('div', { class: 'falk-b' }, matrix(B)),
    el('div', { class: 'falk-a' }, matrix(A)), el('div', { class: 'falk-c' }, matrix(C)));
}

/** Kurzfassung „Das gehört aufs Blatt“: nur das Gefragte, darunter der ausführliche Rechenweg. */
export function blattBox(zeilen) {
  if (!zeilen || !zeilen.length) return null;
  return el('div', { class: 'blatt' },
    el('div', { class: 'blatt-titel' }, '✎ Das gehört aufs Blatt (kurz)'),
    zeilen.map((z) => el('div', { class: 'zeile' }, z)),
    el('div', { class: 'blatt-fuss' }, 'Ausführlicher Rechenweg darunter, falls du Zwischenschritte brauchst.'));
}

export function rechenweg(schritte) {
  return el('ol', { class: 'weg' }, schritte.map((s) =>
    el('li', {}, s.zusatz ? el('details', {}, el('summary', {}, s.titel + ' (Zusatz, nicht gefragt – antippen)'), zeilenVon(s)) : [el('h3', {}, s.titel), zeilenVon(s)])
  ));
}

function zeilenVon(s) {
  return el('div', {}, s.zeilen.flatMap((z) => {
      const out = [];
      if (z.text) out.push(el('div', { class: ['zeile', z.strong && 'strong', z.muted && 'muted', z.indent && 'indent'].filter(Boolean).join(' ') }, z.text));
      if (z.matrix) out.push(el('div', {}, matrix(z.matrix, z.indent || /^D/.test(z.text || ''))));
      if (z.falk) out.push(falk(z.falk));
      return out;
    }));
}

export function fazit(text, art) {
  return el('div', { class: 'fazit ' + art }, text);
}

export function fehler(msg) {
  return el('div', { class: 'fehler' }, msg);
}

/** Zeile mit Schnelltasten, die Text an der Cursorposition einfügen. */
export function tasten(getInput, liste) {
  return el('div', { class: 'tasten' }, liste.map((t) =>
    el('button', {
      type: 'button',
      onpointerdown: (ev) => ev.preventDefault(), // Fokus bleibt im Feld, Tastatur bleibt offen
      onclick: () => {
        const inp = getInput();
        const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
        inp.value = inp.value.slice(0, a) + t + inp.value.slice(b);
        inp.setSelectionRange(a + t.length, a + t.length);
        inp.focus();
        inp.dispatchEvent(new Event('input'));
      },
    }, t)
  ));
}
