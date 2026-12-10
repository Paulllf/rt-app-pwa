// Zustandsraum rückwärts: A, b, cᵀ, d → det(sI − A), Eigenwerte, G(s) = cᵀ(sI − A)⁻¹b + d.
// Exakt mit Brüchen (Polynome über Q). Rechenweg: sI − A, Determinante (Entwicklung nach der 1. Zeile),
// adj(sI − A)·b, Zähler, G(s), Eigenwerte = Pole. UK5 A14, UK7 A14. Reine Rechnung, keine Oberfläche.
import { Q, qtrim, pfmt, pkl, qmul, nullstellenMitWeg, nullstellen, stabilitaet, wfmt } from '../lib/polynom-kern.js';
import { parseMatrix } from '../lib/matrix-bruch.js';

const zuQ = (q) => new Q(BigInt(q.z), BigInt(q.n));
const padd = (a, b) => qtrim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] || new Q(0)).add(b[i] || new Q(0))));
const pneg = (a) => a.map((c) => c.neg());
const istNull = (p) => qtrim(p).every((c) => c.isZero());
const IDX = '₁₂₃₄₅₆₇₈₉';

/** Polynom als Matrixeintrag: „s + 4“, „−1“, „0“ */
const eintrag = (p) => pfmt(p);
/** In Klammern, wenn mehrgliedrig oder negativ */
const klammer = (p) => {
  const t = pfmt(p);
  return /^−/.test(t) || qtrim(p).filter((c) => !c.isZero()).length > 1 ? `(${t})` : t;
};

function minor(M, i, j) {
  return M.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j));
}

/** Determinante einer Polynom-Matrix (Entwicklung nach der 1. Zeile, rekursiv). */
function pdet(M) {
  const n = M.length;
  if (n === 1) return M[0][0];
  if (n === 2) return padd(qmul(M[0][0], M[1][1]), pneg(qmul(M[0][1], M[1][0])));
  let d = [new Q(0)];
  for (let j = 0; j < n; j++) {
    if (istNull(M[0][j])) continue;
    const t = qmul(M[0][j], pdet(minor(M, 0, j)));
    d = padd(d, j % 2 ? pneg(t) : t);
  }
  return d;
}

/** Vektor lesen: „0 0 1“, „[0, 0, 1]“, „0; 0; 1“ */
function leseVektor(text, name, n) {
  const t = String(text ?? '').trim();
  if (!t) throw new Error(`Bitte ${name} eingeben.`);
  const M = parseMatrix(t.includes('[') ? t.replace(/^\s*\[\s*(?!\[)/, '[[').replace(/\]\s*$/, ']]').replace(/\]\]\]$/, ']]') : t.replace(/;/g, ' '));
  const v = M.flat().map(zuQ);
  if (v.length !== n) throw new Error(`${name} braucht ${n} Werte (A ist ${n} × ${n}), eingegeben: ${v.length}.`);
  return v;
}

const matZeilen = (M, f) => M.map((r) => `[ ${r.map(f).join('   ')} ]`);

/**
 * Eingabe: { A: '0 1 0; 0 0 1; −2 −7 −4', b: '0 0 1', c: '6 1 0', d: '0' }
 * Ausgabe: { schritte, fazit, Z, N, eigenwerte, stabil }
 */
export function zustandsraumRueck(input) {
  if (!String(input.A ?? '').trim()) throw new Error('Bitte A eingeben (Zeilen mit ; trennen, z. B. 0 1; −6 −5).');
  const A = parseMatrix(input.A).map((r) => r.map(zuQ));
  const n = A.length;
  if (A.some((r) => r.length !== n)) throw new Error(`A muss quadratisch sein (ist ${n} × ${A[0].length}).`);
  if (n > 4) throw new Error('Höchstens 4 × 4.');
  const b = leseVektor(input.b, 'b', n);
  const c = leseVektor(input.c, 'cᵀ', n);
  const dText = String(input.d ?? '').trim();
  const d = dText ? zuQ(parseMatrix(dText)[0][0]) : new Q(0);

  const schritte = [];
  schritte.push({
    titel: 'Gegeben',
    zeilen: [
      { text: `A (${n} × ${n}) =` }, ...matZeilen(A, String).map((t) => ({ text: '   ' + t })),
      { text: `b (${n} × 1) = [ ${b.join('   ')} ]ᵀ,   cᵀ (1 × ${n}) = [ ${c.join('   ')} ],   d = ${d}` },
      { text: 'Ein Eingang, ein Ausgang → SISO.', muted: true },
      { text: 'Formel: G(s) = cᵀ·(sI − A)⁻¹·b + d,  (sI − A)⁻¹ = adj(sI − A) / det(sI − A)', strong: true },
    ],
  });

  // sI − A als Polynom-Matrix
  const sIA = A.map((r, i) => r.map((a, j) => qtrim(i === j ? [a.neg(), new Q(1)] : [a.neg()])));
  schritte.push({ titel: 'sI − A aufstellen', zeilen: [
    { text: 'Auf der Diagonalen s − aᵢᵢ, sonst −aᵢⱼ:', muted: true },
    ...matZeilen(sIA, eintrag).map((t) => ({ text: '   ' + t })),
  ] });

  // Determinante
  const N = pdet(sIA);
  const dz = [];
  if (n === 2) {
    dz.push({ text: `det(sI − A) = ${klammer(sIA[0][0])}·${klammer(sIA[1][1])} − ${klammer(sIA[0][1])}·${klammer(sIA[1][0])}` });
  } else {
    const teile = [];
    for (let j = 0; j < n; j++) {
      if (istNull(sIA[0][j])) continue;
      const m = minor(sIA, 0, j);
      teile.push({ j, vz: j % 2 ? '−' : '+', f: klammer(sIA[0][j]), m, md: pdet(m) });
    }
    dz.push({ text: 'Entwicklung nach der 1. Zeile (Vorzeichen + − + …), Nullen fallen weg:', muted: true });
    dz.push({ text: 'det(sI − A) = ' + teile.map((t, k) => `${k === 0 && t.vz === '+' ? '' : t.vz + ' '}${t.f}·det(M${IDX[0]}${IDX[t.j]})`).join(' ') });
    for (const t of teile) {
      dz.push({ text: `det(M${IDX[0]}${IDX[t.j]}) = det[ ${t.m.map((r) => r.map(eintrag).join('  ')).join(' ; ')} ] = ${pfmt(t.md)}`, muted: n > 3 });
    }
    dz.push({ text: '= ' + teile.map((t, k) => `${k === 0 && t.vz === '+' ? '' : t.vz + ' '}${t.f}·${klammer(t.md)}`).join(' ') });
  }
  dz.push({ text: `det(sI − A) = ${pfmt(N)}`, strong: true });
  schritte.push({ titel: 'Determinante = Nennerpolynom', zeilen: dz });

  // adj(sI − A)·b über Kofaktoren: adj = Kofaktormatrix transponiert
  const adj = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => {
    if (n === 1) return [new Q(1)];
    const m = pdet(minor(sIA, j, i));
    return (i + j) % 2 ? pneg(m) : m;
  }));
  const adjB = adj.map((r) => r.reduce((acc, p, j) => padd(acc, p.map((x) => x.mul(b[j]))), [new Q(0)]));
  const Z0 = adjB.reduce((acc, p, i) => padd(acc, p.map((x) => x.mul(c[i]))), [new Q(0)]);
  const Z = padd(Z0, N.map((x) => x.mul(d)));
  const zz = [];
  const bNull = b.map((x, i) => (x.isZero() ? null : i)).filter((x) => x !== null);
  if (bNull.length === 1) zz.push({ text: `b hat nur in Zeile ${bNull[0] + 1} einen Eintrag ≠ 0 → adj(sI − A)·b = ${b[bNull[0]]}·(Spalte ${bNull[0] + 1} von adj).`, muted: true });
  zz.push({ text: `adj(sI − A)·b = [ ${adjB.map(eintrag).join(' ;  ')} ]ᵀ` });
  zz.push({ text: `cᵀ·adj(sI − A)·b = ${c.map((ci, i) => (ci.isZero() ? null : `${ci.toString().startsWith('−') ? `(${ci})` : ci}·${klammer(adjB[i])}`)).filter(Boolean).join(' + ') || '0'} = ${pfmt(Z0)}` });
  if (!d.isZero()) zz.push({ text: `+ d·det(sI − A) = ${d}·${klammer(N)} → Zähler ${pfmt(Z)}` });
  zz.push({ text: `G(s) = ${pkl(Z)} / ${pkl(N)}`, strong: true });
  schritte.push({ titel: 'Zähler und Übertragungsfunktion', zeilen: zz });

  // Regelungsnormalform erkennen
  const rnf = n > 1 && A.every((r, i) => i === n - 1 || r.every((a, j) => (j === i + 1 ? a.n === 1n && a.d === 1n : a.isZero())))
    && b.every((x, i) => (i === n - 1 ? x.n === 1n && x.d === 1n : x.isZero()));
  if (rnf) {
    schritte.push({ titel: 'Kontrolle: A ist in Regelungsnormalform', zeilen: [
      { text: `Letzte Zeile von A = [−a₀ … −a${'₀₁₂₃₄₅₆₇₈₉'[n - 1]}] → Nenner sⁿ + … ablesen: ${pfmt(N)} ✓`, muted: true },
      { text: `cᵀ = [b₀ b₁ …] → Zähler ablesen: ${pfmt(Z0)} ✓`, muted: true },
    ] });
  }

  // Eigenwerte = Pole
  const ew = nullstellenMitWeg(N, { name: 'det(sI − A)', titelArt: 'Eigenwerte' });
  ew.schritte.forEach((s) => { s.titel = s.titel.replace(/Nullstellen/g, 'Eigenwerte'); });
  schritte.push(...ew.schritte);
  const pole = nullstellen(N);
  const st = stabilitaet(pole);
  schritte.push({ titel: 'Stabilität', zeilen: [
    { text: 'Eigenwerte von A = Pole von G(s) (Nullstellen von det(sI − A)).', muted: true },
    { text: st.text, strong: true },
  ] });

  const ewText = ew.wurzeln.map((w, i) => `λ${IDX[i] || i + 1} = ${wfmt(w)}`).join(', ');
  return {
    schritte,
    fazit: `G(s) = ${pkl(Z)} / ${pkl(N)} · Eigenwerte: ${ewText}`,
    Z, N, eigenwerte: ew.wurzeln, pole, stabil: st.stabil,
  };
}
