/* ECG Lab — motor vetorial: geração de sinais (P, QRS, T, ST) projetados nas 12 derivações.
   Variáveis de nível superior (const/function) são globais e usadas por content.js e app.js. */
/* ================= utilidades ================= */
/* Sorteio com semente (mulberry32): o mesmo código de traçado gera sempre o mesmo traçado.
   seedRNG(semente) é chamado no início de cada make(); rnd() substitui Math.random no motor. */
let RNG_S = 1;
const seedRNG = s => {
  RNG_S = s >>> 0 || 1;
};
const rnd = () => {
  RNG_S = (RNG_S + 0x6d2b79f5) >>> 0;
  let t = RNG_S;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/* semente nova para cada questão (esta usa o sorteio do navegador, não o com semente) */
const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0] & 0x7fffffff || 1;
const D = 60,
  FS = 250,
  NS = D * FS;
const R = (a, b) => a + rnd() * (b - a),
  RI = (a, b) => Math.floor(a + rnd() * (b - a + 1)),
  pick = a => a[Math.floor(rnd() * a.length)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  sm = x => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x)),
  ms = x => Math.round(x * 1000) + ' ms';
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const N = (x, y, z) => {
  const m = Math.hypot(x, y, z) || 1;
  return [x / m, y / m, z / m];
};
const ang = (d, z = 0) => {
  const r = (d * Math.PI) / 180;
  return N(Math.cos(r), Math.sin(r), z);
};
const neg = d => [-d[0], -d[1], -d[2]],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  vadd = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]],
  nrm = a => Math.hypot(a[0], a[1], a[2]);
/* derivações: x = esquerda do paciente, y = inferior, z = anterior */
const LD = {
  I: [1, 0, 0],
  II: [0.5, 0.866, 0],
  III: [-0.5, 0.866, 0],
  aVR: [-0.75, -0.433, 0],
  aVL: [0.75, -0.433, 0],
  aVF: [0, 0.866, 0]
};
[
  ['V1', -0.45, 0.1, 0.89],
  ['V2', -0.1, 0.15, 0.98],
  ['V3', 0.35, 0.2, 0.9],
  ['V4', 0.65, 0.25, 0.7],
  ['V5', 0.88, 0.2, 0.42],
  ['V6', 0.97, 0.15, 0.1]
].forEach(([k, x, y, z]) => (LD[k] = N(x, y, z).map(a => a * 1.35)));
const L12 = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'],
  LN = L => ({ I: 'DI', II: 'DII', III: 'DIII' })[L] || L;

/* ================= motor vetorial ================= */
function setP(v, pA, type) {
  v.pA = pA;
  v.pc =
    type === 'sae'
      ? [
          [pA * 0.7, -0.03, 0.022, N(0.2, 0.85, 0.45)],
          [pA * 0.95, 0.03, 0.024, N(0.75, 0.45, -0.75)]
        ]
      : type === 'sad'
        ? [
            [pA * 1.9, -0.01, 0.02, N(0.15, 0.9, 0.45)],
            [pA * 0.4, 0.018, 0.02, N(0.75, 0.45, -0.5)]
          ]
        : [
            [pA * 0.75, -0.018, 0.02, N(0.2, 0.85, 0.45)],
            [pA * 0.6, 0.018, 0.02, N(0.75, 0.45, -0.5)]
          ];
}
function baseV(o, nf) {
  const v = {
    amp: o('amp', R(0.8, 1.2)),
    tA: o('tA', R(0.22, 0.36)),
    W: o('W', R(0.08, 0.1)),
    pr: o('pr', R(0.13, 0.19)),
    qtc: o('qtc', R(0.38, 0.44)),
    ax: o('ax', R(-10, 80)),
    noise: o('noise', R(0.006, 0.014) * nf),
    wander: R(0.01, 0.04) * nf,
    mlead: 'II',
    kind: 'n',
    stv: (s => (s ? { a: s, dir: N(0.55, 0.75, 0.35) } : null))(o('st', null)),
    u: null,
    pseg: null,
    loc: null,
    pm: null
  };
  setP(v, R(0.12, 0.19));
  return v;
}
function prof(v) {
  const a = v.amp,
    ax = v.ax,
    W = v.W,
    k = W / 0.09,
    K = v.kind,
    sep = N(-0.6, 0.25, 0.75),
    Tn = { ta: v.tA, td: ang(clamp(ax, -10, 75) * 0.6 + 15, 0.35) };
  let m;
  if (K === 'lafb')
    m = {
      qrs: [
        [0.3 * a, 0.016 * k, 0.009 * k, ang(115, 0.3)],
        [1.35 * a, 0.046 * k, 0.013 * k, ang(ax, -0.3)],
        [0.3 * a, 0.076 * k, 0.011 * k, N(-0.3, -0.6, -0.6)]
      ],
      ta: v.tA,
      td: ang(40, 0.35)
    };
  else if (K === 'lpfb')
    m = {
      qrs: [
        [0.3 * a, 0.016 * k, 0.009 * k, ang(-35, 0.3)],
        [1.3 * a, 0.046 * k, 0.013 * k, ang(ax, -0.3)],
        [0.3 * a, 0.076 * k, 0.011 * k, N(-0.6, -0.4, -0.6)]
      ],
      ta: v.tA,
      td: ang(50, 0.35)
    };
  else if (K === 'rbbb') {
    const kk = W / 0.13;
    m = {
      qrs: [
        [0.26 * a, 0.015, 0.008, v.lafb ? ang(115, 0.3) : sep],
        [1.2 * a, 0.044, 0.012, ang(ax, -0.35)],
        [0.75 * a, 0.1 * kk, 0.022 * kk, N(-0.75, 0.05, 0.66)]
      ],
      ta: 0.22,
      td: N(0.6, 0.5, -0.6)
    };
  } else if (K === 'lbbb') {
    const kk = W / 0.15,
      dm = ang(ax, -0.75);
    m = {
      qrs: [
        [0.25 * a, 0.02, 0.012, N(0.75, 0.25, -0.3)],
        [1.1 * a, 0.06 * kk, 0.022 * kk, dm],
        [0.95 * a, 0.112 * kk, 0.022 * kk, ang(ax - 10, -0.85)]
      ],
      ta: 0.35,
      td: neg(dm),
      st: { a: 0.12, dir: neg(dm) }
    };
  } else if (K === 'lvh') {
    const dm = ang(ax, -0.65);
    m = {
      qrs: [
        [0.25 * a, 0.015, 0.008, sep],
        [2.4 * a, 0.045, 0.013, dm],
        [0.35 * a, 0.075, 0.011, N(-0.35, -0.55, -0.75)]
      ],
      ...(v.strain ? { ta: 0.22, td: neg(dm), st: { a: 0.09, dir: neg(dm) } } : Tn)
    };
  } else if (K === 'rvh')
    m = {
      qrs: [
        [0.15 * a, 0.015, 0.008, sep],
        [1.2 * a, 0.045, 0.013, ang(ax, 0.6)],
        [0.35 * a, 0.075, 0.011, N(0.3, -0.5, -0.7)]
      ],
      ta: 0.2,
      td: N(0.5, 0.6, -0.6)
    };
  else if (K === 'wpw')
    m = {
      qrs: [
        [0.4 * a, 0.035, 0.022, v.dD],
        [1.2 * a, 0.08, 0.012, ang(ax, -0.35)],
        [0.35 * a, 0.105, 0.011, N(-0.35, -0.55, -0.75)]
      ],
      ta: 0.15,
      td: neg(v.dD)
    };
  else if (K === 'tep')
    m = {
      qrs: [
        [0.25 * a, 0.015, 0.008, N(0.35, -0.85, 0.3)],
        [1.2 * a, 0.042, 0.012, ang(ax, -0.2)],
        [0.6 * a, 0.08, 0.014, N(-0.85, -0.1, 0.5)]
      ],
      ta: 0.25,
      td: N(0.6, -0.35, -0.6)
    };
  else
    m = {
      qrs: [
        [0.26 * a, 0.015 * k, 0.008 * k, sep],
        [1.3 * a, 0.042 * k, 0.012 * k, ang(ax, -0.35)],
        [0.42 * a, 0.07 * k, 0.011 * k, N(-0.35, -0.55, -0.75)]
      ],
      ...Tn
    };
  m.W = W;
  return m;
}
function pv(v, dV, W) {
  const a = v.amp,
    kk = W / 0.16;
  return {
    qrs: [
      [1.4 * a, 0.06 * kk, 0.03 * kk, dV],
      [-0.6 * a, 0.135 * kk, 0.028 * kk, dV]
    ],
    W,
    ta: 0.4,
    td: neg(dV),
    sl: 0.08,
    sr: 0.06,
    st: null,
    vent: 1
  };
}
function randDV() {
  let d;
  do d = N(R(-1, 1), R(-1, 1), R(-1, 1));
  while (Math.abs(dot(d, LD.II)) < 0.5);
  return d;
}
const Pv = (t, v, c) => ({ k: 'P', t, c: c || v.pc }),
  C = (t0, t1, f) => ({ k: 'C', t0, t1, f }),
  K = (t, a, dir) => ({ k: 'K', t, a, dir });
function B(t, rr, v, m) {
  const pm = v.pm || (v.pm = prof(v)),
    M = m ? { ...pm, ...m } : pm;
  return {
    k: 'B',
    t,
    q: M.qrs,
    W: M.W,
    ta: M.ta,
    td: M.td,
    sl: M.sl || 0.065,
    sr: M.sr || 0.042,
    st: M.st === null ? null : M.st || v.stv,
    u: M.u || v.u,
    qt: M.qt || clamp(v.qtc * Math.sqrt(rr), 0.22, 0.68),
    pseg: M.nop || !v.pseg ? null : { ...v.pseg, pr: v.pr },
    loc: M.loc || v.loc,
    g: M.g || 1,
    vent: M.vent || 0
  };
}
function seq(hrf, jit = 0.025) {
  const ts = [];
  let t = R(0.2, 0.9);
  while (t < D + 0.5) {
    ts.push(t);
    t += (60 / hrf(t)) * (1 + R(-jit, jit));
  }
  return ts;
}
const rrOf = (ts, i) => (i ? ts[i] - ts[i - 1] : ts[1] - ts[0]),
  hrOf = ts => (60 * (ts.length - 1)) / (ts[ts.length - 1] - ts[0]);
function sinusEv(v, ts, m) {
  const ev = [];
  ts.forEach((t, i) =>
    ev.push(Pv(t - v.pr + 0.05, v), B(t, rrOf(ts, i), v, typeof m === 'function' ? m(i) : m))
  );
  return ev;
}
function sinusSimple(v, hr, m) {
  const ts = seq(() => hr);
  return { ev: sinusEv(v, ts, m), hr: hrOf(ts) };
}
const gs = (x, s) => Math.exp((-x * x) / (2 * s * s));
function synth(ev, v) {
  const X = new Float32Array(NS),
    Y = new Float32Array(NS),
    Z = new Float32Array(NS),
    loc = {};
  const rng = (a, b) => [Math.max(0, Math.floor(a * FS)), Math.min(NS - 1, Math.floor(b * FS))];
  const add = (i, g, d) => {
    X[i] += g * d[0];
    Y[i] += g * d[1];
    Z[i] += g * d[2];
  };
  for (const e of ev) {
    if (e.k === 'P') {
      const [a, b] = rng(e.t - 0.1, e.t + 0.1);
      for (let i = a; i <= b; i++) {
        const x = i / FS - e.t;
        for (const c of e.c) add(i, c[0] * gs(x - c[1], c[2]), c[3]);
      }
    } else if (e.k === 'B') {
      const tm = e.qt - 2.2 * e.sr,
        [a, b] = rng(e.t - (e.pseg ? e.pseg.pr : 0.06), e.t + e.qt + 0.32);
      for (let i = a; i <= b; i++) {
        const x = i / FS - e.t;
        for (const c of e.q) add(i, e.g * c[0] * gs(x - c[1], c[2]), c[3]);
        const dt = x - tm;
        add(i, e.ta * gs(dt, dt < 0 ? e.sl : e.sr), e.td);
        const stw = sm((x - e.W) / 0.03) * (1 - sm((x - tm + 0.02) / 0.08));
        if (e.st) add(i, e.st.a * stw, e.st.dir);
        if (e.u) add(i, e.u.a * gs(x - tm - 0.14, 0.035), e.u.dir);
        if (e.pseg) {
          const s0 = -e.pseg.pr + 0.1;
          add(i, e.pseg.a * sm((x - s0) / 0.02) * (1 - sm((x + 0.012) / 0.012)), e.pseg.dir);
        }
        if (e.loc)
          for (const L in e.loc) {
            const o = e.loc[L],
              A = loc[L] || (loc[L] = new Float32Array(NS));
            let s = 0;
            if (o.q) for (const c of o.q) s += c[0] * gs(x - c[1], c[2]);
            if (o.st) s += o.st * stw;
            if (o.ta) s += o.ta * gs(dt, dt < 0 ? e.sl : e.sr);
            A[i] += s;
          }
      }
    } else if (e.k === 'C') {
      const [a, b] = rng(e.t0, e.t1);
      for (let i = a; i <= b; i++) {
        const r = e.f(i / FS);
        X[i] += r[0];
        Y[i] += r[1];
        Z[i] += r[2];
      }
    }
  }
  const clean = {},
    noisy = {},
    tmp = new Float32Array(NS);
  for (const L of L12) {
    /* v.mirror: dextrocardia (espelha todas as derivações no eixo x);
       v.mirrorLimb: troca dos eletrodos dos braços (espelha só as periféricas: DI → −DI, DII ↔ DIII, aVR ↔ aVL) */
    const d0 = LD[L],
      mir = v.mirror || (v.mirrorLimb && L[0] !== 'V'),
      d = mir ? [-d0[0], d0[1], d0[2]] : d0,
      la = loc[L],
      c = new Float32Array(NS),
      y = new Float32Array(NS);
    for (let i = 0; i < NS; i++) tmp[i] = X[i] * d[0] + Y[i] * d[1] + Z[i] * d[2] + (la ? la[i] : 0);
    for (let i = 0; i < NS; i++)
      c[i] = (tmp[Math.max(0, i - 1)] + 2 * tmp[i] + tmp[Math.min(NS - 1, i + 1)]) / 4;
    const p1 = R(0, 6.28),
      p2 = R(0, 6.28),
      wf = R(0.5, 1.3);
    for (let i = 0; i < NS; i++) {
      const t = i / FS,
        g = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
      y[i] =
        c[i] +
        v.noise * g +
        v.wander * wf * (Math.sin(6.2832 * 0.22 * t + p1) + 0.6 * Math.sin(6.2832 * 0.07 * t + p2));
    }
    for (const e of ev)
      if (e.k === 'K') {
        const i = Math.round(e.t * FS),
          s = e.a * dot(e.dir, d);
        if (i >= 0 && i < NS - 1) {
          c[i] += s;
          y[i] += s;
          c[i + 1] += s * 0.35;
          y[i + 1] += s * 0.35;
        }
      }
    clean[L] = c;
    noisy[L] = y;
  }
  return { clean, noisy };
}
function meas(a, t0, t1) {
  let mx = -9,
    mn = 9;
  for (let i = Math.max(0, Math.floor(t0 * FS)); i <= Math.min(NS - 1, Math.floor(t1 * FS)); i++) {
    if (a[i] > mx) mx = a[i];
    if (a[i] < mn) mn = a[i];
  }
  return { mx, mn };
}
const mmTxt = x => (x * 10).toFixed(0) + ' mm';

/* ================= geradores ================= */
const WALL = {
  inf: {
    d: N(-0.3, 0.95, 0.05),
    ml: ['II', 'III', 'aVF'],
    n: 'inferior',
    notes: ['Supra de ST em DII, DIII e aVF (DIII > DII)', 'Infra recíproco em DI e aVL']
  },
  ant: {
    d: N(0.15, -0.05, 0.99),
    ml: ['V2', 'V3', 'V4'],
    n: 'anterior',
    notes: ['Supra de ST de V1–V2 a V4', 'Sem supra relevante nas inferiores']
  },
  lat: {
    d: N(0.8, -0.6, 0.05),
    ml: ['I', 'aVL'],
    n: 'lateral alta',
    notes: ['Supra de ST em DI e aVL', 'Infra recíproco em DIII e aVF']
  },
  antlat: {
    d: N(0.6, -0.25, 0.75),
    ml: ['V4', 'V5', 'I'],
    n: 'anterior extensa',
    notes: ['Supra de ST de V1 a V6, DI e aVL', 'Infra recíproco nas inferiores']
  },
  post: {
    d: N(0.05, 0.1, -1),
    ml: ['V2', 'V3'],
    n: 'posterior',
    notes: [
      'Infra horizontal de ST em V1–V3, com R ampla e T positiva',
      'Imagem em espelho: confirmar com V7–V9'
    ]
  }
};
function stemi(v, o, w) {
  const W = WALL[w];
  v.mlead = pick(W.ml);
  v.stv = { a: o('st', w === 'post' ? R(0.15, 0.3) : R(0.2, 0.42)), dir: W.d };
  const pm = prof(v);
  const tv = vadd(vadd([0, 0, 0], pm.td, pm.ta), w === 'post' ? N(0, 0, 1) : W.d, w === 'post' ? 0.25 : 0.45);
  pm.ta = nrm(tv);
  pm.td = N(...tv);
  pm.sl = 0.075;
  pm.sr = 0.05;
  const qw = w !== 'post' && rnd() < 0.4;
  if (qw)
    pm.qrs = [
      [0.5 * v.amp, 0.022, 0.012, neg(W.d)],
      ...pm.qrs.map(c => [c[0] * 0.8, c[1] + 0.006, c[2], c[3]])
    ];
  if (w === 'post') pm.qrs = [[0.6 * v.amp, 0.032, 0.014, N(0, 0, 1)], ...pm.qrs];
  v.pm = pm;
  const r = sinusSimple(v, o('hr', R(60, 100)));
  return {
    ...r,
    variant: 'Parede ' + W.n,
    notes: [
      ...W.notes,
      qw
        ? 'Onda Q patológica já presente'
        : w === 'post'
          ? 'R ampla em V1–V2 (equivale à Q posterior)'
          : 'Ainda sem Q patológica (fase precoce)'
    ]
  };
}
const GEN = {
  sinus: (v, o) => sinusSimple(v, o('hr', R(60, 98))),
  bra: (v, o) => sinusSimple(v, o('hr', R(36, 54))),
  tac: (v, o) => {
    v.pr = o('pr', R(0.12, 0.16));
    return sinusSimple(v, o('hr', R(105, 160)));
  },
  arr: (v, o) => {
    const b = o('hr', R(58, 82)),
      per = R(3.5, 6),
      ts = seq(t => b * (1 + 0.22 * Math.sin((6.2832 * t) / per)), 0.01);
    let mn = 9,
      mx = 0;
    for (let i = 1; i < ts.length; i++) {
      const r = ts[i] - ts[i - 1];
      mn = Math.min(mn, r);
      mx = Math.max(mx, r);
    }
    return {
      ev: sinusEv(v, ts),
      hr: hrOf(ts),
      notes: [
        `RR varia de ${ms(mn)} a ${ms(mx)}, de forma cíclica (≈ ${per.toFixed(1)} s)`,
        'Mesma P antes de cada QRS'
      ]
    };
  },
  fa: (v, o) => {
    const hr = o('hr', R(70, 150)),
      A = R(0.025, 0.075),
      ts = [];
    let t = R(0.2, 0.6);
    while (t < D + 0.5) {
      ts.push(t);
      t += (60 / hr) * R(0.55, 1.45);
    }
    const f = [R(5, 7), R(6, 9), R(4, 6)],
      ph = [R(0, 6), R(0, 6), R(0, 6)],
      d = N(0.1, 0.6, 0.8),
      ev = ts.map((t, i) => B(t, rrOf(ts, i), v));
    ev.push(
      C(0, D, t => {
        const s =
          A *
          (Math.sin(6.2832 * f[0] * t + ph[0]) +
            0.7 * Math.sin(6.2832 * f[1] * t + ph[1]) +
            0.5 * Math.sin(6.2832 * f[2] * t + ph[2])) *
          (0.7 + 0.3 * Math.sin(2.5 * t));
        return [s * d[0], s * d[1], s * d[2]];
      })
    );
    const h = hrOf(ts);
    return {
      ev,
      hr: h,
      pr: null,
      variant:
        h > 110
          ? 'FA de alta resposta ventricular'
          : h < 60
            ? 'FA de baixa resposta'
            : 'FA com resposta controlada',
      notes: [
        'RR irregularmente irregular',
        'Ondas f ' + (A > 0.05 ? 'grosseiras' : 'finas') + ', mais visíveis em V1'
      ]
    };
  },
  flu: (v, o) => {
    const N0 = o('var', pick([2, 2, 3, 4, 4, 0])),
      ov = o('hr', null),
      ar = ov != null ? clamp(ov * (N0 || 3), 240, 340) : R(250, 330),
      Fp = 60 / ar,
      A = R(0.16, 0.3),
      d = N(0.2, 0.95, -0.35),
      ev = [];
    ev.push(
      C(0, D, t => {
        const ph = (t / Fp) % 1,
          s = A * (ph < 0.75 ? 0.35 - ph / 0.75 : -0.65 + (ph - 0.75) / 0.25);
        return [s * d[0], s * d[1], s * d[2]];
      })
    );
    let k = RI(0, 2);
    while (k * Fp < D + 0.5) {
      const n = N0 || pick([2, 3, 4]);
      ev.push(B(k * Fp + 0.2, n * Fp, v));
      k += n;
    }
    return {
      ev,
      hr: ar / (N0 || 3),
      pr: null,
      variant: N0 ? `Flutter ${N0}:1` : 'Flutter com condução variável',
      notes: [
        `Frequência atrial ≈ ${Math.round(ar)}/min; F negativas em DII, DIII, aVF e positivas em V1`,
        N0 ? `Condução AV fixa ${N0}:1` : 'Condução variável (2:1 a 4:1) — RR irregular'
      ]
    };
  },
  bav1: (v, o) => {
    v.pr = o('pr', R(0.23, 0.4));
    return sinusSimple(v, o('hr', R(55, 90)));
  },
  mob1: (v, o) => {
    const ar = o('hr', R(68, 95)),
      PP = 60 / ar,
      n = o('var', pick([3, 4, 5])),
      p0 = o('pr', R(0.15, 0.2)),
      inc = [0, 0.12, 0.06, 0.035, 0.025],
      ev = [];
    let i = 0,
      pm = p0;
    for (let tp = 0.5; tp < D + 0.5; tp += PP * (1 + R(-0.01, 0.01)), i++) {
      const pos = i % n;
      ev.push(Pv(tp, v));
      if (pos < n - 1) {
        let pr = p0;
        for (let j = 1; j <= pos; j++) pr += inc[j];
        pm = Math.max(pm, pr);
        ev.push(B(tp - 0.05 + pr, PP, v));
      }
    }
    return {
      ev,
      hr: (ar * (n - 1)) / n,
      pr: 'variável',
      variant: `Wenckebach ${n}:${n - 1}`,
      notes: [
        `Frequência atrial ≈ ${Math.round(ar)}/min, PP regular`,
        `PR cresce de ${ms(p0)} até ${ms(pm)} e então uma P não conduz`
      ]
    };
  },
  mob2: (v, o) => {
    const ar = o('hr', R(60, 88)),
      PP = 60 / ar,
      n = o('var', pick([3, 4, 0])),
      wide = rnd() < 0.6;
    v.pr = o('pr', R(0.14, 0.2));
    if (wide) {
      v.W = o('W', R(0.12, 0.14));
      v.kind = 'rbbb';
    }
    const ev = [];
    let i = 0,
      lb = true;
    for (let tp = 0.5; tp < D + 0.5; tp += PP * (1 + R(-0.01, 0.01)), i++) {
      const bl = n ? i % n === n - 1 : !lb && i > 1 && rnd() < 0.2;
      ev.push(Pv(tp, v));
      if (!bl) ev.push(B(tp - 0.05 + v.pr, PP, v));
      lb = bl;
    }
    return {
      ev,
      hr: n ? (ar * (n - 1)) / n : ar * 0.85,
      variant: n ? `Mobitz II ${n}:${n - 1}` : 'Mobitz II com bloqueios intermitentes',
      notes: [
        `Frequência atrial ≈ ${Math.round(ar)}/min`,
        'PR constante antes e depois da P bloqueada',
        wide ? 'QRS largo com morfologia de BRD (doença infra-hissiana)' : 'QRS estreito'
      ]
    };
  },
  bav3: (v, o) => {
    const ar = R(70, 100),
      esc = o('var', pick(['j', 'v'])),
      ev = [];
    for (let t = R(0, 0.6); t < D + 0.5; t += (60 / ar) * (1 + R(-0.015, 0.015))) ev.push(Pv(t, v));
    const vr = o('hr', esc === 'j' ? R(40, 55) : R(26, 40));
    if (esc === 'v') v.W = o('W', R(0.14, 0.18));
    const m = esc === 'v' ? pv(v, randDV(), v.W) : { nop: 1 };
    for (let t = R(0.3, 1.5); t < D + 0.5; t += (60 / vr) * (1 + R(-0.01, 0.01)))
      ev.push(B(t, 60 / vr, v, m));
    return {
      ev,
      hr: vr,
      pr: null,
      noPR: 1,
      variant: esc === 'j' ? 'BAVT com escape juncional' : 'BAVT com escape ventricular',
      notes: [
        `Átrios ≈ ${Math.round(ar)} bpm × ventrículos ≈ ${Math.round(vr)} bpm, sem relação entre P e QRS`,
        esc === 'j' ? 'Escape juncional (QRS estreito)' : 'Escape ventricular (QRS largo)'
      ]
    };
  },
  junc: (v, o) => {
    const hr = o('hr', R(40, 60)),
      va = pick(['ausente', 'antes', 'depois']),
      rc = [[0.13, 0, 0.022, N(-0.2, -0.9, 0.25)]],
      ts = seq(() => hr, 0.01),
      ev = [];
    ts.forEach((t, i) => {
      ev.push(B(t, rrOf(ts, i), v));
      if (va === 'antes') ev.push(Pv(t - 0.06, v, rc));
      if (va === 'depois') ev.push(Pv(t + v.W + 0.07, v, rc));
    });
    return {
      ev,
      hr: hrOf(ts),
      pr: va === 'antes' ? 0.11 : null,
      notes: [
        va === 'ausente'
          ? 'Sem onda P visível'
          : va === 'antes'
            ? 'P retrógrada (negativa em DII, DIII, aVF) antes do QRS, PR curto'
            : 'P retrógrada logo após o QRS',
        'QRS estreito'
      ]
    };
  },
  riva: (v, o) => {
    const hr = o('hr', R(50, 105));
    v.W = o('W', R(0.13, 0.17));
    const m = pv(v, randDV(), v.W),
      ts = seq(() => hr, 0.015);
    return {
      ev: ts.map((t, i) => B(t, rrOf(ts, i), v, m)),
      hr: hrOf(ts),
      pr: null,
      notes: ['QRS largo e regular, sem P relacionada', 'FC entre a do escape ventricular e a da TV']
    };
  },
  esv: (v, o) => {
    const hr = o('hr', R(60, 92)),
      va = o('var', pick(['isoladas', 'bigeminismo', 'trigeminismo', 'par'])),
      W2 = R(0.14, 0.18),
      c = R(0.42, 0.58),
      ts = seq(() => hr, 0.02),
      ev = [],
      m = pv(v, randDV(), W2);
    let prev = false;
    for (let i = 0; i < ts.length; i++) {
      const rr = rrOf(ts, i);
      let isP = false;
      if (i > 0) {
        if (va === 'bigeminismo') isP = i % 2 === 1;
        else if (va === 'trigeminismo') isP = i % 3 === 2;
        else isP = !prev && rnd() < (va === 'par' ? 0.1 : 0.14);
      }
      if (isP) {
        const tp = ts[i - 1] + rr * c;
        ev.push(Pv(ts[i] - v.pr + 0.05, v), B(tp, rr, v, m));
        if (va === 'par') {
          const t2 = tp + R(0.36, 0.44);
          if (i + 1 >= ts.length || t2 < ts[i + 1] - 0.3) ev.push(B(t2, rr, v, m));
        }
      } else ev.push(Pv(ts[i] - v.pr + 0.05, v), B(ts[i], rr, v));
      prev = isP;
    }
    const nm = {
      isoladas: 'ESV isoladas',
      bigeminismo: 'Bigeminismo ventricular',
      trigeminismo: 'Trigeminismo ventricular',
      par: 'ESV pareadas (par)'
    }[va];
    return {
      ev,
      hr: hrOf(ts),
      variant: nm,
      notes: [nm + ', mesmo foco (morfologia igual)', 'Acoplamento fixo e pausa compensatória completa']
    };
  },
  esa: (v, o) => {
    const hr = o('hr', R(60, 95)),
      rr0 = 60 / hr,
      c = R(0.55, 0.72),
      low = rnd() < 0.5,
      ec = [[R(0.1, 0.15), 0, 0.022, low ? N(0.2, -0.85, 0.4) : N(0.65, 0.6, -0.4)]],
      ev = [];
    let t = R(0.3, 0.8),
      tl = 0,
      prev = true;
    while (t < D + 0.5) {
      if (!prev && rnd() < 0.18) {
        const tp = tl + rr0 * c;
        ev.push(Pv(tp - v.pr + 0.05, v, ec), B(tp, rr0 * c, v));
        tl = tp;
        t = tp + rr0 * 1.05;
        prev = true;
      } else {
        ev.push(Pv(t - v.pr + 0.05, v), B(t, rr0, v));
        tl = t;
        t += rr0 * (1 + R(-0.02, 0.02));
        prev = false;
      }
    }
    return {
      ev,
      hr,
      notes: [
        `P′ precoce ${low ? 'negativa nas inferiores' : 'de morfologia diferente'}, muitas vezes sobre a T anterior`,
        'QRS estreito igual ao basal; pausa não compensatória'
      ]
    };
  },
  tsv: (v, o) => {
    const hr = o('hr', R(150, 220));
    v.W = o('W', R(0.07, 0.09));
    v.stv = { a: o('st', -R(0, 0.08)), dir: N(0.6, 0.5, -0.3) };
    const ts = seq(() => hr, 0.004);
    return {
      ev: ts.map((t, i) => B(t, rrOf(ts, i), v)),
      hr: hrOf(ts),
      pr: null,
      notes: [
        'Regular, QRS estreito, sem P visível',
        'Infra de ST discreto relacionado à frequência pode ocorrer'
      ]
    };
  },
  tvm: (v, o) => {
    const hr = o('hr', R(130, 210)),
      pr = R(60, 90);
    v.W = o('W', R(0.14, 0.2));
    const m = pv(v, randDV(), v.W),
      ts = seq(() => hr, 0.006),
      ev = ts.map((t, i) => B(t, rrOf(ts, i), v, m));
    for (let t = R(0, 0.8); t < D + 0.5; t += 60 / pr) ev.push(Pv(t, v));
    return {
      ev,
      hr: hrOf(ts),
      pr: null,
      notes: [
        'QRS largo, monomórfico e regular',
        `Dissociação AV: P a ≈ ${Math.round(pr)}/min “marchando” entre os QRS`
      ]
    };
  },
  tdp: (v, o) => {
    v.qtc = o('qtc', R(0.55, 0.63));
    const f0 = R(3.6, 4.6),
      ev = [];
    let t = R(0.3, 0.8);
    while (t < D) {
      const nb = RI(2, 4),
        rr = 60 / R(50, 68);
      for (let j = 0; j < nb; j++) {
        ev.push(Pv(t - v.pr + 0.05, v), B(t, rr, v));
        t += rr;
      }
      const t0 = t - rr + clamp(v.qtc * Math.sqrt(rr), 0.3, 0.7) * 0.9,
        t1 = t0 + R(4, 9),
        A = R(0.8, 1.3) * v.amp,
        Tw = R(1.4, 2.4),
        ph = R(0, 3),
        ph2 = R(0, 6);
      ev.push(
        C(t0, Math.min(t1, D), u => {
          const x = u - t0,
            s =
              A *
              (0.35 + 0.65 * Math.abs(Math.sin((Math.PI * x) / Tw + ph))) *
              sm(x / 0.25) *
              sm((t1 - u) / 0.4) *
              Math.sin(6.2832 * f0 * x),
            r = ph2 + (x * Math.PI) / Tw;
          return [s * Math.cos(r), s * Math.sin(r), s * 0.4];
        })
      );
      t = t1 + R(0.6, 1);
    }
    return {
      ev,
      hr: f0 * 60,
      pr: null,
      qrs: null,
      notes: [
        `QTc dos batimentos de base ≈ ${ms(v.qtc)}`,
        'Salvas polimórficas “girando” em torno da linha de base, iniciadas sobre a T'
      ]
    };
  },
  fv: (v, o) => {
    const co = rnd() < 0.6,
      A = co ? R(0.25, 0.55) : R(0.07, 0.16),
      f = [R(3, 6), R(4, 8), R(2, 4)],
      p = [R(0, 6), R(0, 6), R(0, 6), R(0, 6)],
      d = [0, 1, 2].map(() => N(R(-1, 1), R(-0.2, 1), R(-1, 1)));
    return {
      ev: [
        C(0, D, t => {
          const e = A * (0.65 + 0.35 * Math.sin(6.2832 * 0.23 * t + p[0])),
            s1 = e * Math.sin(6.2832 * f[0] * t + p[1] + 0.8 * Math.sin(3.1 * t)),
            s2 = e * 0.6 * Math.sin(6.2832 * f[1] * t + p[2]),
            s3 = e * 0.4 * Math.sin(6.2832 * f[2] * t + p[3]);
          return [
            s1 * d[0][0] + s2 * d[1][0] + s3 * d[2][0],
            s1 * d[0][1] + s2 * d[1][1] + s3 * d[2][1],
            s1 * d[0][2] + s2 * d[1][2] + s3 * d[2][2]
          ];
        })
      ],
      hr: null,
      pr: null,
      qrs: null,
      qtc: null,
      variant: co ? 'FV grosseira' : 'FV fina',
      notes: [
        co
          ? 'Ondas caóticas de maior amplitude'
          : 'Ondas caóticas de baixa amplitude — confirmar que não é assistolia',
        'Nenhum QRS identificável'
      ]
    };
  },
  asy: (v, o) => {
    const po = rnd() < 0.3,
      ev = [];
    v.wander *= 0.8;
    v.noise *= 0.7;
    if (po) {
      const r = R(35, 65);
      for (let t = R(0, 1); t < D + 0.5; t += 60 / r) ev.push(Pv(t, v));
    }
    return {
      ev,
      hr: 0,
      pr: null,
      qrs: null,
      qtc: null,
      variant: po ? 'Assistolia com ondas P (parada ventricular)' : '',
      notes: [
        po ? 'Só ondas P, nenhum QRS' : 'Linha praticamente isoelétrica',
        'Confirmar cabos, ganho e outra derivação'
      ]
    };
  },
  supra: (v, o) => {
    const w = o('var', pick(['inf', 'ant', 'lat', 'antlat'])),
      r = stemi(v, o, w);
    r.notes.unshift(`No monitor (${LN(v.mlead)}): supra de ≈ ${(v.stv.a * 10).toFixed(1)} mm`);
    return r;
  },
  infra: (v, o) => {
    v.mlead = pick(['V5', 'V4', 'V6', 'II']);
    v.stv = { a: o('st', -R(0.12, 0.28)), dir: N(0.6, 0.5, -0.3) };
    v.tA = o('tA', R(0.04, 0.14));
    const r = sinusSimple(v, o('hr', R(70, 115)));
    return {
      ...r,
      notes: [
        'Infra difuso de ST (DII, DIII, aVF, V4–V6)',
        'Supra recíproco em aVR — padrão de isquemia subendocárdica difusa'
      ]
    };
  },
  hiperk: (v, o) => {
    const sev = o('var', pick(['leve', 'moderada', 'grave'])),
      S = { leve: [0.12, 0.09, 0.17], moderada: [0.06, 0.12, 0.21], grave: [0.02, 0.17, 0.25] }[sev];
    setP(v, S[0]);
    v.W = o('W', S[1] + R(-0.01, 0.01));
    v.pr = o('pr', S[2]);
    v.tA = o('tA', R(0.7, 1.1));
    v.qtc = o('qtc', R(0.37, 0.41));
    const r = sinusSimple(v, o('hr', R(55, 85)), { sl: 0.04, sr: 0.04 });
    return {
      ...r,
      variant: `Alterações de hipercalemia ${sev}`,
      notes: [
        'T alta, apiculada, simétrica e de base estreita',
        sev === 'leve'
          ? 'P e QRS ainda preservados'
          : sev === 'moderada'
            ? 'P achatada, PR e QRS começando a alargar'
            : 'P quase ausente, QRS largo — risco iminente de arritmia'
      ]
    };
  },
  hipok: (v, o) => {
    v.mlead = 'V3';
    v.tA = o('tA', R(0.03, 0.09));
    v.stv = { a: o('st', -R(0.04, 0.08)), dir: N(0.6, 0.5, -0.3) };
    v.u = { a: R(0.12, 0.2), dir: N(0.2, 0.35, 0.9) };
    const r = sinusSimple(v, o('hr', R(60, 90)));
    return {
      ...r,
      notes: [
        'T achatada com onda U proeminente (melhor em V2–V3)',
        'Fusão T-U imita QT longo (intervalo QU)'
      ]
    };
  },
  wpw: (v, o) => {
    v.kind = 'wpw';
    v.pr = o('pr', R(0.08, 0.11));
    v.W = 0.12;
    const A = rnd() < 0.6;
    v.dD = A ? N(-0.3, 0.4, 0.85) : N(0.8, -0.2, -0.35);
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return {
      ...r,
      variant: A
        ? 'Via acessória esquerda (delta positiva em V1)'
        : 'Via acessória direita (delta negativa em V1)',
      notes: ['PR curto', 'Onda delta: empastamento inicial do QRS', 'ST-T secundário, oposto à delta']
    };
  },
  brd: (v, o) => {
    v.kind = 'rbbb';
    v.mlead = 'V1';
    v.W = o('W', R(0.12, 0.15));
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return {
      ...r,
      notes: ['rsR′ em V1–V2 (“orelhas de coelho”)', 'S larga em DI e V6; T invertida secundária em V1–V3']
    };
  },
  bre: (v, o) => {
    v.kind = 'lbbb';
    v.mlead = pick(['V1', 'V6']);
    v.W = o('W', R(0.13, 0.16));
    v.ax = o('ax', R(-25, 35));
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return {
      ...r,
      notes: ['QS largo em V1; R larga e entalhada em DI, aVL e V6 sem q septal', 'ST-T discordante do QRS']
    };
  },
  qtl: (v, o) => {
    v.qtc = o('qtc', R(0.5, 0.62));
    const r = sinusSimple(v, o('hr', R(50, 80)), { sl: 0.09, sr: 0.06 });
    return { ...r, notes: [`QTc (Bazett) ≈ ${ms(v.qtc)}`, 'T alargada'] };
  },
  mp: (v, o) => {
    const md = o('var', pick(['VVI', 'DDD'])),
      rate = o('hr', pick([60, 70, 75, 80])),
      rr = 60 / rate,
      avd = R(0.14, 0.18),
      m = pv(v, N(0.35, -0.65, -0.65), 0.16),
      ev = [],
      dv = N(0.3, -0.6, -0.7),
      da = N(0.3, 0.8, 0.5);
    v.W = 0.16;
    for (let t = R(0.2, 0.8); t < D + 0.5; t += rr) {
      if (md === 'VVI') ev.push(K(t, R(1.2, 2), dv), B(t + 0.012, rr, v, m));
      else
        ev.push(
          K(t, R(1, 1.6), da),
          Pv(t + 0.06, v),
          K(t + avd, R(1.2, 2), dv),
          B(t + avd + 0.012, rr, v, m)
        );
    }
    return {
      ev,
      hr: rate,
      pr: md === 'DDD' ? avd : null,
      variant: md === 'VVI' ? 'Estimulação ventricular (VVI)' : 'Estimulação atrial e ventricular (DDD)',
      notes: [
        md === 'VVI'
          ? 'Espícula seguida de QRS largo tipo BRE, eixo superior'
          : 'Espícula atrial → P; espícula ventricular → QRS largo',
        `Frequência fixa de ${rate} bpm`
      ]
    };
  },
  bdas: (v, o) => {
    v.kind = 'lafb';
    v.ax = o('ax', R(-75, -50));
    v.W = o('W', R(0.09, 0.11));
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return { ...r, notes: ['rS em DII, DIII e aVF, com S de DIII > S de DII', 'qR em DI e aVL'] };
  },
  bdpi: (v, o) => {
    v.kind = 'lpfb';
    v.ax = o('ax', R(105, 128));
    v.W = o('W', R(0.09, 0.11));
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return { ...r, notes: ['rS em DI e aVL', 'qR em DII, DIII e aVF (R de DIII > R de DII)'] };
  },
  brdbdas: (v, o) => {
    v.kind = 'rbbb';
    v.lafb = true;
    v.ax = o('ax', R(-75, -55));
    v.W = o('W', R(0.13, 0.15));
    v.mlead = 'V1';
    const r = sinusSimple(v, o('hr', R(55, 90)));
    return {
      ...r,
      notes: ['rsR′ em V1 com QRS ≥ 120 ms (BRD)', 'Eixo além de −45°, rS nas inferiores (BDAS)']
    };
  },
  sve: (v, o) => {
    v.kind = 'lvh';
    v.strain = rnd() < 0.7;
    v.ax = o('ax', R(-15, 30));
    v.W = o('W', R(0.09, 0.11));
    v.mlead = 'V5';
    if (rnd() < 0.5) {
      setP(v, R(0.12, 0.16), 'sae');
      v.saeP = 1;
    }
    const r = sinusSimple(v, o('hr', R(58, 90)));
    return {
      ...r,
      variant: (v.strain ? 'Com padrão strain' : 'Sem alteração de repolarização') + (v.saeP ? ' e SAE' : ''),
      lau: { sob: v.saeP ? ['sve', 'sae'] : ['sve'], stt: v.strain ? 'sec' : 'normal' },
      notes: [
        'Aumento de voltagem do QRS',
        v.strain
          ? 'Strain: infra de ST e T assimétrica invertida em DI, aVL, V5–V6'
          : 'Repolarização preservada',
        ...(v.saeP ? ['P alargada e bífida: sobrecarga atrial esquerda associada'] : [])
      ],
      extra: net => [
        ['Sokolow-Lyon', mmTxt(-net.V1.mn + Math.max(net.V5.mx, net.V6.mx))],
        ['Cornell', mmTxt(net.aVL.mx - net.V3.mn)]
      ]
    };
  },
  svd: (v, o) => {
    v.kind = 'rvh';
    v.ax = o('ax', R(100, 130));
    v.mlead = 'V1';
    setP(v, R(0.13, 0.16), 'sad');
    const r = sinusSimple(v, o('hr', R(70, 100)));
    return {
      ...r,
      notes: [
        'R predominante em V1 (R/S > 1) e S profundo em V5–V6',
        'Eixo desviado para a direita; T invertida em V1–V3; P apiculada'
      ],
      extra: net => [
        ['R em V1', mmTxt(net.V1.mx)],
        ['S em V6', mmTxt(-net.V6.mn)]
      ]
    };
  },
  sae: (v, o) => {
    setP(v, R(0.12, 0.16), 'sae');
    const r = sinusSimple(v, o('hr', R(60, 90)));
    return {
      ...r,
      notes: ['P alargada (≥ 120 ms) e bífida em DII', 'Componente negativo amplo e lento da P em V1']
    };
  },
  sad: (v, o) => {
    setP(v, R(0.14, 0.17), 'sad');
    const r = sinusSimple(v, o('hr', R(65, 100)));
    return { ...r, notes: ['P apiculada ≥ 2,5 mm em DII, DIII e aVF', 'Duração da P normal'] };
  },
  iamInf: (v, o) => stemi(v, o, 'inf'),
  iamAnt: (v, o) => stemi(v, o, 'ant'),
  iamLat: (v, o) => stemi(v, o, 'lat'),
  iamAntLat: (v, o) => stemi(v, o, 'antlat'),
  iamPost: (v, o) => stemi(v, o, 'post'),
  peric: (v, o) => {
    v.stv = { a: o('st', R(0.12, 0.22)), dir: N(0.55, 0.75, 0.35) };
    v.pseg = { a: -R(0.05, 0.09), dir: N(0.5, 0.8, 0.3) };
    const r = sinusSimple(v, o('hr', R(88, 115)));
    return {
      ...r,
      notes: [
        'Supra de ST côncavo e difuso (várias paredes), sem espelho exceto aVR e V1',
        'Infra de PR nas inferiores e supra de PR em aVR'
      ]
    };
  },
  brugada: (v, o) => {
    v.mlead = 'V1';
    v.loc = {
      V1: { q: [[0.25, 0.085, 0.014]], st: R(0.22, 0.32), ta: -R(0.3, 0.42) },
      V2: { q: [[0.3, 0.085, 0.014]], st: R(0.28, 0.4), ta: -R(0.32, 0.46) }
    };
    const r = sinusSimple(v, o('hr', R(60, 90)));
    return {
      ...r,
      notes: ['Supra de ST em cúpula (≥ 2 mm) em V1–V2', 'Seguido de T negativa — padrão tipo 1 (coved)']
    };
  },
  tep: (v, o) => {
    v.kind = 'tep';
    v.ax = o('ax', R(85, 100));
    v.W = o('W', R(0.1, 0.115));
    const r = sinusSimple(v, o('hr', R(102, 128)));
    return {
      ...r,
      notes: ['Taquicardia sinusal', 'S em DI, Q e T invertida em DIII (S1Q3T3); T invertida em V1–V4']
    };
  },
  derrame: (v, o) => {
    v.amp = o('amp', R(0.28, 0.38));
    v.tA = v.tA * 0.5;
    setP(v, R(0.07, 0.1));
    const r = sinusSimple(v, o('hr', R(100, 125)), i => ({ g: i % 2 ? 0.62 : 1 }));
    return {
      ...r,
      notes: [
        'Baixa voltagem difusa do QRS',
        'Alternância elétrica: amplitude do QRS alterna batimento a batimento'
      ]
    };
  },
  /* ---------- padrões adicionados na v0.6 ---------- */
  bav21: (v, o) => {
    const ar = o('hr', R(64, 96)),
      PP = 60 / ar,
      wide = rnd() < 0.35,
      ev = [];
    v.pr = o('pr', R(0.14, 0.22));
    if (wide) {
      v.W = o('W', R(0.12, 0.14));
      v.kind = 'rbbb';
    }
    let i = 0;
    for (let tp = 0.5; tp < D + 0.5; tp += PP * (1 + R(-0.01, 0.01)), i++) {
      ev.push(Pv(tp, v));
      if (i % 2 === 0) ev.push(B(tp - 0.05 + v.pr, 2 * PP, v));
    }
    return {
      ev,
      hr: ar / 2,
      variant: wide ? 'BAV 2:1 com QRS largo' : 'BAV 2:1 com QRS estreito',
      notes: [
        `Átrios ≈ ${Math.round(ar)}/min e ventrículos ≈ ${Math.round(ar / 2)} bpm`,
        'Uma P conduzida para cada P bloqueada, com PR constante nas conduzidas',
        'Sem duas P conduzidas seguidas não dá para comparar PR: não se classifica como Mobitz I ou II'
      ]
    };
  },
  bsa: (v, o) => {
    const hr = o('hr', R(58, 82)),
      PP = 60 / hr,
      ev = [];
    let t = R(0.3, 0.8),
      prev = true,
      nd = 0;
    while (t < D + 0.5) {
      if (!prev && rnd() < 0.14) {
        prev = true;
        nd++;
        t += PP;
        continue;
      }
      ev.push(Pv(t - v.pr + 0.05, v), B(t, PP, v));
      prev = false;
      t += PP * (1 + R(-0.006, 0.006));
    }
    return {
      ev,
      hr: (hr * (ev.length / 2)) / (ev.length / 2 + nd),
      variant: 'Bloqueio sinoatrial de 2º grau',
      notes: [
        'Pausas súbitas em que somem a P e o QRS',
        `A pausa mede ≈ 2 × PP (${ms(2 * PP)}) — múltiplo exato do ciclo basal`,
        'Na parada sinusal a pausa não é múltiplo do PP'
      ]
    };
  },
  tam: (v, o) => {
    const hr = o('hr', R(105, 140)),
      mor = [0, 1, 2, 3].map(() => [[R(0.07, 0.16), 0, 0.022, N(R(-0.4, 0.8), R(-0.2, 1), R(-0.6, 0.6))]]),
      ev = [];
    let t = R(0.3, 0.6);
    while (t < D + 0.5) {
      const rr = (60 / hr) * R(0.75, 1.25),
        pr = R(0.11, 0.22);
      ev.push(Pv(t - pr + 0.05, v, mor[RI(0, 3)]), B(t, rr, v));
      t += rr;
    }
    return {
      ev,
      hr,
      pr: 'variável',
      notes: [
        'Pelo menos 3 morfologias diferentes de onda P',
        'PP, PR e RR variáveis (ritmo irregular), FC > 100 bpm',
        'Existe P antes de cada QRS — é isso que separa da FA'
      ]
    };
  },
  faWpw: (v, o) => {
    const hr = o('hr', R(170, 240)),
      dD = rnd() < 0.6 ? N(-0.3, 0.4, 0.85) : N(0.8, -0.2, -0.35),
      ts = [];
    let t = R(0.2, 0.5);
    while (t < D + 0.5) {
      ts.push(t);
      t += Math.max(0.2, (60 / hr) * R(0.6, 1.4));
    }
    let mn = 9;
    for (let i = 1; i < ts.length; i++) mn = Math.min(mn, ts[i] - ts[i - 1]);
    const a = v.amp,
      ev = ts.map((t, i) => {
        const pre = R(0.3, 1);
        return B(t, rrOf(ts, i), v, {
          qrs: [
            [(0.25 + 0.9 * pre) * a, 0.02 + 0.03 * pre, 0.012 + 0.012 * pre, dD],
            [1.1 * a * (1 - 0.4 * pre), 0.05 + 0.04 * pre, 0.013, ang(v.ax, -0.35)],
            [0.3 * a, 0.08 + 0.04 * pre, 0.011, N(-0.35, -0.55, -0.75)]
          ],
          W: 0.09 + 0.07 * pre,
          ta: 0.15 + 0.15 * pre,
          td: neg(dD),
          st: null
        });
      }),
      A = R(0.02, 0.045),
      d = N(0.1, 0.6, 0.8);
    ev.push(
      C(0, D, tt => {
        const s = A * Math.sin(6.2832 * 6.3 * tt) * (0.7 + 0.3 * Math.sin(2.1 * tt));
        return [s * d[0], s * d[1], s * d[2]];
      })
    );
    return {
      ev,
      hr: hrOf(ts),
      pr: null,
      qrs: 'variável',
      notes: [
        'Irregularmente irregular e muito rápida, sem ondas P organizadas',
        'QRS largos de morfologia que muda batimento a batimento (grau variável de pré-excitação)',
        `Menor RR ≈ ${ms(mn)} (RR pré-excitado < 250 ms marca via de alto risco)`
      ]
    };
  },
  wellens: (v, o) => {
    const hr = o('hr', R(62, 88)),
      tipo = o('var', pick(['A', 'B'])),
      qt = clamp(v.qtc * Math.sqrt(60 / hr), 0.22, 0.68),
      tm = qt - 0.092;
    v.mlead = 'V2';
    if (tipo === 'B')
      v.loc = {
        V1: { ta: -R(0.15, 0.25) },
        V2: { ta: -R(0.6, 0.8) },
        V3: { ta: -R(0.6, 0.8) },
        V4: { ta: -R(0.3, 0.45) }
      };
    else
      v.loc = {
        V2: { q: [[R(0.25, 0.35), tm - 0.08, 0.035]], ta: -R(0.5, 0.65) },
        V3: { q: [[R(0.25, 0.35), tm - 0.08, 0.035]], ta: -R(0.5, 0.65) }
      };
    const r = sinusSimple(v, hr);
    return {
      ...r,
      variant:
        tipo === 'A'
          ? 'Tipo A: T bifásica (positiva → negativa) em V2–V3'
          : 'Tipo B: T profunda e simétrica em V2–V3',
      notes: [
        'Alteração de T em V2–V3 (pode se estender de V1 a V6), com ST isoelétrico ou supra < 1 mm',
        'Sem onda Q patológica e com progressão de R preservada',
        'Aparece no período sem dor: marca estenose crítica proximal da descendente anterior'
      ]
    };
  },
  dewinter: (v, o) => {
    v.mlead = 'V3';
    const W = v.W,
      J = a => ({ q: [[-a, W + 0.035, 0.035]], ta: R(0.35, 0.55) });
    v.loc = {
      V1: { q: [[-R(0.05, 0.1), W + 0.035, 0.035]], ta: R(0.12, 0.2) },
      V2: J(R(0.15, 0.25)),
      V3: J(R(0.15, 0.25)),
      V4: J(R(0.12, 0.22)),
      V5: J(R(0.08, 0.15)),
      V6: J(R(0.05, 0.1)),
      aVR: { st: R(0.06, 0.1) }
    };
    const r = sinusSimple(v, o('hr', R(70, 98)), { sl: 0.05, sr: 0.04 });
    return {
      ...r,
      notes: [
        'Infra do ponto J de 1–3 mm com ST ascendente em V1–V6',
        'Ondas T altas, simétricas e “hiperagudas” nas precordiais',
        'Supra discreto (0,5–1 mm) em aVR; não há supra clássico nas precordiais'
      ]
    };
  },
  avr: (v, o) => {
    v.mlead = 'aVR';
    v.stv = { a: o('st', -R(0.18, 0.3)), dir: N(0.6, 0.5, -0.3) };
    v.tA = o('tA', R(0.08, 0.18));
    v.loc = { aVR: { st: R(0.05, 0.1) }, V1: { st: R(0.04, 0.09) } };
    const r = sinusSimple(v, o('hr', R(80, 115)));
    return {
      ...r,
      notes: [
        'Infra de ST difuso (≥ 1 mm em 6 ou mais derivações)',
        'Supra de ST em aVR (≥ 1 mm), muitas vezes também em V1',
        'Isquemia subendocárdica difusa: lesão de tronco da coronária esquerda, multiarterial ou baixo débito'
      ]
    };
  },
  iamVd: (v, o) => {
    v.loc = { V1: { st: R(0.1, 0.18) }, V2: { st: R(0.02, 0.05) } };
    const r = stemi(v, o, 'inf');
    return {
      ...r,
      variant: 'IAM inferior com extensão para o VD',
      notes: [
        'Supra inferior com DIII > DII',
        'Supra de ST em V1 com V2 menor ou isoelétrico: sugere VD',
        'Confirmar com V3R–V4R (supra ≥ 0,5 mm; ≥ 1 mm em homens < 30 anos)'
      ]
    };
  },
  sgarb: (v, o) => {
    v.kind = 'lbbb';
    v.W = o('W', R(0.13, 0.16));
    v.ax = o('ax', R(-25, 30));
    const va = o('var', pick(['conc', 'infra']));
    v.mlead = va === 'conc' ? 'V5' : 'V2';
    v.loc =
      va === 'conc'
        ? {
            I: { st: R(0.25, 0.35) },
            aVL: { st: R(0.2, 0.3) },
            V5: { st: R(0.3, 0.4) },
            V6: { st: R(0.3, 0.4) }
          }
        : { V1: { st: -R(0.25, 0.35) }, V2: { st: -R(0.3, 0.4) }, V3: { st: -R(0.25, 0.35) } };
    const r = sinusSimple(v, o('hr', R(70, 100)));
    return {
      ...r,
      variant:
        va === 'conc' ? 'Supra concordante ≥ 1 mm (DI, aVL, V5–V6)' : 'Infra concordante ≥ 1 mm em V1–V3',
      notes: [
        'BRE de base: QRS ≥ 120 ms, QS em V1, R larga em DI e V6',
        va === 'conc'
          ? 'ST no mesmo sentido do QRS positivo — 5 pontos no escore de Sgarbossa'
          : 'Infra de ST em V1–V3, onde o QRS é negativo — 3 pontos no escore de Sgarbossa',
        'No BRE “puro” o ST é discordante; a concordância sugere oclusão coronária'
      ]
    };
  },
  repol: (v, o) => {
    const hr = o('hr', R(48, 72)),
      inf = rnd() < 0.5,
      J = (a, s) => ({ q: [[a, v.W + 0.006, 0.013]], st: s, ta: R(0.12, 0.25) });
    v.mlead = 'V4';
    v.amp = o('amp', R(1.05, 1.35));
    /* consenso de 2015: entalhe/empastamento (pico do J ≥ 1 mm) em derivações inferiores e/ou laterais, não em V1–V3 */
    v.loc = {
      V2: { st: R(0.1, 0.18), ta: R(0.12, 0.22) },
      V3: { st: R(0.1, 0.2), ta: R(0.12, 0.22) },
      V4: J(R(0.1, 0.16), R(0.08, 0.16)),
      V5: J(R(0.1, 0.15), R(0.05, 0.12)),
      V6: J(R(0.08, 0.12), R(0.03, 0.08))
    };
    if (inf)
      Object.assign(v.loc, {
        II: J(R(0.1, 0.14), 0.05),
        III: J(R(0.08, 0.12), 0.04),
        aVF: J(R(0.1, 0.14), 0.05)
      });
    const r = sinusSimple(v, hr);
    return {
      ...r,
      variant: inf ? 'Lateral e inferior' : 'Lateral',
      notes: [
        'Entalhe ou empastamento no final do QRS (onda J) em V4–V6' + (inf ? ' e nas inferiores' : ''),
        'Supra de ST côncavo, em geral < 2 mm, com T ampla e positiva',
        'Sem espelho, sem infra de PR e sem evolução em ECGs seriados'
      ]
    };
  },
  hipot: (v, o) => {
    const sev = o('var', pick(['moderada', 'grave']));
    v.pr = o('pr', R(0.2, 0.25));
    v.qtc = o('qtc', R(0.48, 0.56));
    v.W = o('W', R(0.1, 0.12));
    const pm = prof(v);
    pm.qrs = [
      ...pm.qrs,
      [(sev === 'grave' ? R(0.35, 0.5) : R(0.18, 0.3)) * v.amp, v.W + 0.014, 0.02, ang(v.ax, -0.35)]
    ];
    v.pm = pm;
    v.noise *= 1.6;
    const r = sinusSimple(v, o('hr', sev === 'grave' ? R(30, 42) : R(40, 55)));
    return {
      ...r,
      variant: `Hipotermia ${sev}`,
      notes: [
        'Onda J de Osborn: corcova positiva logo após o QRS, mais vista em DII e V3–V6',
        'Bradicardia com PR, QRS e QT prolongados',
        'Tremor muscular pode deixar a linha de base irregular'
      ]
    };
  },
  digital: (v, o) => {
    v.mlead = 'V5';
    v.pr = o('pr', R(0.19, 0.23));
    v.qtc = o('qtc', R(0.33, 0.37));
    v.tA = o('tA', R(0.06, 0.12));
    const S = a => ({ q: [[-a, v.W + 0.1, 0.055]] });
    v.loc = {
      I: S(R(0.06, 0.1)),
      II: S(R(0.08, 0.14)),
      aVF: S(R(0.06, 0.1)),
      V4: S(R(0.1, 0.16)),
      V5: S(R(0.12, 0.2)),
      V6: S(R(0.1, 0.16))
    };
    const r = sinusSimple(v, o('hr', R(55, 80)));
    return {
      ...r,
      notes: [
        'Infra de ST côncavo e arredondado, “em colher”, mais visível em V4–V6 e DII',
        'T achatada ou bifásica e QT curto',
        'É o efeito esperado do fármaco, não um sinal de intoxicação'
      ]
    };
  },
  hiperca: (v, o) => {
    v.qtc = o('qtc', R(0.28, 0.33));
    const r = sinusSimple(v, o('hr', R(60, 90)));
    return {
      ...r,
      notes: [
        'QT curto à custa do segmento ST, que quase desaparece: a T começa logo após o QRS',
        'Onda T de forma normal',
        `QTc ≈ ${ms(v.qtc)}`
      ]
    };
  },
  hipoca: (v, o) => {
    v.qtc = o('qtc', R(0.49, 0.56));
    const r = sinusSimple(v, o('hr', R(60, 90)), { sl: 0.05, sr: 0.04 });
    return {
      ...r,
      notes: [
        'QT longo à custa de um segmento ST longo e retificado',
        'A onda T mantém largura e forma normais (no QT longo por fármacos ou congênito a T alarga)',
        `QTc ≈ ${ms(v.qtc)}`
      ]
    };
  },
  mpFalha: (v, o) => {
    const va = o('var', pick(['captura', 'sensibilidade'])),
      dv = N(0.3, -0.6, -0.7),
      m = pv(v, N(0.35, -0.65, -0.65), 0.16),
      ev = [];
    if (va === 'captura') {
      const rate = o('hr', pick([60, 70])),
        rr = 60 / rate;
      let prevFail = true,
        nb = 0,
        nk = 0;
      for (let t = R(0.2, 0.8); t < D + 0.5; t += rr) {
        const fail = !prevFail && rnd() < 0.3;
        ev.push(K(t, R(1.2, 2), dv));
        nk++;
        if (!fail) {
          ev.push(B(t + 0.012, rr, v, m));
          nb++;
        }
        prevFail = fail;
      }
      return {
        ev,
        hr: (rate * nb) / nk,
        pr: null,
        qrs: 0.16,
        variant: 'Falha de captura',
        notes: [
          'Espículas na frequência programada, algumas sem QRS logo depois',
          'Cada espícula “órfã” gera uma pausa',
          'Causas: deslocamento do eletrodo, aumento do limiar, bateria no fim, distúrbio eletrolítico'
        ]
      };
    }
    const hr = o('hr', R(72, 88)),
      ts = seq(() => hr, 0.02),
      rr = 1,
      all = [];
    ts.forEach(t => all.push({ t, k: 's' }));
    for (let t = R(0.2, 1); t < D + 0.5; t += rr) all.push({ t, k: 'k' });
    all.sort((a, b) => a.t - b.t);
    let last = -1;
    for (const e of all) {
      if (e.k === 's') {
        if (e.t - last > 0.3) {
          ev.push(Pv(e.t - v.pr + 0.05, v), B(e.t, 60 / hr, v));
          last = e.t;
        }
      } else {
        ev.push(K(e.t, R(1.2, 2), dv));
        const nxt = ts.find(x => x > e.t);
        if (e.t - last > 0.42 && (!nxt || nxt - e.t > 0.2)) {
          ev.push(B(e.t + 0.012, rr, v, m));
          last = e.t;
        }
      }
    }
    return {
      ev,
      hr,
      pr: null,
      qrs: 'variável',
      variant: 'Falha de sensibilidade (undersensing)',
      notes: [
        'O ritmo próprio do paciente está presente, mas o marcapasso não o “enxerga”',
        'Espículas a intervalos fixos caindo sobre QRS, ST ou T (risco de espícula sobre a T)',
        'Algumas espículas capturam quando caem fora do período refratário'
      ]
    };
  },
  troca: (v, o) => {
    v.mirrorLimb = true;
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return {
      ...r,
      mirror: 1,
      notes: [
        'DI todo negativo (P, QRS e T invertidos) e aVR positiva',
        'DII e DIII trocadas entre si, aVR e aVL trocadas; aVF não muda',
        'Precordiais normais, com progressão de R preservada — isso afasta dextrocardia'
      ]
    };
  },
  dextro: (v, o) => {
    v.mirror = true;
    const r = sinusSimple(v, o('hr', R(60, 95)));
    return {
      ...r,
      mirror: 1,
      notes: [
        'DI negativo (P, QRS e T) e aVR positiva, como na troca de eletrodos',
        'Nas precordiais a R diminui de V1 para V6 (progressão reversa)',
        'Confirmar com as derivações direitas (V1R–V6R), que mostram traçado de aspecto normal'
      ]
    };
  }
};

const AXP = { id: 'eixo', gen: (v, o) => sinusSimple(v, o('hr', R(60, 95))) };
