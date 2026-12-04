// Regelkreis mit Störung zwischen G₁ und G₂ als Bild, wie in K1/K2 A15 gezeichnet:
// W → (−) → R → G₁ → (+Z) → G₂ → X, Rückführung −X. Unter jedem Kasten der eingegebene Ausdruck.
// Ist G₁ = 1 bzw. G₂ = 1, fällt der Kasten weg (Störung vor der Strecke bzw. am Ausgang).
// Reine Funktion → SVG-Text, in Node testbar.

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const textW = (t, gr = 13) => [...String(t)].length * gr * 0.6;
const r1 = (v) => Math.round(v * 10) / 10;

const linie = (x1, y1, x2, y2) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`;
function pfeil(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = 8, b = 4;
  const bx = x2 - l * Math.cos(a), by = y2 - l * Math.sin(a);
  const px = -Math.sin(a) * b, py = Math.cos(a) * b;
  return linie(x1, y1, bx, by) + `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx + px)},${r1(by + py)} ${r1(bx - px)},${r1(by - py)}" fill="currentColor" stroke="none"/>`;
}
const text = (x, y, t, anker = 'middle', gr = 14, extra = '') =>
  `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anker}" font-size="${gr}" fill="currentColor" stroke="none"${extra}>${esc(t)}</text>`;

/**
 * opt: { R, G1, G2 }: Ausdrücke als Text (z. B. '1/s', '1/(1 + 3s)'), leer = nur Name.
 *      einsG1 / einsG2: true → Kasten weglassen.
 */
export function regelkreisSvg(opt = {}) {
  const Y = 70, RS = 10, BH = 40, GAP = 46;
  const bloecke = [
    { name: 'R(s)', ausdruck: opt.R, signalDanach: 'Y(s)' },
    ...(opt.einsG1 ? [] : [{ name: 'G₁(s)', ausdruck: opt.G1 }]),
    { stoer: true },
    ...(opt.einsG2 ? [] : [{ name: 'G₂(s)', ausdruck: opt.G2 }]),
  ];
  const out = [];
  let x = 10;
  out.push(text(x, Y - 10, 'W(s)', 'start'));
  x += 46;
  const xS1 = x + RS;                       // Vergleichsstelle
  out.push(pfeil(10, Y, x, Y));
  out.push(`<circle cx="${xS1}" cy="${Y}" r="${RS}"/>`);
  out.push(text(xS1 - 14, Y + 22, '−', 'middle', 16));
  x = xS1 + RS;
  out.push(text(x + 6, Y - 10, 'E(s)', 'start', 13));
  let xStoer = 0;
  bloecke.forEach((b, i) => {
    if (b.stoer) {
      out.push(pfeil(x, Y, x + GAP - 2 * RS + 10, Y));
      xStoer = x + GAP - RS + 10;
      out.push(`<circle cx="${xStoer}" cy="${Y}" r="${RS}"/>`);
      out.push(pfeil(xStoer, Y - 46, xStoer, Y - RS));
      out.push(text(xStoer, Y - 52, 'Z(s)', 'middle', 13));
      out.push(text(xStoer - 14, Y - 14, '+', 'middle', 13));
      out.push(text(xStoer - 18, Y + 22, '+', 'middle', 13));
      x = xStoer + RS;
      return;
    }
    const ausdruck = String(b.ausdruck ?? '').trim();
    const bw = Math.max(70, textW(b.name, 15) + 26, ausdruck ? textW(ausdruck, 12) + 14 : 0);
    out.push(pfeil(x, Y, x + GAP, Y));
    const bx = x + GAP;
    out.push(`<rect x="${r1(bx)}" y="${Y - BH / 2}" width="${r1(bw)}" height="${BH}"/>`);
    out.push(text(bx + bw / 2, Y + 5, b.name, 'middle', 15, ' font-style="italic"'));
    if (ausdruck) out.push(text(bx + bw / 2, Y + BH / 2 + 16, '= ' + ausdruck, 'middle', 12));
    x = bx + bw;
    if (b.signalDanach) out.push(text(x + 6, Y - 10, b.signalDanach, 'start', 13));
    void i;
  });
  const xEnde = x + 60;
  const xAbzweig = x + 30;
  out.push(pfeil(x, Y, xEnde, Y));
  out.push(text(xEnde, Y - 10, 'X(s)', 'end'));
  out.push(`<circle cx="${r1(xAbzweig)}" cy="${Y}" r="3" fill="currentColor" stroke="none"/>`);
  const yR = Y + BH / 2 + 46;
  out.push(linie(xAbzweig, Y, xAbzweig, yR));
  out.push(linie(xAbzweig, yR, xS1, yR));
  out.push(pfeil(xS1, yR, xS1, Y + RS));
  const W = xEnde + 8, H = yR + 12;
  const hinweis = opt.einsG2 ? 'Störung am Ausgang (G₂ = 1)' : opt.einsG1 ? 'Störung am Eingang der Strecke (G₁ = 1)' : '';
  if (hinweis) out.push(text(W - 6, H - 2, hinweis, 'end', 11));
  return `<svg viewBox="0 0 ${r1(W)} ${r1(H + (hinweis ? 6 : 0))}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Regelkreis mit Störgröße" style="max-width:${Math.round(W * 1.3)}px;width:100%;font-family:sans-serif"><g fill="none" stroke="currentColor" stroke-width="1.5">${out.join('')}</g></svg>`;
}
