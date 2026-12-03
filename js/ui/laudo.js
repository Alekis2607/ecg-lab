/* ECG Lab — laudo sistemático: o aluno lê o ECG item por item e cada item é corrigido
   contra o próprio traçado (FC, eixo, PR, QRS, QTc) e contra o gabarito do padrão (window.ECG_LAU). */
const LF = {
  rit: [
    'Ritmo',
    [
      ['sinusal', 'Sinusal'],
      ['fa', 'Fibrilação atrial'],
      ['flutter', 'Flutter atrial'],
      ['juncional', 'Juncional'],
      ['marcapasso', 'Marcapasso'],
      ['outro', 'Outro']
    ]
  ],
  eixo: ['Eixo', Object.entries(AXC)],
  pr: [
    'Intervalo PR',
    [
      ['normal', 'Normal (120–200 ms)'],
      ['curto', 'Curto (< 120 ms)'],
      ['longo', 'Prolongado (> 200 ms)'],
      ['na', 'Não se aplica (sem P conduzida)']
    ]
  ],
  qrs: [
    'Duração do QRS',
    [
      ['normal', 'Estreito (< 120 ms)'],
      ['largo', 'Largo (≥ 120 ms)']
    ]
  ],
  qtc: [
    'QTc',
    [
      ['normal', 'Normal'],
      ['longo', 'Prolongado (> 460 ms)'],
      ['curto', 'Curto (< 350 ms)']
    ]
  ],
  cond: [
    'Distúrbio de condução',
    [
      ['nenhum', 'Nenhum'],
      ['bav1', 'BAV 1º grau'],
      ['bav2', 'BAV 2º grau'],
      ['brd', 'BRD'],
      ['bre', 'BRE'],
      ['bdas', 'BDAS'],
      ['bdpi', 'BDPI'],
      ['brdbdas', 'BRD + BDAS'],
      ['wpw', 'Pré-excitação']
    ]
  ],
  stt: [
    'Repolarização (ST-T)',
    [
      ['normal', 'Normal'],
      ['supra', 'Supra de ST'],
      ['infra', 'Infra de ST'],
      ['tneg', 'T invertida'],
      ['tapic', 'T apiculada / hiperaguda'],
      ['tu', 'T achatada com onda U'],
      ['sec', 'Alteração secundária (bloqueio, sobrecarga, marcapasso)'],
      ['outro', 'Outra alteração']
    ]
  ]
};
const SOB = [
  ['sae', 'SAE'],
  ['sad', 'SAD'],
  ['sve', 'SVE'],
  ['svd', 'SVD']
];
const optLabel = (k, v) => (LF[k][1].find(x => x[0] === v) || [, v])[1];

/* gabarito deste traçado: cada item vira uma lista de respostas aceitas e uma explicação */
function laudoKey(p, m) {
  const L = Object.assign(
      { rit: 'sinusal', cond: 'nenhum', sob: [], stt: 'normal' },
      LAU[p.id] || {},
      m.lau || {}
    ),
    arr = x => (Array.isArray(x) ? x : [x]),
    num = x => typeof x === 'number',
    near = (x, lim, tol) => Math.abs(x - lim) <= tol;
  const k = {};
  k.rit = { ok: arr(L.rit), why: 'Pelo padrão: ' + p.n };
  const hr = m.hr || 0;
  k.fc = {
    hr,
    tol: Math.max(5, hr * 0.1),
    why: `FC do traçado ≈ ${Math.round(hr)} bpm (aceita ± ${Math.round(Math.max(5, hr * 0.1))})`
  };
  const ax = m.axis,
    c = axCat(ax),
    ea = [c];
  /* perto de um limite de faixa (até 8°), as duas faixas vizinhas são aceitas */
  for (const b of [-30, 90, -90, 180])
    if (angDiff(ax, b) <= 8) ea.push(axCat(b - 1), axCat(b + 1 > 180 ? b + 1 - 360 : b + 1));
  k.eixo = { ok: [...new Set(ea)], why: `Eixo ≈ ${fmtAng(ax)}` };
  if (!num(m.pr))
    k.pr = {
      ok: ['na'],
      why: m.pr === 'variável' ? 'PR variável: não há um PR único' : 'Sem P conduzida com PR fixo'
    };
  else {
    const pr = m.pr,
      o = [pr < 0.12 ? 'curto' : pr > 0.2 ? 'longo' : 'normal'];
    if (near(pr, 0.12, 0.01)) o.push('curto', 'normal');
    if (near(pr, 0.2, 0.01)) o.push('normal', 'longo');
    k.pr = { ok: [...new Set(o)], why: `PR ≈ ${fmt(pr)}` };
  }
  if (!num(m.qrs)) k.qrs = { ok: ['largo', 'normal'], why: 'QRS variável' };
  else {
    const q = m.qrs,
      o = [q >= 0.12 ? 'largo' : 'normal'];
    if (near(q, 0.12, 0.006)) o.push('largo', 'normal');
    k.qrs = { ok: [...new Set(o)], why: `QRS ≈ ${fmt(q)}` };
  }
  if (!num(m.qtc)) k.qtc = { ok: ['normal', 'longo', 'curto'], why: 'QTc não aplicável' };
  else {
    const q = m.qtc,
      o = [q > 0.46 ? 'longo' : q < 0.35 ? 'curto' : 'normal'];
    if (near(q, 0.46, 0.01)) o.push('normal', 'longo');
    if (near(q, 0.35, 0.01)) o.push('normal', 'curto');
    k.qtc = { ok: [...new Set(o)], why: `QTc ≈ ${fmt(q)} (Bazett)` };
  }
  const cond = arr(L.cond);
  /* PR > 200 ms sem outro distúrbio também é BAV de 1º grau (ex.: hipotermia, efeito digitálico) */
  if (cond.includes('nenhum') && num(m.pr) && m.pr > 0.2) cond.push('bav1');
  if (cond.includes('bav1') && num(m.pr) && near(m.pr, 0.2, 0.01)) cond.push('nenhum');
  k.cond = {
    ok: [...new Set(cond)],
    why: cond[0] === 'nenhum' ? 'Sem distúrbio de condução' : 'Pelo padrão: ' + p.n
  };
  k.sob = {
    ok: [...L.sob].sort(),
    why: L.sob.length ? 'Sobrecargas: ' + L.sob.map(s => s.toUpperCase()).join(' + ') : 'Sem sobrecargas'
  };
  k.stt = { ok: arr(L.stt), why: 'Pelo padrão: ' + p.n + (m.variant ? ' — ' + m.variant : '') };
  k.concl = { ok: [p.id], why: p.n };
  return k;
}
function renderLaudo() {
  const sel = (k, nm) =>
    `<label class="lf"><span>${nm}</span><select name="${k}" required><option value="">Escolha…</option>${LF[k][1].map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></label>`;
  const pool = PATS.filter(p => p.v.includes('12') && !LAU_SKIP.includes(p.id)).sort((a, b) =>
    a.n.localeCompare(b.n, 'pt')
  );
  $('#qbox').innerHTML =
    `<div class="qhead"><h3>Questão ${qn} · faça o laudo deste ECG</h3><span class="timer" id="timer">0 s</span></div>
  <form class="laudo" id="laudoF">
    ${sel('rit', '1. Ritmo')}
    <label class="lf"><span>2. FC (bpm)</span><input type="number" name="fc" min="10" max="300" inputmode="numeric" required placeholder="Ex.: 75"></label>
    ${sel('eixo', '3. Eixo')}
    ${sel('pr', '4. Intervalo PR')}
    ${sel('qrs', '5. Duração do QRS')}
    ${sel('qtc', '6. QTc')}
    ${sel('cond', '7. Distúrbio de condução')}
    <fieldset class="lf"><legend>8. Sobrecargas</legend><div class="checks">${SOB.map(([v, l]) => `<label><input type="checkbox" name="sob" value="${v}"> ${l}</label>`).join('')}</div></fieldset>
    ${sel('stt', '9. Repolarização (ST-T)')}
    <label class="lf wide"><span>10. Conclusão</span><select name="concl" required><option value="">Escolha o diagnóstico…</option>${pool.map(p => `<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select></label>
    <div class="row wide"><button class="btn" type="submit">Corrigir laudo</button><span class="muted">Dica: use o compasso para medir FC, PR, QRS e QT antes de responder.</span></div>
  </form>`;
  $('#laudoF').onsubmit = e => {
    e.preventDefault();
    gradeLaudo(new FormData(e.target));
  };
}
function gradeLaudo(fd) {
  if (Q.done) return;
  const p = Q.p,
    m = Q.st.meta,
    k = laudoKey(p, m),
    ans = {
      rit: fd.get('rit'),
      fc: +fd.get('fc'),
      eixo: fd.get('eixo'),
      pr: fd.get('pr'),
      qrs: fd.get('qrs'),
      qtc: fd.get('qtc'),
      cond: fd.get('cond'),
      sob: fd.getAll('sob').sort(),
      stt: fd.get('stt'),
      concl: fd.get('concl')
    };
  const rows = [
    [
      'Ritmo',
      optLabel('rit', ans.rit),
      k.rit.ok.map(v => optLabel('rit', v)).join(' ou '),
      k.rit.ok.includes(ans.rit),
      k.rit.why
    ],
    ['FC', ans.fc + ' bpm', Math.round(k.fc.hr) + ' bpm', Math.abs(ans.fc - k.fc.hr) <= k.fc.tol, k.fc.why],
    [
      'Eixo',
      optLabel('eixo', ans.eixo),
      k.eixo.ok.map(v => optLabel('eixo', v)).join(' ou '),
      k.eixo.ok.includes(ans.eixo),
      k.eixo.why
    ],
    [
      'PR',
      optLabel('pr', ans.pr),
      k.pr.ok.map(v => optLabel('pr', v)).join(' ou '),
      k.pr.ok.includes(ans.pr),
      k.pr.why
    ],
    [
      'QRS',
      optLabel('qrs', ans.qrs),
      k.qrs.ok.map(v => optLabel('qrs', v)).join(' ou '),
      k.qrs.ok.includes(ans.qrs),
      k.qrs.why
    ],
    [
      'QTc',
      optLabel('qtc', ans.qtc),
      k.qtc.ok.map(v => optLabel('qtc', v)).join(' ou '),
      k.qtc.ok.includes(ans.qtc),
      k.qtc.why
    ],
    [
      'Condução',
      optLabel('cond', ans.cond),
      k.cond.ok.map(v => optLabel('cond', v)).join(' ou '),
      k.cond.ok.includes(ans.cond),
      k.cond.why
    ],
    [
      'Sobrecargas',
      ans.sob.length ? ans.sob.map(s => s.toUpperCase()).join(' + ') : 'Nenhuma',
      k.sob.ok.length ? k.sob.ok.map(s => s.toUpperCase()).join(' + ') : 'Nenhuma',
      ans.sob.join() === k.sob.ok.join(),
      k.sob.why
    ],
    [
      'ST-T',
      optLabel('stt', ans.stt),
      k.stt.ok.map(v => optLabel('stt', v)).join(' ou '),
      k.stt.ok.includes(ans.stt),
      k.stt.why
    ],
    ['Conclusão', PM[ans.concl] ? PM[ans.concl].n : '—', p.n, ans.concl === p.id, k.concl.why]
  ];
  const nOk = rows.filter(r => r[3]).length,
    frac = nOk / rows.length,
    ok = frac >= 0.8;
  Q.done = true;
  Q.ok = ok;
  S.laudo.n++;
  if (ok) S.laudo.good++;
  /* a estatística do padrão conta a conclusão; o caderno de erros recebe o laudo se ficou abaixo de 80% */
  stat(p.id, ans.concl === p.id);
  Q.prevStreak = S.streak;
  if (!ok) addErr(Q.code, p.id, 'Laudo: ' + p.n);
  else if (sess.k === 'err' && delErr(Q.code)) toast('Questão saiu do caderno de erros');
  Q.gain = streakXP(ok, Math.round(10 + 20 * frac));
  checkAch();
  save();
  hdr();
  $('#laudoF')
    .querySelectorAll('select,input,button')
    .forEach(x => (x.disabled = true));
  const tbl = `<table class="ltab"><thead><tr><th>Item</th><th>Seu laudo</th><th>Esperado</th><th>Medida</th></tr></thead><tbody>${rows
    .map(
      r =>
        `<tr class="${r[3] ? 'ok' : 'bad'}"><td><span class="mk" aria-label="${r[3] ? 'certo' : 'errado'}">${r[3] ? '✓' : '✗'}</span>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="muted">${esc(r[4])}</td></tr>`
    )
    .join('')}</tbody></table>`;
  $('#fb').innerHTML =
    `<div class="fb ${ok ? 'ok' : 'bad'}"><div class="fbh"><strong>${nOk}/10 itens certos${ok ? ' · +' + Q.gain + ' XP' : ''}</strong><span class="ans">${esc(p.n)}${m.variant ? ' — ' + esc(m.variant) : ''}</span></div><div class="ltabwrap">${tbl}</div>${infoHTML(p, m, true)}${actionsHTML()}</div>`;
  bindActions($('#fb'), p, '12');
  afterAnswer('12');
}
