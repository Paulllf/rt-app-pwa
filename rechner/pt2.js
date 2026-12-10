// PT2-Glied verstehen: Fall (d), Pole mit pq-Formel, h(t), Kennwerte. Reine Rechnung mit Rechenweg.
// Darstellung 1 aus V04: G(s) = K / (T²s² + 2dT·s + 1), ω₀ = 1/T.
// Eingabe { modus: 'ktd', K, T, d } oder { modus: 'koeff', b0, a2, a1, a0 } für G(s) = b0 / (a2·s² + a1·s + a0).
import { pt2Fall, fmtZahl as z, polyText, plusTerm, expo } from '../lib/pt2.js';

/** „0,5“, „1/2“, „-0.3“, „√2“ → Zahl. */
export function zahl(text, name) {
  let s = String(text ?? '').trim().replace(/,/g, '.').replace(/−/g, '-').replace(/\s/g, '');
  if (!s) throw new Error(`${name} fehlt.`);
  let v;
  const wurzel = /^√\(?([\d.]+)\)?$/.exec(s);
  const bruch = /^(-?[\d.]+)\/([\d.]+)$/.exec(s);
  if (wurzel) v = Math.sqrt(Number(wurzel[1]));
  else if (bruch) v = Number(bruch[1]) / Number(bruch[2]);
  else v = Number(s);
  if (!Number.isFinite(v)) throw new Error(`${name}: „${text}“ ist keine Zahl (z. B. 0,5 oder 1/2).`);
  return v;
}

export function pt2(input) {
  const schritte = [];
  let K, T, d;
  if (input.modus === 'koeff') {
    const b0 = zahl(input.b0, 'Zähler b₀'), a2 = zahl(input.a2, 'a₂ (vor s²)'), a1 = zahl(input.a1, 'a₁ (vor s)'), a0 = zahl(input.a0, 'a₀');
    if (a0 === 0) throw new Error('a₀ = 0: Das ist kein PT2-Glied (Pol bei s = 0, I-Anteil).');
    if (a2 / a0 <= 0) throw new Error('a₂ und a₀ müssen dasselbe Vorzeichen haben, sonst gibt es kein reelles T.');
    K = b0 / a0; T = Math.sqrt(a2 / a0); d = a1 / a0 / (2 * T);
    schritte.push({ titel: 'Auf Darstellung 1 bringen (durch a₀ teilen, Koeffizientenvergleich)', zeilen: [
      { text: `G(s) = ${z(b0)} / (${polyText([a2, a1, a0])})${a0 !== 1 ? `   | Zähler und Nenner durch ${z(a0)}` : '   (a₀ = 1, schon normiert)'}` },
      ...(a0 !== 1 ? [{ text: `G(s) = ${z(K)} / (${polyText([a2 / a0, a1 / a0, 1])})` }] : []),
      { text: 'Vergleich mit G(s) = K / (T²s² + 2dT·s + 1):', muted: true },
      { text: `K = ${z(b0)}/${z(a0)} = ${z(K)}`, indent: true },
      { text: `T² = ${z(a2 / a0)}  ⇒  T = √${z(a2 / a0)} = ${z(T)}`, indent: true },
      { text: `2dT = ${z(a1 / a0)}  ⇒  d = ${z(a1 / a0)} / (2·${z(T)}) = ${z(d)}`, indent: true },
      { text: `ω₀ = 1/T = ${z(1 / T)}`, indent: true },
    ] });
  } else {
    K = zahl(input.K, 'K'); T = zahl(input.T, 'T'); d = zahl(input.d, 'd');
    if (T <= 0) throw new Error('T muss größer als 0 sein.');
    schritte.push({ titel: 'Übertragungsfunktion', zeilen: [
      { text: 'G(s) = K / (T²s² + 2dT·s + 1)' },
      { text: `G(s) = ${z(K)} / (${polyText([T * T, 2 * d * T, 1])})`, strong: true },
      { text: `ω₀ = 1/T = ${z(1 / T)}`, indent: true },
    ] });
  }
  const w0 = 1 / T;
  const dR = Math.round(d * 1e9) / 1e9;
  const fall = pt2Fall(dR);
  schritte.push({ titel: 'Fall nach der Dämpfung d', zeilen: [
    { text: `d = ${z(d)}  ⇒  Fall ${fall.nr}: ${fall.text}, ${fall.stab}`, strong: true },
    { text: 'd > 1 aperiodisch · d = 1 aperiodischer Grenzfall · 0 < d < 1 gedämpft schwingend · d = 0 Dauerschwingung (grenzstabil) · d < 0 aufklingend (instabil)', muted: true },
  ] });

  // Pole mit pq-Formel
  const p = 2 * d / T, q = 1 / (T * T), disk = (p / 2) ** 2 - q;
  const zp = [
    { text: `Nenner = 0:  ${polyText([T * T, 2 * d * T, 1])} = 0${Math.abs(T * T - 1) > 1e-12 ? `   | : ${z(T * T)}` : ''}` },
    { text: `${polyText([1, p, q])} = 0   ⇒  p = ${z(p)}, q = ${z(q)}` },
    { text: `s₁,₂ = −p/2 ± √((p/2)² − q) = ${z(-p / 2)} ± √(${z((p / 2) ** 2)} − ${z(q)}) = ${z(-p / 2)} ± √(${z(disk)})` },
  ];
  let pole;
  if (Math.abs(disk) < 1e-12) {
    pole = `s₁ = s₂ = ${z(-p / 2)} (doppelter Pol)`;
  } else if (disk > 0) {
    const r = Math.sqrt(disk);
    pole = `s₁ = ${z(-p / 2 + r)},  s₂ = ${z(-p / 2 - r)}  (reell)`;
  } else {
    const im = Math.sqrt(-disk);
    zp.push({ text: `Unter der Wurzel negativ: √(${z(disk)}) = j·√${z(-disk)} = j·${z(im)}`, indent: true });
    pole = `s₁,₂ = ${z(-p / 2)} ± j·${z(im)}  (konjugiert komplex)`;
  }
  zp.push({ text: pole, strong: true });
  const lage = dR > 0 ? 'Realteil < 0: beide Pole in der linken Halbebene → stabil'
    : dR === 0 ? 'Realteil = 0: Pole auf der imaginären Achse → grenzstabil'
    : 'Realteil > 0: Pole in der rechten Halbebene → instabil';
  zp.push({ text: lage, muted: true });
  schritte.push({ titel: 'Pole (pq-Formel)', zeilen: zp });

  // h(t) und Kennwerte
  const zh = [];
  const kenn = {};
  if (Math.abs(dR) < 1) {
    const qq = Math.sqrt(1 - d * d), wd = w0 * qq;
    zh.push({ text: 'h(t) = K·[1 − e^(−d·ω₀·t)·(cos ω_d·t + d/√(1 − d²)·sin ω_d·t)],   ω_d = ω₀·√(1 − d²)' });
    zh.push({ text: `ω_d = ${z(w0)}·√(1 − ${z(d * d)}) = ${z(wd)}`, indent: true });
    zh.push({ text: `h(t) = ${z(K)}·[1 − ${dR === 0 ? '' : expo(-d * w0) + '·'}${dR === 0 ? `cos ${z(wd)}t` : `(cos ${z(wd)}t${plusTerm(d / qq, `·sin ${z(wd)}t`)})`}]`, strong: true });
    kenn.Td = 2 * Math.PI / wd;
    if (dR > 0) {
      const ue = Math.exp(-Math.PI * d / qq);
      kenn.tmax = Math.PI / wd; kenn.ue = ue; kenn.hmax = K * (1 + ue);
      zh.push({ text: `Überschwingweite ü = e^(−π·d/√(1 − d²)) = e^(−π·${z(d)}/${z(qq)}) = ${z(ue)} = ${z(Math.round(ue * 1e4) / 100)} %`, indent: true });
      zh.push({ text: `Maximum bei t_max = π/ω_d = ${z(kenn.tmax)}:  h_max = K·(1 + ü) = ${z(kenn.hmax)}`, indent: true });
      zh.push({ text: `Periodendauer T_d = 2π/ω_d = ${z(kenn.Td)}`, indent: true });
    } else if (dR === 0) {
      zh.push({ text: `Dauerschwingung zwischen 0 und 2K = ${z(2 * K)}, Periode T = 2π/ω₀ = ${z(kenn.Td)}`, indent: true });
    } else {
      zh.push({ text: `Schwingung mit wachsender Amplitude (${expo(-d * w0)}), Periode 2π/ω_d = ${z(kenn.Td)}`, indent: true });
    }
  } else if (Math.abs(dR) === 1) {
    zh.push({ text: 'h(t) = K·[1 − (1 + ω₀·t)·e^(−ω₀·t)]   (doppelter Pol)' });
    zh.push({ text: `h(t) = ${z(K)}·[1 − (1${plusTerm(dR * w0, 't').replace(/ 1t$/, ' t')})·${expo(-dR * w0)}]`, strong: true });
    if (dR > 0) zh.push({ text: 'Kein Überschwingen, schnellster Verlauf ohne Überschwingen.', indent: true });
  } else {
    const r = Math.sqrt(d * d - 1), s1 = w0 * (-d + r), s2 = w0 * (-d - r);
    zh.push({ text: 'h(t) = K·[1 + (s₂·e^(s₁t) − s₁·e^(s₂t)) / (s₁ − s₂)]   (zwei reelle Pole)' });
    zh.push({ text: `h(t) = ${z(K)}·[1 + (${z(s2)}·${expo(s1)}${plusTerm(-s1, '·' + expo(s2))}) / ${z(s1 - s2)}]`, strong: true });
    if (dR > 1) {
      zh.push({ text: `Gleichwertig: Reihe aus zwei PT1 mit T₁ = −1/s₁ = ${z(-1 / s1)} und T₂ = −1/s₂ = ${z(-1 / s2)}: G(s) = ${z(K)}/((${polyText([-1 / s1, 1])})(${polyText([-1 / s2, 1])}))`, indent: true });
      zh.push({ text: 'Kein Überschwingen, S-förmiger Anstieg (Steigung 0 bei t = 0).', indent: true });
    }
  }
  schritte.push({ titel: 'Sprungantwort h(t) (Eingang Einheitssprung)', zeilen: zh });

  const ze = [];
  if (dR > 0) {
    ze.push({ text: `Endwertsatz: h(∞) = lim s→0 s·G(s)·1/s = G(0) = ${z(K)}`, strong: true });
    ze.push({ text: 'Anfangswertsatz: h(0) = lim s→∞ s·G(s)·1/s = 0; auch die Steigung startet bei 0 (S-Form).', muted: true });
  } else {
    ze.push({ text: dR === 0
      ? 'Kein Endwert: Dauerschwingung (grenzstabil). Der Endwertsatz darf nicht angewendet werden (Pole nicht alle links).'
      : 'Kein Endwert: h(t) wächst unbegrenzt (instabil). Der Endwertsatz darf nicht angewendet werden.', strong: true });
  }
  schritte.push({ titel: 'Endwert', zeilen: ze });

  const fazit = `d = ${z(d)} → Fall ${fall.nr}: ${fall.text}, ${fall.stab} · ${pole}${kenn.ue !== undefined ? ` · ü = ${z(Math.round(kenn.ue * 1e4) / 100)} %` : ''}${dR > 0 ? ` · h(∞) = ${z(K)}` : ''}`;
  return { schritte, fazit, K, T, d, fall, kenn };
}
