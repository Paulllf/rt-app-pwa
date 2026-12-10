// DGL → G(s) per Laplace (Klausur A10). Reine Rechnung, keine Oberfläche.
// Differentiationssatz: n-te Ableitung ↔ sⁿ·X(s), alle Anfangswerte 0.
// Dann G(s) = Ausgang/Eingang = Z(s)/N(s), Nullstellen von Z(s) mit pq-Formel, Antwort zur Stabilität.

import { Q, qtrim, pfmt, pkl, nullstellenMitWeg, nullstellen, stabilitaet, wfmt } from '../lib/polynom-kern.js';
import { sup } from '../lib/poly.js';

const PRIME = /['’‘′`´]/g;

/**
 * Eine Seite der DGL lesen: "1638 x_a''' + 451 x_a'' + 38 x_a' + x_a"
 * Rückgabe: Liste {name, key, ord, c: Q}
 */
function leseSeite(text, seite) {
  let s = String(text)
    .replace(/[−–]/g, '-')
    .replace(/[·×*]/g, ' ')
    .replace(/″/g, "''").replace(/‴/g, "'''")
    .replace(/\(t\)/g, '')
    .trim();
  if (!s) throw new Error(`Die ${seite} Seite der DGL ist leer.`);
  // an + / − auf oberster Ebene trennen (Vorzeichen behalten)
  const teile = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const prev = s.slice(0, i).trim().slice(-1);
    // "e-3" o. ä. gibt es nicht; ein +/− nach "/" wäre ein Bruch-Vorzeichen
    if ((ch === '+' || ch === '-') && cur.trim() && prev !== '/') { teile.push(cur); cur = ch; } else cur += ch;
  }
  teile.push(cur);
  return teile.map((t) => leseTerm(t, seite));
}

function leseTerm(roh, seite) {
  let t = roh.replace(/\s+/g, '');
  if (!t || t === '+' || t === '-') throw new Error(`Auf der ${seite} Seite fehlt ein Summand (doppeltes + oder −?).`);
  let ord = 0;
  // Striche zählen (auch iPad-Apostroph ’)
  ord += (t.match(PRIME) || []).length;
  t = t.replace(PRIME, '');
  // Punkte über dem Buchstaben (kombinierende Zeichen oder fertige Zeichen)
  ord += (t.match(/̇/g) || []).length + 2 * (t.match(/̈/g) || []).length + 3 * (t.match(/⃛/g) || []).length;
  t = t.replace(/[̇̈⃛]/g, '');
  const pre = { 'ẋ': ['x', 1], 'ẍ': ['x', 2], 'ẏ': ['y', 1], 'ÿ': ['y', 2] };
  t = t.replace(/[ẋẍẏÿ]/g, (m) => { ord += pre[m][1]; return pre[m][0]; });
  // y^(3), y⁽³⁾
  t = t.replace(/\^\((\d+)\)|⁽([⁰¹²³⁴⁵⁶⁷⁸⁹]+)⁾/g, (m, a, b) => {
    ord += a ? +a : +[...b].map((ch) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(ch)).join('');
    return '';
  });
  const m = /^([+-]?)((?:\d+(?:[.,]\d+)?|[.,]\d+)(?:\/(?:\d+(?:[.,]\d+)?))?)?([A-Za-zÄÖÜäöü][A-Za-z0-9ÄÖÜäöü]*(?:_[A-Za-z0-9]+)?)$/.exec(t);
  if (!m) {
    throw new Error(`„${roh.trim()}“ auf der ${seite} Seite nicht verstanden. Schreibweise z. B. 1638 x_a''' + 451 x_a'' + 38 x_a' + x_a (Ableitungen mit ').`);
  }
  let c = new Q(1);
  if (m[2]) {
    const [z, n] = m[2].split('/');
    c = Q.of(parseFloat(z.replace(',', '.')));
    if (n !== undefined) {
      const nn = parseFloat(n.replace(',', '.'));
      if (!nn) throw new Error('Division durch 0 in einem Koeffizienten.');
      c = c.div(Q.of(nn));
    }
  }
  if (m[1] === '-') c = c.neg();
  if (ord > 12) throw new Error('Ableitungsordnung über 12? Bitte Eingabe prüfen.');
  const name = m[3];
  return { name, key: name.replace(/_/g, '').toLowerCase(), ord, c };
}

/** "x_a" → "X_a(s)", "y" → "Y(s)" */
export const laplaceName = (name) => name[0].toUpperCase() + name.slice(1) + '(s)';
/** Zeitbereich mit Strichen: x_a'''(t) */
const zeitName = (name, ord) => name + "'".repeat(ord) + '(t)';

/** Seite als Text im Zeitbereich / Bildbereich */
function seiteText(terms, bild) {
  const parts = terms.filter((x) => !x.c.isZero()).map((x) => {
    const a = x.c.abs();
    const zahl = a.n === 1n && a.d === 1n ? '' : a.toString() + (bild ? '' : ' ');
    const body = bild
      ? zahl + (x.ord === 0 ? '' : 's' + (x.ord > 1 ? sup(x.ord) : '')) + laplaceName(x.name)
      : zahl + zeitName(x.name, x.ord);
    return { neg: x.c.sign() < 0, body };
  });
  if (!parts.length) return '0';
  return parts.map((p, i) => (i === 0 ? (p.neg ? '−' : '') + p.body : (p.neg ? ' − ' : ' + ') + p.body)).join('');
}

/**
 * Eingabe: { dgl: "1638 x_a''' + 451 x_a'' + 38 x_a' + x_a = 17 x_e'' + 86 x_e' + 5 x_e" }
 *   oder   { links: "...", rechts: "..." }
 * Ausgabe: { schritte, fazit, Z, N (Q-Polynome aufsteigend), nullstellen, pole, stabil, aus, ein }
 */
export function dgl(input) {
  let links = input.links, rechts = input.rechts;
  if (input.dgl !== undefined) {
    const t = String(input.dgl);
    const teile = t.split('=');
    if (teile.length !== 2) throw new Error('Die DGL braucht genau ein „=“: Ausgangsgröße links, Eingangsgröße rechts.');
    [links, rechts] = teile;
  }
  // Buchstaben als Koeffizienten (m, d, c, T, K …)? → symbolischer Weg
  let LS = null, RS = null;
  try { LS = leseSeiteSym(links); RS = leseSeiteSym(rechts); } catch { LS = null; }
  if (LS && (hatBuchstaben(LS) || hatBuchstaben(RS))) return dglSymbolisch(LS, RS);
  const L = leseSeite(links, 'linken');
  const R = leseSeite(rechts, 'rechten');

  // Größen bestimmen: Ausgang = erste Größe links, Eingang = die andere
  const namen = new Map();
  for (const x of [...L, ...R]) if (!namen.has(x.key)) namen.set(x.key, x.name);
  if (namen.size < 2) throw new Error('Es wird eine Ausgangsgröße (links, z. B. x_a oder y) und eine Eingangsgröße (rechts, z. B. x_e oder x) gebraucht.');
  if (namen.size > 2) throw new Error(`Zu viele Größen: ${[...namen.values()].join(', ')}. Erlaubt sind genau zwei (Ausgang und Eingang).`);
  const ausKey = L[0].key;
  const einKey = [...namen.keys()].find((k) => k !== ausKey);
  const aus = namen.get(ausKey), ein = namen.get(einKey);

  // Koeffizienten sammeln (alles mit Ausgang nach links, alles mit Eingang nach rechts)
  const nOrd = Math.max(...[...L, ...R].map((x) => x.ord));
  const Nk = Array.from({ length: nOrd + 1 }, () => new Q(0));
  const Zk = Array.from({ length: nOrd + 1 }, () => new Q(0));
  let umgestellt = false;
  for (const x of L) { if (x.key === ausKey) Nk[x.ord] = Nk[x.ord].add(x.c); else { Zk[x.ord] = Zk[x.ord].sub(x.c); umgestellt = true; } }
  for (const x of R) { if (x.key === einKey) Zk[x.ord] = Zk[x.ord].add(x.c); else { Nk[x.ord] = Nk[x.ord].sub(x.c); umgestellt = true; } }
  let N = qtrim(Nk), Z = qtrim(Zk);
  if (N.length === 1 && N[0].isZero()) throw new Error(`Die Ausgangsgröße ${aus} fällt komplett weg → keine Übertragungsfunktion.`);
  if (Z.length === 1 && Z[0].isZero()) throw new Error(`Die Eingangsgröße ${ein} fällt komplett weg → G(s) = 0.`);

  const Xa = laplaceName(aus), Xe = laplaceName(ein);
  const schritte = [];

  // 1. DGL
  const dglZeilen = [{ text: `${seiteText(L, false)} = ${seiteText(R, false)}` }];
  dglZeilen.push({ text: `Ausgangsgröße: ${aus}(t) → ${Xa} · Eingangsgröße: ${ein}(t) → ${Xe}`, muted: true });
  schritte.push({ titel: 'Gegebene DGL', zeilen: dglZeilen });

  // 2. Laplace
  const lap = [
    { text: 'Differentiationssatz (alle Anfangswerte = 0): n-te Ableitung ↔ sⁿ · X(s)', muted: true },
    { text: `${seiteText(L, true)} = ${seiteText(R, true)}` },
  ];
  if (umgestellt) {
    const aT = Nk.map((c, i) => ({ name: aus, ord: i, c })).reverse();
    const eT = Zk.map((c, i) => ({ name: ein, ord: i, c })).reverse();
    lap.push({ text: `umgestellt (${aus} nach links, ${ein} nach rechts): ${seiteText(aT, true)} = ${seiteText(eT, true)}` });
  }
  lap.push({ text: `[${pfmt(N)}] · ${Xa} = [${pfmt(Z)}] · ${Xe}`, strong: true });
  schritte.push({ titel: 'Laplace-Transformation', zeilen: lap });

  // 3. Übertragungsfunktion
  const Gt = `G(s) = ${Xa} / ${Xe} = Z(s)/N(s) = ${pkl(Z)} / ${pkl(N)}`;
  schritte.push({
    titel: 'Umformung: Übertragungsfunktion',
    zeilen: [
      { text: Gt, strong: true },
      { text: `Z(s) = ${pfmt(Z)}` },
      { text: `N(s) = ${pfmt(N)}` },
      { text: `Ausgang ${aus} → Nenner N(s), Eingang ${ein} → Zähler Z(s). Nicht verwechseln (Punktabzug)!`, muted: true },
    ],
  });

  // 4. Nullstellen von Z(s)
  const rz = nullstellenMitWeg(Z, { name: 'Z(s)', titelArt: 'Nullstellen' });
  rz.schritte.forEach((s) => { s.titel = s.titel.replace(/^Nullstellen mit pq-Formel$/, 'Nullstellen von Z(s) = 0 mit pq-Formel'); });
  schritte.push(...rz.schritte);

  // 5. Antwort Stabilität (wie Musterlösung K2/K3)
  schritte.push({
    titel: 'Stabilität: wie weiter? (Antwort zum Abschreiben)',
    zeilen: [
      { text: 'Wie weiter vorgehen? Man müsste die Polstellen der Übertragungsfunktion berechnen (Nullstellen des Nenners N(s) = 0) und prüfen, ob alle Pole in der linken Hälfte der komplexen Ebene liegen.' },
      { text: 'Was muss generell erfüllt sein? Alle Pole müssen in der linken Halbebene der komplexen Ebene liegen (Re{sᵢ} < 0).', strong: true },
      { text: 'Alternativ ohne Pole auszurechnen: Hurwitz-Kriterium auf N(s) (alle aᵢ > 0 und alle Hᵢ > 0). Die Nullstellen von Z(s) sind für die Stabilität egal.', muted: true },
    ],
  });

  // 6. Zusatz: Pole numerisch (nicht verlangt)
  const pole = nullstellen(N);
  const st = stabilitaet(pole);
  if (pole.length) {
    schritte.push({
      titel: 'Zusatz (nicht verlangt): Pole von N(s)',
      zeilen: [
        { text: `N(s) = ${pfmt(N)} = 0` },
        { text: pole.map((w, i) => `s${'₁₂₃₄₅₆₇₈₉'[i] || i + 1} = ${wfmt(w)}`).join(',  ') },
        { text: st.text, muted: true },
      ],
    });
  }

  const nl = rz.wurzeln.map((w, i) => `s${'₁₂₃₄₅₆₇₈₉'[i] || i + 1} = ${wfmt(w)}`).join(', ');
  return {
    schritte,
    fazit: `G(s) = ${pkl(Z)} / ${pkl(N)} · Nullstellen: ${nl || 'keine'}`,
    Z, N,
    nullstellen: rz.wurzeln,
    pole,
    stabil: st.stabil,
    aus, ein,
  };
}

// ===================== DGL mit Buchstaben-Koeffizienten (z. B. m x'' + d x' + c x = F) =====================

const VAR_ENDEN = ['x_a', 'x_e', 'xa', 'xe', 'y', 'u', 'x', 'F', 'v', 'w', 'q', 'i', 'z'];

/** Seite in Terme {vz, faktoren:[...], name, ord} zerlegen; Faktoren dürfen Buchstaben sein. */
function leseSeiteSym(text) {
  const s = String(text).replace(/[−–]/g, '-').replace(/[·×*]/g, ' ').replace(/″/g, "''").replace(/‴/g, "'''").replace(/\(t\)/g, '').trim();
  const teile = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if ((ch === '+' || ch === '-') && cur.trim()) { teile.push(cur); cur = ch; } else cur += ch;
  }
  teile.push(cur);
  return teile.map((roh) => {
    let t = roh.trim();
    let vz = 1;
    while (t[0] === '+' || t[0] === '-') { if (t[0] === '-') vz = -vz; t = t.slice(1).trim(); }
    let ord = (t.match(PRIME) || []).length;
    t = t.replace(PRIME, '');
    ord += (t.match(/̇/g) || []).length + 2 * (t.match(/̈/g) || []).length;
    t = t.replace(/[̇̈]/g, '');
    const pre = { 'ẋ': ['x', 1], 'ẍ': ['x', 2], 'ẏ': ['y', 1], 'ÿ': ['y', 2] };
    t = t.replace(/[ẋẍẏÿ]/g, (m) => { ord += pre[m][1]; return pre[m][0]; });
    const tok = t.split(/\s+/).filter(Boolean);
    if (!tok.length) throw new Error('Leerer Summand in der DGL (doppeltes + oder −?).');
    let name = tok.pop();
    const faktoren = [...tok];
    // ohne Leerzeichen geschrieben, z. B. „mx''“ oder „Tx_a'“: bekannte Größe am Ende abtrennen
    if (!faktoren.length && !VAR_ENDEN.includes(name)) {
      // nicht mitten im Index trennen („q_zu“ ist eine Größe, nicht q_z·u)
      const ende = VAR_ENDEN.find((v) => name.endsWith(v) && name.length > v.length && !name.slice(0, -v.length).includes('_'));
      if (ende) { faktoren.push(name.slice(0, -ende.length)); name = ende; }
    }
    // Zahl direkt vor der Größe („5x_e“)
    const m = /^(\d+(?:[.,]\d+)?)([A-Za-z].*)$/.exec(name);
    if (m) { faktoren.push(m[1]); name = m[2]; }
    return { vz, faktoren, name, key: name.replace(/_/g, '').toLowerCase(), ord };
  });
}

const hatBuchstaben = (terme) => terme.some((x) => x.faktoren.some((f) => /[A-Za-zÄÖÜäöüα-ω]/.test(f)));

/** Faktoren zu einem Koeffizienten-Text: ['2','d','T'] → "2dT", ['m'] → "m", [] → "1" */
function koefText(f) {
  if (!f.length) return '1';
  const einfach = f.every((x) => /^(\d+([.,]\d+)?|[A-Za-zα-ω]_?[0-9a-z]?)$/.test(x));
  const tief = (x) => x.replace(/^([A-Za-zα-ω])_?(\d)$/, (m, b, d) => b + '₀₁₂₃₄₅₆₇₈₉'[d]);
  return f.map(tief).map((x) => x.replace(/\^(\d+)/g, (m, e) => sup(+e))).join(einfach && f.length <= 4 ? '' : '·').replace(/\./g, ',');
}

/** Summe von Koeffizienten [{vz, text}] als Text */
function summeText(liste) {
  const t = liste.map((x, i) => (i === 0 ? (x.vz < 0 ? '−' : '') : x.vz < 0 ? ' − ' : ' + ') + x.text).join('');
  return t || '0';
}
const brauchtKlammer = (t) => /[+−]/.test(t.replace(/^−/, ''));

/** Polynom aus Koeffizienten (Index = Ordnung) als Text, höchste Potenz zuerst */
function polySym(k) {
  const teile = [];
  for (let i = k.length - 1; i >= 0; i--) {
    if (!k[i].length) continue;
    let c = summeText(k[i]);
    const sp = i === 0 ? '' : 's' + (i > 1 ? sup(i) : '');
    let neg = false;
    if (k[i].length === 1 && k[i][0].vz < 0) { neg = true; c = k[i][0].text; }
    let term = i === 0 ? (brauchtKlammer(c) ? `(${c})` : c) : c === '1' ? sp : brauchtKlammer(c) ? `(${c})${sp}` : `${c}${sp}`;
    teile.push({ neg, term });
  }
  return teile.map((x, i) => (i === 0 ? (x.neg ? '−' : '') : x.neg ? ' − ' : ' + ') + x.term).join('') || '0';
}

function dglSymbolisch(L, R) {
  const namen = new Map();
  for (const x of [...L, ...R]) if (!namen.has(x.key)) namen.set(x.key, x.name);
  if (namen.size !== 2) throw new Error(`Mit Buchstaben-Koeffizienten bitte genau zwei Größen verwenden (Ausgang links, Eingang rechts). Erkannt: ${[...namen.values()].join(', ')}. Koeffizient und Größe mit Leerzeichen oder · trennen, z. B. m·x'' + d·x' + c·x = F.`);
  const ausKey = L[0].key, einKey = [...namen.keys()].find((k) => k !== ausKey);
  const aus = namen.get(ausKey), ein = namen.get(einKey);
  const n = Math.max(...[...L, ...R].map((x) => x.ord));
  const N = Array.from({ length: n + 1 }, () => []), Z = Array.from({ length: n + 1 }, () => []);
  for (const x of L) (x.key === ausKey ? N : Z)[x.ord].push({ vz: x.key === ausKey ? x.vz : -x.vz, text: koefText(x.faktoren) });
  for (const x of R) (x.key === einKey ? Z : N)[x.ord].push({ vz: x.key === einKey ? x.vz : -x.vz, text: koefText(x.faktoren) });
  const Xa = laplaceName(aus), Xe = laplaceName(ein);
  const zeitT = (terms) => terms.map((x, i) => (i === 0 ? (x.vz < 0 ? '−' : '') : x.vz < 0 ? ' − ' : ' + ') + (x.faktoren.length ? koefText(x.faktoren) + '·' : '') + zeitName(x.name, x.ord)).join('');
  const bildT = (terms) => terms.map((x, i) => (i === 0 ? (x.vz < 0 ? '−' : '') : x.vz < 0 ? ' − ' : ' + ') + (x.faktoren.length ? koefText(x.faktoren) + '·' : '') + (x.ord ? 's' + (x.ord > 1 ? sup(x.ord) : '') + '·' : '') + laplaceName(x.name)).join('');
  const Nt = polySym(N), Zt = polySym(Z);
  const kl = (t) => (brauchtKlammer(t) || t.includes('/') ? `(${t})` : t);
  const schritte = [
    { titel: 'Gegebene DGL (mit Buchstaben)', zeilen: [
      { text: `${zeitT(L)} = ${zeitT(R)}` },
      { text: `Ausgangsgröße: ${aus}(t) → ${Xa} · Eingangsgröße: ${ein}(t) → ${Xe}`, muted: true },
    ] },
    { titel: 'Laplace-Transformation', zeilen: [
      { text: 'Differentiationssatz (alle Anfangswerte = 0): n-te Ableitung ↔ sⁿ · X(s); Buchstaben sind Konstanten und bleiben stehen.', muted: true },
      { text: `${bildT(L)} = ${bildT(R)}` },
      { text: `${aus} ausklammern: (${Nt}) · ${Xa} = ${kl(Zt)} · ${Xe}`, strong: true },
    ] },
    { titel: 'Umformung: Übertragungsfunktion', zeilen: [
      { text: `G(s) = ${Xa} / ${Xe} = ${kl(Zt)} / (${Nt})`, strong: true },
      { text: `Ausgang ${aus} → Nenner, Eingang ${ein} → Zähler. Nicht verwechseln!`, muted: true },
    ] },
  ];
  // Normalform PT1 / PT2, wenn Zähler konstant und a₀ vorhanden
  const einzel = (k) => (k.length === 1 ? (k[0].vz < 0 ? '−' : '') + k[0].text : `(${summeText(k)})`);
  const zKonst = Z.every((k, i) => i === 0 || !k.length) && Z[0].length;
  if (zKonst && N[0].length && (n === 1 || n === 2) && N[n].length) {
    const a0 = einzel(N[0]), b0 = einzel(Z[0]);
    const dv = (x) => (a0 === '1' ? x : `${x}/${a0}`);
    const zeilen = [{ text: a0 === '1' ? 'Konstante im Nenner ist schon 1:' : `Zähler und Nenner durch a₀ = ${a0} teilen (Konstante im Nenner wird 1):`, muted: true }];
    if (n === 1) {
      const a1 = einzel(N[1]);
      zeilen.push({ text: `G(s) = ${kl(dv(b0))} / (1 + ${kl(dv(a1))}·s)  → PT1-Glied K/(1 + Ts)` });
      zeilen.push({ text: `K = ${dv(b0)},   T = ${dv(a1)}`, strong: true });
    } else {
      const a2 = einzel(N[2]), a1 = N[1].length ? einzel(N[1]) : '0';
      zeilen.push({ text: `G(s) = ${kl(dv(b0))} / (${kl(dv(a2))}·s² + ${kl(dv(a1))}·s + 1)  → PT2-Glied K/(T²s² + 2dTs + 1)` });
      zeilen.push({ text: `Koeffizientenvergleich: K = ${dv(b0)},   T² = ${dv(a2)} → T = √(${dv(a2)}),   2dT = ${dv(a1)} → d = ${a1}/(2·√(${a0 === '1' ? a2 : a2 + '·' + a0}))`, strong: true });
      zeilen.push({ text: 'd hier = Dämpfungsgrad (dimensionslos). Heißt eine Konstante in der DGL auch d (Dämpferkonstante), im Ergebnis sauber unterscheiden.', muted: true });
    }
    schritte.push({ titel: 'Normalform und Kenngrößen', zeilen });
  }
  schritte.push({ titel: 'Stabilität / Pole', zeilen: [
    { text: n <= 2
      ? 'Nenner bis 2. Ordnung: stabil genau dann, wenn alle Koeffizienten des Nenners dasselbe Vorzeichen haben (z. B. alle > 0) und keiner fehlt.'
      : 'Pole/Stabilität: Nenner N(s) = 0 lösen oder Hurwitz auf N(s) anwenden. Mit Buchstaben: Hurwitz-Rechner mit einem Parameter.', strong: true },
    { text: 'Zahlenwerte bekannt? Einsetzen und DGL mit Zahlen eingeben → Nullstellen und Pole werden berechnet.', muted: true },
  ] });
  return { schritte, fazit: `G(s) = ${kl(Zt)} / (${Nt})`, symbolisch: true, Ztext: Zt, Ntext: Nt, aus, ein };
}
