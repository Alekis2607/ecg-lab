/* ECG Lab — aba Progresso: números gerais, calendário de estudo, evolução semanal, mapa por tema,
   revisão espaçada, caderno de erros, simulados, conquistas e gestão dos dados. */
const pctColor = a =>
  a < 0 ? 'var(--line)' : a < 0.5 ? 'var(--bad)' : a < 0.8 ? 'var(--warn)' : 'var(--ok)';
const dKey = d => d.toISOString().slice(0, 10);
function calendarSVG() {
  const weeks = 16,
    cell = 13,
    gap = 3,
    end = new Date(),
    start = new Date(end.getTime() - ((weeks - 1) * 7 + end.getDay()) * DAY),
    max = Math.max(5, ...Object.values(S.days).map(d => d.n));
  let s = '',
    total = 0,
    active = 0;
  for (let w = 0; w < weeks; w++)
    for (let d = 0; d < 7; d++) {
      const day = new Date(start.getTime() + (w * 7 + d) * DAY);
      if (day > end) continue;
      const k = dKey(day),
        v = S.days[k],
        n = v ? v.n : 0;
      total += n;
      if (n) active++;
      const a = n ? 0.25 + 0.75 * Math.min(1, n / max) : 0;
      s += `<rect x="${w * (cell + gap)}" y="${d * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="${n ? `rgba(200,55,45,${a.toFixed(2)})` : 'var(--line)'}"><title>${day.toLocaleDateString('pt-BR')}: ${n} questões${v ? `, ${v.c} certas` : ''}</title></rect>`;
    }
  const W = weeks * (cell + gap),
    H = 7 * (cell + gap);
  return `<div class="cal"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Calendário de estudo das últimas ${weeks} semanas: ${active} ${active === 1 ? 'dia' : 'dias'} com estudo, ${total} questões">${s}</svg><p class="muted">${active} ${active === 1 ? 'dia' : 'dias'} com estudo nas últimas ${weeks} semanas · ${total} ${total === 1 ? 'questão' : 'questões'}</p></div>`;
}
function weeklySVG() {
  const n = 8,
    now = new Date(),
    wk = [];
  for (let i = n - 1; i >= 0; i--) {
    const e = new Date(now.getTime() - i * 7 * DAY),
      b = new Date(e.getTime() - 6 * DAY);
    let q = 0,
      c = 0;
    for (let d = 0; d < 7; d++) {
      const v = S.days[dKey(new Date(b.getTime() + d * DAY))];
      if (v) {
        q += v.n;
        c += v.c;
      }
    }
    wk.push({ q, c, lab: b.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) });
  }
  const W = 560,
    H = 190,
    pl = 34,
    pb = 26,
    pt = 12,
    bw = (W - pl) / n,
    mx = Math.max(10, ...wk.map(w => w.q)),
    y = v => pt + (H - pt - pb) * (1 - v / mx),
    ya = a => pt + (H - pt - pb) * (1 - a);
  let s = '';
  for (const t of [0, 0.5, 1])
    s += `<line x1="${pl}" x2="${W}" y1="${ya(t)}" y2="${ya(t)}" class="gl"/><text x="${W - 2}" y="${ya(t) - 3}" text-anchor="end" class="ax">${Math.round(t * 100)}%</text>`;
  s += `<text x="${pl - 6}" y="${y(mx) + 4}" text-anchor="end" class="ax">${mx}</text><text x="${pl - 6}" y="${y(0)}" text-anchor="end" class="ax">0</text>`;
  wk.forEach((w, i) => {
    const x = pl + i * bw + bw * 0.2,
      h = y(0) - y(w.q);
    s += `<rect x="${x}" y="${y(w.q)}" width="${bw * 0.6}" height="${Math.max(0, h)}" rx="4" class="bar"><title>Semana de ${w.lab}: ${w.q} questões, ${w.q ? Math.round((w.c / w.q) * 100) : 0}% de acerto</title></rect><text x="${x + bw * 0.3}" y="${H - 8}" text-anchor="middle" class="ax">${w.lab}</text>`;
  });
  const pts = wk.map((w, i) => (w.q ? [pl + i * bw + bw / 2, ya(w.c / w.q)] : null)).filter(Boolean);
  if (pts.length > 1) s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="ln"/>`;
  s += pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" class="dot"/>`).join('');
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Questões por semana e taxa de acerto nas últimas 8 semanas">${s}</svg><figcaption><span class="lg q">Questões por semana</span><span class="lg l">Taxa de acerto</span></figcaption></figure>`;
}
function heatmap() {
  return `<div class="heat">${Object.entries(GR)
    .map(([g, n]) => {
      const ps = PATS.filter(p => p.g === g);
      return `<div class="hrow"><span class="hlab">${n}</span><div class="hcells">${ps
        .map(p => {
          const s = S.pat[p.id],
            a = s && s.n ? s.c / s.n : -1;
          return `<button class="hc" style="--c:${pctColor(a)}" data-train="${p.id}" title="${esc(p.n)}: ${a < 0 ? 'não visto' : Math.round(a * 100) + '% em ' + s.n}" aria-label="${esc(p.n)}: ${a < 0 ? 'não visto' : Math.round(a * 100) + '%'}"></button>`;
        })
        .join('')}</div></div>`;
    })
    .join(
      ''
    )}<p class="muted legend"><span class="sw" style="--c:var(--bad)"></span>&lt; 50% <span class="sw" style="--c:var(--warn)"></span>50–79% <span class="sw" style="--c:var(--ok)"></span>≥ 80% <span class="sw" style="--c:var(--line)"></span>não visto · toque num quadrado para treinar o padrão</p></div>`;
}
function prog() {
  const acc = S.n ? Math.round((S.c / S.n) * 100) : 0,
    due = dueList(),
    boxes = [0, 0, 0, 0, 0, 0, 0];
  for (const s of Object.values(S.pat)) if (s.box != null) boxes[s.box]++;
  const nextDue = Object.values(S.pat)
    .map(s => s.due)
    .filter(t => t && t > Date.now())
    .sort((a, b) => a - b)[0];
  const rows = [...PATS, { id: 'eixo', n: 'Eixo elétrico' }]
    .map(p => {
      const s = S.pat[p.id] || { n: 0, c: 0 };
      return { p, n: s.n, a: s.n ? s.c / s.n : -1 };
    })
    .sort((x, y) => x.a - y.a);
  const errs = S.errs
    .slice(0, 30)
    .map(
      e =>
        `<li><span>${esc(e.label || (PM[e.id] ? PM[e.id].n : e.id))}<small class="muted"> · ${new Date(e.t).toLocaleDateString('pt-BR')}</small></span><button class="mini" data-code="${e.code}">Refazer</button><button class="mini" data-del="${e.code}" aria-label="Tirar do caderno">Tirar</button></li>`
    )
    .join('');
  const sims = S.sims
    .slice(0, 10)
    .map(
      r =>
        `<tr><td>${new Date(r.t).toLocaleDateString('pt-BR')}</td><td class="num">${r.c}/${r.n}</td><td class="num">${Math.round((r.c / r.n) * 100)}%</td><td>${LV[r.diff] || ''}</td><td>${r.grp === 'all' ? 'Todos' : GR[r.grp] || ''}</td><td class="num">${Math.round(r.dur / 60)} min</td></tr>`
    )
    .join('');
  $('#progBody').innerHTML = `
  <div class="stats">${[
    ['Questões', S.n],
    ['Acerto geral', acc + '%'],
    ['Melhor sequência', S.best],
    ['Casos resolvidos', S.cases.c + '/' + S.cases.n],
    ['Laudos ≥ 80%', S.laudo.good + '/' + S.laudo.n],
    ['Simulados', S.sims.length],
    ['ECGs reais', S.real.c + '/' + S.real.n],
    ['XP total', S.xp]
  ]
    .map(([a, b]) => `<div>${a}<b>${b}</b></div>`)
    .join('')}</div>
  <div class="pgrid">
    <section class="panel"><h2>Constância</h2>${calendarSVG()}</section>
    <section class="panel"><h2>Evolução semanal</h2>${weeklySVG()}</section>
  </div>
  <section class="panel"><h2>Mapa por tema</h2>${heatmap()}</section>
  <div class="pgrid">
    <section class="panel"><h2>Revisão espaçada</h2><p>${due.length ? `<b>${due.length}</b> padrão(ões) para revisar agora.` : 'Nada pendente agora.'}${nextDue ? ` Próxima revisão: ${new Date(nextDue).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}.` : ''}</p>
      <div class="boxes">${boxes
        .slice(1)
        .map(
          (n, i) =>
            `<div><b class="num">${n}</b>caixa ${i + 1}<small>${BOX[i + 1]} dia${BOX[i + 1] > 1 ? 's' : ''}</small></div>`
        )
        .join('')}</div>
      <p class="muted">Cada acerto leva o padrão para a caixa seguinte, com intervalo maior até a próxima revisão; um erro devolve para a caixa 1.</p>
      <div class="row"><button class="btn" data-sess="rev"${due.length ? '' : ' disabled'}>Fazer a revisão do dia</button></div></section>
    <section class="panel"><h2>Caderno de erros <small class="muted">${S.errs.length}</small></h2>${errs ? `<ul class="errlist">${errs}</ul>${S.errs.length > 30 ? `<p class="muted">Mostrando 30 de ${S.errs.length}.</p>` : ''}<div class="row"><button class="btn" data-sess="err">Refazer em sequência</button></div>` : '<p class="muted">Vazio. As questões que você errar aparecem aqui com o mesmo traçado.</p>'}</section>
  </div>
  ${sims ? `<section class="panel"><h2>Simulados</h2><div class="tblwrap"><table class="tbl"><thead><tr><th>Data</th><th>Acertos</th><th>%</th><th>Nível</th><th>Tema</th><th>Tempo</th></tr></thead><tbody>${sims}</tbody></table></div></section>` : ''}
  <section class="panel"><h2>Conquistas <small class="muted">${S.ach.length}/${ACH.length}</small></h2><div class="ach">${ACH.map(a => `<div class="${S.ach.includes(a.id) ? 'on' : ''}"><b>${a.n}</b>${a.d}</div>`).join('')}</div></section>
  <details class="panel"><summary><h2>Todos os padrões — pontos fracos primeiro</h2></summary>${rows
    .map(
      r =>
        `<div class="prow"><span>${esc(r.p.n)}</span><div class="pbar"><i style="width:${Math.max(0, r.a) * 100}%;background:${pctColor(r.a)}"></i></div><span>${r.n ? Math.round(r.a * 100) + '% · ' + r.n : 'não visto'}</span></div>`
    )
    .join('')}</details>
  <section class="panel"><h2>Seus dados</h2><p class="muted">O progresso fica salvo só neste navegador. Exporte um arquivo para guardar ou levar para outro aparelho.</p>
    <div class="row"><button class="btn ghost" id="expBtn">Exportar progresso</button><label class="btn ghost filebtn">Importar progresso<input type="file" id="impFile" accept="application/json,.json"></label><button class="btn ghost" id="resetBtn">Zerar progresso</button></div>
    <h4>Abrir traçado por código</h4><form class="row" id="codeF"><input type="text" id="codeIn" placeholder="Ex.: 12-bre-2-k3f9a" aria-label="Código do traçado" autocomplete="off"><button class="btn">Abrir</button></form></section>`;
  const root = $('#progBody');
  root.querySelectorAll('[data-code]').forEach(
    b =>
      (b.onclick = () => {
        go('treinar');
        openCode(b.dataset.code);
      })
  );
  root.querySelectorAll('[data-del]').forEach(
    b =>
      (b.onclick = () => {
        delErr(b.dataset.del);
        checkAch();
        save();
        hdr();
        prog();
      })
  );
  root.querySelectorAll('[data-sess]').forEach(
    b =>
      (b.onclick = () => {
        go('treinar');
        setSess(b.dataset.sess);
      })
  );
  root.querySelectorAll('[data-train]').forEach(
    b =>
      (b.onclick = () => {
        const p = PM[b.dataset.train];
        sess = { k: 'livre' };
        go('treinar');
        start({ f: viewFor(p), key: p.id, diff: Math.max(S.cfg.diff, p.lv) });
      })
  );
  $('#expBtn').onclick = exportData;
  $('#impFile').onchange = e => e.target.files[0] && importData(e.target.files[0]);
  let arm = false;
  $('#resetBtn').onclick = e => {
    if (!arm) {
      arm = true;
      e.target.textContent = 'Confirmar: apagar tudo';
      setTimeout(() => {
        arm = false;
        e.target.textContent = 'Zerar progresso';
      }, 4000);
      return;
    }
    const cfg = S.cfg,
      seen = S.seen;
    S = migrate(fresh());
    S.cfg = cfg;
    S.seen = seen;
    save();
    hdr();
    prog();
    toast('Progresso zerado');
  };
  $('#codeF').onsubmit = e => {
    e.preventDefault();
    const c = $('#codeIn').value;
    if (parseCode(c)) {
      go('treinar');
      openCode(c);
    } else toast('Código inválido. Formato: 12-bre-2-k3f9a');
  };
}
function exportData() {
  const blob = new Blob(
      [
        JSON.stringify(
          { app: 'ecg-lab', version: VERSION, exported: new Date().toISOString(), data: S },
          null,
          1
        )
      ],
      {
        type: 'application/json'
      }
    ),
    a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ecg-lab-progresso-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Arquivo de progresso baixado');
}
function importData(file) {
  const r = new FileReader();
  r.onload = () => {
    let j = null;
    try {
      j = JSON.parse(r.result);
    } catch (e) {}
    const d = j && j.app === 'ecg-lab' ? migrate(j.data) : null;
    if (!d) {
      toast('Arquivo inválido: não é um progresso do ECG Lab');
      return;
    }
    confirmDlg(
      'Importar progresso',
      `O arquivo tem ${d.n} questões e ${d.xp} XP. Ele vai substituir o progresso atual deste navegador (${S.n} questões, ${S.xp} XP).`,
      'Substituir',
      () => {
        S = d;
        save();
        applyTheme();
        hdr();
        syncCfg();
        prog();
        toast('Progresso importado');
      }
    );
  };
  r.readAsText(file);
}
