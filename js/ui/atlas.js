/* ECG Lab — aba Atlas: um cartão por padrão, com miniatura do traçado (desenhada só quando aparece na tela). */
const thumbs = new Map();
function drawThumb(cv) {
  const p = PM[cv.dataset.p];
  if (!p) return;
  let st = thumbs.get(p.id);
  if (!st) {
    /* semente fixa: a miniatura de cada padrão é sempre a mesma */
    st = make(p, {}, 1, 1000 + PATS.indexOf(p));
    thumbs.set(p.id, st);
  }
  const lead = p.v === '12' ? (HL[p.id] && HL[p.id][0]) || 'II' : st.meta.lead,
    r = cv.getBoundingClientRect(),
    d = devicePixelRatio || 1,
    W = r.width,
    H = r.height;
  if (!W) return;
  cv.width = Math.round(W * d);
  cv.height = Math.round(H * d);
  const c = cv.getContext('2d');
  c.setTransform(d, 0, 0, d, 0, 0);
  const mm = H / 22,
    secs = W / (mm * 25),
    t0 = 6,
    sig = st.noisy[lead],
    mid = H * 0.58;
  c.fillStyle = '#fff6f2';
  c.fillRect(0, 0, W, H);
  for (let i = 0; i * mm <= W; i++) {
    c.fillStyle = i % 5 ? '#f8ddd5' : '#eeb2a5';
    c.fillRect(Math.round(i * mm), 0, 1, H);
  }
  for (let i = 0; i * mm <= H; i++) {
    c.fillStyle = i % 5 ? '#f8ddd5' : '#eeb2a5';
    c.fillRect(0, Math.round(i * mm), W, 1);
  }
  c.strokeStyle = '#1b1716';
  c.lineWidth = 1.3;
  c.lineJoin = 'round';
  c.beginPath();
  for (let i = Math.floor(t0 * FS), j = 0; i < (t0 + secs) * FS; i++, j++) {
    const x = (i / FS - t0) * 25 * mm,
      y = mid - sig[i] * 10 * mm;
    j ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.stroke();
  c.fillStyle = '#7a2a20';
  c.font = '700 12px Archivo,system-ui,sans-serif';
  c.fillText(LN(lead), 6, 14);
}
const thumbIO =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        es =>
          es.forEach(e => {
            if (e.isIntersecting) {
              thumbIO.unobserve(e.target);
              drawThumb(e.target);
            }
          }),
        { rootMargin: '200px' }
      )
    : null;
$('#atG').innerHTML =
  '<option value="all">Todos os grupos</option>' +
  Object.entries(GR)
    .map(([k, v]) => `<option value="${k}">${v}</option>`)
    .join('');
function atlas() {
  const q = toks($('#atQ').value || ''),
    g = $('#atG').value,
    hit = txt => !q.length || q.every(t => toks(txt).some(a => a.startsWith(t)));
  let h = '',
    ax = '';
  if ((g === 'all' || g === 'eixo') && hit(EIXO.n + ' ' + EIXO.crit.join(' ') + ' eixo desvio hexaxial'))
    ax = `<h2>Eixo elétrico</h2><div class="card axcard"><div><h3>${EIXO.n}</h3><ul>${EIXO.crit.map(c => `<li>${c}</li>`).join('')}</ul><h4>Como calcular</h4><ol>${EIXO.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <h4>Causas de desvio</h4><ul><li><b>Esquerda:</b> ${EIXO.cau.esq}</li><li><b>Direita:</b> ${EIXO.cau.dir}</li><li><b>Extremo:</b> ${EIXO.cau.ext}</li></ul></div><div class="axfig">${hexSVG(null)}</div></div>`;
  h += Object.entries(GR)
    .filter(([k]) => g === 'all' || g === k)
    .map(([k, n]) => {
      const ps = PATS.filter(p => p.g === k && hit([p.n, ...p.syn, ...p.crit].join(' ')));
      if (!ps.length) return '';
      return `<h2>${n} <small class="muted">${ps.length}</small></h2><div class="atlas">${ps
        .map(p => {
          const s = S.pat[p.id];
          return `<article class="card"><canvas class="thumb" data-p="${p.id}" aria-label="Trecho de traçado: ${esc(p.n)}" role="img"></canvas><h3>${esc(p.n)}</h3><div class="tags"><span class="tag">${LV[p.lv]}</span><span class="tag">${p.v === '12' ? '12 derivações' : p.v === 'm' ? 'Monitor' : 'Monitor e 12 derivações'}</span>${REAL_IDS.has(p.id) ? `<span class="tag real">${REAL.recs.filter(r => r.p === p.id).length} ECGs reais</span>` : ''}${s && s.n ? `<span class="tag ${s.c / s.n >= 0.8 ? 'good' : s.c / s.n < 0.5 ? 'weak' : ''}">${Math.round((s.c / s.n) * 100)}% · ${s.n}</span>` : ''}</div><ul>${p.crit.map(c => `<li>${c}</li>`).join('')}</ul>
    <details><summary>Mecanismo, causas e conduta</summary><h4>Mecanismo</h4><p>${p.mec}</p><h4>O que pode indicar</h4><p>${p.sig}</p>${p.cau ? `<h4>Causas</h4><p>${p.cau}</p>` : ''}<h4>Conduta-chave</h4><p>${p.con}</p><h4>Armadilha</h4><p>${p.arm}</p><h4>Referências</h4>${refsList(p.ref)}</details>
    <div class="row"><button class="btn ghost small" data-sim="${p.id}">Ver no simulador</button><button class="btn ghost small" data-train="${p.id}">Treinar este padrão</button>${REAL_IDS.has(p.id) ? `<button class="btn ghost small" data-real="${p.id}">Ver ECG real</button>` : ''}</div></article>`;
        })
        .join('')}</div>`;
    })
    .join('');
  h += ax;
  $('#atlasList').innerHTML = h || '<p class="sub">Nenhum padrão encontrado.</p>';
  $$('#atlasList canvas.thumb').forEach(cv => (thumbIO ? thumbIO.observe(cv) : drawThumb(cv)));
  $$('[data-sim]').forEach(
    b =>
      (b.onclick = () => {
        simOpen(b.dataset.sim);
        go('simulador');
      })
  );
  $$('[data-train]').forEach(
    b =>
      (b.onclick = () => {
        const p = PM[b.dataset.train];
        sess = { k: 'livre' };
        go('treinar');
        start({ f: viewFor(p), key: p.id, diff: Math.max(S.cfg.diff, p.lv) });
      })
  );
}
$('#atQ').oninput = atlas;
$('#atlasList').addEventListener('click', e => {
  const b = e.target.closest('[data-real]');
  if (!b) return;
  const recs = REAL.recs.filter(r => r.p === b.dataset.real);
  sess = { k: 'livre' };
  go('treinar');
  start({ f: 'real', key: 'r' + pick(recs).id, diff: 1 });
});
$('#atG').onchange = atlas;
