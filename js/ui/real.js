/* ECG Lab — modo "ECG real": traçados do PTB-XL (PhysioNet), laudados por cardiologistas.
   O índice (data/reais/index.js) define window.ECG_REAL; cada traçado fica num arquivo próprio
   (data/reais/r<id>.js), carregado só quando a questão aparece. Funciona com o index.html aberto direto. */
const REAL = window.ECG_REAL || null;
const REAL_IDS = REAL ? new Set(REAL.recs.map(r => r.p)) : new Set();
const realById = REAL ? Object.fromEntries(REAL.recs.map(r => [r.id, r])) : {};
const realCache = new Map();
const realWait = new Map();
/* chamado por cada arquivo r<id>.js */
window.ECG_REAL_PUT = (id, d) => {
  const w = realWait.get(id);
  if (w) w(d);
};
function loadReal(id) {
  if (realCache.has(id)) return Promise.resolve(realCache.get(id));
  return new Promise((ok, bad) => {
    const s = document.createElement('script');
    realWait.set(id, d => {
      realWait.delete(id);
      s.remove();
      const st = realSt(id, d);
      realCache.set(id, st);
      if (realCache.size > 20) realCache.delete(realCache.keys().next().value);
      ok(st);
    });
    s.src = `data/reais/r${id}.js`;
    s.onerror = () => {
      realWait.delete(id);
      bad(new Error('Não foi possível abrir o traçado real ' + id));
    };
    document.head.appendChild(s);
  });
}
/* converte o arquivo (base64 de int16 em µV, derivação após derivação) para o formato dos traçados */
function realSt(id, d) {
  const bin = atob(d),
    u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const i16 = new Int16Array(u8.buffer),
    n = REAL.n || i16.length / 12,
    noisy = {};
  REAL.leads.forEach((L, k) => {
    const a = new Float32Array(n);
    for (let i = 0; i < n; i++) a[i] = i16[k * n + i] / 1000;
    noisy[L] = a;
  });
  const rpk = detectR(noisy),
    rr = [];
  for (let i = 1; i < rpk.length; i++) rr.push(rpk[i] - rpk[i - 1]);
  const med = rr.length ? rr.slice().sort((a, b) => a - b)[rr.length >> 1] : null;
  return {
    noisy,
    clean: noisy,
    t0: 0,
    meta: {
      real: true,
      rec: realById[id],
      lead: 'II',
      hr: med ? 60 / med : null,
      rpk,
      pr: null,
      qrs: null,
      qtc: null,
      axis: null,
      net: {},
      notes: [],
      variant: '',
      extra: [],
      lau: null,
      beats: [],
      ps: [],
      spk: [],
      cont: false
    }
  };
}
/* detecção simples de QRS: energia da derivada somada nas 12 derivações, limiar adaptativo e
   período refratário de 250 ms; serve para o compasso encaixar e para estimar a FC */
function detectR(sig) {
  const L = Object.keys(sig),
    n = sig[L[0]].length,
    e = new Float32Array(n);
  for (const k of L) {
    const a = sig[k];
    for (let i = 1; i < n; i++) e[i] += Math.abs(a[i] - a[i - 1]);
  }
  const w = 10,
    sm = new Float32Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += e[i] - (i >= w ? e[i - w] : 0);
    sm[i] = acc / w;
  }
  const sorted = Array.from(sm).sort((a, b) => a - b),
    thr = sorted[Math.floor(n * 0.98)] * 0.45,
    out = [];
  let i = 0;
  while (i < n) {
    if (sm[i] > thr) {
      let j = i,
        best = i;
      while (j < n && j < i + 40) {
        if (sm[j] > sm[best]) best = j;
        j++;
      }
      /* pico do QRS na derivação II (ou a de maior amplitude) dentro da janela */
      let pk = best,
        mv = 0;
      for (let k = Math.max(0, best - 15); k < Math.min(n, best + 15); k++) {
        const v = Math.abs(sig.II ? sig.II[k] : sig[L[0]][k]);
        if (v > mv) {
          mv = v;
          pk = k;
        }
      }
      out.push(pk / FS);
      i = best + Math.round(0.25 * FS);
    } else i++;
  }
  return out;
}
const realPats = () => PATS.filter(p => REAL_IDS.has(p.id));
/* alternativas só entre padrões que existem no banco real, para os distratores serem plausíveis */
function realOpts(p) {
  const ok = id => id !== p.id && REAL_IDS.has(id);
  const cand = [
    ...new Set([
      ...shuffle(p.conf.filter(ok)),
      ...shuffle(PATS.filter(x => x.g === p.g && ok(x.id)).map(x => x.id)),
      ...shuffle(
        realPats()
          .map(x => x.id)
          .filter(ok)
      )
    ])
  ];
  return shuffle([p.id, ...cand.slice(0, 3)]).map(id => ({ id, n: PM[id].n }));
}
function pickReal() {
  let ps = realPats().filter(grpOK);
  if (!ps.length) ps = realPats();
  if (Q && Q.p && ps.length > 1) ps = ps.filter(p => p.id !== Q.p.id);
  const p = wpick(ps, x => x.id),
    recs = REAL.recs.filter(r => r.p === p.id);
  return { f: 'real', key: 'r' + pick(recs).id, diff: 1 };
}
async function buildReal(spec) {
  const id = +spec.key.slice(1),
    rec = realById[id];
  if (!rec) throw new Error('Traçado real não encontrado: ' + spec.key);
  const st = await loadReal(id),
    p = PM[rec.p];
  return {
    kind: 'real',
    f: '12',
    p,
    st,
    rec,
    mode: 'mc',
    opts: realOpts(p),
    diff: 1,
    sid: p.id,
    code: `real-r${id}-1-1`,
    label: 'ECG real: ' + p.n
  };
}
function realInfoHTML(rec) {
  const codes = Object.entries(rec.scp)
    .map(
      ([k, v]) =>
        `<li><b>${esc(k)}</b> — ${esc((REAL.scp && REAL.scp[k]) || '')}${v ? ` <span class="muted">(${Math.round(v)}%)</span>` : ''}</li>`
    )
    .join('');
  return `<div class="realbox"><h4>Laudo original (PTB-XL)</h4><p class="rep">“${esc(rec.rep)}”</p><p class="muted small">Laudo do registro original, em geral em alemão. Abaixo, os diagnósticos padronizados (SCP-ECG) atribuídos pelos cardiologistas; o percentual é a confiança informada (0 = não informada).</p><ul>${codes}</ul><p class="muted small">Registro PTB-XL nº ${rec.id} · ${rec.sex === 'F' ? 'mulher' : 'homem'}${rec.age && rec.age < 120 ? ', ' + rec.age + ' anos' : ''} · 10 s, 12 derivações (reamostrado para 250 Hz)</p></div>`;
}
function renderRealFb() {
  const p = Q.p,
    m = Q.st.meta;
  const est = m.hr ? `<ul class="meta"><li>FC estimada<b>${Math.round(m.hr)} bpm</b></li></ul>` : '';
  const h = `<div class="fb ${Q.ok ? 'ok' : 'bad'}"><div class="fbh"><strong>${Q.ok ? 'Correto · +' + Q.gain + ' XP' : 'Não foi dessa vez'}</strong><span class="ans">${esc(p.n)}</span><span class="tag real">ECG real</span></div>
   ${!Q.ok && Q.picked ? `<div class="diff"><b>Você marcou ${esc(PM[Q.picked].n)}.</b> Como diferenciar: ${esc(PM[Q.picked].arm)}</div>` : ''}
   <div class="fbmain"><div>${realInfoHTML(Q.rec)}${est}</div><div><h4>Critérios no ECG</h4><ul>${p.crit.map(c => `<li>${c}</li>`).join('')}</ul></div></div>
   ${tabsHTML([
     ['Mecanismo', `<p>${p.mec}</p>`],
     ['O que indica', `<p>${p.sig}</p>`],
     ...(p.cau ? [['Causas', `<p>${p.cau}</p>`]] : []),
     ['Conduta', `<p>${p.con}</p>`],
     ['Armadilha', `<p>${p.arm}</p>`],
     ['Referências', refsList(['PTBXL20', 'PTBXL103', 'PHYSIONET', ...p.ref])]
   ])}${actionsHTML()}</div>`;
  $('#fb').innerHTML = h;
  bindActions($('#fb'), p, '12');
  $('#fb').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
}

if (!REAL) $$('#segFmt [data-f=real]').forEach(b => b.remove());
