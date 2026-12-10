// Schaltbild des unbelasteten Spannungsteilers mit echten Schaltzeichen (wie Ü11 A2 / K1–K3 A13):
// Z₁ oben in Reihe, Z₂ senkrecht parallel zum Ausgang. Zeichnet beliebige Bäume aus netzwerk-parse
// (Reihe „+“ hintereinander, parallel „‖“ als Zweige). R = leeres Rechteck, L = gefülltes Rechteck
// (DIN, wie auf der Folie), C = zwei Platten. Reine Funktion → SVG-Text.

import { symName } from './netzwerk-algebra.js';

const EL = 70; // Länge eines Bauteils in Flussrichtung

/** Layout in Flussrichtung u (0…w) und quer v (−up…down). Liefert Primitive in (u, v). */
function lay(b) {
  if (b.typ === 'el') {
    const p = [], name = symName(b.name || b.art);
    if (b.art === 'C') {
      p.push({ l: [0, 0, 31, 0] }, { l: [39, 0, EL, 0] }, { l: [31, -13, 31, 13], dick: true }, { l: [39, -13, 39, 13], dick: true });
    } else {
      p.push({ l: [0, 0, 15, 0] }, { l: [55, 0, EL, 0] }, { r: [15, -8, 40, 16], voll: b.art === 'L' });
    }
    p.push({ t: [35, b.art === 'C' ? -17 : -12], vb: 0, rand: b.art === 'C' ? 19 : 14, text: name });
    return { w: EL, up: 28, down: 15, p };
  }
  const kids = b.teile.map(lay);
  if (b.typ === 'reihe') {
    const p = [];
    let u = 0;
    for (const k of kids) { p.push(...schieb(k.p, u, 0)); u += k.w; }
    return { w: u, up: Math.max(...kids.map((k) => k.up)), down: Math.max(...kids.map((k) => k.down)), p };
  }
  // parallel: Zweige untereinander, links und rechts eine Schiene
  const mw = Math.max(...kids.map((k) => k.w)), W = mw + 30;
  const p = [];
  let v = 0;
  kids.forEach((k, i) => {
    if (i > 0) v += kids[i - 1].down + k.up + 4;
    const u0 = 15 + (mw - k.w) / 2;
    p.push({ l: [0, v, u0, v] }, { l: [u0 + k.w, v, W, v] }, ...schieb(k.p, u0, v));
  });
  p.push({ l: [0, 0, 0, v] }, { l: [W, 0, W, v] }, { d: [0, 0] }, { d: [W, 0] });
  return { w: W, up: kids[0].up, down: v + kids[kids.length - 1].down, p };
}

function schieb(p, du, dv) {
  return p.map((x) => {
    if (x.l) return { ...x, l: [x.l[0] + du, x.l[1] + dv, x.l[2] + du, x.l[3] + dv] };
    if (x.r) return { ...x, r: [x.r[0] + du, x.r[1] + dv, x.r[2], x.r[3]] };
    if (x.t) return { ...x, t: [x.t[0] + du, x.t[1] + dv], vb: x.vb + dv };
    if (x.d) return { ...x, d: [x.d[0] + du, x.d[1] + dv] };
    return x;
  });
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const r1 = (x) => Math.round(x * 10) / 10;

/** Primitive in SVG übersetzen. senkrecht: u → y (nach unten), v → x (Beschriftung links). */
function zeichne(p, X0, Y0, senkrecht) {
  const m = (u, v) => (senkrecht ? [X0 + v, Y0 + u] : [X0 + u, Y0 + v]);
  return p.map((x) => {
    if (x.l) {
      const [a, b] = m(x.l[0], x.l[1]), [c, d] = m(x.l[2], x.l[3]);
      return `<line x1="${r1(a)}" y1="${r1(b)}" x2="${r1(c)}" y2="${r1(d)}"${x.dick ? ' stroke-width="3.5"' : ''}/>`;
    }
    if (x.r) {
      const [u, v, lu, lv] = x.r;
      const [a, b] = m(u, v);
      const [w, h] = senkrecht ? [lv, lu] : [lu, lv];
      return `<rect x="${r1(a)}" y="${r1(b)}" width="${w}" height="${h}"${x.voll ? ' fill="currentColor"' : ' fill="none"'}/>`;
    }
    if (x.d) { const [a, b] = m(...x.d); return `<circle cx="${r1(a)}" cy="${r1(b)}" r="3.5" fill="currentColor"/>`; }
    if (x.t) {
      if (senkrecht) { const [a, b] = m(x.t[0], x.vb - x.rand); return `<text x="${r1(a)}" y="${r1(b + 6)}" text-anchor="end" stroke="none" fill="currentColor" font-style="italic" font-size="18">${esc(x.text)}</text>`; }
      const [a, b] = m(x.t[0], x.t[1]);
      return `<text x="${r1(a)}" y="${r1(b - 4)}" text-anchor="middle" stroke="none" fill="currentColor" font-style="italic" font-size="18">${esc(x.text)}</text>`;
    }
    return '';
  }).join('');
}

/** Ganzes Schaltbild: b1 = Baum Längsglied Z₁, b2 = Baum Querglied Z₂ (mit Namen aus namenVergeben). */
export function schaltbildSvg(b1, b2) {
  const z1 = lay(b1), z2 = lay(b2);
  // Senkrechtes Z₂: Beschriftung links neben dem eigenen Zweig, Zweige von ‖ gehen nach rechts.
  const xL = 34, x1 = 70;
  const yT = 26 + Math.max(z1.up, 24);
  const xn = x1 + z1.w + Math.max(46, 30 + 40); // Knoten nach Z₁ (Platz für Pfeil i und Beschriftung von Z₂)
  const lang = Math.max(z2.w + 40, 140);
  const yB = yT + lang;
  const u0 = (lang - z2.w) / 2;
  const xR = xn + z2.down + 90;
  const H = yB + 22, W = xR + 44;
  const pfeil = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 8}"/><path d="M${x - 5} ${y2 - 10} L${x} ${y2} L${x + 5} ${y2 - 10} Z" fill="currentColor" stroke="none"/>`;
  const strom = (x, y) => `<path d="M${x - 9} ${y - 5} L${x + 1} ${y} L${x - 9} ${y + 5} Z" fill="currentColor" stroke="none"/>`;
  const svg = `<svg viewBox="0 0 ${r1(W)} ${r1(H)}" width="100%" role="img" aria-label="Schaltbild" style="font-family:inherit;max-height:${Math.round(H * 1.15)}px">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="${xL}" y1="${yT}" x2="${x1}" y2="${yT}"/>${zeichne(z1.p, x1, yT, false)}
<line x1="${x1 + z1.w}" y1="${yT}" x2="${xR}" y2="${yT}"/>
<line x1="${xn}" y1="${yT}" x2="${xn}" y2="${r1(yT + u0)}"/>${zeichne(z2.p, xn, yT + u0, true)}
<line x1="${xn}" y1="${r1(yT + u0 + z2.w)}" x2="${xn}" y2="${yB}"/>
<line x1="${xL}" y1="${yB}" x2="${xR}" y2="${yB}"/>
${pfeil(xL, yT + 16, yB - 10)}${pfeil(xR, yT + 16, yB - 10)}
${strom(xn - 22, yT)}${strom(xR - 26, yT)}
</g>
<g fill="currentColor"><circle cx="${xn}" cy="${yT}" r="3.5"/><circle cx="${xn}" cy="${yB}" r="3.5"/></g>
<g fill="currentColor" font-size="18" font-style="italic">
<text x="${xL - 8}" y="${(yT + yB) / 2 + 6}" text-anchor="end">uₑ</text>
<text x="${xR + 8}" y="${(yT + yB) / 2 + 6}">uₐ</text>
<text x="${xn - 26}" y="${yT - 8}" text-anchor="middle" font-size="16">i</text>
<text x="${xR - 30}" y="${yT - 8}" text-anchor="middle" font-size="16">iₐ = 0</text>
</g>
<g fill="currentColor" font-size="13" opacity=".55">
<text x="${x1 + z1.w / 2}" y="${yT + z1.down + 16}" text-anchor="middle">Z₁</text>
<text x="${xn + z2.down + 10}" y="${r1(yT + u0 + z2.w / 2 + 5)}">Z₂</text>
</g></svg>`;
  return { svg, breite: W, hoehe: H };
}
