/* ECG Lab — seleção e conversão dos ECGs reais do PTB-XL, feita no próprio navegador.
   Como usar (para refazer ou ampliar o banco):
   1. Abra https://physionet-open.s3.amazonaws.com/?prefix=ptb-xl/1.0.3/&max-keys=3 no navegador
      (precisa ser essa origem: os arquivos do PTB-XL ficam nesse bucket e o fetch só funciona a partir dele).
   2. Abra o console (F12), cole este arquivo inteiro e espere a mensagem final.
   3. Salve o arquivo ptbxl-ecglab.json e rode: python tools/ptbxl_to_ecglab.py ptbxl-ecglab.json
   Critérios: só registros validados por humano, sem problema de eletrodo nem ruído anotado; prefere os
   grupos (strat_fold) 9 e 10, de rótulos de maior qualidade; até POR_PADRAO registros por padrão. */
(async () => {
  const POR_PADRAO = 10,
    B = '/ptb-xl/1.0.3/';
  const parseCSV = t => {
    const rows = [];
    let row = [],
      f = '',
      q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) {
        if (c == '"') {
          if (t[i + 1] == '"') {
            f += '"';
            i++;
          } else q = false;
        } else f += c;
      } else if (c == '"') q = true;
      else if (c == ',') {
        row.push(f);
        f = '';
      } else if (c == '\n') {
        row.push(f);
        rows.push(row);
        row = [];
        f = '';
      } else if (c != '\r') f += c;
    }
    if (f || row.length) {
      row.push(f);
      rows.push(row);
    }
    return rows;
  };
  const db = parseCSV(await (await fetch(B + 'ptbxl_database.csv')).text()),
    H = db[0],
    rows = db
      .slice(1)
      .filter(r => r.length === H.length)
      .map(r => Object.fromEntries(H.map((h, i) => [h, r[i]])));
  rows.forEach(r => (r.codes = JSON.parse(r.scp_codes.replace(/'/g, '"'))));
  const only = (c, a) => Object.keys(c).every(k => a.includes(k)),
    has = (c, k, min = 100) => c[k] != null && c[k] >= min;
  /* padrão do ECG Lab → regra sobre os códigos SCP do registro */
  const MAP = {
    sinus: c => has(c, 'NORM') && only(c, ['NORM', 'SR']),
    bra: c => has(c, 'SBRAD', 0) && only(c, ['SBRAD', 'NORM', 'SR']),
    tac: c => has(c, 'STACH', 0) && only(c, ['STACH', 'NORM', 'SR']),
    arr: c => has(c, 'SARRH', 0) && only(c, ['SARRH', 'NORM', 'SR']),
    fa: c => has(c, 'AFIB', 0) && !c.WPW && !c.PACE && !c.AFLT,
    flu: c => has(c, 'AFLT', 0) && !c.AFIB && !c.PACE,
    tsv: c => (has(c, 'SVTAC', 0) || has(c, 'PSVT', 0)) && !c.AFIB && !c.AFLT,
    esa: c => has(c, 'PAC', 0) && only(c, ['PAC', 'NORM', 'SR']),
    esv: c => (has(c, 'PVC', 0) || has(c, 'BIGU', 0) || has(c, 'TRIGU', 0)) && only(c, ['PVC', 'BIGU', 'TRIGU', 'NORM', 'SR']),
    bav1: c => has(c, '1AVB') && only(c, ['1AVB', 'SR', 'NORM']),
    bav3: c => has(c, '3AVB', 0),
    brd: c => has(c, 'CRBBB') && only(c, ['CRBBB', 'SR', 'NORM']),
    bre: c => has(c, 'CLBBB') && only(c, ['CLBBB', 'SR', 'LVH']),
    bdas: c => has(c, 'LAFB') && only(c, ['LAFB', 'SR', 'NORM']),
    bdpi: c => has(c, 'LPFB') && only(c, ['LPFB', 'SR', 'NORM']),
    brdbdas: c => has(c, 'CRBBB') && has(c, 'LAFB') && only(c, ['CRBBB', 'LAFB', 'SR', '1AVB']),
    wpw: c => has(c, 'WPW', 0) && !c.AFIB,
    sve: c => has(c, 'LVH') && only(c, ['LVH', 'SR', 'LAO/LAE', 'ISC_', 'NDT', 'STD_']),
    svd: c => has(c, 'RVH', 0) && !c.CRBBB && !c.CLBBB,
    sae: c => has(c, 'LAO/LAE', 0) && only(c, ['LAO/LAE', 'SR', 'NORM']),
    sad: c => has(c, 'RAO/RAE', 0) && only(c, ['RAO/RAE', 'SR', 'NORM']),
    mp: c => has(c, 'PACE', 0),
    qtl: c => has(c, 'LNGQT', 0) && only(c, ['LNGQT', 'SR', 'NORM', 'NDT'])
  };
  const clean = r =>
    r.validated_by_human === 'True' && !r.electrodes_problems && !r.burst_noise && !r.static_noise && !r.baseline_drift;
  const sel = [],
    used = new Set();
  for (const [id, f] of Object.entries(MAP)) {
    const ok = rows.filter(r => f(r.codes) && clean(r) && !used.has(r.ecg_id)),
      top = r => r.strat_fold === '9' || r.strat_fold === '10';
    [...ok.filter(top), ...ok.filter(r => !top(r))].slice(0, POR_PADRAO).forEach(r => {
      used.add(r.ecg_id);
      sel.push({ p: id, r });
    });
  }
  const b64 = u8 => {
    let s = '';
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const recs = [];
  /* 500 Hz → 250 Hz (média de pares de amostras); µV em int16 */
  async function one({ p, r }) {
    const base = B + r.filename_hr,
      lines = (await (await fetch(base + '.hea')).text())
        .trim()
        .split('\n')
        .slice(1)
        .map(l => l.split(/\s+/));
    if (lines.length !== 12 || lines.some(l => l[1] !== '16')) throw new Error('formato ' + r.ecg_id);
    const gain = lines.map(l => parseFloat(l[2])),
      bl = lines.map(l => {
        const m = l[2].match(/\((-?\d+)\)/);
        return m ? +m[1] : 0;
      }),
      buf = await (await fetch(base + '.dat')).arrayBuffer(),
      dv = new DataView(buf),
      n = Math.floor(buf.byteLength / 24 / 2),
      o = new Int16Array(12 * n);
    for (let ch = 0; ch < 12; ch++)
      for (let i = 0; i < n; i++) {
        const a = dv.getInt16((2 * i * 12 + ch) * 2, true),
          b = dv.getInt16(((2 * i + 1) * 12 + ch) * 2, true);
        o[ch * n + i] = Math.round((((a + b) / 2 - bl[ch]) / gain[ch]) * 1000);
      }
    recs.push({ id: +r.ecg_id, p, age: +r.age || null, sex: r.sex === '1' ? 'F' : 'M', rep: r.report, scp: r.codes, fold: +r.strat_fold, n, d: b64(new Uint8Array(o.buffer)) });
  }
  const q = [...sel];
  await Promise.all(
    [1, 2, 3, 4, 5, 6].map(async () => {
      while (q.length) {
        const it = q.shift();
        try {
          await one(it);
        } catch (e) {
          console.warn(e);
        }
      }
    })
  );
  const scp = Object.fromEntries(
    (await (await fetch(B + 'scp_statements.csv')).text())
      .split('\n')
      .slice(1)
      .map(l => l.split(','))
      .filter(a => a[0])
      .map(a => [a[0], a[1]])
  );
  const bundle = { source: 'PTB-XL 1.0.3 (PhysioNet)', fs: 250, unit: 'uV', leads: ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'], scp, recs };
  const a = document.createElementNS('http://www.w3.org/1999/xhtml', 'a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(bundle)], { type: 'application/json' }));
  a.download = 'ptbxl-ecglab.json';
  document.documentElement.appendChild(a);
  a.click();
  console.log(`Pronto: ${recs.length} traçados. Salve o arquivo ptbxl-ecglab.json.`);
})();
