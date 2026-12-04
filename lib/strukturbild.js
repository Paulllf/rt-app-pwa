// Strukturbild (Blockschaltbild) aus dem Signalfluss-Baum zeichnen, zum Vergleichen mit dem Klausurbild
// und zum Abzeichnen. Reine Funktion: Baum → SVG-Text. Kein DOM, in Node testbar.
//
// Baum wie in rechner/signalfluss.js: block | reihe | parallel | gegen | mit | leer, name an Strukturen = Teilsystem.
// Rückführungszweige werden gespiegelt gezeichnet (Signal läuft von rechts nach links, wie im Vorlesungsbild).
//
// Jeder Knoten liefert { w, h, m, draw(x, y, flip, out) }: Breite, Höhe, Höhe der Signallinie (von oben),
// draw schreibt SVG-Teile in out. flip = true: Eingang rechts, Ausgang links.
import { symText, normName } from './signalfluss-algebra.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R = 10;        // Radius Summationsstelle
const PFEIL = 30;    // Abstand zwischen Elementen (Platz für einen Pfeil)
const ABST_V = 18;   // senkrechter Abstand zwischen Zweigen
const BOX_H = 40;
const textW = (t) => [...t].length * 8;

/** Anzeigename eines Blocks: G1 → G₁, sonst Ausdruck wie eingegeben. */
function blockText(name) {
  const t = String(name ?? '').trim();
  if (!t) return '?';
  try { return symText(normName(t)); } catch { return t; }
}

const P = {
  linie: (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`,
  pfeil(x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1), l = 8, b = 4;
    const bx = x2 - l * Math.cos(a), by = y2 - l * Math.sin(a);
    const px = -Math.sin(a) * b, py = Math.cos(a) * b;
    const r = (v) => Math.round(v * 10) / 10;
    return P.linie(x1, y1, r(bx), r(by)) + `<polygon points="${r(x2)},${r(y2)} ${r(bx + px)},${r(by + py)} ${r(bx - px)},${r(by - py)}" fill="currentColor" stroke="none"/>`;
  },
  text: (x, y, t, anker = 'middle', gr = 14) => `<text x="${x}" y="${y}" text-anchor="${anker}" font-size="${gr}" fill="currentColor" stroke="none">${esc(t)}</text>`,
  punkt: (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`,
  summe: (x, y) => `<circle cx="${x}" cy="${y}" r="${R}"/>`,
};

function layout(k) {
  if (!k || k.typ === 'leer') return blockLayout('□', true);
  let l;
  switch (k.typ) {
    case 'block': l = String(k.name ?? '').trim() === '1' ? linieLayout() : blockLayout(blockText(k.name)); break;
    case 'reihe': l = reiheLayout((k.kinder || []).length ? k.kinder : [{ typ: 'leer' }]); break;
    case 'parallel': l = parallelLayout((k.kinder || []).length ? k.kinder : [{ typ: 'leer' }]); break;
    case 'gegen': case 'mit': l = rueckLayout(k); break;
    default: l = blockLayout('?', true);
  }
  if (k.typ !== 'block' && k.name && String(k.name).trim()) l = rahmenLayout(l, blockText(k.name));
  return l;
}

/** Block „1“: im Klausurbild eine durchgezogene Leitung ohne Kasten (K2/K3). */
function linieLayout() {
  const w = 40, h = 12, m = 6;
  return { w, h, m, stub: true, draw(x, y, flip, out) { out.push(P.linie(x, y + m, x + w, y + m)); } };
}

/** Verbindung in einen Knoten hinein: Pfeil, außer der Knoten beginnt selbst mit einer Leitung (Verzweigung, Linie). */
const hinein = (l, x1, y1, x2, y2) => (l.stub ? P.linie(x1, y1, x2, y2) : P.pfeil(x1, y1, x2, y2));

function blockLayout(t, leer = false) {
  const w = Math.max(56, textW(t) + 24), h = BOX_H, m = h / 2;
  return {
    w, h, m,
    draw(x, y, flip, out) {
      out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}"${leer ? ' stroke-dasharray="4 3"' : ''}/>`);
      out.push(P.text(x + w / 2, y + m + 5, t));
    },
  };
}

/** Benanntes Teilsystem: gestrichelter Rahmen mit Namen. */
function rahmenLayout(innen, name) {
  const pad = 10, oben = 20;
  const w = innen.w + 2 * pad, h = innen.h + oben + pad, m = innen.m + oben;
  return {
    w, h, m,
    draw(x, y, flip, out) {
      out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke-dasharray="5 4" stroke-width="1"/>`);
      out.push(P.text(x + 6, y + 14, name, 'start', 12));
      out.push(P.linie(flip ? x + w : x, y + m, flip ? x + w - pad : x + pad, y + m));
      out.push(P.linie(flip ? x + pad : x + w - pad, y + m, flip ? x : x + w, y + m));
      innen.draw(x + pad, y + oben, flip, out);
    },
  };
}

/** Hilfsfunktion: relative x-Koordinate (Eingang links gedacht) → absolut, gespiegelt bei flip. */
const fx = (x, w, flip) => (rel) => (flip ? x + w - rel : x + rel);
const kindX = (x, w, flip, rel, cw) => (flip ? x + w - rel - cw : x + rel);

function reiheLayout(kinder) {
  const ls = kinder.map(layout);
  const m = Math.max(...ls.map((l) => l.m));
  const unten = Math.max(...ls.map((l) => l.h - l.m));
  const w = ls.reduce((s, l) => s + l.w, 0) + PFEIL * (ls.length - 1);
  return {
    w, h: m + unten, m, stub: ls[0].stub,
    draw(x, y, flip, out) {
      const X = fx(x, w, flip);
      let rel = 0;
      ls.forEach((l, i) => {
        if (i > 0) out.push(hinein(l, X(rel - PFEIL), y + m, X(rel), y + m));
        l.draw(kindX(x, w, flip, rel, l.w), y + m - l.m, flip, out);
        rel += l.w + PFEIL;
      });
    },
  };
}

function parallelLayout(kinder) {
  const ls = kinder.map(layout);
  const vz = kinder.map((c) => (c.vz === -1 ? '−' : '+'));
  const ein = 22, aus = 26;             // Platz links (Verzweigung) und rechts (bis zur Summationsstelle)
  const innenW = Math.max(...ls.map((l) => l.w));
  const w = ein + innenW + aus + 2 * R;
  const tops = [];
  let yy = 0;
  ls.forEach((l, i) => { tops.push(yy); yy += l.h + (i < ls.length - 1 ? ABST_V : 0); });
  const h = yy + 6, m = ls[0].m;
  return {
    w, h, m, stub: true,
    draw(x, y, flip, out) {
      const X = fx(x, w, flip);
      const xV = 8, xS = w - R;          // Verzweigungspunkt, Mitte Summationsstelle (relativ)
      const ym = (i) => y + tops[i] + ls[i].m;
      out.push(P.linie(X(0), y + m, X(xV), y + m));
      out.push(P.punkt(X(xV), y + m));
      out.push(P.linie(X(xV), y + m, X(xV), ym(ls.length - 1)));
      out.push(P.summe(X(xS), y + m));
      ls.forEach((l, i) => {
        out.push(hinein(l, X(xV), ym(i), X(ein), ym(i)));
        l.draw(kindX(x, w, flip, ein, l.w), y + tops[i], flip, out);
        const ende = ein + l.w;
        if (i === 0) {
          out.push(P.pfeil(X(ende), ym(0), X(xS - R), y + m));
          out.push(P.text(X(xS - R - 6), y + m - 6, vz[0], 'middle', 13));
        } else {
          out.push(P.linie(X(ende), ym(i), X(xS), ym(i)));
          if (i === ls.length - 1) out.push(P.pfeil(X(xS), ym(i), X(xS), y + m + R));
          out.push(P.text(X(xS + 12), ym(i) - 6, vz[i], 'middle', 13));
        }
      });
    },
  };
}

function rueckLayout(k) {
  const vor = layout(k.vor), rueck = layout(k.rueck);
  const innenW = Math.max(vor.w, rueck.w);
  const xVor = 2 * R + PFEIL, xP = xVor + innenW + PFEIL / 2;
  const w = xP + 14;
  const m = vor.m, yR = vor.h + ABST_V;
  return {
    w, h: yR + rueck.h, m,
    draw(x, y, flip, out) {
      const X = fx(x, w, flip);
      const xS = R;
      const yRm = y + yR + rueck.m;
      const xRueck = xVor + (innenW - rueck.w) / 2;
      out.push(P.summe(X(xS), y + m));
      out.push(P.text(X(xS - R - 4), y + m - 8, '+', 'middle', 13));
      out.push(hinein(vor, X(2 * R), y + m, X(xVor), y + m));
      vor.draw(kindX(x, w, flip, xVor, vor.w), y, flip, out);
      out.push(P.linie(X(xVor + vor.w), y + m, X(w), y + m));
      out.push(P.punkt(X(xP), y + m));
      // Rückführung: nach unten, nach links in den (gespiegelten) Rückführungszweig, zurück zur Summationsstelle
      out.push(P.linie(X(xP), y + m, X(xP), yRm));
      out.push(hinein(rueck, X(xP), yRm, X(xRueck + rueck.w), yRm));
      rueck.draw(kindX(x, w, flip, xRueck, rueck.w), y + yR, !flip, out);
      out.push(P.linie(X(xRueck), yRm, X(xS), yRm));
      out.push(P.pfeil(X(xS), yRm, X(xS), y + m + R));
      out.push(P.text(X(xS - 12), y + m + R + 14, k.typ === 'gegen' ? '−' : '+', 'middle', 15));
    },
  };
}

/**
 * Strukturbild als SVG-Text.
 * opt: { ein: 'U(s)', aus: 'Y(s)' } Beschriftung von Eingang und Ausgang.
 */
export function strukturbildSvg(baum, opt = {}) {
  const ein = opt.ein ?? 'Eingang', aus = opt.aus ?? 'Ausgang';
  const l = layout(baum && baum.name ? { ...baum, name: '' } : baum); // Name der Wurzel = Ergebnisname, kein Rahmen
  const links = Math.max(50, textW(ein) + 14), rechts = Math.max(50, textW(aus) + 14);
  const rand = 8;
  const W = links + l.w + rechts, H = l.h + 2 * rand + 6;
  const y0 = rand + 6, ym = y0 + l.m;
  const out = [];
  out.push(P.text(4, ym - 8, ein, 'start', 13));
  out.push(hinein(l, 4, ym, links, ym));
  l.draw(links, y0, false, out);
  out.push(P.pfeil(links + l.w, ym, W - 4, ym));
  out.push(P.text(W - 4, ym - 8, aus, 'end', 13));
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Strukturbild" style="max-width:${Math.round(W * 1.3)}px;width:100%;font-family:sans-serif"><g fill="none" stroke="currentColor" stroke-width="1.5">${out.join('')}</g></svg>`;
}
