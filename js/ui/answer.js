/* ECG Lab — correção de resposta aberta e utilidades de eixo. */
/* ---------- correção de resposta aberta ---------- */
const STOP = new Set([
  'de',
  'do',
  'da',
  'dos',
  'das',
  'com',
  'tipo',
  'o',
  'a',
  'os',
  'as',
  'em',
  'e',
  'no',
  'na',
  'um',
  'uma',
  'por',
  'ao',
  'padrao',
  'segmento',
  'parede',
  'ecg'
]);
const MAP = {
  1: 'i',
  2: 'ii',
  3: 'iii',
  primeiro: 'i',
  segundo: 'ii',
  terceiro: 'iii',
  '1o': 'i',
  '2o': 'ii',
  '3o': 'iii',
  '1a': 'i',
  '2a': 'ii',
  '3a': 'iii',
  dois: 'ii',
  tres: 'iii',
  atrioventricular: 'av'
};
function toks(s) {
  s = s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[º°]/g, 'o')
    .replace(/ª/g, 'a')
    .replace(/bavt/g, 'bav iii')
    .replace(/bav(\d)/g, 'bav $1')
    .replace(/[^a-z0-9]+/g, ' ');
  return [
    ...new Set(
      s
        .split(' ')
        .map(w => MAP[w] || w)
        .filter(w => w && !STOP.has(w))
    )
  ];
}
function lev(a, b) {
  const m = a.length,
    n = b.length,
    d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const tokEq = (a, b) => a === b || (a.length >= 6 && b.length >= 6 && lev(a, b) <= (a.length >= 9 ? 2 : 1));
PATS.forEach(p => (p.st = p.syn.concat([p.n]).map(toks)));
function score(ans, list) {
  const at = toks(ans),
    sc = {};
  for (const p of list) {
    let best = 0;
    for (const st of p.st)
      if (st.length && st.every(t => at.some(a => tokEq(a, t)))) best = Math.max(best, st.length);
    sc[p.id] = best;
  }
  return sc;
}

/* ---------- eixo ---------- */
const AXC = {
  normal: 'Normal (−30° a +90°)',
  esq: 'Desvio para a esquerda (−30° a −90°)',
  dir: 'Desvio para a direita (+90° a +180°)',
  ext: 'Desvio extremo (−90° a ±180°)'
};
const axCat = a => (a >= -30 && a <= 90 ? 'normal' : a < -30 && a >= -90 ? 'esq' : a > 90 ? 'dir' : 'ext');
const angDiff = (a, b) => {
  let d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};
const fmtAng = a => (a > 0 ? '+' : a < 0 ? '−' : '') + Math.abs(Math.round(a)) + '°';
function hexSVG(ax) {
  const P = (a, r) => [
    (Math.cos((a * Math.PI) / 180) * r).toFixed(1),
    (Math.sin((a * Math.PI) / 180) * r).toFixed(1)
  ];
  const [x1, y1] = P(-30, 100),
    [x2, y2] = P(90, 100);
  let s = `<svg viewBox="-150 -140 300 280" role="img" aria-label="Sistema hexaxial${ax != null ? ', eixo em ' + fmtAng(ax) : ''}"><path d="M0 0L${x1} ${y1}A100 100 0 0 1 ${x2} ${y2}Z" fill="var(--okb)"/><circle r="100" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
  for (const [n, a] of [
    ['DI', 0],
    ['DII', 60],
    ['DIII', 120],
    ['aVF', 90],
    ['aVL', -30],
    ['aVR', -150]
  ]) {
    const [a1, b1] = P(a, 100),
      [a2, b2] = P(a + 180, 100),
      [lx, ly] = P(a, 123);
    s += `<line x1="${a2}" y1="${b2}" x2="${a1}" y2="${b1}" stroke="var(--mut)" stroke-width="1" stroke-dasharray="3 3"/><text x="${lx}" y="${ly}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${n}<tspan x="${lx}" dy="13" font-size="10" font-weight="500" fill="var(--mut)">${fmtAng(a).replace('+0°', '0°')}</tspan></text>`;
  }
  if (ax != null) {
    const [ex, ey] = P(ax, 90);
    s += `<line x1="0" y1="0" x2="${ex}" y2="${ey}" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="6" fill="var(--red)"/><circle r="4" fill="var(--ink)"/>`;
  }
  return s + '</svg>';
}
