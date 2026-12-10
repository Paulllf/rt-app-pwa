// DGL mit Anfangswerten lösen (Laplace): Differentiationssatz mit y(0), y'(0) …, nach Y(s) umstellen,
// dann Rücktransformation mit dem PBZ-Rechner. UK4 A5: ẋ + 2x = 6, x(0) = 1 → x(t) = 3 − 2e^(−2t).
// Eingang: rechte Seite als Zahl (Sprung dieser Höhe) oder mit Eingangsgröße und gewähltem Signal (Sprung/Dirac/Rampe).
// Reine Rechnung, keine Oberfläche.
import { dgl } from './dgl.js';
import { pbz } from './pbz.js';
import { Q, qtrim, qmul, pfmt, pkl } from '../lib/polynom-kern.js';

const padd = (a, b) => qtrim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] || new Q(0)).add(b[i] || new Q(0))));
const pscal = (p, c) => p.map((x) => x.mul(c));
const IDX = '₀₁₂₃₄₅₆₇₈₉';
const STRICH = (k) => "'".repeat(k);

const bggt = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const bkgv = (a, b) => (a / bggt(a, b)) * b;

/** Polynom als Eingabetext für den PBZ-Rechner (nur ganze Zahlen, s^k). */
function polyEingabe(p) {
  const t = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const c = p[i];
    if (c.isZero()) continue;
    const z = c.n < 0n ? -c.n : c.n;
    const kopf = i === 0 ? String(z) : (z === 1n ? '' : String(z));
    const s = i === 0 ? '' : i === 1 ? 's' : `s^${i}`;
    t.push({ neg: c.n < 0n, body: kopf + s });
  }
  return t.map((x, i) => (i === 0 ? (x.neg ? '-' : '') : x.neg ? '-' : '+') + x.body).join('');
}

/** Zahl lesen: „1“, „−0,5“, „1/3“ */
function zahl(text, name) {
  const t = String(text).trim().replace(/[−–]/g, '-').replace(',', '.');
  const m = /^([+-]?)(\d+(?:\.\d+)?|\.\d+)(?:\/(\d+))?$/.exec(t);
  if (!m) throw new Error(`${name}: „${text}“ ist keine Zahl.`);
  let q = Q.of(parseFloat(m[2]));
  if (m[3]) q = q.div(new Q(BigInt(m[3])));
  return m[1] === '-' ? q.neg() : q;
}

/** Anfangswerte: „x(0) = 1, x'(0) = 0“ oder „1, 0“ (Reihenfolge y(0), y'(0), …) */
function leseAnfang(text, n) {
  const t = String(text ?? '').trim();
  const werte = Array.from({ length: n }, () => new Q(0));
  if (!t) return werte;
  const teile = t.split(/[;,](?![\d]*\s*\/)|\n/).map((x) => x.trim()).filter(Boolean);
  // „1, 0“ mit Dezimalkomma ist mehrdeutig → mit ; trennen. Benannte Form zuerst.
  const benannt = [...t.matchAll(/[A-Za-z_]+\s*('*|[ẋẍ]?)\s*\(\s*0\s*\)\s*=\s*([−–+-]?[\d.,/]+)/g)];
  if (benannt.length) {
    for (const m of benannt) {
      const k = m[1].length;
      if (k >= n) throw new Error(`Anfangswert der ${k}. Ableitung ist bei einer DGL ${n}. Ordnung nicht nötig.`);
      werte[k] = zahl(m[2].replace(/,$/, ''), 'Anfangswert');
    }
    return werte;
  }
  const liste = t.split(/\s*;\s*|\s+/).filter(Boolean);
  const nutz = liste.length === 1 ? liste : liste;
  nutz.forEach((x, k) => { if (k < n) werte[k] = zahl(x, 'Anfangswert'); });
  if (teile.length > n && !benannt.length) throw new Error(`Zu viele Anfangswerte (DGL ${n}. Ordnung braucht ${n}).`);
  return werte;
}

const SIGNALE = {
  sprung: { U: (h) => ({ z: [h], n: [new Q(0), new Q(1)] }), text: (h) => `${h}·σ(t) ○—● ${h}/s` },
  dirac: { U: (h) => ({ z: [h], n: [new Q(1)] }), text: (h) => `${h}·δ(t) ○—● ${h}` },
  rampe: { U: (h) => ({ z: [h], n: [new Q(0), new Q(0), new Q(1)] }), text: (h) => `${h}·t ○—● ${h}/s²` },
};

/**
 * Eingabe: { dgl: "x' + 2x = 6", anfang: "x(0) = 1" }
 *          { dgl: "y'' + 3y' + 2y = u", anfang: "y(0)=1; y'(0)=0", signal: 'sprung'|'dirac'|'rampe', hoehe: '2' }
 * Ausgabe: { schritte, fazit, Y: {Z, N}, f(t), zeitText }
 */
export function dglLoesen(input) {
  const roh = String(input.dgl ?? '');
  const teile = roh.split('=');
  if (teile.length !== 2) throw new Error('Die DGL braucht genau ein „=“.');
  let [links, rechts] = teile;
  let signal = input.signal || 'sprung';
  let hoehe = String(input.hoehe ?? '').trim() ? zahl(input.hoehe, 'Höhe des Eingangs') : new Q(1);
  // rechte Seite nur eine Zahl → Sprung dieser Höhe (konstante Anregung ab t = 0)
  const nurZahl = /^\s*[−–+-]?\s*[\d.,/]+\s*(·?\s*σ\s*\(\s*t\s*\))?\s*$/.test(rechts);
  if (nurZahl) {
    hoehe = zahl(rechts.replace(/·?\s*σ\s*\(\s*t\s*\)/, '').replace(/\s+/g, ''), 'rechte Seite');
    signal = 'sprung';
    rechts = '1 w_e';
  }
  const g = dgl({ links, rechts });
  const { Z, N, aus, ein } = g;
  const n = N.length - 1;
  const y0 = leseAnfang(input.anfang, n);
  const sig = SIGNALE[signal];
  if (!sig) throw new Error('Signal: sprung, dirac oder rampe.');
  const U = sig.U(hoehe);
  const Yn = aus[0].toUpperCase() + aus.slice(1);

  const schritte = [];
  schritte.push({ titel: 'Gegeben', zeilen: [
    { text: `${links.trim()} = ${nurZahl ? roh.split('=')[1].trim() : rechts.trim()}` },
    { text: 'Anfangswerte: ' + y0.map((v, k) => `${aus}${STRICH(k)}(0) = ${v}`).join(',  ') },
    { text: nurZahl ? `Rechte Seite konstant ab t = 0 → als Sprung ${hoehe}·σ(t) ○—● ${hoehe}/s` : `Eingang ${ein}(t) = ${sig.text(hoehe)}` },
  ] });

  // Differentiationssatz je Ableitung
  const dz = [{ text: `Differentiationssatz: L{${aus}⁽ᵏ⁾} = sᵏ·${Yn}(s) − sᵏ⁻¹·${aus}(0) − … − ${aus}⁽ᵏ⁻¹⁾(0)`, muted: true }];
  let I = [new Q(0)];
  for (let k = 1; k <= n; k++) {
    if (N[k].isZero()) continue;
    const glieder = [`s${k > 1 ? '^' + k : ''}·${Yn}(s)`];
    let Ik = [new Q(0)];
    for (let j = 0; j < k; j++) {
      const pot = k - 1 - j;
      if (!y0[j].isZero()) glieder.push(`${pot ? 's' + (pot > 1 ? '^' + pot : '') + '·' : ''}${y0[j].toString().startsWith('−') ? `(${y0[j]})` : y0[j]}`);
      const term = Array.from({ length: pot + 1 }, (_, i) => (i === pot ? y0[j] : new Q(0)));
      Ik = padd(Ik, term);
    }
    dz.push({ text: `L{${aus}${STRICH(k)}} = ${glieder.join(' − ')}` });
    I = padd(I, pscal(Ik, N[k]));
  }
  schritte.push({ titel: 'Laplace-Transformation mit Anfangswerten', zeilen: dz });

  // Y(s) = (Z·U + I) / N
  const zaehler = padd(qmul(Z, U.z), qmul(I, U.n));
  const nenner = qmul(N, U.n);
  const uText = { sprung: `${hoehe}/s`, dirac: `${hoehe}`, rampe: `${hoehe}/s²` }[signal];
  const zu = pfmt(Z) === '1' ? uText : `${pkl(Z)}·${uText}`;
  const hatI = I.some((c) => !c.isZero());
  schritte.push({ titel: `Nach ${Yn}(s) umstellen`, zeilen: [
    { text: 'Alle Terme mit ' + Yn + '(s) links sammeln, Anfangswert-Terme nach rechts:', muted: true },
    { text: `${pkl(N)}·${Yn}(s)${hatI ? ` − ${pkl(I)}` : ''} = ${zu}` },
    { text: `${Yn}(s) = (${zu}${hatI ? ` + ${pfmt(I)}` : ''}) / ${pkl(N)}` },
    { text: `${Yn}(s) = ${pkl(zaehler)} / ${pkl(nenner)}`, strong: true },
  ] });

  // Rücktransformation über den PBZ-Rechner (ganzzahlig machen)
  let L = 1n;
  for (const c of [...zaehler, ...nenner]) L = bkgv(L, c.d);
  const zi = zaehler.map((c) => c.mul(new Q(L))), ni = nenner.map((c) => c.mul(new Q(L)));
  const ausdruck = `(${polyEingabe(zi)})/(${polyEingabe(ni)})`;
  const r = pbz({ modus: 'laplace', ausdruck });
  schritte.push({ titel: 'Rücktransformation (PBZ)', zeilen: r.schritte.slice(1).flatMap((x) => [{ text: x.titel, muted: true }, ...x.zeilen]) });
  const loesung = r.zeitText;
  const probe = [];
  probe.push({ text: `${aus}(0⁺) = ${fmtZ(r.f(1e-9))}  (soll ${y0[0]})${Math.abs(r.f(1e-9) - y0[0].num()) < 1e-6 ? ' ✓' : ''}` });
  schritte.push({ titel: 'Lösung und Probe', zeilen: [{ text: `${aus}(t) = ${loesung}`, strong: true }, ...probe] });
  return { schritte, fazit: `${aus}(t) = ${loesung}`, zeitText: loesung, f: r.f, Y: { Z: zaehler, N: nenner }, ausdruck };
}

const fmtZ = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',').replace('-', '−');
