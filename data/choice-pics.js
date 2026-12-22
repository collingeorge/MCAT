// Picture answers (the user, 2026-12-21: "training for something textually is different than visually"): when the real
// MCAT question's answer choices are pictures (structures, graphs, gels), ours are pictures too. These are our own
// drawings, never copies of AAMC's. A card or quiz question names four of them in `choiceFigs`, in the order of its
// `choices`; the words show only after answering. Loaded just before data/structures.js (ensureStructs in js/app.js).
const CHOICE_SVG = (() => {
  const T = 17, n1 = v => +v.toFixed(1);
  const wrap = (x, y, w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${Math.ceil(w)}' height='${Math.ceil(h)}' viewBox='${n1(x)} ${n1(y)} ${Math.ceil(w)} ${Math.ceil(h)}' font-family='sans-serif' font-size='${T}'>${body}</svg>`;
  const line = (x1, y1, x2, y2, c = '#000', w = 2, more = '') => `<line x1='${n1(x1)}' y1='${n1(y1)}' x2='${n1(x2)}' y2='${n1(y2)}' stroke='${c}' stroke-width='${w}'${more}/>`;
  const text = (x, y, t, a = 'middle', c = '#000', more = '') => `<text x='${n1(x)}' y='${n1(y)}' text-anchor='${a}' fill='${c}'${more}>${t}</text>`;

  // ── Molecules: atoms at bond-length units (y down); a bond stops short of a labeled atom ──
  const width = t => [...t].reduce((s, ch) => s + (/[₀-₉⁰-⁹⁺⁻′]/.test(ch) ? 6.5 : /[il|()]/.test(ch) ? 5 : /[A-Z]/.test(ch) ? 12.5 : 9.5), 0);
  function mol() {
    const A = [], B = [];
    const m = {
      A,
      at(x, y, label = '', anchor = 'm') { A.push([x, y, label, anchor]); return A.length - 1; },
      b(i, j, order = 1, inside = null) { B.push([i, j, order, inside]); return m; },
      sub(i, x, y, label = '', order = 1, anchor) { const j = m.at(x, y, label, anchor || (label.length > 1 ? 's' : 'm')); m.b(i, j, order); return j; },
      // A ring through the given atoms; dbl lists the atom positions where a double bond to the next atom starts.
      ring(ids, dbl = []) { const c = [0, 1].map(k => ids.reduce((s, i) => s + A[i][k], 0) / ids.length); ids.forEach((i, k) => m.b(i, ids[(k + 1) % ids.length], dbl.includes(k) ? 2 : 1, c)); return m; },
      svg(s = 32) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, out = '';
        const box = (a, b, c, d) => { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d); };
        for (const [i, j, order, inside] of B) {
          const [ax, ay, al] = A[i], [bx, by, bl] = A[j], len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, gap = 11 / s;
          const p = [ax + (al ? ux * gap : 0), ay + (al ? uy * gap : 0)], q = [bx - (bl ? ux * gap : 0), by - (bl ? uy * gap : 0)];
          const draw = (off, trim) => line(...[p[0] - uy * off + ux * trim, p[1] + ux * off + uy * trim, q[0] - uy * off - ux * trim, q[1] + ux * off - uy * trim].map(v => v * s));
          if (order === 1) out += draw(0, 0);
          else if (inside) { const side = Math.sign((inside[0] - ax) * -uy + (inside[1] - ay) * ux) || 1; out += draw(0, 0) + draw(side * 5.5 / s, 0.12); }
          else out += draw(2.6 / s, 0) + draw(-2.6 / s, 0);
        }
        for (const [x, y, label, anchor] of A) {
          const X = x * s, Y = y * s; box(X - 2, Y - 2, X + 2, Y + 2);
          if (!label) continue;
          const w = width(label), left = anchor === 's' ? X - 6 : anchor === 'e' ? X + 6 - w : X - w / 2;
          out += text(anchor === 's' ? X - 6 : anchor === 'e' ? X + 6 : X, Y + 6, label, { s: 'start', e: 'end', m: 'middle' }[anchor]); box(left, Y - 10, left + w, Y + 12);
        }
        return wrap(x0 - 8, y0 - 6, x1 - x0 + 16, y1 - y0 + 12, out);
      },
    };
    return m;
  }
  const H = 0.866;
  // Six ring atoms, point up: [top, upper right, lower right, bottom, lower left, upper left].
  const HEX = [[0, -1], [H, -0.5], [H, 0.5], [0, 1], [-H, 0.5], [-H, -0.5]];
  const hex = (m, x = 0, y = 0, labels = {}) => HEX.map(([a, b], k) => m.at(x + a, y + b, labels[k] || ''));
  // The rest of an n-ring built outward on the edge p → q (turning right when `turn` is 1).
  const grow = (m, p, q, n, turn, labels = []) => { let [x, y] = m.A[q], a = Math.atan2(y - m.A[p][1], x - m.A[p][0]); const ids = []; for (let k = 0; k < n - 2; k++) { a += turn * 2 * Math.PI / n; x += Math.cos(a); y += Math.sin(a); ids.push(m.at(x, y, labels[k] || '')); } return ids; };
  // A zigzag chain. 'N|H' puts the H above or below the N. subs: [atom, label, bond order]; dbl: atoms where a C=C starts.
  function zig(labels, subs = [], dbl = [], s = 32) {
    const m = mol(), up = k => k % 2 === 1;
    const ids = labels.map((l, k) => { const [a, h] = l.split('|'), y = up(k) ? -0.5 : 0; const id = m.at(H * k, y, a, k === 0 && a.length > 1 ? 'e' : k === labels.length - 1 && a.length > 1 ? 's' : 'm'); if (h) m.at(H * k, y + (up(k) ? -0.52 : 0.52), h); return id; });
    ids.slice(1).forEach((id, k) => m.b(ids[k], id, dbl.includes(k) ? 2 : 1));
    for (const k of new Set(subs.map(x => x[0]))) { const mine = subs.filter(x => x[0] === k), d = up(k) ? -1 : 1, [x, y] = m.A[ids[k]]; mine.forEach(([, l, o = 1], i) => (mine.length === 1 ? m.sub(ids[k], x, y + d, l, o) : m.sub(ids[k], x + (i ? 0.5 : -0.5), y + d * H, l, o, i ? 's' : 'e'))); }
    return m.svg(s);
  }
  const out = {};
  const chain = (n, subs, dbl) => zig(Array(n).fill(''), subs, dbl);
  for (const [n, t] of [[6, 'hexane'], [5, 'pentane'], [4, 'butane']]) {
    const c = n === 4 ? 1 : 2;   // the carbon that carries both Cl and CH3 (C3, or C2 in butane)
    out[`ch-${t}-cl-same`] = chain(n, [[c, 'Cl'], [c, 'CH₃']]);
    out[`ch-${t}-cl-next`] = chain(n, [[1, 'Cl'], [2, 'CH₃']]);
    out[`ch-${t}-2-ene`] = chain(n, [[n === 4 ? 1 : 2, 'CH₃']], [1]);
    out[`ch-${t}-1-ene`] = chain(n, [[2, 'CH₃']], [0]);
  }
  // Glucose units (Haworth) with one phosphate on the named carbon.
  function glucose(p, cyclic) {
    const m = mol(), P = 'OPO₃²⁻', r = [[0.7, -0.75, 'O'], [1.65, 0], [0.95, 0.75], [-0.95, 0.75], [-1.65, 0], [-0.75, -0.75]].map(a => m.at(...a));
    m.ring(r); const [, c1, c2, c3, c4, c5] = r;
    m.sub(c1, 1.65, 0.95, p === 1 ? P : 'OH');
    if (cyclic) { const a = m.sub(c2, 0.95, 1.75, 'O'), b = m.sub(c3, -0.95, 1.75, 'O'), q = m.at(0, 2.2, 'P'); m.b(a, q).b(b, q); m.sub(q, -0.6, 3.05, 'O', 2); m.sub(q, 0.6, 3.05, 'O⁻'); } else { m.sub(c2, 0.95, 1.75, p === 2 ? P : 'OH'); m.sub(c3, -0.95, -0.1, p === 3 ? P : 'OH'); }
    m.sub(c4, -1.65, 0.95, p === 4 ? '²⁻O₃PO' : 'HO', 1, 'e');
    m.sub(c5, -0.75, -1.7, p === 6 ? 'CH₂OPO₃²⁻' : 'CH₂OH');
    return m.svg(cyclic ? 30 : 34);
  }
  for (const p of [1, 2, 3, 4, 6]) out['ch-glc-p' + p] = glucose(p);
  out['ch-glc-p23'] = glucose(0, true);
  // Fused bicyclic ketones: right ring from the diketone, left ring is the new one.
  function bicycle(o) {
    const m = mol(), [t, a, b, c, d, e] = hex(m), [t2, r1, r2, bot] = [[1.732, -1], [2.598, -0.5], [2.598, 0.5], [1.732, 1]].map(x => m.at(...x));
    m.ring([t, a, b, c, d, e], o.ene ? [2] : []); m.b(a, t2).b(t2, r1).b(r1, r2).b(r2, bot).b(bot, b);
    if (!o.plain) m.sub(t2, 1.732, -2, 'O', 2);
    m.sub(d, -1.732, 1, o.ol ? 'HO' : 'O', o.ol ? 1 : 2, o.ol ? 'e' : 'm');
    if (o.junction === 'ethyl') { const x = m.sub(a, 0.866, -1.5); m.sub(x, 0.1, -2, 'H₃C', 1, 'e'); } else if (o.junction !== 'H') m.sub(a, 0.866, -1.5, 'CH₃', 1, 'm');
    if (o.oh) m.sub(b, 0.866, 1.5, 'OH');
    if (o.me === 'delta') m.sub(t, 0, -2, 'CH₃', 1, 'm');
    if (o.me === 'ch2') m.sub(e, -1.732, -1, 'H₃C', 1, 'e');
    if (o.me === 'alpha') m.sub(c, 0, 2, 'CH₃');
    return m.svg(32);
  }
  Object.assign(out, {
    'ch-bic-ketol': bicycle({ oh: true }), 'ch-bic-enone': bicycle({ ene: true }), 'ch-bic-diol': bicycle({ oh: true, ol: true }), 'ch-bic-enol': bicycle({ ene: true, ol: true }),
    'ch-bic-delta': bicycle({ ene: true, me: 'delta' }), 'ch-bic-ch2': bicycle({ ene: true, me: 'ch2' }), 'ch-bic-ethyl': bicycle({ ene: true, junction: 'ethyl' }), 'ch-bic-alpha': bicycle({ ene: true, me: 'alpha' }),
    'ch-bic1-alpha': bicycle({ plain: true, ene: true, junction: 'H', me: 'alpha' }), 'ch-bic1-fusion': bicycle({ plain: true, ene: true }), 'ch-bic1-ethyl': bicycle({ plain: true, ene: true, junction: 'ethyl' }), 'ch-bic1-ch2': bicycle({ plain: true, ene: true, junction: 'H', me: 'ch2' }),
  });
  { // Estradiol: phenol ring, two six-rings, a five-ring
    const m = mol(), A = hex(m); m.ring(A, [1, 3, 5]);
    const b0 = m.at(1.732, -1), b1 = m.at(2.598, -0.5), b2 = m.at(2.598, 0.5), b3 = m.at(1.732, 1); m.b(A[1], b0).b(b0, b1).b(b1, b2).b(b2, b3).b(b3, A[2]);
    const c1 = m.at(1.732, -2), c2 = m.at(2.598, -2.5), c13 = m.at(3.464, -2), c14 = m.at(3.464, -1); m.b(b0, c1).b(c1, c2).b(c2, c13).b(c13, c14).b(c14, b1);
    const d1 = m.at(4.415, -2.309), d2 = m.at(5.003, -1.5), d3 = m.at(4.415, -0.691); m.b(c13, d1).b(d1, d2).b(d2, d3).b(d3, c14);
    m.sub(c13, 3.464, -3, 'CH₃', 1, 'm'); m.sub(d1, 4.75, -3.25, 'OH'); m.sub(A[4], -1.732, 1, 'HO', 1, 'e'); out['ch-estradiol'] = m.svg(27);
  }
  { // Retinoic acid
    const m = mol(), r = hex(m); m.ring(r, [1]); m.sub(r[0], -0.5, -H - 1); m.sub(r[0], 0.5, -H - 1); m.sub(r[2], 1.732, 1);
    let prev = r[1]; for (let k = 1; k <= 9; k++) { const x = H + H * k, y = k % 2 ? -1 : -0.5, j = m.at(x, y); m.b(prev, j, k % 2 === 0 ? 2 : 1); if (k === 3 || k === 7) m.sub(j, x, y - 1); if (k === 9) { m.sub(j, x, y - 1, 'O', 2); m.sub(j, x + H, y + 0.5, 'OH'); } prev = j; }
    out['ch-retinoic-acid'] = m.svg(22);
  }
  { // Serotonin
    const m = mol(), r = hex(m); m.ring(r, [1, 3, 5]); const c3 = m.at(1.817, -0.809), c2 = m.at(2.405, 0), n = m.at(1.817, 0.809, 'N'); m.at(1.817, 1.35, 'H');
    m.b(r[1], c3).b(c3, c2, 2, [1.5, 0]).b(c2, n).b(n, r[2]); m.sub(r[5], -1.732, -1, 'HO', 1, 'e');
    const a = m.sub(c3, 2.126, -1.76), b = m.sub(a, 3.1, -1.98); m.sub(b, 3.77, -2.72, 'NH₂'); out['ch-serotonin'] = m.svg(31);
  }
  { // Linoleic acid: 18 carbons, cis C=C at C9 and C12
    const m = mol(); let x = 0, y = 0, a = -30, turn = 1, prev = m.at(0, 0); m.sub(prev, -H, -0.5, 'HO', 1, 'e'); m.sub(prev, 0, 1, 'O', 2);
    for (let c = 2; c <= 18; c++) { x += Math.cos(a * Math.PI / 180); y += Math.sin(a * Math.PI / 180); const j = m.at(x, y); m.b(prev, j, c === 10 || c === 13 ? 2 : 1); prev = j; a += turn * 60; if (c !== 9 && c !== 12) turn = -turn; }
    out['ch-linoleic-acid'] = m.svg(19);
  }
  // Chains with a carbonyl: amides, hydroxamic acids, acetyl products, four-carbon diacids.
  const O2 = k => [k, 'O', 2];
  Object.assign(out, {
    'ch-hx-amide': zig(['R', '', 'N|H', 'R′'], [O2(1)]), 'ch-hx-onh': zig(['R', '', 'O', 'N|H', 'R′'], [O2(1)]), 'ch-hx-noh': zig(['R', '', 'N', 'R′'], [O2(1), [2, 'OH']]),
    'ch-hx-chr': zig(['R', '', '', 'N|H', 'OH'], [O2(1), [2, 'R′']]), 'ch-hx-nhor': zig(['R', '', 'N|H', 'O', 'R′'], [O2(1)]), 'ch-hx-ch2': zig(['R', '', '', 'N|H', 'OH'], [O2(1)]),
    'ch-ac-amide': zig(['R', 'N|H', '', 'CH₃'], [O2(2)]), 'ch-ac-methyl': zig(['R', 'N', 'CH₃'], [[1, 'OH']]), 'ch-ac-oacyl': zig(['R', 'N|H', 'O', '', 'CH₃'], [O2(3)]), 'ch-ac-nacyl': zig(['R', 'N', '', 'CH₃'], [[1, 'OH'], O2(2)]),
    'ch-oxaloacetate': zig(['HO', '', '', '', '', 'OH'], [O2(1), O2(3), O2(4)]), 'ch-fumarate': zig(['HO', '', '', '', '', 'OH'], [O2(1), O2(4)], [2]), 'ch-malate': zig(['HO', '', '', '', '', 'OH'], [O2(1), [2, 'OH'], O2(4)]), 'ch-succinate': zig(['HO', '', '', '', '', 'OH'], [O2(1), O2(4)]),
    'ch-keto-acid': zig(['C₆H₁₃', '', '', '', '', 'OH'], [O2(1), O2(4)]),
  });
  // Para-substituted rings lying flat: left group – ring – right group; `dot` puts a radical on a ring carbon.
  function para(left, right, dot) {
    const m = mol(), r = [[1, 0], [0.5, H], [-0.5, H], [-1, 0], [-0.5, -H], [0.5, -H]].map(p => m.at(...p)); m.ring(r, [0, 2, 4]);
    if (left) m.sub(r[3], -2, 0, left, 1, 'e'); if (typeof right === 'string') m.sub(r[0], 2, 0, right, 1, 's'); else right(m, r[0]);
    if (dot) m.at(0.72, -1.25, '•'); return m.svg(32);
  }
  for (const [k, g, rad] of [['coo', 'COO⁻', 'COO•'], ['so3', 'SO₃⁻', 'SO₃•']]) Object.assign(out, { [`ch-${k}-phenoxyl`]: para('•O', g), [`ch-${k}-ring`]: para('HO', g, true), [`ch-${k}-phenolate`]: para('⁻O', g), [`ch-${k}-acid`]: para('HO', rad) });
  for (const [k, left] of [['cl', 'Cl'], ['me', 'H₃C'], ['h', '']]) Object.assign(out, {
    [`ch-ar-${k}-ketone`]: para(left, (m, r) => { const a = m.sub(r, 2, 0); m.sub(a, 2.5, -H, 'O', 2); m.sub(a, 2.5, H, 'CH₃'); }),
    [`ch-ar-${k}-diol`]: para(left, (m, r) => { const a = m.sub(r, 2, 0), b = m.sub(a, 2.5, H); m.sub(a, 2.5, -H, 'OH'); m.sub(b, 3.5, H, 'OH'); }),
    [`ch-ar-${k}-vinyl`]: para(left, (m, r) => { const a = m.sub(r, 2, 0); m.sub(a, 2.5, H, 'CH₂', 2); }),
    [`ch-ar-${k}-aldehyde`]: para(left, (m, r) => { const a = m.sub(r, 2, 0), b = m.sub(a, 2.5, H); m.sub(b, 3.5, H, 'O', 2); m.sub(b, 2, 2 * H, 'H'); }),
    [`ch-ar-${k}-alcohol`]: para(left, (m, r) => { const a = m.sub(r, 2, 0), b = m.sub(a, 2.5, H); m.sub(b, 3.5, H, 'OH'); }),
    [`ch-ar-${k}-vinyl-ether`]: para(left, (m, r) => { const a = m.sub(r, 2, 0, 'O'), b = m.sub(a, 2.5, H); m.sub(b, 3.5, H, 'CH₂', 2); }),
  });
  { // Ring systems of cofactors
    const f = mol(), a = hex(f), n10 = f.at(1.732, -1, 'N'), c10 = f.at(2.598, -0.5), c4a = f.at(2.598, 0.5), n5 = f.at(1.732, 1, 'N'); f.ring(a, [1, 3, 5]);
    f.b(a[1], n10).b(n10, c10).b(c10, c4a).b(c4a, n5, 2, [1.732, 0]).b(n5, a[2]);
    const nA = f.at(3.464, -1, 'N'), c2 = f.at(4.33, -0.5), n3 = f.at(4.33, 0.5, 'NH', 's'), c4 = f.at(3.464, 1); f.b(c10, nA, 2, [3.464, 0]).b(nA, c2).b(c2, n3).b(n3, c4).b(c4, c4a);
    f.sub(c2, 5.196, -1, 'O', 2); f.sub(c4, 3.464, 2, 'O', 2); f.sub(n10, 1.732, -2, 'R'); f.sub(a[5], -1.732, -1, 'H₃C', 1, 'e'); f.sub(a[4], -1.732, 1, 'H₃C', 1, 'e'); out['ch-flavin'] = f.svg(28);
    const p = mol(), d = 1.45, R = [[0, -d], [0.809, -d - 0.588], [0.5, -d - 1.539], [-0.5, -d - 1.539], [-0.809, -d - 0.588]];   // one pyrrole, turned four ways
    const rings = [0, 1, 2, 3].map(q => R.map(([x, y], k) => { for (let t = 0; t < q; t++) [x, y] = [-y, x]; return p.at(x, y, k ? '' : q % 2 ? 'N' : 'NH'); }));
    const dbl = [[2], [2, 4], [1, 3], [2, 0]]; rings.forEach((r, q) => p.ring(r, q === 1 ? [2, 4] : dbl[q]));
    const meso = [0, 1, 2, 3].map(q => { let x = 1.77, y = -1.77; for (let t = 0; t < q; t++) [x, y] = [-y, x]; return p.at(x, y); });
    const link = [[true, false], [true, false], [false, true], [false, true]]; meso.forEach((c, q) => { p.b(rings[q][1], c, link[q][0] ? 2 : 1).b(c, rings[(q + 1) % 4][4], link[q][1] ? 2 : 1); }); out['ch-porphyrin'] = p.svg(25);
    const nic = mol(), r = hex(nic, 0, 0, { 3: 'N⁺' }); nic.ring(r, [0, 2, 4]); nic.sub(r[3], 0, 2, 'R'); const am = nic.sub(r[1], 1.732, -1); nic.sub(am, 1.732, -2, 'O', 2); nic.sub(am, 2.598, -0.5, 'NH₂'); out['ch-nicotinamide'] = nic.svg(32);
    const py = mol(), s = hex(py, 0, 0, { 3: 'N' }); py.ring(s, [0, 2, 4]); py.sub(s[0], 0, -2, 'CHO'); py.sub(s[1], 1.732, -1, 'OH'); py.sub(s[2], 1.732, 1, 'CH₃'); py.sub(s[5], -1.732, -1, 'HOH₂C', 1, 'e'); out['ch-pyridoxal'] = py.svg(32);
    const ad = mol(), h = hex(ad, 0, 0, { 3: 'N', 5: 'N' }), n7 = ad.at(1.817, -0.809, 'N'), c8 = ad.at(2.405, 0), n9 = ad.at(1.817, 0.809, 'N'); ad.at(1.817, 1.35, 'H'); ad.ring(h, [1, 3, 5]); ad.b(h[1], n7).b(n7, c8, 2, [1.5, 0]).b(c8, n9).b(n9, h[2]); ad.sub(h[0], 0, -2, 'NH₂'); out['ch-adenine'] = ad.svg(32);
    const uq = mol(), u = hex(uq); uq.ring(u, [1, 4]); uq.sub(u[0], 0, -2, 'O', 2); uq.sub(u[3], 0, 2, 'O', 2); uq.sub(u[1], 1.732, -1, 'R'); uq.sub(u[2], 1.732, 1, 'CH₃'); uq.sub(u[4], -1.732, 1, 'H₃CO', 1, 'e'); uq.sub(u[5], -1.732, -1, 'H₃CO', 1, 'e'); out['ch-ubiquinone'] = uq.svg(30);
    const hi = mol(), ca = hi.at(0, 0), cb = hi.at(H, -0.5), i4 = hi.at(1.732, 0), i5 = hi.at(2.32, -0.809), i1 = hi.at(3.271, -0.5, 'NH', 's'), i2 = hi.at(3.271, 0.5), i3 = hi.at(2.32, 0.809, 'N'); hi.sub(ca, -H, -0.5, '⁻OOC', 1, 'e'); hi.sub(ca, 0, 1, 'NH₃⁺'); hi.b(ca, cb).b(cb, i4).ring([i4, i5, i1, i2, i3], [0, 3]); out['ch-histidine'] = hi.svg(32);
  }
  // Lactones and their opened forms (R = the rest of the molecule).
  const PENT = [[0, -0.851], [0.809, -0.263], [0.5, 0.688], [-0.5, 0.688], [-0.809, -0.263]];
  function lactone(left, tail, hemi) { const m = mol(), r = PENT.map((p, k) => m.at(...p, k ? '' : 'O')); m.ring(r); m.sub(r[1], 1.76, -0.572, hemi ? 'OH' : 'O', hemi ? 1 : 2); m.sub(r[4], -1.76, -0.572, left, 1, 'e'); if (tail) m.sub(r[2], 1.088, 1.497, tail, 1, 's'); return m.svg(32); }
  for (const [k, g] of [['me', 'H₃C'], ['ph', 'Ph']]) Object.assign(out, {
    [`ch-lac-${k}-ring-acid`]: lactone(g, 'R–COO⁻'), [`ch-lac-${k}-start`]: lactone(g, 'R–CO₂Et'),
    [`ch-lac-${k}-open-ester`]: zig([g, '', '', '', 'COO⁻'], [[1, 'OH'], [3, 'R–CO₂Et']]), [`ch-lac-${k}-open-acid`]: zig([g, '', '', '', 'COO⁻'], [[1, 'OH'], [3, 'R–COO⁻']]),
  });
  out['ch-lactone5'] = lactone('C₆H₁₃'); out['ch-hemiacetal'] = lactone('C₆H₁₃', '', true);
  { const m = mol(), r = hex(m, 0, 0, { 0: 'O' }); m.ring(r); m.sub(r[1], 1.732, -1, 'O', 2); m.sub(r[5], -1.732, -1, 'C₅H₁₁', 1, 'e'); out['ch-lactone6'] = m.svg(32); }
  { // A diester with a carbamate, hydrolyzed to different extents
    const x = (a, b, right) => { const m = mol(), n = m.at(0, 0, 'N'); m.sub(n, -H, -0.6, a, 1, 'e'); m.sub(n, -H, 0.6, b, 1, 'e'); if (right === 'H') m.sub(n, 1, 0, 'H'); else { const c = m.sub(n, 1, 0); m.sub(c, 1.5, -H, 'O', 2); m.sub(c, 1.5, H, right); } return m.svg(34); };
    Object.assign(out, { 'ch-cbm-one': x('⁻OOC–R', 'EtO₂C–R', 'OEt'), 'ch-cbm-two': x('⁻OOC–R', '⁻OOC–R', 'OEt'), 'ch-cbm-salt': x('⁻OOC–R', '⁻OOC–R', 'O⁻'), 'ch-cbm-amine': x('⁻OOC–R', '⁻OOC–R', 'H') });
  }
  { // Functional groups on R
    const g = f => { const m = mol(), r = m.at(0, 0, 'R'); f(m, r); return m.svg(36); };
    out['ch-fg-oh'] = g((m, r) => m.sub(r, 1, 0, 'OH')); out['ch-fg-methyl'] = g((m, r) => m.sub(r, 1, 0, 'CH₃'));
    out['ch-fg-carboxylate'] = g((m, r) => { const c = m.sub(r, 1, 0); m.sub(c, 1.5, -H, 'O', 2); m.sub(c, 1.5, H, 'O⁻'); });
    out['ch-fg-phosphate'] = g((m, r) => { const o = m.sub(r, 1, 0, 'O'), p = m.sub(o, 2, 0, 'P'); m.sub(p, 2, -1, 'O', 2); m.sub(p, 3, 0, 'O⁻'); m.sub(p, 2, 1, 'O⁻'); });
  }
  // Nucleotides: base on C1′, phosphate on C5′; deoxy has H on C2′.
  function nucleotide(base, deoxy) {
    const m = mol(), [o, c1, c2, c3, c4] = [[0, -0.7, 'O'], [1.05, 0], [0.62, 0.85], [-0.62, 0.85], [-1.05, 0]].map(a => m.at(...a)); m.ring([o, c1, c2, c3, c4]);
    m.sub(c2, 0.62, 1.8, deoxy ? 'H' : 'OH'); m.sub(c3, -0.62, 1.8, 'HO', 1, 'e'); const c5 = m.sub(c4, -1.05, -1); m.sub(c5, -1.95, -1.4, '²⁻O₃PO', 1, 'e');
    const n = m.sub(c1, 1.05, -1.2, 'N');
    if (base === 'A') { const [, q4, q5, n7, c8] = [0, 18, -54, -126, 162].map((g, k) => (k ? m.at(1.05 + 0.851 * Math.cos(g * Math.PI / 180), -2.05 + 0.851 * Math.sin(g * Math.PI / 180), k === 3 ? 'N' : '') : 0)); m.ring([n, q4, q5, n7, c8], [3]); const [c6, x1, x2, x3] = grow(m, q4, q5, 6, 1, ['', 'N', '', 'N']); m.b(q4, q5, 2, [2.4, -2.6]).b(q5, c6).b(c6, x1, 2, [2.4, -2.6]).b(x1, x2).b(x2, x3, 2, [2.4, -2.6]).b(x3, q4); const [X, Y] = m.A[c6], ctr = [q4, q5, c6, x1, x2, x3].reduce((s, i) => [s[0] + m.A[i][0] / 6, s[1] + m.A[i][1] / 6], [0, 0]); m.sub(c6, 2 * X - ctr[0], 2 * Y - ctr[1], 'NH₂'); return m.svg(25); }
    const cy = -2.2, at = (k, l, a) => m.at(1.05 + HEX[k][0], cy + HEX[k][1], l, a), C = base === 'C';
    const k2 = at(2), k1 = C ? at(1, 'N') : at(1, 'NH', 's'), k0 = at(0), k5 = at(5), k4 = at(4); m.ring([n, k2, k1, k0, k5, k4], C ? [2, 4] : [4]);
    m.sub(k2, 1.05 + 1.732, cy + 1, 'O', 2); if (C) m.sub(k0, 1.05, cy - 2, 'NH₂'); else m.sub(k0, 1.05, cy - 2, 'O', 2); if (base === 'T') m.sub(k5, 1.05 - 1.732, cy - 1, 'H₃C', 1, 'e');
    return m.svg(25);
  }
  Object.assign(out, { 'ch-nt-cmp': nucleotide('C'), 'ch-nt-dtmp': nucleotide('T', true), 'ch-nt-amp': nucleotide('A'), 'ch-nt-ump': nucleotide('U') });

  // Whole sugars (Haworth), several to a molecule. `gal` turns the C4 –OH up; `oh` is the group on C1; `c4` leaves C4 open.
  function hexose(m, cx, cy, o = {}) {
    const at = (x, y, l = '', a = 'm') => m.at(cx + x, cy + y, l, a), r = [[0.7, -0.75, 'O'], [1.65, 0], [0.95, 0.75], [-0.95, 0.75], [-1.65, 0], [-0.75, -0.75]].map(a => at(...a));
    m.ring(r); const sub = (i, x, y, l, a) => { const j = at(x, y, l, a); m.b(r[i], j); return j; };
    if (o.oh) sub(1, 1.65, 0.95, o.oh, 's');
    sub(2, 0.95, 1.75, 'OH', 's'); sub(3, -0.95, -0.1, 'OH', 's');
    if (!o.c4) sub(4, -1.65, o.gal ? -0.95 : 0.95, 'HO', 'e');
    return { c1: r[1], c4: r[4], c5: r[5], c6: o.c6 === 0 ? null : sub(5, -0.75, -1.7, o.c6 ? '' : 'CH₂OH', o.c6 ? 'm' : 's') };
  }
  // Two sugars joined C1 to C4 (O level: β; O below: α).
  function disaccharide(name, y, a, end = 'OH') {
    const m = mol(), p = hexose(m, 0, 0, a), q = hexose(m, 4.5, 0, { c4: true, oh: end }), o = m.at(2.25, y, 'O'); m.b(p.c1, o).b(o, q.c4); m.at(2.25, 2.75, name); return m.svg(26);
  }
  Object.assign(out, { 'ch-di-cellobiose': disaccharide('Cellobiose', 0, {}), 'ch-di-lactose': disaccharide('Lactose', 0, { gal: true }), 'ch-di-maltose': disaccharide('Maltose', 0.9, {}), 'ch-di-methyl': disaccharide('Methyl maltoside', 0.9, {}, 'OCH₃') });
  { // Isomaltose (C1 to C6) and sucrose (C1 of glucose to C2 of fructose: both anomeric carbons)
    const m = mol(), p = hexose(m, 0, 0), q = hexose(m, 4.3, 2.1, { c6: true, oh: 'OH' }), o = m.at(2.4, 0.6, 'O'); m.b(p.c1, o).b(o, q.c6); m.at(-0.4, 3.2, 'Isomaltose'); out['ch-di-isomaltose'] = m.svg(26);
    const n = mol(), g = hexose(n, 0, 0), [f0, f2, f3, f4, f5] = [[4, -0.7, 'O'], [2.95, 0], [3.38, 0.85], [4.62, 0.85], [5.05, 0]].map(a => n.at(...a)); n.ring([f0, f2, f3, f4, f5]);
    const b = n.at(2.3, 0.9, 'O'); n.b(g.c1, b).b(b, f2); n.sub(f2, 2.95, -1.5, 'CH₂OH'); n.sub(f3, 3.38, 1.8, 'OH'); n.sub(f4, 4.62, 0.08, 'HO', 1, 'e'); n.sub(f5, 5.05, 1, 'CH₂OH'); n.at(2.25, 2.75, 'Sucrose'); out['ch-di-sucrose'] = n.svg(26);
  }
  { // Two glucose units, a CN and a three-carbon piece, joined four ways
    const two = end => { const m = mol(), p = hexose(m, 0, 0), q = hexose(m, 4, 2.3, { c6: true }), o = m.at(2.45, 0.1, 'O'); m.b(p.c1, o).b(o, q.c6); const o2 = m.sub(q.c1, 6.2, 1.5, 'O'), c = m.sub(o2, 6.9, 0.9); m.sub(c, 6.9, -0.1, 'CH₃'); end(m, c, q); return m.svg(22); };
    out['ch-cg-linustatin'] = two((m, c) => { m.sub(c, 7.9, 0.9, 'C≡N'); m.sub(c, 7.4, 1.8, 'CH₃'); });
    out['ch-cg-isopropyl'] = two((m, c, q) => { m.sub(c, 7.9, 0.9, 'CH₃'); m.sub(q.c1, 6.35, 3.05, 'C≡N'); });
    const m = mol(), p = hexose(m, 0, 0), q = hexose(m, 4.3, 3.2, { c6: 0, oh: 'OH' }), c = m.at(3.1, 1.4), o = m.at(2.4, 0.6, 'O'); m.sub(p.c1, 1.75, -1, 'C≡N'); m.b(p.c1, o).b(o, c).b(c, q.c5); m.sub(c, 3.3, 0.3, 'CH₃'); m.sub(c, 4.15, 1.3, 'CH₃'); out['ch-cg-one'] = m.svg(22);
    const n = mol(), a = hexose(n, 0, 0), b = hexose(n, 6.2, 0, { c4: true, oh: 'OH' }), k = n.at(3.1, 0.6), h = n.at(3.1, 1.7); n.b(a.c1, k).b(k, b.c4).b(k, h); n.sub(k, 3.1, -0.5, 'CH₃', 1, 'm'); n.sub(h, 2.3, 2.5, 'HO', 1, 'e'); n.sub(h, 3.9, 2.5, 'C≡N'); out['ch-cg-carbon'] = n.svg(22);
  }

  // ── Graphs ──
  const BLUE = '#1d4ed8', AX = '#334155';
  const axes = (x, y, w, h, xl, yl) => line(x, y, x, y + h, AX) + line(x, y + h, x + w, y + h, AX) + text(x + w / 2, y + h + 22, xl) + text(0, 0, yl, 'middle', '#000', ` transform='translate(${x - 9} ${y + h / 2}) rotate(-90)'`);
  const curve = (pts, c, w = 3, more = '') => `<path d='M${pts.map(p => p.map(n1).join(' ')).join('L')}' fill='none' stroke='${c}' stroke-width='${w}'${more}/>`;
  const plot = (f, N, x, y, w, h, c) => curve([...Array(N + 1)].map((_, k) => [x + w * k / N, y + h - h * f(k / N)]), c);
  // Speed after braking
  const speed = f => wrap(0, 0, 220, 160, axes(32, 12, 178, 118, 'Time', 'Speed') + plot(f, 40, 32, 26, 178, 104, BLUE));
  Object.assign(out, { 'ch-v-line': speed(t => 1 - t), 'ch-v-steepen': speed(t => Math.sqrt(1 - t * t)), 'ch-v-flat': speed(() => 1), 'ch-v-rise': speed(t => 0.15 + 0.85 * t), 'ch-v-decay': speed(t => Math.exp(-3.6 * t)) });
  // Resistance versus temperature
  const rt = f => wrap(0, 0, 220, 160, axes(32, 12, 178, 118, 'T', 'R') + curve([...Array(31)].map((_, k) => [56 + 138 * k / 30, 126 - 104 * f(k / 30)]), BLUE));
  Object.assign(out, { 'ch-rt-line': rt(t => 0.3 + 0.6 * t), 'ch-rt-flat': rt(() => 0.6), 'ch-rt-curve': rt(t => 0.15 + 0.8 * t ** 2.4), 'ch-rt-fall': rt(t => 0.95 - 0.8 * t ** 2.4) });
  // Enzyme activity versus substrate concentration: [name, Vmax, KM, color]; names sit at the curve ends.
  function rates(sets, top) {
    let b = axes(32, 10, 128, 130, '[Substrate]', 'Activity');
    const ends = sets.map(([name, v, k, c]) => ({ name, c, y: 140 - 130 * v / top * (60 / (60 + k)) })).sort((p, q) => p.y - q.y); ends.forEach((e, i) => { e.t = Math.max(e.y, i ? ends[i - 1].t + 18 : 0); });
    for (const [, v, k, c] of sets) b += plot(t => v / top * (60 * t / (60 * t + k)), 60, 32, 10, 128, 130, c);
    for (const e of ends) b += text(165, e.t + 6, e.name, 'start', e.c); return wrap(0, 0, 268, 170, b);
  }
  const gpa = (amp, adp, none, theo) => rates([['AMP', amp[0], amp[1], '#1d4ed8'], ['ADP', adp[0], adp[1], '#b45309'], ['no ligand', none[0], none[1], '#111827'], ['theophylline', theo[0], theo[1], '#be123c']], 540);
  Object.assign(out, { 'ch-gp-adp-amp': gpa([320, 1.4], [510, 1.8], [230, 5.2], [160, 12.6]), 'ch-gp-amp-adp': gpa([510, 1.8], [320, 1.4], [230, 5.2], [160, 12.6]), 'ch-gp-none-first': gpa([230, 5.2], [320, 1.4], [510, 1.8], [160, 12.6]), 'ch-gp-theo-first': gpa([160, 12.6], [230, 5.2], [320, 1.4], [510, 1.8]) });
  const xy = (x, y, none = [200, 5]) => rates([['X', x[0], x[1], '#1d4ed8'], ['no ligand', none[0], none[1], '#111827'], ['Y', y[0], y[1], '#be123c']], 480);
  Object.assign(out, { 'ch-xy-swapped': xy([150, 12], [450, 2]), 'ch-xy-right': xy([450, 2], [150, 12]), 'ch-xy-same-top': xy([402, 0.8], [452, 9], [414, 3]), 'ch-xy-slow-x': xy([480, 13], [150, 0.8]) });
  // Gels: bands are [distance down the gel, darkness in each of 5 lanes]; `move` shifts the band lane by lane.
  function gel(bands) {
    let b = `<rect x='58' y='26' width='206' height='124' fill='#f1f5f9' stroke='${AX}' stroke-width='2'/>` + text(165, 18, 'Time →') + text(52, 46, 'large', 'end') + text(52, 144, 'small', 'end');
    for (const [y, dark, move = 0] of bands) dark.forEach((d, k) => { if (d) b += `<rect x='${66 + k * 39}' y='${y + move * k}' width='32' height='9' rx='2' fill='#0f172a' fill-opacity='${d}'/>`; });
    return wrap(0, 0, 268, 156, b);
  }
  const same = [1, 1, 1, 1, 1], fade = [1, 0.75, 0.5, 0.25, 0.08], rise = [0, 0.25, 0.5, 0.75, 1], low = 0.9;
  Object.assign(out, {
    'ch-gel-shift-up': gel([[92, same, -13]]), 'ch-gel-shift-down': gel([[50, same, 13]]), 'ch-gel-no-change': gel([[64, same]]),
    'ch-gel-large-same': gel([[84, same], [56, rise], [38, rise]]), 'ch-gel-small-same': gel([[56, same], [96, rise], [122, rise]]),
    'ch-gel-small-fade': gel([[56, fade], [96, rise], [122, rise]]), 'ch-gel-large-fade': gel([[84, fade], [56, rise], [38, rise]]),
    'ch-gel-reverse': gel([[56, [0.2, 0.4, 0.6, 0.8, 1]], [96, [low, 0.65, 0.4, 0.2, 0]], [122, [low, 0.65, 0.4, 0.2, 0]]]),
  });
  // Electric field lines across a membrane
  const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = k => [x2 - 11 * Math.cos(a + k), y2 - 11 * Math.sin(a + k)]; return line(x1, y1, x2, y2, BLUE, 3) + curve([h(0.5), [x2, y2], h(-0.5)], BLUE); };
  const field = body => wrap(0, 0, 250, 160, `<rect x='4' y='66' width='242' height='26' fill='#fde68a' stroke='#92400e' stroke-width='2'/>` + text(8, 34, 'Outside', 'start') + text(8, 134, 'Inside', 'start') + body);
  const xs = [100, 140, 180, 220], arc = x => curve([...Array(21)].map((_, k) => { const t = Math.PI * k / 20; return [x + 24 * (1 - Math.cos(t)), 116 - 88 * Math.sin(t)]; }), BLUE) + arrow(x + 47.8, 108, x + 48, 118);
  Object.assign(out, { 'ch-field-out': field(xs.map(x => arrow(x, 122, x, 32)).join('')), 'ch-field-in': field(xs.map(x => arrow(x, 32, x, 122)).join('')), 'ch-field-parallel': field([26, 50, 110, 132].map(y => arrow(90, y, 236, y)).join('')), 'ch-field-curved': field(arc(100) + arc(180)) });
  // “pa” reports across 10 sounds
  const pa = v => wrap(0, 0, 250, 170, axes(52, 12, 188, 122, 'Sound 1 to 10', '') + text(46, 24, '100%', 'end') + text(46, 80, '“pa”', 'end') + text(46, 136, '0%', 'end') + curve(v.map((p, k) => [62 + k * 19, 132 - 1.14 * p]), BLUE) + v.map((p, k) => `<circle cx='${62 + k * 19}' cy='${n1(132 - 1.14 * p)}' r='4.5' fill='${BLUE}'/>`).join(''));
  Object.assign(out, { 'ch-pa-jump5': pa([1, 1, 2, 2, 3, 97, 98, 98, 99, 99]), 'ch-pa-jump7': pa([1, 1, 2, 2, 2, 3, 3, 97, 98, 99]), 'ch-pa-slope': pa([4, 14, 25, 35, 45, 55, 65, 76, 86, 96]), 'ch-pa-jump3': pa([1, 2, 3, 97, 98, 98, 98, 99, 99, 99]) });
  // Names called real: real, old fictitious, new fictitious
  const names = v => wrap(0, 0, 268, 180, line(34, 10, 34, 134, AX) + line(34, 134, 264, 134, AX) + text(0, 0, '% called real', 'middle', '#000', ` transform='translate(22 72) rotate(-90)'`) + v.map((p, k) => `<rect x='${48 + k * 76}' y='${n1(134 - 1.2 * p)}' width='46' height='${n1(1.2 * p)}' fill='${['#64748b', '#1d4ed8', '#b45309'][k]}'/>`).join('') + text(71, 154, 'Real') + ['Old', 'New'].map((t, k) => text(147 + k * 76, 154, t) + text(147 + k * 76, 173, 'fictitious')).join(''));
  Object.assign(out, { 'ch-src-old': names([75, 60, 20]), 'ch-src-new': names([75, 20, 60]), 'ch-src-equal': names([50, 50, 50]), 'ch-src-real': names([92, 8, 8]) });
  // Bar patterns shown to infants
  const tile = body => wrap(0, 0, 124, 124, `<rect x='2' y='2' width='120' height='120' fill='#e2e8f0'/>${body}<rect x='2' y='2' width='120' height='120' fill='none' stroke='${AX}' stroke-width='3'/>`), bar = (x, y, w, h) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='#1e293b'/>`;
  Object.assign(out, { 'ch-bars-vertical': tile([14, 44, 74, 104].map(x => bar(x - 2, 2, 14, 120)).join('')), 'ch-bars-horizontal': tile([12, 42, 72, 102].map(y => bar(2, y, 120, 14)).join('')), 'ch-bars-diagonal': tile([[2, 42, 42, 2], [2, 82, 82, 2], [2, 122, 122, 2], [42, 122, 122, 42], [82, 122, 122, 82]].map(p => line(...p, '#1e293b', 13)).join('')), 'ch-bars-cross': tile(bar(50, 2, 24, 120) + bar(2, 50, 120, 24)) });
  return out;
})();
