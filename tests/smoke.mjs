// Teste de fumaça: abre a página e percorre tudo — os 5 formatos de questão em todas as dificuldades,
// revisão do dia, caderno de erros, simulado, laudo, códigos de traçado, simulador, compasso,
// “Mostrar achados”, atlas, progresso, exportação e o motor com valores extremos.
// Falha se houver erro de JavaScript, NaN no sinal ou se um código não reproduzir o mesmo traçado.
// Uso: npm install && npx playwright install chromium && npm test
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(path.join(root, 'index.html')).href;
const errors = [];
const fail = m => errors.push(m);
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}
);

async function run(viewport) {
  const page = await browser.newPage({ viewport, acceptDownloads: true });
  page.on('pageerror', e => fail(`[${viewport.width}px] ${e} ${(e.stack || '').split('\n').slice(1, 3).join(' ')}`));
  await page.route('**/fonts.googleapis.com/**', r => r.abort());
  await page.goto(url);
  await page.waitForTimeout(700);
  // tour da primeira visita
  if (!(await page.locator('#dlg[open]').count())) fail('tour da primeira visita não abriu');
  for (let i = 0; i < 4; i++) {
    const b = page.locator('#tNext');
    if (await b.count()) await b.click();
  }
  const cfgOpen = async () => {
    if ((await page.getAttribute('#cfgToggle', 'aria-expanded')) !== 'true') await page.click('#cfgToggle');
  };

  // 1) formatos × dificuldades, respondendo pelo teclado
  for (const f of ['m', '12', 'eixo', 'caso']) {
    await cfgOpen();
    await page.click(`#segFmt button[data-f="${f}"]`);
    for (const d of ['1', '2', '3']) {
      await cfgOpen();
      await page.click(`#segDiff button[data-d="${d}"]`);
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('1');
        if (f === 'caso') {
          await page.keyboard.press('2');
          await page.keyboard.press('3');
        }
        await page.keyboard.press('Enter');
      }
    }
  }
  // resposta aberta e "minha resposta estava certa"
  await cfgOpen();
  await page.click('#segFmt button[data-f="12"]');
  await page.click('#segMode button[data-m="open"]');
  await page.fill('#ans', 'algo que não existe');
  await page.keyboard.press('Enter');
  if (await page.locator('#ovr').count()) await page.click('#ovr');
  await page.click('#segMode button[data-m="mc"]');
  // achados no traçado e abas do comentário
  await page.keyboard.press('1');
  await page.click('#ekQ [data-a=ov]');
  await page.click('#ekQ [data-a=ov]');
  await page.click('#fb .tablist button:nth-child(2)');

  // 2) laudo sistemático
  await cfgOpen();
  await page.click('#segFmt button[data-f="laudo"]');
  for (let i = 0; i < 4; i++) {
    await page.selectOption('#laudoF [name=rit]', 'sinusal');
    await page.fill('#laudoF [name=fc]', '75');
    for (const [n, v] of [
      ['eixo', 'normal'],
      ['pr', 'normal'],
      ['qrs', 'normal'],
      ['qtc', 'normal'],
      ['cond', 'nenhum'],
      ['stt', 'normal']
    ])
      await page.selectOption(`#laudoF [name=${n}]`, v);
    await page.selectOption('#laudoF [name=concl]', { index: 1 });
    await page.click('#laudoF button[type=submit]');
    if (!(await page.locator('.ltab').count())) fail('laudo não foi corrigido');
    await page.click('#fb [data-act=next]');
  }

  // 2b) ECG real (traçados do PTB-XL em data/reais/)
  if (await page.evaluate(() => !!window.ECG_REAL)) {
    await cfgOpen();
    await page.click('#segFmt button[data-f="real"]');
    for (let i = 0; i < 4; i++) {
      await page.waitForSelector('#qbox .opts button');
      await page.keyboard.press('1');
      if (!(await page.locator('#fb .realbox').count())) fail('ECG real sem laudo original no comentário');
      await page.keyboard.press('Enter');
    }
    const realBad = await page.evaluate(async () => {
      const out = [];
      for (const r of ECG_REAL.recs) {
        if (!PM[r.p]) out.push('ECG real com padrão inexistente: ' + r.p);
        try {
          const st = await loadReal(r.id);
          for (const L of L12)
            if (!st.noisy[L] || st.noisy[L].some(x => !Number.isFinite(x)))
              out.push('ECG real com sinal inválido: ' + r.id);
        } catch (e) {
          out.push(String(e));
        }
      }
      return out;
    });
    realBad.forEach(fail);
    await cfgOpen();
    await page.click('#segFmt button[data-f="12"]');
  }

  // 3) código do traçado reproduz o mesmo sinal
  const same = await page.evaluate(() => {
    const out = [];
    for (const f of ['m', '12', 'eixo', 'caso', 'laudo']) {
      const sp =
        f === 'eixo'
          ? { f, key: 'eixo', diff: 2 }
          : f === 'caso'
            ? { f, key: 'c3', diff: 2 }
            : { f, key: f === 'm' ? 'fa' : 'bre', diff: 2 };
      const a = build(sp),
        c = parseCode(a.code),
        b = build({ ...c });
      const x = a.st.noisy.II,
        y = b.st.noisy.II;
      let d = 0;
      for (let i = 0; i < x.length; i += 97) d = Math.max(d, Math.abs(x[i] - y[i]));
      if (d > 1e-9 || a.code !== b.code) out.push(f + ': código não reproduz o traçado');
      if (f === 'caso' && a.ctx !== b.ctx) out.push('caso: vinheta diferente com o mesmo código');
    }
    return out;
  });
  same.forEach(fail);

  // 4) caderno de erros, revisão do dia e simulado curto
  await page.click('#sessTabs [data-s=err]');
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('1');
    if (await page.locator('#qbox #steps').count()) {
      await page.keyboard.press('1');
      await page.keyboard.press('1');
    }
    await page.keyboard.press('Enter');
  }
  await page.evaluate(() => {
    for (const s of Object.values(S.pat)) s.due = Date.now() - 1000;
    save();
  });
  await page.click('#sessTabs [data-s=rev]');
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('2');
    await page.keyboard.press('Enter');
  }
  await page.click('#sessTabs [data-s=sim]');
  await page.click('#segSimN button[data-n="10"]');
  await page.click('#simGo');
  for (let i = 0; i < 40 && (await page.locator('#simLeft').count()); i++) {
    await page.keyboard.press('1');
    await page.waitForTimeout(420);
  }
  if (!(await page.locator('.simrep').count())) fail('simulado não terminou com relatório');
  else await page.click('.simrep [data-code]');

  // 5) motor: todos os geradores, inclusive com parâmetros nos extremos dos controles
  const bad = await page.evaluate(() => {
    const out = [];
    const runs = [
      {},
      { hr: 250, pr: 0.4, W: 0.2, qtc: 0.65, st: 0.6, tA: 1.2, noise: 0, ax: 180 },
      { hr: 20, pr: 0.06, W: 0.06, qtc: 0.32, st: -0.4, tA: -0.5, ax: -180 }
    ];
    for (const id of Object.keys(GEN))
      for (const ov of runs) {
        try {
          const o = (k, d) => (ov[k] != null ? ov[k] : d),
            v = baseV(o, 1),
            r = GEN[id](v, o),
            s = synth(r.ev, v);
          for (const L of L12)
            for (const x of s.noisy[L])
              if (!Number.isFinite(x)) {
                out.push(id + ': NaN em ' + L);
                break;
              }
        } catch (e) {
          out.push(id + ': ' + e.message);
        }
      }
    for (const p of PATS) {
      if (!GEN[p.id]) out.push('sem gerador: ' + p.id);
      for (const r of p.ref) if (!REF[r]) out.push(`referência ausente: ${p.id} → ${r}`);
    }
    for (const c of CASES)
      for (const r of [...(c.ref || []), ...(c.s3 ? c.s3.ref : [])])
        if (!REF[r]) out.push(`referência ausente no caso ${c.p} → ${r}`);
    return out;
  });
  bad.forEach(fail);

  // 6) simulador (todos os padrões nas duas vistas), compasso, achados
  await page.click('nav button[data-v=simulador]');
  const ids = await page.$$eval('#simR option', os => os.map(o => o.value));
  for (const v of ['m', '12']) {
    await page.click(`#segSimV button[data-sv="${v}"]`);
    for (const id of ids) await page.selectOption('#simR', id);
  }
  await page.click('#ekS [data-a=ov]');
  const box = await page.locator('#ekS canvas').boundingBox();
  await page.mouse.move(box.x + 60, box.y + box.height - 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 500, box.y + box.height - 60, { steps: 6 });
  await page.mouse.up();
  await page.click('#ekS [data-c=beat]');
  for (const k of ['RR', 'QT', 'ST', 'V']) await page.selectOption('#ekS [data-c=save]', k);
  await page.click('#segSimV button[data-sv="m"]');
  await page.click('#monS [data-a=ov]');

  // 7) atlas, progresso, exportação, tema, relato
  await page.click('nav button[data-v=atlas]');
  await page.fill('#atQ', 'wellens');
  await page.fill('#atQ', '');
  await page.selectOption('#atG', 'isq');
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(300);
  await page.click('nav button[data-v=progresso]');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#expBtn')]);
  if (!dl.suggestedFilename().endsWith('.json')) fail('exportação sem arquivo .json');
  await page.fill('#codeIn', '12-bre-2-k3f9a');
  await page.click('#codeF button');
  await page.keyboard.press('1');
  await page.evaluate(() => openReport('12-bre-2-k3f9a', 'teste'));
  await page.click('#repCopy');
  await page.keyboard.press('Escape');
  for (let i = 0; i < 3; i++) await page.click('#themeBtn');
  await page.close();
}

await run({ width: 1280, height: 900 });
await run({ width: 390, height: 844 });
await browser.close();
if (errors.length) {
  console.error('FALHOU:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('OK — nenhum erro encontrado.');
