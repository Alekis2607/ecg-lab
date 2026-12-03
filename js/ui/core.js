/* ECG Lab — núcleo da interface: constantes, geração de questões (make), códigos de traçado,
   estado salvo, revisão espaçada, caderno de erros e gamificação.
   Os scripts de js/ui/ são carregados em ordem (veja index.html) e compartilham as declarações de nível superior. */
const VERSION = '0.7.0';
const REF = window.ECG_REF,
  PATS = window.ECG_PATS,
  EIXO = window.ECG_EIXO,
  CASES = window.ECG_CASES,
  HL = window.ECG_HL || {},
  LAU = window.ECG_LAU || {},
  LAU_SKIP = window.ECG_LAU_SKIP || [];
const PM = Object.fromEntries(PATS.map(p => [p.id, p]));
PATS.forEach(p => (p.gen = GEN[p.id]));
const GR = {
  sin: 'Ritmos sinusais',
  sv: 'Supraventriculares',
  vent: 'Ventriculares e PCR',
  brad: 'Bradiarritmias, BAV e marcapasso',
  cond: 'Condução intraventricular e pré-excitação',
  sob: 'Sobrecargas',
  isq: 'Isquemia e infarto',
  ele: 'Eletrólitos, fármacos, temperatura e QT',
  peri: 'Pericárdio e outros padrões'
};
const LV = ['', 'Básico', 'Intermediário', 'Avançado'];
const FMT = {
  m: 'Monitor',
  12: '12 derivações',
  eixo: 'Eixo elétrico',
  caso: 'Caso clínico',
  laudo: 'Laudo sistemático',
  real: 'ECG real'
};
const MODE = { mc: 'Alternativas', open: 'Resposta aberta', mix: 'Misto' };
const $ = s => document.querySelector(s),
  $$ = s => [...document.querySelectorAll(s)],
  esc = s =>
    String(s).replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DAY = 864e5,
  today = () => new Date().toISOString().slice(0, 10);

/* Gera o traçado de um padrão. Com `seed`, o sorteio é reiniciado e o resultado é sempre o mesmo
   (é o que permite reabrir uma questão pelo código). */
function make(p, ov = {}, diff = 2, seed) {
  if (seed != null) seedRNG(seed);
  const o = (k, d) => (ov[k] != null ? ov[k] : d),
    v = baseV(o, [1, 0.8, 1.1, 1.6][diff]),
    r = p.gen(v, o),
    s = synth(r.ev, v);
  const b = r.ev.find(e => e.k === 'B' && e.t > 2 && e.t < D - 3);
  let axis = null;
  const net = {};
  if (b) {
    let x = 0,
      y = 0;
    /* no BRD o eixo é lido nas forças iniciais do QRS: o R′ terminal (ativação tardia do VD) fica de fora */
    const qs = v.kind === 'rbbb' ? b.q.slice(0, 2) : b.q;
    for (const c of qs) {
      x += c[0] * c[2] * c[3][0];
      y += c[0] * c[2] * c[3][1];
    }
    axis = (Math.atan2(y, x) * 180) / Math.PI;
    /* dextrocardia e troca de eletrodos: o eixo que se lê no papel é o espelhado */
    if (r.mirror) axis = ((((180 - axis + 180) % 360) + 360) % 360) - 180;
    for (const L of L12) net[L] = meas(s.clean[L], b.t - 0.01, b.t + b.W + 0.03);
  }
  return {
    ...s,
    t0: R(1, D - 22),
    meta: {
      lead: v.mlead,
      hr: r.hr,
      pr: 'pr' in r ? r.pr : v.pr,
      qrs: 'qrs' in r ? r.qrs : v.W,
      qtc: 'qtc' in r ? r.qtc : v.qtc,
      axis,
      net,
      notes: r.notes || [],
      variant: r.variant || '',
      extra: r.extra && b ? r.extra(net) : [],
      lau: r.lau || null,
      v,
      noPR: !!r.noPR,
      beats: r.ev.filter(e => e.k === 'B').sort((a, b) => a.t - b.t),
      ps: r.ev.filter(e => e.k === 'P').sort((a, b) => a.t - b.t),
      spk: r.ev.filter(e => e.k === 'K').map(e => e.t),
      cont: r.ev.some(e => e.k === 'C')
    }
  };
}

/* ---------- código do traçado ----------
   formato-chave-dificuldade-semente, ex.: 12-bre-2-k3f9a. A chave é o id do padrão,
   "eixo" ou "c" + número do caso. Quem tiver o código reabre exatamente o mesmo traçado. */
const qCode = (f, key, diff, seed) => `${f}-${key}-${diff}-${seed.toString(36)}`;
function parseCode(c) {
  const m = String(c || '')
    .trim()
    .replace(/^#?q=/, '')
    .match(/^(m|12|eixo|caso|laudo|real)-([A-Za-z0-9]+)-([123])-([0-9a-z]+)$/);
  if (!m) return null;
  const [, f, key, d, s] = m,
    seed = parseInt(s, 36);
  if (!seed) return null;
  if (f === 'real')
    return window.ECG_REAL && window.ECG_REAL.recs.some(r => 'r' + r.id === key)
      ? { f, key, diff: 1, seed }
      : null;
  if (f === 'eixo' && key !== 'eixo') return null;
  if (f === 'caso' && !(key[0] === 'c' && CASES[+key.slice(1)])) return null;
  if (f !== 'eixo' && f !== 'caso' && !PM[key]) return null;
  return { f, key, diff: +d, seed };
}

/* ---------- estado salvo ---------- */
const LS = 'ecglab.v1',
  TIT = [
    'Calouro',
    'Monitor de ECG',
    'Interno',
    'Residente R1',
    'Residente R2',
    'Residente R3',
    'Cardiologista',
    'Arritmologista',
    'Eletrofisiologista',
    'Lenda do traçado'
  ];
const ACH = [
  { id: 'first', n: 'Primeiro acerto', d: 'Acerte sua primeira questão.' },
  { id: 's5', n: 'Em ritmo', d: '5 acertos seguidos.' },
  { id: 's10', n: 'Ritmo sustentado', d: '10 acertos seguidos.' },
  { id: 's25', n: 'Sem pausa compensatória', d: '25 acertos seguidos.' },
  { id: 'c100', n: 'Plantão de 100', d: 'Responda 100 questões.' },
  { id: 'open10', n: 'Laudo de próprio punho', d: '10 acertos em resposta aberta.' },
  { id: 'pcr', n: 'Sala vermelha', d: 'Acerte FV, TV, torsades e assistolia ao menos uma vez.' },
  { id: 'bav', n: 'Mestre dos bloqueios', d: 'Acerte BAV 1º grau, Mobitz I, Mobitz II, BAV 2:1 e BAVT.' },
  { id: 'walls', n: 'Mapa das coronárias', d: 'Acerte as 5 topografias de IAM nas 12 derivações.' },
  { id: 'equiv', n: 'Sem supra, mas é oclusão', d: 'Acerte Wellens, de Winter, Sgarbossa e IAM posterior.' },
  { id: 'eixo10', n: 'Bússola elétrica', d: 'Acerte 10 questões de eixo.' },
  { id: 'caso10', n: 'Plantonista', d: 'Resolva 10 casos clínicos acertando todas as etapas.' },
  { id: 'laudo5', n: 'Laudista', d: 'Faça 5 laudos sistemáticos com ≥ 80% dos itens certos.' },
  { id: 'sim1', n: 'Dia de prova', d: 'Termine um simulado.' },
  { id: 'real10', n: 'Do papel ao paciente', d: 'Acerte 10 ECGs reais.' },
  { id: 'rev10', n: 'Memória de longo prazo', d: 'Acerte 10 revisões programadas.' },
  { id: 'errs', n: 'Caderno em dia', d: 'Zere o caderno de erros depois de ter errado 10 questões.' },
  { id: 'all', n: 'Atlas completo', d: 'Acerte todos os padrões do banco ao menos uma vez.' },
  { id: 'fluent', n: 'Leitura fluente', d: '≥ 80% em 10 padrões (mínimo de 5 questões cada).' }
];
const fresh = () => ({
  v: 2,
  xp: 0,
  streak: 0,
  best: 0,
  n: 0,
  c: 0,
  open: 0,
  pat: {},
  ach: [],
  cases: { n: 0, c: 0 },
  laudo: { n: 0, good: 0 },
  real: { n: 0, c: 0 },
  rev: 0,
  days: {},
  errs: [],
  errTot: 0,
  sims: [],
  seen: {}
});
/* aceita o formato antigo (v1) e completa campos que faltarem */
function migrate(s) {
  if (!s || (s.v !== 1 && s.v !== 2)) return null;
  const f = fresh(),
    o = Object.assign(f, s, { v: 2 });
  o.cfg = Object.assign(
    { fmt: 'm', mode: 'mc', diff: 2, grp: 'all', spd: 25, gain: 10, theme: 'auto', simN: 20 },
    s.cfg || {}
  );
  for (const k of ['cases', 'laudo', 'real', 'days', 'seen']) o[k] = Object.assign(f[k] || {}, s[k] || {});
  for (const k of ['errs', 'sims', 'ach']) if (!Array.isArray(o[k])) o[k] = [];
  return o;
}
function load() {
  let s = null;
  try {
    s = JSON.parse(localStorage.getItem(LS));
  } catch (e) {}
  return migrate(s) || migrate(fresh());
}
let S = load();
const save = () => {
  try {
    localStorage.setItem(LS, JSON.stringify(S));
  } catch (e) {}
};
const lvl = xp => Math.floor(Math.sqrt(xp / 40)) + 1;
function hdr() {
  const L = lvl(S.xp),
    a = 40 * (L - 1) ** 2,
    b = 40 * L ** 2;
  $('#lvName').textContent = 'Nível ' + L;
  $('#lvTitle').textContent = TIT[Math.min(L - 1, TIT.length - 1)];
  $('#xpFill').style.width = Math.round(((S.xp - a) / (b - a)) * 100) + '%';
  $('#xpTxt').textContent = S.xp + ' XP';
  $('#stTxt').textContent = S.streak;
  const due = dueList().length;
  $$('[data-badge=rev]').forEach(e => (e.textContent = due || ''));
  $$('[data-badge=err]').forEach(e => (e.textContent = S.errs.length || ''));
}
let toastT;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2800);
}

/* ---------- revisão espaçada (caixas de Leitner) ----------
   Acertou: o padrão sobe uma caixa e só volta depois do intervalo dela.
   Errou: volta para a caixa 1 e reaparece no mesmo dia. */
const BOX = [0, 1, 2, 4, 8, 16, 32]; /* dias */
function schedule(id, ok) {
  const s = S.pat[id];
  if (!s) return;
  s.box = ok ? Math.min((s.box || 0) + 1, BOX.length - 1) : 1;
  s.due = Date.now() + (ok ? BOX[s.box] * DAY : 10 * 60e3);
  s.last = Date.now();
}
const dueList = () =>
  Object.entries(S.pat)
    .filter(([id, s]) => PM[id] && s.n && s.due && s.due <= Date.now())
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);

/* ---------- caderno de erros ---------- */
function addErr(code, id, label) {
  if (!code) return;
  S.errTot = (S.errTot || 0) + 1;
  S.errs = S.errs.filter(e => e.code !== code);
  S.errs.unshift({ code, id, label, t: Date.now() });
  if (S.errs.length > 150) S.errs.length = 150;
}
function delErr(code) {
  const n = S.errs.length;
  S.errs = S.errs.filter(e => e.code !== code);
  return S.errs.length < n;
}

function checkAch() {
  const ok = id => S.pat[id] && S.pat[id].c > 0,
    got = [];
  const cond = {
    first: S.c > 0,
    s5: S.best >= 5,
    s10: S.best >= 10,
    s25: S.best >= 25,
    c100: S.n >= 100,
    open10: S.open >= 10,
    pcr: ['fv', 'tvm', 'tdp', 'asy'].every(ok),
    bav: ['bav1', 'mob1', 'mob2', 'bav21', 'bav3'].every(ok),
    walls: ['iamInf', 'iamAnt', 'iamLat', 'iamAntLat', 'iamPost'].every(ok),
    equiv: ['wellens', 'dewinter', 'sgarb', 'iamPost'].every(ok),
    eixo10: (S.pat.eixo?.c || 0) >= 10,
    caso10: S.cases.c >= 10,
    laudo5: S.laudo.good >= 5,
    sim1: S.sims.length > 0,
    real10: S.real.c >= 10,
    rev10: S.rev >= 10,
    errs: S.errTot >= 10 && !S.errs.length,
    all: PATS.every(p => ok(p.id)),
    fluent:
      PATS.filter(p => {
        const s = S.pat[p.id];
        return s && s.n >= 5 && s.c / s.n >= 0.8;
      }).length >= 10
  };
  for (const a of ACH)
    if (cond[a.id] && !S.ach.includes(a.id)) {
      S.ach.push(a.id);
      got.push(a.n);
    }
  if (got.length) setTimeout(() => toast('Conquista: ' + got.join(', ')), 400);
}
/* registra uma resposta: estatística do padrão, dia de estudo e agenda de revisão */
function stat(id, ok, opts = {}) {
  const s = S.pat[id] || (S.pat[id] = { n: 0, c: 0 });
  s.n++;
  S.n++;
  if (ok) {
    s.c++;
    S.c++;
  }
  const d = S.days[today()] || (S.days[today()] = { n: 0, c: 0, xp: 0 });
  d.n++;
  if (ok) d.c++;
  if (!opts.noSched) schedule(id, ok);
}
function streakXP(ok, base) {
  let g = 0;
  if (ok) {
    S.streak++;
    S.best = Math.max(S.best, S.streak);
    g = Math.round(base + Math.min(S.streak, 10));
  } else S.streak = 0;
  const L0 = lvl(S.xp);
  S.xp += g;
  const d = S.days[today()] || (S.days[today()] = { n: 0, c: 0, xp: 0 });
  d.xp += g;
  if (lvl(S.xp) > L0)
    setTimeout(
      () => toast(`Subiu para o nível ${lvl(S.xp)} — ${TIT[Math.min(lvl(S.xp) - 1, TIT.length - 1)]}`),
      200
    );
  return g;
}

/* ---------- tema claro/escuro ---------- */
const THEMES = { auto: 'Tema do sistema', light: 'Tema claro', dark: 'Tema escuro' };
function applyTheme() {
  const t = S.cfg.theme || 'auto';
  if (t === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
  const b = $('#themeBtn');
  if (b) {
    b.title = THEMES[t] + ' (clique para trocar)';
    b.setAttribute('aria-label', b.title);
    b.dataset.t = t;
  }
}
