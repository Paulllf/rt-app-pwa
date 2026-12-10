// Gerüst: Navigation (#/…), Suche, Offline-Status.
import { BEREICHE, EINTRAEGE } from './registry.js';
import { renderHurwitz } from './ui/hurwitz.js';
import { renderZustandsraum } from './ui/zustandsraum.js';
import { renderRegelkreis } from './ui/regelkreis.js';
import { renderNetzwerk } from './ui/netzwerk.js';
import { renderPbz } from './ui/pbz.js';
import { renderSpsZahlen } from './ui/sps-zahlen.js';
import { renderSpsLogik } from './ui/sps-logik.js';
import { renderPolynom } from './ui/polynom.js';
import { renderDgl } from './ui/dgl.js';
import { renderMatrix } from './ui/matrix.js';
import { renderLinearisierung } from './ui/linearisierung.js';
import { renderPid } from './ui/pid.js';
import { renderPt2 } from './ui/pt2.js';
import { renderSignalfluss } from './ui/signalfluss.js';
import { renderPythonLueckentext } from './ui/python-lueckentext.js';
import { renderPython } from './ui/python.js';
import { el } from './ui/dom.js';
import { sucheEintraege } from './lib/suche.js';
import { ANTWORTEN } from './inhalte/index.js';
import { VORLESUNGEN, UEBUNGSKLAUSUREN } from './registry.js';
import { renderAntwort, antwortText } from './ui/antwort.js';
import { klausurKacheln, findeKlausur, renderKlausur } from './ui/klausur.js';

export const VERSION = '0.9.2';
const RECHNER = {
  hurwitz: renderHurwitz,
  zustandsraum: renderZustandsraum,
  regelkreis: renderRegelkreis,
  netzwerk: renderNetzwerk,
  pbz: renderPbz,
  'sps-zahlen': renderSpsZahlen,
  'sps-logik': renderSpsLogik,
  polynom: renderPolynom,
  dgl: renderDgl,
  matrix: renderMatrix,
  linearisierung: renderLinearisierung,
  pid: renderPid,
  pt2: renderPt2,
  signalfluss: renderSignalfluss,
  'python-lueckentext': renderPythonLueckentext,
  'python-ausfuehren': renderPython,
};

const view = document.getElementById('view');
const suche = document.getElementById('suche');



// Musterantworten als Einträge (Route #/a/<id>), Suche auch im Antworttext
const WISSEN = ANTWORTEN.map((a) => ({
  id: 'a/' + a.id, bereich: a.bereich, titel: a.nr ? `${a.nr} · ${a.titel}` : a.titel, art: 'wissen', fertig: true, prof: a.prof, profText: a.profText,
  info: a.quellen + (a.punkte ? ` · ${a.punkte} P` : ''), stichworte: antwortText(a), antwort: a,
}));
const ALLE = [...EINTRAEGE, ...WISSEN.filter((e) => e.bereich !== 'uebungsklausur')];
const UK = WISSEN.filter((e) => e.bereich === 'uebungsklausur');

/** Markierung nach den Klausurtipps des Profs (Feld prof in registry.js bzw. inhalte). */
export const PROF = { sicher: '★ kommt sicher (Tipp Prof)', nicht: '✗ kommt laut Prof nicht' };
function profMarke(e) {
  return e.prof ? el('span', { class: 'prof ' + e.prof }, PROF[e.prof]) : null;
}

function kachel(e) {
  const inner = [profMarke(e), el('b', {}, e.titel), el('span', {}, e.info)].filter(Boolean);
  return e.fertig ? el('a', { class: 'tile', href: '#/' + e.id }, inner) : el('div', { class: 'tile bald' }, inner);
}

function start() {
  view.replaceChildren(
    klausurKacheln(),
    ...BEREICHE.flatMap((b) => {
      const rechner = EINTRAEGE.filter((e) => e.bereich === b.id);
      const wissen = WISSEN.filter((e) => e.bereich === b.id);
      if (!rechner.length && !wissen.length) return [el('h2', {}, b.titel), el('p', { class: 'leer' }, b.info + ' · kommt bald')];
      if (b.id === 'uebungsklausur') return [el('h2', {}, b.titel),
        el('p', { class: 'klausur-info' }, 'Aufgaben, die morgen so ähnlich kommen könnten (KI-erzeugt von Mika, von uns mit den App-Rechnern nachgerechnet). Aufgabe antippen, selbst mit der App lösen, dann „Lösung zeigen“.'),
        ...UEBUNGSKLAUSUREN.flatMap((k) => {
          const teil = wissen.filter((e) => e.antwort.klausur === k.id);
          return teil.length ? [el('details', { class: 'uk-gruppe' }, el('summary', {}, `${k.titel} (${teil.length} Aufgaben)`), el('div', { class: 'grid' }, teil.map(kachel)))] : [];
        })];
      if (b.id === 'vorlesung') return [el('h2', {}, b.titel), ...VORLESUNGEN.flatMap((v) => {
        const teil = wissen.filter((e) => e.antwort.vorlesung === v.id);
        return teil.length ? [el('h3', { class: 'unter' }, `${v.id} – ${v.titel}`), el('div', { class: 'grid' }, teil.map(kachel))] : [];
      })];
      return [
        el('h2', {}, b.titel),
        rechner.length ? el('div', { class: 'grid' }, rechner.map(kachel)) : null,
        wissen.length ? el('h3', { class: 'unter' }, 'Wissensfragen – Musterantworten') : null,
        wissen.length ? el('div', { class: 'grid' }, wissen.map(kachel)) : null,
      ].filter(Boolean);
    })
  );
}

function suchErgebnis(q) {
  const { voll, teil, begriffe } = sucheEintraege(ALLE, q);
  const uk = sucheEintraege(UK, q).voll.slice(0, 15);
  view.replaceChildren(...[
    el('h2', {}, `Suche: „${q}“`),
    begriffe.length ? el('p', { class: 'klausur-info' }, `Gesucht nach: ${begriffe.join(', ')} (Füllwörter wie „Erläutern Sie“ werden ignoriert)`) : null,
    voll.length ? el('div', { class: 'grid' }, voll.slice(0, 30).map(kachel)) : null,
    teil.length ? el('h3', { class: 'unter' }, voll.length ? 'Passt teilweise' : 'Nichts passt genau – passt teilweise:') : null,
    teil.length ? el('div', { class: 'grid' }, teil.map(kachel)) : null,
    uk.length ? el('h3', { class: 'unter' }, 'Ähnliche Aufgaben in den Übungsklausuren (mit Lösung)') : null,
    uk.length ? el('div', { class: 'grid' }, uk.map(kachel)) : null,
    !voll.length && !teil.length && !uk.length ? el('p', { class: 'leer' }, 'Nichts gefunden. Ein einzelnes Fachwort probieren (z. B. „Hurwitz“, „Endwert“, „BCD“) oder oben im Navigator die Aufgabennummer antippen.') : null,
  ].filter(Boolean));
}

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  if (suche.value.trim() && !id) return suchErgebnis(suche.value.trim());
  if (id.startsWith('k/')) {
    const k = findeKlausur(id.slice(2));
    if (k) {
      view.replaceChildren(el('a', { class: 'back', href: '#/' }, '‹ Übersicht'), el('h1', {}, `Aufgabe ${k.nr}: ${k.kurz}`));
      renderKlausur(view, k);
      window.scrollTo(0, 0);
      return;
    }
  }
  const w = WISSEN.find((e) => e.id === id);
  if (w) {
    view.replaceChildren(el('a', { class: 'back', href: '#/' }, '‹ Übersicht'), el('h1', {}, w.titel));
    renderAntwort(view, w.antwort);
    if (w.bereich === 'uebungsklausur') {
      const liste = UK.filter((e) => e.antwort.klausur === w.antwort.klausur), i = liste.indexOf(w);
      const vor = liste[i - 1], nach = liste[i + 1];
      view.append(el('div', { class: 'blaettern' },
        vor ? el('a', { href: '#/' + vor.id }, '‹ ' + vor.antwort.nr) : el('span'),
        el('a', { href: '#/' }, 'Übersicht'),
        nach ? el('a', { href: '#/' + nach.id }, nach.antwort.nr + ' ›') : el('span')));
    }
    window.scrollTo(0, 0);
    return;
  }
  const r = RECHNER[id];
  if (r) {
    const eintrag = EINTRAEGE.find((e) => e.id === id);
    view.replaceChildren(el('a', { class: 'back', href: '#/' }, '‹ Übersicht'), el('h1', {}, eintrag.titel));
    if (eintrag.prof) view.append(el('div', { class: 'prof-box ' + eintrag.prof }, PROF[eintrag.prof] + (eintrag.profText ? ': ' + eintrag.profText : '')));
    r(view);
  } else start();
  window.scrollTo(0, 0);
}

suche.addEventListener('input', () => {
  if (location.hash && location.hash !== '#/') location.hash = '#/';
  else route();
});
suche.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter') {
    const first = view.querySelector('a.tile');
    if (first) { suche.value = ''; suche.blur(); location.hash = first.getAttribute('href'); }
  }
});
function sucheLeeren() { suche.value = ''; sucheX.hidden = true; }
const sucheX = document.getElementById('suche-x');
document.querySelector('.home').addEventListener('click', () => { sucheLeeren(); if (!location.hash || location.hash === '#/') route(); });
sucheX.addEventListener('click', () => { sucheLeeren(); if (location.hash && location.hash !== '#/') location.hash = '#/'; else route(); suche.focus(); });
suche.addEventListener('input', () => { sucheX.hidden = !suche.value; });
addEventListener('hashchange', () => { if (location.hash && location.hash !== '#/') sucheLeeren(); route(); });
route();

// Offline-Status und Updates
const status = document.getElementById('status');
const setStatus = (t) => { status.textContent = `Version ${VERSION} · ${t}`; };
setStatus('…');
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => setStatus('offline bereit ✓'))
    .catch(() => setStatus('Offline-Speicher fehlt!'));
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) document.getElementById('update').hidden = false;
  });
  document.getElementById('update-btn').addEventListener('click', () => location.reload());
} else setStatus('kein Offline-Speicher');
