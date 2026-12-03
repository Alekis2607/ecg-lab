/* ECG Lab — aba Treinar: sessões (livre, revisão do dia, caderno de erros, simulado),
   geração das questões por código, correção e comentário em camadas. */

/* ---------- blocos de comentário (também usados pelo simulador e pelo laudo) ---------- */
const fmt = x => (x == null ? '—' : typeof x === 'string' ? x : Math.round(x * 1000) + ' ms');
function metaHTML(m, full) {
  const it = [
    ['Derivação', LN(m.lead)],
    ['FC', m.hr == null ? '—' : Math.round(m.hr) + ' bpm'],
    ['PR', fmt(m.pr)],
    ['QRS', fmt(m.qrs)],
    ['QTc', fmt(m.qtc)]
  ];
  if (full) {
    it.shift();
    it.push(['Eixo do QRS', m.axis == null ? '—' : fmtAng(m.axis)]);
  }
  for (const e of m.extra) it.push(e);
  return `<ul class="meta">${it.map(([a, b]) => `<li>${a}<b>${esc(b)}</b></li>`).join('')}</ul>${m.notes.length ? `<ul class="notes">${m.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
}
const refsList = keys =>
  `<ol class="reflist">${[...new Set(keys)].map(r => `<li>${REF[r]}</li>`).join('')}</ol>`;
let tabSeq = 0;
/* abas acessíveis: [rótulo, html] */
function tabsHTML(items) {
  const id = 't' + ++tabSeq;
  return `<div class="tabs" data-tabs><div class="tablist" role="tablist">${items
    .map(
      ([l], i) =>
        `<button role="tab" id="${id}b${i}" aria-controls="${id}p${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${l}</button>`
    )
    .join('')}</div>${items
    .map(
      ([, h], i) =>
        `<div role="tabpanel" id="${id}p${i}" aria-labelledby="${id}b${i}" class="tabpanel"${i ? ' hidden' : ''}>${h}</div>`
    )
    .join('')}</div>`;
}
function bindTabs(root) {
  root.querySelectorAll('[data-tabs]').forEach(t => {
    const bs = [...t.querySelectorAll('[role=tab]')],
      ps = [...t.querySelectorAll('[role=tabpanel]')],
      sel = i => {
        bs.forEach((b, j) => {
          b.setAttribute('aria-selected', String(i === j));
          b.tabIndex = i === j ? 0 : -1;
          ps[j].hidden = i !== j;
        });
        bs[i].focus();
      };
    bs.forEach((b, i) => {
      b.onclick = () => sel(i);
      b.onkeydown = e => {
        if (e.key === 'ArrowRight') sel((i + 1) % bs.length);
        if (e.key === 'ArrowLeft') sel((i - 1 + bs.length) % bs.length);
      };
    });
  });
}
/* conteúdo do padrão: critérios visíveis; o resto em abas */
function infoHTML(p, m, full, extraRefs = []) {
  const top = `<div class="fbmain">${m ? `<div><h4>Neste traçado</h4>${metaHTML(m, full)}</div>` : ''}<div><h4>Critérios no ECG</h4><ul>${p.crit.map(c => `<li>${c}</li>`).join('')}</ul></div></div>`;
  const tabs = [
    ['Mecanismo', `<p>${p.mec}</p>`],
    ['O que indica', `<p>${p.sig}</p>`],
    ...(p.cau ? [['Causas', `<p>${p.cau}</p>`]] : []),
    ['Conduta', `<p>${p.con}</p>`],
    ['Armadilha', `<p>${p.arm}</p>`],
    ['Referências', refsList([...extraRefs, ...p.ref])]
  ];
  return top + tabsHTML(tabs);
}

/* ---------- estado da aba ---------- */
let Q = null,
  qn = 0,
  timerI,
  sess = { k: 'livre' };
const monQ = new Mon($('#monQ')),
  ekQ = new Ekg($('#ekQ'));
const weight = id => {
  const s = S.pat[id] || { n: 0, c: 0 };
  return 1 + (s.n < 3 ? 2 : 0) + 3 * (1 - (s.n ? s.c / s.n : 0.5));
};
const inView = (p, f) => p.v.includes(f === '12' ? '12' : 'm');
const grpOK = p => S.cfg.grp === 'all' || p.g === S.cfg.grp;
function pool(f) {
  return PATS.filter(p => inView(p, f) && p.lv <= S.cfg.diff && grpOK(p));
}
const laudoPool = () =>
  PATS.filter(p => p.v.includes('12') && !LAU_SKIP.includes(p.id) && p.lv <= S.cfg.diff && grpOK(p));
function wpick(list, key) {
  let tot = list.reduce((s, x) => s + weight(key(x)), 0),
    r = Math.random() * tot;
  for (const x of list) {
    r -= weight(key(x));
    if (r <= 0) return x;
  }
  return list[0];
}
/* alternativas: a correta + distratores escolhidos (conf), depois do mesmo grupo, depois quaisquer */
function mcOpts(p, f) {
  const vis = PATS.filter(x => inView(x, f)).map(x => x.id);
  const cand = [
    ...new Set([
      ...shuffle(p.conf.slice()),
      ...shuffle(PATS.filter(x => x.g === p.g).map(x => x.id)),
      ...shuffle(vis)
    ])
  ].filter(id => id !== p.id && vis.includes(id));
  return shuffle([p.id, ...cand.slice(0, 3)]).map(id => ({ id, n: PM[id].n }));
}
function show(kind) {
  $('#monQ').classList.toggle('hide', kind !== 'm');
  $('#ekQ').classList.toggle('hide', kind !== '12');
  if (kind === 'm') monQ.size();
  else if (kind === '12') ekQ.draw();
}
const TXT = {
  m: [
    'Que ritmo é este?',
    'Cada questão gera um traçado novo — FC, amplitude, eixo, intervalos e ruído mudam a cada vez. Troque a derivação do monitor se precisar.'
  ],
  12: [
    'Qual o diagnóstico deste ECG?',
    'ECG de 12 derivações com DII longo. Use o compasso para medir intervalos e voltagens.'
  ],
  eixo: [
    'Qual é o eixo elétrico?',
    'Método dos quadrantes (DI e aVF), confirmação por DII e refinamento pela derivação mais isoelétrica.'
  ],
  caso: ['Caso clínico', 'Leia o caso, interprete o traçado e decida a conduta, etapa por etapa.'],
  laudo: [
    'Laudo sistemático',
    'Leia o ECG na ordem: ritmo, FC, eixo, intervalos, condução, sobrecargas, ST-T e conclusão. Cada item é corrigido.'
  ],
  real: [
    'ECG real',
    'Traçados reais do PTB-XL, laudados por cardiologistas: o paciente como ele veio, com ruído, artefato e variação de verdade.'
  ]
};
const SESS = {
  rev: [
    'Revisão do dia',
    'Padrões que você já viu e que estão no ponto de revisar. Acertou, o intervalo até a próxima revisão aumenta; errou, ele volta hoje.'
  ],
  err: [
    'Caderno de erros',
    'As questões que você errou, com o mesmo traçado. Acertando, a questão sai do caderno.'
  ],
  sim: [
    'Simulado',
    'Questões de monitor, 12 derivações e casos, cronometradas e sem comentário até o fim. No final sai um relatório por tema.'
  ]
};
function cfgSummary() {
  const f = S.cfg.fmt,
    parts = [FMT[f]];
  if (f !== 'caso' && f !== 'laudo' && f !== 'real') parts.push(MODE[S.cfg.mode]);
  if (f !== 'real') parts.push(LV[S.cfg.diff]);
  if (f !== 'eixo' && f !== 'caso') parts.push(S.cfg.grp === 'all' ? 'Todos os temas' : GR[S.cfg.grp]);
  $('#cfgSum').innerHTML = parts.map(x => `<span class="chip">${esc(x)}</span>`).join('');
}
function setUI() {
  const f = S.cfg.fmt,
    t = sess.k === 'livre' ? TXT[f] : SESS[sess.k];
  $('#qTitle').textContent = t[0];
  $('#qSub').textContent = t[1];
  $('#rowMode').classList.toggle('hide', f === 'caso' || f === 'laudo' || f === 'real');
  $('#rowGrp').classList.toggle('hide', f === 'eixo' || f === 'caso');
  $$('#sessTabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.s === sess.k)));
  $('#cfgToggle').classList.toggle('hide', sess.k !== 'livre');
  if (sess.k !== 'livre') $('#cfgPanel').classList.add('hide');
  cfgSummary();
}
function clearQ() {
  clearInterval(timerI);
  $('#fb').innerHTML = '';
  $('#caseBox').innerHTML = '';
  monQ.allowOverlay(false);
  ekQ.allowOverlay(false);
}
function emptyState(h, btn) {
  clearQ();
  show('none');
  Q = null;
  $('#qbox').innerHTML = `<div class="empty">${h}${btn ? `<div class="row">${btn}</div>` : ''}</div>`;
  $$('#qbox [data-go]').forEach(b => (b.onclick = () => setSess(b.dataset.go)));
}

/* ---------- criação de questões ----------
   spec = { f, key, diff, seed, mode }. Sem seed, sorteia uma nova; com seed, refaz a mesma questão. */
function build(spec) {
  const f = spec.f,
    diff = spec.diff,
    seed = spec.seed || newSeed(),
    mode = spec.mode || (S.cfg.mode === 'mix' ? pick(['mc', 'open']) : S.cfg.mode);
  if (f === 'eixo') {
    seedRNG(seed);
    let cat, st, ax;
    const far = a => [-30, 90, -90, 180, -180].every(e => angDiff(a, e) > 9);
    for (let i = 0; i < 40; i++) {
      cat = pick(['normal', 'esq', 'dir', 'ext']);
      const r = { normal: [-22, 82], esq: [-85, -40], dir: [100, 172], ext: [-170, -100] }[cat];
      st = make(AXP, { ax: R(...r) }, diff);
      ax = st.meta.axis;
      if (axCat(ax) === cat && far(ax)) break;
    }
    cat = axCat(ax);
    let opts = null;
    if (mode === 'mc') {
      if (diff < 3) opts = Object.entries(AXC).map(([id, n]) => ({ id, n }));
      else {
        const c = Math.round(ax / 15) * 15,
          set = new Set([c]);
        for (const d of shuffle([30, -30, 60, -60, 90, -90, 120, 180]))
          if (set.size < 4) set.add(((c + d + 540) % 360) - 180);
        opts = shuffle([...set]).map(a => ({ id: 'a' + a, n: fmtAng(a), a }));
      }
    }
    return {
      kind: 'eixo',
      f,
      st,
      ax,
      cat,
      mode,
      opts,
      diff,
      sid: 'eixo',
      code: qCode('eixo', 'eixo', diff, seed),
      label: 'Eixo elétrico'
    };
  }
  if (f === 'caso') {
    const ci = +spec.key.slice(1),
      c = CASES[ci],
      p = PM[c.p],
      st = make(p, c.ov || {}, Math.min(diff, 2), seed),
      vs = [c.ctx, ...(c.alt || [])],
      ctx = vs[RI(0, vs.length - 1)](),
      steps = [{ q: c.q, a: c.a, exp: c.exp }, ...(c.s3 && !spec.noS3 ? [c.s3] : [])].map(s => ({
        ...s,
        opts: shuffle(s.a.map((t, i) => ({ id: 'c' + i, n: t, ok: i === 0 })))
      }));
    return {
      kind: 'caso',
      f,
      c,
      ci,
      p,
      st,
      ctx,
      step: 0,
      opts: mcOpts(p, c.show),
      steps,
      res: [],
      diff,
      sid: p.id,
      code: qCode('caso', 'c' + ci, diff, seed),
      label: 'Caso: ' + p.n
    };
  }
  const p = PM[spec.key],
    view = f === 'laudo' ? '12' : f,
    st = make(p, {}, diff, seed);
  return {
    kind: f === 'laudo' ? 'laudo' : 'pat',
    f: view,
    p,
    st,
    mode: f === 'laudo' ? 'laudo' : mode,
    opts: f !== 'laudo' && mode === 'mc' ? mcOpts(p, view) : null,
    diff,
    sid: p.id,
    code: qCode(f, p.id, diff, seed),
    label: p.n
  };
}
/* escolhe a próxima questão do treino livre */
function pickSpec() {
  if (S.cfg.fmt === 'real' && !REAL) S.cfg.fmt = 'm';
  const f = S.cfg.fmt,
    diff = S.cfg.diff;
  if (f === 'real') return pickReal();
  if (f === 'eixo') return { f, key: 'eixo', diff };
  if (f === 'caso') {
    let cs = CASES.map((c, i) => ({ c, i })).filter(x => PM[x.c.p].lv <= Math.max(2, diff));
    if (Q && Q.kind === 'caso' && cs.length > 1) cs = cs.filter(x => x.i !== Q.ci);
    return { f, key: 'c' + wpick(cs, x => x.c.p).i, diff };
  }
  let pl = f === 'laudo' ? laudoPool() : pool(f);
  if (!pl.length) {
    toast('Esse tema não tem padrões neste formato e nível — mostrando todos os temas');
    S.cfg.grp = 'all';
    $('#selGrp').value = 'all';
    save();
    pl = f === 'laudo' ? laudoPool() : pool(f);
  }
  if (Q && Q.p && pl.length > 1) pl = pl.filter(p => p.id !== Q.p.id);
  return { f, key: wpick(pl, x => x.id).id, diff };
}
/* formato para revisar um padrão: o que ele exige, ou o formato atual se servir */
function viewFor(p) {
  if (p.v === '12') return '12';
  if (p.v === 'm') return 'm';
  return S.cfg.fmt === '12' ? '12' : 'm';
}
function present(q) {
  Q = q;
  Q.t0 = performance.now();
  Q.done = false;
  qn++;
  clearQ();
  setUI();
  if (q.kind === 'caso') {
    $('#caseBox').innerHTML = `<div class="case"><h3>Caso clínico</h3><p>${esc(q.ctx)}</p></div>`;
    show(q.c.show);
    if (q.c.show === '12') ekQ.load(q.st, HL[q.p.id]);
    else monQ.load(q.st);
  } else {
    const k = q.kind === 'eixo' || q.f === '12' ? '12' : 'm';
    show(k);
    if (q.kind === 'real') ekQ.load(q.st, []);
    else if (k === '12') ekQ.load(q.st, q.p ? HL[q.p.id] : []);
    else monQ.load(q.st);
  }
  if (q.kind === 'laudo') renderLaudo();
  else renderQ();
  timerI = setInterval(() => {
    const t = $('#timer');
    if (t && Q && !Q.done) t.textContent = Math.floor((performance.now() - Q.t0) / 1000) + ' s';
  }, 500);
}
function newQ() {
  if (sess.k === 'sim') return simNext();
  if (sess.k === 'rev') {
    const due = dueList().filter(id => id !== (Q && Q.sid));
    const list = due.length ? due : dueList();
    if (!list.length) {
      const next = Object.values(S.pat)
        .map(s => s.due)
        .filter(Boolean)
        .sort((a, b) => a - b)[0];
      return emptyState(
        `<h3>Nada para revisar agora</h3><p>${next ? 'A próxima revisão fica disponível em ' + new Date(next).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + '.' : 'A revisão começa depois que você responder algumas questões.'}</p>`,
        '<button class="btn" data-go="livre">Treino livre</button>'
      );
    }
    const p = PM[list[0]];
    return start({ f: viewFor(p), key: p.id, diff: Math.max(S.cfg.diff, p.lv) });
  }
  if (sess.k === 'err') {
    const e = S.errs.find(x => !Q || x.code !== Q.code) || S.errs[0];
    if (!e)
      return emptyState(
        '<h3>Caderno de erros vazio</h3><p>Quando você errar uma questão, ela entra aqui com o mesmo traçado, para refazer depois.</p>',
        '<button class="btn" data-go="livre">Treino livre</button>'
      );
    const c = parseCode(e.code);
    if (!c) {
      delErr(e.code);
      save();
      return newQ();
    }
    return start({ ...c, mode: 'mc' });
  }
  start(pickSpec());
}
/* cria e mostra a questão; o ECG real é carregado sob demanda (assíncrono) */
let startTok = 0;
function start(spec) {
  const tok = ++startTok;
  if (spec.f === 'real') {
    /* enquanto o traçado carrega, não há questão ativa (evita responder a anterior pelo teclado) */
    Q = null;
    clearQ();
    $('#qbox').innerHTML = '<p class="muted">Carregando traçado real…</p>';
    return buildReal(spec)
      .then(q => tok === startTok && present(q))
      .catch(e => {
        toast(e.message);
        S.cfg.fmt = 'm';
        syncCfg();
        present(build(pickSpec()));
      });
  }
  present(build(spec));
}
/* abre uma questão pelo código (link, caderno de erros, relatório do simulado) */
function openCode(code, opts = {}) {
  const c = parseCode(code);
  if (!c) {
    toast('Código inválido. Formato: 12-bre-2-k3f9a');
    return false;
  }
  if (sess.k !== 'livre' && !opts.keepSess) sess = { k: 'livre' };
  start({ ...c, mode: opts.mode || 'mc' });
  return true;
}

/* ---------- renderização da questão ---------- */
const optsHTML = o =>
  `<div class="opts">${o.map((x, i) => `<button data-id="${x.id}"><span>${i + 1}</span>${esc(x.n)}</button>`).join('')}</div>`;
const KEYS =
  '<p class="keys">Atalhos: <kbd>1</kbd>–<kbd>4</kbd> responde · <kbd>Enter</kbd> próxima · <kbd>Espaço</kbd> pausa o monitor</p>';
function renderQ() {
  const b = $('#qbox');
  if (Q.kind === 'caso') {
    const n = 1 + Q.steps.length;
    b.innerHTML = `<div class="qhead"><h3>Etapa 1 de ${n} · qual o diagnóstico eletrocardiográfico?</h3><span class="timer" id="timer">0 s</span></div>${optsHTML(Q.opts)}<div id="steps"></div>${KEYS}`;
    bindOpts(b, caseStep);
    Q.cur = Q.opts;
    return;
  }
  const head =
    Q.kind === 'eixo'
      ? Q.mode === 'mc'
        ? `Questão ${qn} · ${Q.diff < 3 ? 'em que faixa está o eixo do QRS?' : 'qual o eixo do QRS?'}`
        : `Questão ${qn} · digite o eixo em graus`
      : `Questão ${qn} · ${Q.mode === 'mc' ? 'qual é o diagnóstico?' : 'escreva o padrão observado'}`;
  let h = `<div class="qhead"><h3>${head}</h3><span class="timer" id="timer">0 s</span></div>`;
  if (Q.mode === 'mc') {
    b.innerHTML = h + optsHTML(Q.opts) + KEYS;
    bindOpts(b, choose);
    Q.cur = Q.opts;
  } else {
    h += `<div class="open"><input type="text" id="ans" inputmode="${Q.kind === 'eixo' ? 'numeric' : 'text'}" placeholder="${Q.kind === 'eixo' ? 'Ex.: −45 ou +120' : 'Ex.: BDAS, IAM inferior, flutter 4:1, Mobitz I…'}" autocomplete="off" aria-label="Sua resposta"><button class="btn" id="ansGo">Responder</button><button class="btn ghost" id="ansIdk">Não sei</button></div>`;
    b.innerHTML = h;
    $('#ansGo').onclick = submitOpen;
    $('#ansIdk').onclick = () => finish(false, '');
    setTimeout(() => $('#ans').focus({ preventScroll: true }), 50);
  }
}
function bindOpts(b, fn) {
  b.querySelectorAll('.opts button').forEach(x => (x.onclick = () => fn(x.dataset.id)));
}
function mark(scope, correct, picked) {
  scope.querySelectorAll('button').forEach(x => {
    x.disabled = true;
    if (x.dataset.id === correct) x.classList.add('ok');
    else if (x.dataset.id === picked) x.classList.add('bad');
  });
}
function choose(id) {
  if (Q.done) return;
  let ok, correct;
  if (Q.kind === 'eixo') {
    if (Q.diff < 3) {
      correct = Q.cat;
      ok = id === Q.cat;
    } else {
      const best = Q.opts.reduce((a, b) => (angDiff(a.a, Q.ax) < angDiff(b.a, Q.ax) ? a : b));
      correct = best.id;
      ok = id === best.id;
    }
  } else {
    correct = Q.p.id;
    ok = id === correct;
  }
  mark($('#qbox .opts'), correct, id);
  finish(ok, null, id);
}
function submitOpen() {
  if (Q.done) return;
  const a = $('#ans').value.trim();
  if (!a) {
    $('#ans').focus();
    return;
  }
  if (Q.kind === 'eixo') {
    const n = parseFloat(
      a
        .replace('−', '-')
        .replace(',', '.')
        .replace(/[^\d.+-]/g, '')
    );
    if (isNaN(n)) {
      toast('Digite um número em graus');
      return;
    }
    finish(angDiff(n, Q.ax) <= (Q.diff >= 3 ? 15 : 20), a);
    return;
  }
  const list = PATS.filter(p => inView(p, Q.f)),
    sc = score(a, list),
    mine = sc[Q.p.id],
    mx = Math.max(...Object.values(sc));
  finish(mine > 0 && mine >= mx, a);
}
/* registra a resposta e cuida de XP, revisão e caderno de erros */
function record(ok, base) {
  stat(Q.sid, ok);
  Q.prevStreak = S.streak;
  if (!ok) addErr(Q.code, Q.sid, Q.label);
  else {
    if (sess.k === 'err' && delErr(Q.code)) setTimeout(() => toast('Questão saiu do caderno de erros'), 300);
    if (sess.k === 'rev') S.rev++;
  }
  return streakXP(ok, base);
}
function finish(ok, text, picked) {
  Q.done = true;
  Q.ok = ok;
  Q.text = text;
  Q.picked = picked;
  const secs = (performance.now() - Q.t0) / 1000;
  if (ok && Q.mode === 'open') S.open++;
  if (Q.kind === 'real') {
    S.real.n++;
    if (ok) S.real.c++;
  }
  const lvP = Q.kind === 'eixo' ? 2 : Q.p.lv;
  /* bônus de velocidade só na resposta aberta, para não premiar chute nas alternativas */
  Q.gain = record(
    ok,
    (10 + 5 * (lvP - 1)) * (Q.mode === 'open' ? 1.5 : 1) + (Q.mode === 'open' && secs < 15 ? 5 : 0)
  );
  checkAch();
  save();
  hdr();
  if ($('#ans')) $('#ans').disabled = true;
  if (sess.k === 'sim') return simAnswered(ok);
  Q.kind === 'eixo' ? renderAxisFb() : Q.kind === 'real' ? renderRealFb() : renderFb();
}
/* "Minha resposta estava certa": desfaz o erro de uma resposta aberta */
function override() {
  if (!Q || Q.ok) return;
  const s = S.pat[Q.sid],
    d = S.days[today()];
  s.c++;
  S.c++;
  if (d) d.c++;
  S.open++;
  S.streak = Q.prevStreak || 0;
  delErr(Q.code);
  schedule(Q.sid, true);
  Q.ok = true;
  Q.gain = streakXP(true, 10);
  checkAch();
  save();
  hdr();
  Q.kind === 'eixo' ? renderAxisFb() : renderFb();
}
function caseStep(id) {
  if (Q.done) return;
  const st = Q.step,
    n = 1 + Q.steps.length;
  if (st === 0) {
    const ok = id === Q.p.id;
    mark($('#qbox .opts'), Q.p.id, id);
    stat(Q.p.id, ok);
    Q.prevStreak = S.streak;
    Q.res.push({ ok, g: streakXP(ok, 10 + 5 * (Q.p.lv - 1)) });
  } else {
    const s = Q.steps[st - 1],
      right = s.opts.find(x => x.ok),
      ok = id === right.id;
    s.picked = id;
    mark($(`#step${st} .opts`), right.id, id);
    Q.res.push({ ok, g: streakXP(ok, 12) });
  }
  Q.step++;
  save();
  hdr();
  const last = Q.res[Q.res.length - 1],
    box = $('#steps');
  if (Q.step < n) {
    const s = Q.steps[Q.step - 1];
    box.insertAdjacentHTML(
      'beforeend',
      `<p class="stepres ${last.ok ? 'ok' : 'bad'}">${last.ok ? 'Correto · +' + last.g + ' XP' : st === 0 ? 'Diagnóstico: ' + esc(Q.p.n) : 'Resposta: ' + esc(Q.steps[st - 1].opts.find(x => x.ok).n)}</p><div class="qhead stephead"><h3>Etapa ${Q.step + 1} de ${n} · ${esc(s.q)}</h3></div><div id="step${Q.step}">${optsHTML(s.opts)}</div>`
    );
    bindOpts($(`#step${Q.step}`), caseStep);
    Q.cur = s.opts;
    return;
  }
  Q.done = true;
  Q.ok = Q.res.every(r => r.ok);
  S.cases.n++;
  if (Q.ok) S.cases.c++;
  else addErr(Q.code, Q.sid, Q.label);
  if (Q.ok && sess.k === 'err' && delErr(Q.code)) toast('Questão saiu do caderno de erros');
  checkAch();
  save();
  hdr();
  if (sess.k === 'sim') return simAnswered(Q.ok);
  renderFb();
}

/* ---------- comentário ---------- */
function actionsHTML(opts = {}) {
  return `<div class="next"><span class="qcode" title="Com este código você (ou quem testar) reabre exatamente este traçado">Código <code>${Q.code}</code><button class="mini" data-act="copy" aria-label="Copiar código">Copiar</button></span><span class="grow"></span>${(window.ECG_CONFIG || {}).showReport ? '<button class="btn ghost" data-act="report">Reportar problema</button>' : ''}${opts.sim === false ? '' : '<button class="btn ghost" data-act="sim">Abrir no simulador</button>'}<button class="btn" data-act="next">Próxima questão</button></div>`;
}
function bindActions(root, p, view) {
  root.querySelectorAll('[data-act]').forEach(b => {
    const a = b.dataset.act;
    b.onclick = () => {
      if (a === 'next') newQ();
      else if (a === 'copy') copyText(Q.code, 'Código copiado');
      else if (a === 'report') openReport(Q.code, Q.label);
      else if (a === 'sim') {
        simOpen(p.id, view);
        go('simulador');
      }
    };
  });
  bindTabs(root);
  const o = root.querySelector('#ovr');
  if (o) o.onclick = override;
}
function afterAnswer(k) {
  if (k === '12') {
    ekQ.allowOverlay(true);
    ekQ.setOverlay(true);
  } else monQ.allowOverlay(true);
  $('#fb').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
}
function renderFb() {
  const p = Q.p,
    m = Q.st.meta,
    full = Q.kind === 'caso' ? Q.c.show === '12' : Q.f === '12';
  let h;
  if (Q.kind === 'caso') {
    const nOk = Q.res.filter(r => r.ok).length,
      g = Q.res.reduce((a, r) => a + r.g, 0);
    const steps = Q.steps
      .map((s, i) => {
        const right = s.opts.find(x => x.ok),
          wrong = s.picked !== right.id;
        return `<div class="conduta"><h4>Etapa ${i + 2}: ${esc(right.n)}</h4>${wrong ? `<p class="you">Você escolheu: ${esc(s.opts.find(x => x.id === s.picked).n)}.</p>` : ''}<p>${esc(s.exp)}</p></div>`;
      })
      .join('');
    h = `<div class="fb ${Q.ok ? 'ok' : 'bad'}"><div class="fbh"><strong>${Q.ok ? 'Caso resolvido · +' + g + ' XP' : nOk ? `Acertou ${nOk} de ${Q.res.length} etapas` : 'Não foi dessa vez'}</strong><span class="ans">${esc(p.n)}${m.variant ? ' — ' + esc(m.variant) : ''}</span></div>${steps}${infoHTML(p, m, full, [...(Q.c.ref || []), ...(Q.c.s3 ? Q.c.s3.ref : [])])}${actionsHTML()}</div>`;
  } else {
    h = `<div class="fb ${Q.ok ? 'ok' : 'bad'}"><div class="fbh"><strong>${Q.ok ? 'Correto · +' + Q.gain + ' XP' : 'Não foi dessa vez'}</strong><span class="ans">${esc(p.n)}${m.variant ? ' — ' + esc(m.variant) : ''}</span></div>
    ${Q.mode === 'open' ? `<p class="you">Você escreveu: “${esc(Q.text || 'não sei')}”${!Q.ok && Q.text ? ' <button class="btn ghost small" id="ovr">Minha resposta estava certa</button>' : ''}</p>` : ''}
    ${!Q.ok && Q.picked ? `<div class="diff"><b>Você marcou ${esc(PM[Q.picked].n)}.</b> Como diferenciar: ${esc(PM[Q.picked].arm)}</div>` : ''}${infoHTML(p, m, full)}${actionsHTML()}</div>`;
  }
  $('#fb').innerHTML = h;
  bindActions($('#fb'), p, full ? '12' : 'm');
  afterAnswer(full ? '12' : 'm');
}
function renderAxisFb() {
  const m = Q.st.meta,
    net = m.net,
    nv = L => net[L].mx + net[L].mn,
    sg = L => {
      const x = nv(L) * 10;
      return (x >= 0 ? 'positivo (+' : 'negativo (−') + Math.abs(x).toFixed(0) + ' mm)';
    };
  const limbs = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF'],
    LA = { I: 0, II: 60, III: 120, aVR: -150, aVL: -30, aVF: 90 },
    iso = limbs.reduce((a, b) =>
      Math.abs(angDiff(LA[a], Q.ax) - 90) < Math.abs(angDiff(LA[b], Q.ax) - 90) ? a : b
    );
  const quad =
    nv('I') >= 0
      ? nv('aVF') >= 0
        ? 'DI e aVF positivos → quadrante inferior esquerdo (0° a +90°)'
        : 'DI positivo e aVF negativo → entre 0° e −90°; DII decide se passa de −30°'
      : nv('aVF') >= 0
        ? 'DI negativo e aVF positivo → entre +90° e +180°'
        : 'DI e aVF negativos → quadrante extremo (−90° a ±180°)';
  const h = `<div class="fb ${Q.ok ? 'ok' : 'bad'}"><div class="fbh"><strong>${Q.ok ? 'Correto · +' + Q.gain + ' XP' : 'Não foi dessa vez'}</strong><span class="ans">Eixo ≈ ${fmtAng(Q.ax)} — ${AXC[Q.cat]}</span></div>
   ${Q.mode === 'open' ? `<p class="you">Você respondeu: ${esc(Q.text || 'não sei')} (tolerância de ±${Q.diff >= 3 ? 15 : 20}°)${!Q.ok && Q.text ? ' <button class="btn ghost small" id="ovr">Considerar correta</button>' : ''}</p>` : ''}
   <div class="fbmain"><div><div class="axfig">${hexSVG(Q.ax)}</div><h4>Neste traçado (soma R − S)</h4><ul><li>DI: ${sg('I')}</li><li>aVF: ${sg('aVF')}</li><li>DII: ${sg('II')}</li><li>Mais isoelétrica: <b>${LN(iso)}</b> → eixo perpendicular a ela</li></ul></div>
   <div><h4>Raciocínio</h4><p>${quad}.</p><h4>Método passo a passo</h4><ol>${EIXO.steps.map(s => `<li>${s}</li>`).join('')}</ol><h4>Causas desta faixa</h4><p>${EIXO.cau[Q.cat]}</p></div></div>${tabsHTML([['Referências', refsList(['SBC22', 'BRAUN'])]])}${actionsHTML({ sim: false })}</div>`;
  $('#fb').innerHTML = h;
  bindActions($('#fb'));
  afterAnswer('12');
}

/* ---------- simulado ---------- */
const SIM_T = 90; /* segundos por questão, em média */
function simSetup() {
  clearQ();
  show('none');
  Q = null;
  $('#simBar').innerHTML = '';
  const last = S.sims[0];
  $('#qbox').innerHTML =
    `<div class="simsetup"><h3>Montar simulado</h3><p>Mistura questões de monitor, de 12 derivações e casos clínicos (diagnóstico e conduta), no nível e no tema escolhidos. O tempo total é de ${SIM_T} s por questão. Você só vê o gabarito comentado no fim.</p>
   <div class="cfgrow"><span class="cfglab">Questões</span><div class="seg" id="segSimN">${[10, 20, 30, 40].map(n => `<button data-n="${n}" aria-pressed="${n === S.cfg.simN}">${n}</button>`).join('')}</div></div>
   <div class="cfgrow"><span class="cfglab">Dificuldade</span><div class="seg" id="segSimD">${[1, 2, 3].map(d => `<button data-d="${d}" aria-pressed="${d === S.cfg.diff}">${LV[d]}</button>`).join('')}</div></div>
   <div class="cfgrow"><label class="cfglab" for="simG">Tema</label><select id="simG"><option value="all">Todos os temas</option>${Object.entries(
     GR
   )
     .map(([k, v]) => `<option value="${k}"${S.cfg.grp === k ? ' selected' : ''}>${v}</option>`)
     .join('')}</select></div>
   <div class="row"><button class="btn" id="simGo">Começar simulado</button>${last ? `<span class="muted">Último: ${last.c}/${last.n} (${Math.round((last.c / last.n) * 100)}%) em ${new Date(last.t).toLocaleDateString('pt-BR')}</span>` : ''}</div></div>`;
  $$('#segSimN button').forEach(
    b =>
      (b.onclick = () => {
        S.cfg.simN = +b.dataset.n;
        save();
        $$('#segSimN button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      })
  );
  $$('#segSimD button').forEach(
    b =>
      (b.onclick = () => {
        S.cfg.diff = +b.dataset.d;
        save();
        $$('#segSimD button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        syncCfg();
      })
  );
  $('#simG').onchange = e => {
    S.cfg.grp = e.target.value;
    $('#selGrp').value = S.cfg.grp;
    save();
  };
  $('#simGo').onclick = simStart;
}
function simStart() {
  const n = S.cfg.simN,
    diff = S.cfg.diff,
    specs = [];
  const pm = PATS.filter(p => p.lv <= diff && grpOK(p) && inView(p, 'm')),
    p12 = PATS.filter(p => p.lv <= diff && grpOK(p) && inView(p, '12')),
    cs = CASES.map((c, i) => ({ c, i })).filter(x => PM[x.c.p].lv <= Math.max(2, diff) && grpOK(PM[x.c.p]));
  const used = new Set();
  for (let i = 0; i < n; i++) {
    const kinds = [
      ...(pm.length ? ['m'] : []),
      ...(p12.length ? ['12'] : []),
      ...(cs.length ? ['caso'] : [])
    ];
    const k = kinds[i % kinds.length];
    if (k === 'caso') {
      let x = shuffle(cs.slice()).find(x => !used.has('c' + x.i)) || pick(cs);
      used.add('c' + x.i);
      specs.push({ f: 'caso', key: 'c' + x.i, diff, noS3: true, mode: 'mc' });
    } else {
      const L = k === 'm' ? pm : p12,
        cand = L.filter(p => !used.has(k + p.id)),
        p = wpick(cand.length ? cand : L, x => x.id);
      used.add(k + p.id);
      specs.push({ f: k, key: p.id, diff, mode: 'mc' });
    }
  }
  sess = { k: 'sim', specs: shuffle(specs), i: -1, items: [], t0: Date.now(), dur: n * SIM_T };
  simNext();
}
function simTick() {
  if (sess.k !== 'sim') return;
  const left = Math.max(0, sess.dur - (Date.now() - sess.t0) / 1000),
    mm = Math.floor(left / 60),
    ss = Math.floor(left % 60);
  const el = $('#simLeft');
  if (el) {
    el.textContent = `${mm}:${String(ss).padStart(2, '0')}`;
    el.classList.toggle('low', left < 60);
  }
  if (left <= 0) simEnd(true);
}
function simNext() {
  if (!sess.specs) return simSetup();
  sess.i++;
  if (sess.i >= sess.specs.length) return simEnd();
  const sp = sess.specs[sess.i];
  present(build(sp));
  $('#simBar').innerHTML =
    `<div class="simbar"><b>Questão ${sess.i + 1} de ${sess.specs.length}</b><div class="pbar"><i style="width:${(sess.i / sess.specs.length) * 100}%"></i></div><span>Tempo restante <b id="simLeft" class="num"></b></span><button class="btn ghost small" id="simStop">Encerrar</button></div>`;
  $('#simStop').onclick = () => simEnd(true);
  clearInterval(sess.tick);
  sess.tick = setInterval(simTick, 500);
  simTick();
}
function simAnswered(ok) {
  sess.items.push({
    code: Q.code,
    id: Q.sid,
    label: Q.label,
    g: PM[Q.sid].g,
    ok,
    f: Q.kind === 'caso' ? 'caso' : Q.f
  });
  setTimeout(simNext, 350);
}
function simEnd(early) {
  if (sess.k !== 'sim' || !sess.specs) return;
  clearInterval(sess.tick);
  const items = sess.items,
    n = sess.specs.length,
    c = items.filter(x => x.ok).length,
    dur = Math.round((Date.now() - sess.t0) / 1000);
  for (let i = items.length; i < n; i++) {
    const sp = sess.specs[i],
      id = sp.f === 'caso' ? CASES[+sp.key.slice(1)].p : sp.key;
    items.push({ code: null, id, label: PM[id].n, g: PM[id].g, ok: false, f: sp.f, skip: 1 });
  }
  const res = { t: Date.now(), n, c, dur, diff: S.cfg.diff, grp: S.cfg.grp, items };
  S.sims.unshift(res);
  if (S.sims.length > 30) S.sims.length = 30;
  checkAch();
  save();
  sess = { k: 'sim' };
  clearQ();
  show('none');
  Q = null;
  $('#simBar').innerHTML = '';
  $('#qbox').innerHTML = simReport(res, early);
  bindSimReport($('#qbox'));
}
function simReport(r, early) {
  const pct = Math.round((r.c / r.n) * 100),
    by = {};
  for (const it of r.items) {
    const b = by[it.g] || (by[it.g] = { n: 0, c: 0 });
    b.n++;
    if (it.ok) b.c++;
  }
  const rows = Object.entries(by)
    .sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n)
    .map(([g, b]) => {
      const a = b.c / b.n;
      return `<div class="prow"><span>${GR[g]}</span><div class="pbar"><i style="width:${a * 100}%;background:${a < 0.5 ? 'var(--bad)' : a < 0.8 ? 'var(--warn)' : 'var(--ok)'}"></i></div><span class="num">${b.c}/${b.n}</span></div>`;
    })
    .join('');
  const list = r.items
    .map(
      (it, i) =>
        `<li class="${it.ok ? 'ok' : 'bad'}"><span class="mk" aria-label="${it.ok ? 'certa' : 'errada'}">${it.ok ? '✓' : '✗'}</span><span>${i + 1}. ${esc(it.label)} <small>${FMT[it.f] || ''}</small></span>${it.code ? `<button class="mini" data-code="${it.code}">Rever</button>` : '<small class="muted">sem resposta</small>'}</li>`
    )
    .join('');
  return `<div class="simrep"><div class="qhead"><h3>Resultado do simulado${early ? ' (encerrado antes do fim)' : ''}</h3><span class="timer">${Math.floor(r.dur / 60)} min ${r.dur % 60} s</span></div>
   <div class="stats"><div>Acertos<b>${r.c}/${r.n}</b></div><div>Aproveitamento<b>${pct}%</b></div><div>Tempo por questão<b>${Math.round(r.dur / r.n)} s</b></div></div>
   <h4>Por tema — pontos fracos primeiro</h4>${rows}
   <h4>Questões</h4><p class="muted">“Rever” abre a questão com o mesmo traçado e o comentário completo. As erradas já entraram no caderno de erros.</p><ol class="simlist">${list}</ol>
   <div class="row"><button class="btn" data-again>Novo simulado</button><button class="btn ghost" data-go="livre">Voltar ao treino livre</button></div></div>`;
}
function bindSimReport(root) {
  root.querySelectorAll('[data-code]').forEach(b => (b.onclick = () => openCode(b.dataset.code)));
  const a = root.querySelector('[data-again]');
  if (a) a.onclick = () => setSess('sim');
  root.querySelectorAll('[data-go]').forEach(b => (b.onclick = () => setSess(b.dataset.go)));
}

/* ---------- sessões e configurações ---------- */
function setSess(k) {
  if (sess.k === 'sim' && sess.specs && k !== 'sim') {
    clearInterval(sess.tick);
    toast('Simulado interrompido (não foi salvo)');
  }
  sess = { k };
  $('#simBar').innerHTML = '';
  setUI();
  if (k === 'sim') simSetup();
  else newQ();
}
function seg(id, attr, key, cb) {
  const el = $(id);
  el.querySelectorAll('button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset[attr] == String(S.cfg[key])));
    b.onclick = () => {
      S.cfg[key] = key === 'diff' ? +b.dataset[attr] : b.dataset[attr];
      save();
      seg(id, attr, key, cb);
      (cb || newQ)();
    };
  });
}
function syncCfg() {
  seg('#segFmt', 'f', 'fmt');
  seg('#segMode', 'm', 'mode');
  seg('#segDiff', 'd', 'diff');
  $('#selGrp').value = S.cfg.grp;
  cfgSummary();
}
$('#selGrp').innerHTML =
  '<option value="all">Todos os temas</option>' +
  Object.entries(GR)
    .map(([k, v]) => `<option value="${k}">${v}</option>`)
    .join('');
$('#selGrp').onchange = e => {
  S.cfg.grp = e.target.value;
  save();
  newQ();
};
$('#cfgToggle').onclick = () => {
  const p = $('#cfgPanel'),
    open = p.classList.toggle('hide') === false;
  $('#cfgToggle').setAttribute('aria-expanded', String(open));
};
$$('#sessTabs button').forEach(b => (b.onclick = () => setSess(b.dataset.s)));
syncCfg();
