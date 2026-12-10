// PT2-Glied G(s) = K / (T²s² + 2dT·s + 1): Sprungantwort h(t) geschlossen und als SVG-Kurve.
// Reine Funktionen, in Node testbar. Schreibweise wie V04 (Darstellung 1, d = Dämpfung, ω₀ = 1/T).

/** Sprungantwort h(t) für alle Dämpfungen (auch d ≤ 0). */
export function pt2h(t, { K = 1, T = 1, d }) {
  const w0 = 1 / T;
  if (t <= 0) return 0;
  if (Math.abs(Math.abs(d) - 1) < 1e-9) { // doppelter Pol s = −d·ω₀
    const a = d * w0;
    return K * (1 - (1 + a * t) * Math.exp(-a * t));
  }
  if (Math.abs(d) < 1) { // konjugiert komplexe Pole
    const q = Math.sqrt(1 - d * d), wd = w0 * q;
    return K * (1 - Math.exp(-d * w0 * t) * (Math.cos(wd * t) + (d / q) * Math.sin(wd * t)));
  }
  // zwei reelle Pole s₁, s₂ (d > 1 stabil, d < −1 aufklingend)
  const r = Math.sqrt(d * d - 1), s1 = w0 * (-d + r), s2 = w0 * (-d - r);
  return K * (1 + (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s1 - s2));
}

/** Fall nach V04-Tabelle. */
export function pt2Fall(d) {
  if (d > 1) return { nr: 1, text: 'aperiodisch', stab: 'stabil' };
  if (d === 1) return { nr: 2, text: 'aperiodischer Grenzfall', stab: 'stabil' };
  if (d > 0) return { nr: 3, text: 'periodisch gedämpft (Überschwingen)', stab: 'stabil' };
  if (d === 0) return { nr: 4, text: 'periodisch ungedämpft (Dauerschwingung)', stab: 'grenzstabil' };
  return { nr: 5, text: 'aufklingend', stab: 'instabil' };
}

const r1 = (v) => Math.round(v * 10) / 10;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const STRICH = ['', '7 4', '2 3', '10 3 2 3', '4 2'];
let clipNr = 0;

/**
 * Kurven h(t) als SVG. kurven: [{ f: t => y, name }], tMax, yMax, yMin = 0.
 * Linie K (gestrichelt) und Beschriftung der Achsen; Werte außerhalb werden abgeschnitten (clipPath).
 */
export function kurvenSvg({ kurven, tMax, yMax, yMin = 0, K = 1, tName = 't', marken = [] }) {
  const W = 360, H = 220, L = 42, R = 12, O = 14, U = 30;
  const bx = (t) => L + (t / tMax) * (W - L - R);
  const by = (y) => O + ((yMax - y) / (yMax - yMin)) * (H - O - U);
  const id = 'pt2clip' + ++clipNr;
  const out = [];
  out.push(`<defs><clipPath id="${id}"><rect x="${L}" y="${O - 2}" width="${W - L - R}" height="${H - O - U + 4}"/></clipPath></defs>`);
  // Achsen
  out.push(`<line x1="${L}" y1="${r1(by(0))}" x2="${W - 4}" y2="${r1(by(0))}" stroke="currentColor" stroke-width="1.2"/>`);
  out.push(`<line x1="${L}" y1="${H - U + 4}" x2="${L}" y2="4" stroke="currentColor" stroke-width="1.2"/>`);
  out.push(`<text x="${W - 4}" y="${r1(by(0)) + 14}" text-anchor="end" font-size="12" fill="currentColor">${esc(tName)}</text>`);
  out.push(`<text x="${L + 5}" y="12" font-size="12" fill="currentColor">h(t)</text>`);
  // K-Linie und 0
  out.push(`<line x1="${L}" y1="${r1(by(K))}" x2="${W - R}" y2="${r1(by(K))}" stroke="currentColor" stroke-width="0.8" stroke-dasharray="4 3"/>`);
  out.push(`<text x="${L - 4}" y="${r1(by(K)) + 4}" text-anchor="end" font-size="11" fill="currentColor">K = ${esc(fmtZahl(K))}</text>`);
  if (Math.abs(by(0) - by(K)) > 12) out.push(`<text x="${L - 4}" y="${r1(by(0)) + 4}" text-anchor="end" font-size="11" fill="currentColor">0</text>`);
  for (const m of marken) {
    out.push(`<line x1="${r1(bx(m.t))}" y1="${r1(by(0)) - 3}" x2="${r1(bx(m.t))}" y2="${r1(by(0)) + 3}" stroke="currentColor"/>`);
    out.push(`<text x="${r1(bx(m.t))}" y="${H - 6}" text-anchor="middle" font-size="10" fill="currentColor">${esc(m.text)}</text>`);
  }
  const N = 240;
  kurven.forEach((k, i) => {
    const p = [];
    for (let j = 0; j <= N; j++) {
      const t = (tMax * j) / N;
      let y = k.f(t);
      if (!Number.isFinite(y)) continue;
      y = Math.max(yMin - (yMax - yMin), Math.min(yMax + (yMax - yMin), y));
      p.push(`${r1(bx(t))},${r1(by(y))}`);
    }
    const st = STRICH[i % STRICH.length];
    out.push(`<polyline clip-path="url(#${id})" points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="${kurven.length > 1 ? 1.6 : 2}"${st ? ` stroke-dasharray="${st}"` : ''}/>`);
  });
  if (kurven.length > 1) {
    kurven.forEach((k, i) => {
      const y = O + 6 + i * 15, x = W - 118;
      const st = STRICH[i % STRICH.length];
      out.push(`<line x1="${x}" y1="${y}" x2="${x + 26}" y2="${y}" stroke="currentColor" stroke-width="1.6"${st ? ` stroke-dasharray="${st}"` : ''}/>`);
      out.push(`<text x="${x + 31}" y="${y + 4}" font-size="11" fill="currentColor">${esc(k.name)}</text>`);
    });
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sprungantwort" style="max-width:520px;width:100%;font-family:sans-serif">${out.join('')}</svg>`;
}

/** Zahl deutsch, höchstens 4 Nachkommastellen. */
export function fmtZahl(x) {
  if (!Number.isFinite(x)) return String(x);
  const r = Math.round(x * 1e4) / 1e4;
  return String(Object.is(r, -0) ? 0 : r).replace('.', ',').replace('-', '−');
}

/** Polynom aus Koeffizienten (höchste Potenz zuerst) wie man es schreibt: s² − 0,4s + 1 (Nullterme weg, 1s → s). */
export function polyText(koeff, v = 's') {
  const hoch = ['', '', '²', '³', '⁴'];
  const n = koeff.length - 1;
  let out = '';
  koeff.forEach((c, i) => {
    const e = n - i;
    if (Math.abs(c) < 1e-12) return;
    const betrag = Math.abs(c);
    const zahlTeil = e > 0 && Math.abs(betrag - 1) < 1e-12 ? '' : fmtZahl(betrag);
    const term = zahlTeil + (e > 0 ? v + hoch[e] : '');
    out += out ? (c < 0 ? ' − ' : ' + ') + term : (c < 0 ? '−' : '') + term;
  });
  return out || '0';
}

/** a·x als Faktor mit Vorzeichen davor: ' + 0,5·x' bzw. ' − 0,5·x'. */
export const plusTerm = (a, rest) => (a < 0 ? ' − ' : ' + ') + fmtZahl(Math.abs(a)) + rest;
/** Exponent −a·t sauber: e^(−0,5t), e^(−t), e^(0,2t). */
export const expo = (a) => `e^(${Math.abs(Math.abs(a) - 1) < 1e-12 ? (a < 0 ? '−' : '') : fmtZahl(a)}t)`;
