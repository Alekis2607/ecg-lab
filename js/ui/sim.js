/* ECG Lab — aba Simulador: qualquer padrão do banco, com controles que fixam FC, eixo, intervalos, ST, T e ruído. */
const monS = new Mon($('#monS')),
  ekS = new Ekg($('#ekS'));
let simV = 'm';
const SL = [
  { k: 'hr', l: 'FC', min: 20, max: 250, st: 1, u: 'bpm', to: x => x, fr: x => x },
  { k: 'ax', l: 'Eixo do QRS', min: -180, max: 180, st: 5, u: '°', to: x => x, fr: x => x },
  { k: 'pr', l: 'PR', min: 60, max: 400, st: 5, u: 'ms', to: x => x / 1000, fr: x => x * 1000 },
  { k: 'W', l: 'QRS', min: 60, max: 200, st: 5, u: 'ms', to: x => x / 1000, fr: x => x * 1000 },
  { k: 'qtc', l: 'QTc', min: 320, max: 650, st: 5, u: 'ms', to: x => x / 1000, fr: x => x * 1000 },
  { k: 'st', l: 'Desnível de ST', min: -4, max: 6, st: 0.5, u: 'mm', to: x => x / 10, fr: x => x * 10 },
  { k: 'tA', l: 'Amplitude da T', min: -5, max: 12, st: 0.5, u: 'mm', to: x => x / 10, fr: x => x * 10 },
  { k: 'noise', l: 'Ruído', min: 0, max: 10, st: 1, u: '', to: x => x * 0.006, fr: x => x / 0.006 }
];
let simP = PATS[0],
  touched = new Set(),
  simT;
$('#simR').innerHTML = Object.entries(GR)
  .map(
    ([g, n]) =>
      `<optgroup label="${n}">${PATS.filter(p => p.g === g)
        .map(p => `<option value="${p.id}">${esc(p.n)}</option>`)
        .join('')}</optgroup>`
  )
  .join('');
$('#sliders').innerHTML = SL.map(
  s =>
    `<div class="sl" id="sl-${s.k}"><label for="in-${s.k}"><span>${s.l}</span><b id="vl-${s.k}"></b></label><input type="range" id="in-${s.k}" min="${s.min}" max="${s.max}" step="${s.st}"></div>`
).join('');
SL.forEach(s => {
  $('#in-' + s.k).oninput = e => {
    touched.add(s.k);
    $('#sl-' + s.k).classList.add('touched');
    $('#vl-' + s.k).textContent = e.target.value + ' ' + s.u;
    clearTimeout(simT);
    simT = setTimeout(simGen, 180);
  };
});
function setSimV(v) {
  simV = v;
  document
    .querySelectorAll('#segSimV button')
    .forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sv === v)));
  $('#monS').classList.toggle('hide', v !== 'm');
  $('#ekS').classList.toggle('hide', v !== '12');
  if (v === 'm') monS.size();
  else ekS.draw();
}
document.querySelectorAll('#segSimV button').forEach(b => (b.onclick = () => setSimV(b.dataset.sv)));
function simGen() {
  const ov = {};
  touched.forEach(k => {
    const s = SL.find(x => x.k === k);
    ov[k] = s.to(+$('#in-' + k).value);
  });
  const st = make(simP, ov, 1);
  monS.load(st, !!monS.sig);
  ekS.load(st, HL[simP.id]);
  monS.allowOverlay(true);
  ekS.allowOverlay(true);
  const v = st.meta.v,
    cur = {
      hr: st.meta.hr || 0,
      ax: Math.round(st.meta.axis ?? v.ax),
      pr: v.pr,
      W: v.W,
      qtc: v.qtc,
      st: v.stv ? v.stv.a : 0,
      tA: v.pm ? v.pm.ta : v.tA,
      noise: v.noise
    };
  SL.forEach(s => {
    if (touched.has(s.k)) return;
    const val = clamp(Math.round(s.fr(cur[s.k]) / s.st) * s.st, s.min, s.max);
    $('#in-' + s.k).value = val;
    $('#vl-' + s.k).textContent = +val.toFixed(1) + ' ' + s.u;
  });
  const m = st.meta;
  $('#simRead').innerHTML = [
    ['FC', m.hr == null ? '—' : Math.round(m.hr) + ' bpm'],
    ['PR', fmt(m.pr)],
    ['QRS', fmt(m.qrs)],
    ['QTc', fmt(m.qtc)],
    ['Eixo', m.axis == null ? '—' : fmtAng(m.axis)]
  ]
    .map(([a, b]) => `<div>${a}<b>${esc(b)}</b></div>`)
    .join('');
  $('#simInfo').innerHTML =
    `<h2 class="simtitle">${esc(simP.n)}${m.variant ? ' <span class="tag">' + esc(m.variant) + '</span>' : ''}</h2>${m.notes.length || m.extra.length ? `<ul class="notes">${m.extra.map(([a, b]) => `<li>${a}: ${esc(b)}</li>`).join('')}${m.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${infoHTML(simP)}`;
  bindTabs($('#simInfo'));
}
function simOpen(id, view) {
  simP = PM[id];
  $('#simR').value = id;
  touched.clear();
  document.querySelectorAll('.sl').forEach(x => x.classList.remove('touched'));
  setSimV(view || (simP.v === '12' ? '12' : simV));
  simGen();
}
$('#simR').onchange = e => simOpen(e.target.value);
$('#simNew').onclick = simGen;
$('#simReset').onclick = () => simOpen(simP.id, simV);
