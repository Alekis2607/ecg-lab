/* ECG Lab — navegação, atalhos, janelas (tour, relato de problema, confirmação), tema, PWA e inicialização. */
const VIEWS = ['treinar', 'simulador', 'atlas', 'progresso'];
let cur = 'treinar';
function go(v, push = true) {
  if (!VIEWS.includes(v)) v = 'treinar';
  cur = v;
  VIEWS.forEach(x => $('#v-' + x).classList.toggle('hide', x !== v));
  $$('nav button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === v)));
  if (v === 'atlas') atlas();
  if (v === 'progresso') prog();
  if (v === 'simulador') {
    if (!monS.sig) simOpen(simP.id);
    else setSimV(simV);
  }
  if (v === 'treinar' && Q)
    show(
      Q.kind === 'eixo' ||
        Q.kind === 'laudo' ||
        Q.kind === 'real' ||
        (Q.kind === 'pat' && Q.f === '12') ||
        (Q.kind === 'caso' && Q.c.show === '12')
        ? '12'
        : 'm'
    );
  if (push && location.hash !== '#' + v)
    try {
      history.replaceState(null, '', '#' + v);
    } catch (e) {}
  window.scrollTo({ top: 0 });
}
$$('nav button').forEach(b => (b.onclick = () => go(b.dataset.v)));
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (h.startsWith('q=')) {
    go('treinar', false);
    openCode(h.slice(2));
  } else go(h, false);
});
document.addEventListener('keydown', e => {
  if (cur !== 'treinar' || !Q || $('#dlg').open) return;
  const inp = e.target.matches('input,textarea,select');
  if (e.key === 'Enter' && Q.done && !inp && sess.k !== 'sim') {
    e.preventDefault();
    newQ();
    return;
  }
  if (e.key === 'Enter' && e.target.id === 'ans') {
    e.preventDefault();
    submitOpen();
    return;
  }
  if (!inp && !Q.done && Q.cur && /^[1-4]$/.test(e.key)) {
    const o = Q.cur[+e.key - 1];
    if (!o) return;
    if (Q.kind === 'caso') caseStep(o.id);
    else if (Q.mode === 'mc') choose(o.id);
    return;
  }
  if (!inp && e.key === ' ' && !$('#monQ').classList.contains('hide')) {
    e.preventDefault();
    monQ.togglePause();
  }
});

/* ---------- janela genérica (<dialog>) ---------- */
function openDlg(html, onReady) {
  const d = $('#dlg');
  $('#dlgBox').innerHTML = html;
  if (!d.open) d.showModal();
  if (onReady) onReady($('#dlgBox'));
}
const closeDlg = () => $('#dlg').open && $('#dlg').close();
$('#dlg').addEventListener('click', e => {
  if (e.target === $('#dlg')) closeDlg();
});
function confirmDlg(title, text, okLabel, onOk) {
  openDlg(
    `<h2 id="dlgTitle">${esc(title)}</h2><p>${esc(text)}</p><div class="row end"><button class="btn ghost" value="cancel">Cancelar</button><button class="btn" type="button" id="dlgOk">${esc(okLabel)}</button></div>`,
    box =>
      (box.querySelector('#dlgOk').onclick = () => {
        closeDlg();
        onOk();
      })
  );
}
async function copyText(t, msg) {
  try {
    await navigator.clipboard.writeText(t);
    toast(msg || 'Copiado');
  } catch (e) {
    const a = document.createElement('textarea');
    a.value = t;
    document.body.appendChild(a);
    a.select();
    try {
      document.execCommand('copy');
      toast(msg || 'Copiado');
    } catch (_) {
      toast('Não foi possível copiar: selecione o texto e copie manualmente');
    }
    a.remove();
  }
}

/* ---------- relatar problema ----------
   Junta o código do traçado (que reproduz a questão), o padrão, a versão e o texto do testador. */
function openReport(code, label) {
  const cfg = window.ECG_CONFIG || {};
  openDlg(
    `<h2 id="dlgTitle">Reportar problema</h2><p class="muted">Conte o que pareceu errado: o traçado, o gabarito, o comentário ou a interface. O código abaixo permite reabrir exatamente esta questão.</p>
    <p><b>${esc(label || '')}</b><br>Código <code>${esc(code || '—')}</code></p>
    <label class="lf wide"><span>O que aconteceu?</span><textarea id="repTxt" rows="5" placeholder="Ex.: o traçado parece BRD, mas o gabarito diz BRE; o PR medido não bate com o comentário…"></textarea></label>
    <div class="row end"><button class="btn ghost" value="cancel">Fechar</button><button class="btn ghost" type="button" id="repCopy">Copiar relato</button>${cfg.feedbackEmail || cfg.feedbackForm ? '<button class="btn" type="button" id="repSend">Enviar</button>' : ''}</div>
    ${cfg.feedbackEmail || cfg.feedbackForm ? '' : '<p class="muted small">Para receber os relatos direto, preencha o e-mail ou o formulário em js/config.js.</p>'}`,
    box => {
      const txt = () =>
        `ECG Lab ${VERSION}\nCódigo: ${code || '—'}\nPadrão: ${label || '—'}\nNavegador: ${navigator.userAgent}\n\n${box.querySelector('#repTxt').value.trim() || '(sem descrição)'}`;
      box.querySelector('#repCopy').onclick = () =>
        copyText(txt(), 'Relato copiado — cole numa mensagem para quem mantém a plataforma');
      const s = box.querySelector('#repSend');
      if (s)
        s.onclick = () => {
          const t = txt();
          if (cfg.feedbackForm)
            window.open(
              cfg.feedbackForm
                .replace('{codigo}', encodeURIComponent(code || ''))
                .replace('{texto}', encodeURIComponent(t)),
              '_blank',
              'noopener'
            );
          else
            location.href = `mailto:${cfg.feedbackEmail}?subject=${encodeURIComponent('ECG Lab — problema na questão ' + (code || ''))}&body=${encodeURIComponent(t)}`;
          closeDlg();
        };
      setTimeout(() => box.querySelector('#repTxt').focus(), 30);
    }
  );
}

/* ---------- tour da primeira visita ---------- */
const TOUR = [
  [
    'Bem-vindo ao ECG Lab',
    '<p>Uma plataforma para treinar a leitura de eletrocardiogramas com traçados que mudam a cada questão: FC, eixo, intervalos, amplitude e ruído são sorteados, então não dá para decorar o desenho.</p><p class="note"><b>Aviso:</b> os traçados são sintéticos, gerados por um modelo vetorial do coração, e servem para treino de reconhecimento. Não substituem traçados reais nem a avaliação clínica. Os comentários citam diretrizes (SBC, ESC, ACC/AHA, AHA) — confira a fonte antes de usar em prova ou trabalho.</p>'
  ],
  [
    'Treinar',
    '<p>Cinco formatos: <b>monitor</b> (ritmo animado), <b>12 derivações</b>, <b>eixo elétrico</b>, <b>caso clínico</b> (diagnóstico, conduta e às vezes uma terceira etapa), <b>laudo sistemático</b>, em que cada item do laudo é corrigido, e <b>ECG real</b>, com traçados de pacientes da base PTB-XL laudados por cardiologistas.</p><p>Além do treino livre há a <b>revisão do dia</b> (repetição espaçada), o <b>caderno de erros</b> e o <b>simulado</b> cronometrado, com relatório por tema no fim.</p>'
  ],
  [
    'Medir no traçado',
    '<p>Em “Papel e compasso” (monitor) ou na folha de 12 derivações, arraste de um QRS a outro: o compasso encaixa nos picos e conta os RR. “Medir batimento” mede P, PR, QRS e QT, e o QTc sai por Bazett e Fridericia.</p><p>Depois de responder, <b>Mostrar achados</b> pinta P, QRS e T e destaca as derivações-chave do padrão.</p>'
  ],
  [
    'Simulador, atlas e progresso',
    '<p>No <b>simulador</b> você mexe em FC, eixo, intervalos e ST de qualquer padrão. O <b>atlas</b> reúne critérios, mecanismo e conduta com um trecho de traçado. Em <b>progresso</b> ficam o calendário de estudo, a evolução e o mapa por tema.</p><p>Achou algo estranho? Anote o <b>código</b> que aparece no comentário (ex.: 12-bre-2-k3f9a): ele reabre exatamente a mesma questão.</p>'
  ]
];
function tour(i = 0) {
  const [t, h] = TOUR[i],
    last = i === TOUR.length - 1;
  openDlg(
    `<div class="tourstep">${TOUR.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div><h2 id="dlgTitle">${t}</h2>${h}<div class="row end">${i ? '<button class="btn ghost" type="button" id="tPrev">Voltar</button>' : '<button class="btn ghost" value="cancel">Pular</button>'}<button class="btn" type="button" id="tNext">${last ? 'Começar' : 'Próximo'}</button></div>`,
    box => {
      const p = box.querySelector('#tPrev');
      if (p) p.onclick = () => tour(i - 1);
      box.querySelector('#tNext').onclick = () => (last ? closeDlg() : tour(i + 1));
    }
  );
  S.seen.tour = 1;
  save();
}
$('#helpBtn').onclick = () => tour(0);
$('#themeBtn').onclick = () => {
  const order = ['auto', 'light', 'dark'];
  S.cfg.theme = order[(order.indexOf(S.cfg.theme || 'auto') + 1) % 3];
  save();
  applyTheme();
  toast(THEMES[S.cfg.theme]);
};

/* ---------- PWA: só funciona servido por http(s), não abrindo o arquivo direto ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http'))
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* ---------- início ---------- */
$('#verTxt').textContent = 'Versão ' + VERSION + '.';
applyTheme();
hdr();
const h0 = location.hash.slice(1);
if (h0.startsWith('q=') && parseCode(h0.slice(2))) {
  go('treinar', false);
  openCode(h0.slice(2));
} else {
  setSess('livre');
  go(h0 || 'treinar', false);
}
if (!S.seen.tour) setTimeout(() => tour(0), 400);
