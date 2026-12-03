/* ECG Lab — traçados: compasso eletrônico, monitor animado e folha de 12 derivações. */
/* ---------- monitor ---------- */
const mons = [],
  ekgs = [];
/* escala do papel: velocidade (mm/s) e ganho (mm/mV), compartilhada por todos os traçados */
const SPD = () => S.cfg.spd || 25,
  GAIN = () => S.cfg.gain || 10;
const SPDS = [12.5, 25, 50],
  GAINS = [5, 10, 20],
  nf = x => String(x).replace('.', ',');
const scaleSel = () =>
  `<select data-a="spd" aria-label="Velocidade do papel">${SPDS.map(s => `<option value="${s}">${nf(s)} mm/s</option>`).join('')}</select><select data-a="gain" aria-label="Ganho">${GAINS.map(g => `<option value="${g}">${g} mm/mV</option>`).join('')}</select>`;
function bindScale(root, self) {
  const a = root.querySelector('[data-a=spd]'),
    b = root.querySelector('[data-a=gain]');
  self.syncScale = () => {
    a.value = String(SPD());
    b.value = String(GAIN());
  };
  a.onchange = () => setScale(+a.value, GAIN());
  b.onchange = () => setScale(SPD(), +b.value);
}
function setScale(spd, gain) {
  S.cfg.spd = spd;
  S.cfg.gain = gain;
  save();
  for (const m of mons) {
    m.syncScale();
    m.cal.reset(false);
    m.hudT();
    m.size();
  }
  for (const e of ekgs) {
    e.syncScale();
    e.cal.reset(false);
    e.draw();
  }
}
/* ---------- compasso eletrônico ---------- */
const SAVEK = [
  ['RR', 'Intervalo RR'],
  ['P', 'Duração da P'],
  ['PR', 'Intervalo PR'],
  ['QRS', 'Duração do QRS'],
  ['QT', 'Intervalo QT'],
  ['ST', 'Desnível de ST'],
  ['V', 'Voltagem (para somar)']
];
/* minimiza a barra do compasso (dicas e botões); a escolha vale para todos os traçados e fica salva */
function calMini(bar) {
  const on = !!S.cfg.calMin,
    b = bar.querySelector('.calmin');
  bar.classList.toggle('mini', on);
  if (!b) return;
  b.textContent = on ? 'Mostrar compasso' : 'Minimizar';
  b.setAttribute('aria-expanded', String(!on));
  b.title = on ? 'Mostrar as dicas e os botões do compasso' : 'Esconder as dicas e os botões do compasso';
}
class Caliper {
  constructor(bar, cv, o) {
    Object.assign(this, {
      bar,
      cv,
      o,
      p: null,
      n: 1,
      march: false,
      auto: true,
      snap: true,
      saved: {},
      vs: [],
      drag: null,
      sel: 'b',
      note: ''
    });
    bar.innerHTML = `<div class="calhead"><div class="calread" aria-live="polite"></div><button class="calmin" data-c="min" aria-expanded="true">Minimizar</button></div><div class="calctl"><span class="nint" title="Quantos intervalos cabem entre os braços"><button data-c="m" aria-label="Menos intervalos">−</button><span class="nlab"></span><button data-c="p" aria-label="Mais intervalos">+</button></span><button data-c="auto" aria-pressed="true" title="Conta quantos RR cabem entre os braços">Contar RR sozinho</button><button data-c="snap" aria-pressed="true" title="Ao soltar perto de um QRS, o braço encaixa no pico">Encaixar no QRS</button><button data-c="march" aria-pressed="false" title="Repete a abertura do compasso ao longo do traçado">Marchar</button><button data-c="beat" title="Mede P, PR, QRS, QT e RR do batimento mais próximo do compasso">Medir batimento</button><select data-c="save" aria-label="Salvar medida"><option value="">Salvar medida como…</option>${SAVEK.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select><button data-c="clr">Limpar compasso</button></div><div class="calsaved"></div>`;
    const q = s => bar.querySelector(`[data-c=${s}]`);
    calMini(bar);
    q('min').onclick = () => {
      S.cfg.calMin = !S.cfg.calMin;
      save();
      document.querySelectorAll('.calbar').forEach(calMini);
    };
    const manual = () => {
      this.n = this.autoN().n;
      this.auto = false;
      q('auto').setAttribute('aria-pressed', 'false');
    };
    q('m').onclick = () => {
      manual();
      this.n = Math.max(1, this.n - 1);
      o.redraw();
    };
    q('p').onclick = () => {
      manual();
      this.n = Math.min(20, this.n + 1);
      o.redraw();
    };
    q('auto').onclick = e => {
      this.auto = !this.auto;
      e.currentTarget.setAttribute('aria-pressed', String(this.auto));
      o.redraw();
    };
    q('snap').onclick = e => {
      this.snap = !this.snap;
      e.currentTarget.setAttribute('aria-pressed', String(this.snap));
      if (this.snap && this.p) {
        this.snapArm('a');
        this.snapArm('b');
      }
      o.redraw();
    };
    q('beat').onclick = () => this.autoBeat();
    q('march').onclick = e => {
      this.march = !this.march;
      e.currentTarget.setAttribute('aria-pressed', String(this.march));
      o.redraw();
    };
    q('save').onchange = e => {
      this.save(e.target.value);
      e.target.value = '';
    };
    q('clr').onclick = () => {
      this.p = null;
      o.redraw();
    };
    cv.tabIndex = 0;
    cv.setAttribute(
      'aria-label',
      'Traçado. Arraste para medir; setas ajustam o braço selecionado, Shift move 1 mm'
    );
    const pt = e => {
      const r = cv.getBoundingClientRect();
      return [clamp(e.clientX - r.left, 0, r.width), clamp(e.clientY - r.top, 0, r.height)];
    };
    cv.addEventListener('pointerdown', e => {
      if (!o.enabled()) return;
      const [x, y] = pt(e),
        p = this.p;
      let k = 'new';
      let pt2 = false;
      if (p) {
        const da = Math.hypot(x - p.a[0], y - p.a[1]),
          db = Math.hypot(x - p.b[0], y - p.b[1]),
          ha = Math.abs(x - p.a[0]),
          hb = Math.abs(x - p.b[0]);
        if (Math.min(da, db) < 14) {
          k = da <= db ? 'a' : 'b';
          pt2 = true;
        } else if (Math.min(ha, hb) < 12) k = ha <= hb ? 'a' : 'b';
        else if (x > Math.min(p.a[0], p.b[0]) && x < Math.max(p.a[0], p.b[0])) k = 'move';
      }
      this.fresh = k === 'new';
      if (this.fresh) {
        this.p = { a: [x, y], b: [x, y] };
        k = 'b';
        pt2 = true;
      }
      if (k !== 'move') this.sel = k;
      this.drag = { k, x, y, pt2, a: [...this.p.a], b: [...this.p.b] };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {}
      o.redraw();
    });
    cv.addEventListener('pointermove', e => {
      const g = this.drag;
      if (!g) return;
      const [x, y] = pt(e),
        W = cv.getBoundingClientRect().width;
      if (g.k === 'move') {
        const dx = clamp(x - g.x, -Math.min(g.a[0], g.b[0]), W - Math.max(g.a[0], g.b[0]));
        this.p.a = [g.a[0] + dx, g.a[1]];
        this.p.b = [g.b[0] + dx, g.b[1]];
      } else this.p[g.k] = g.pt2 ? [x, y] : [x, this.p[g.k][1]];
      o.redraw();
    });
    const up = () => {
      if (!this.drag) return;
      const p = this.p,
        g = this.drag;
      if (this.fresh && Math.abs(p.b[0] - p.a[0]) < 3 && Math.abs(p.b[1] - p.a[1]) < 3) this.p = null;
      else if (this.snap) {
        if (g.k === 'move' || this.fresh) {
          this.snapArm('a');
          this.snapArm('b');
        } else this.snapArm(g.k);
      }
      this.drag = null;
      o.redraw();
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('keydown', e => {
      if (!this.p || !/^Arrow/.test(e.key)) return;
      e.preventDefault();
      const s = e.shiftKey ? o.pxmm() : 1,
        q = this.p[this.sel];
      this.p[this.sel] = [
        q[0] + (e.key === 'ArrowLeft' ? -s : e.key === 'ArrowRight' ? s : 0),
        q[1] + (e.key === 'ArrowUp' ? -s : e.key === 'ArrowDown' ? s : 0)
      ];
      o.redraw();
    });
    this.refresh();
  }
  reset(full) {
    this.p = null;
    this.drag = null;
    if (full) {
      this.saved = {};
      this.vs = [];
      this.note = '';
    }
    this.refresh();
  }
  /* picos de QRS (instante do maior componente na derivação) — o gerador sabe onde está cada batimento */
  peaks(L) {
    const st = this.o.st();
    if (!st) return [];
    /* traçado real: picos de R detectados no próprio sinal (real.js) */
    if (st.meta.real) return st.meta.rpk || [];
    const d = LD[L] || LD.II;
    return st.meta.beats.map(b => {
      let best = -1,
        mu = 0;
      for (const c of b.q) {
        const v = Math.abs(c[0] * dot(c[3], d));
        if (v > best) {
          best = v;
          mu = c[1];
        }
      }
      return b.t + mu;
    });
  }
  snapArm(k) {
    if (!this.p) return;
    const q = this.p[k],
      { t, L } = this.o.map(q[0], q[1]),
      pk = this.peaks(L);
    if (!pk.length) return;
    const near = pk.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));
    if (Math.abs(near - t) <= 0.12) this.p[k] = [this.o.toX(near), q[1]];
  }
  autoN() {
    const p = this.p;
    if (!p || !this.auto) return { n: this.n, how: '' };
    const A = this.o.map(...p.a),
      Bm = this.o.map(...p.b),
      ta = Math.min(A.t, Bm.t),
      tb = Math.max(A.t, Bm.t),
      pk = this.peaks(A.L),
      tol = 0.06;
    const ins = pk.filter(x => x >= ta - tol && x <= tb + tol),
      near = t => pk.some(x => Math.abs(x - t) <= tol);
    if (ins.length >= 2 && near(ta) && near(tb)) return { n: Math.max(1, ins.length - 1), how: 'exato' };
    const inner = pk.filter(x => x >= ta && x <= tb);
    if (inner.length >= 2) {
      const mean = (inner[inner.length - 1] - inner[0]) / (inner.length - 1);
      return { n: Math.max(1, Math.round((tb - ta) / mean)), how: 'estimado' };
    }
    return { n: 1, how: '' };
  }
  autoBeat() {
    const st = this.o.st(),
      bs = st && st.meta.beats;
    if (st && st.meta.real) {
      toast('Em traçado real, meça P, PR, QRS e QT com o compasso: arraste do início ao fim da onda');
      return;
    }
    if (!bs || !bs.length) {
      toast('Não há QRS identificável neste traçado');
      return;
    }
    const [v0, v1] = this.o.view(),
      ref = this.p ? this.o.map(...this.p.a) : { t: v0 + 0.4, L: 'II' },
      vis = bs.filter(b => b.t >= v0 && b.t <= v1 - 0.3),
      pool = vis.length ? vis : bs;
    const clean = pool.filter(x => {
        const k = bs.indexOf(x);
        return !x.vent && k > 0 && !bs[k - 1].vent && (!bs[k + 1] || !bs[k + 1].vent);
      }),
      cand = clean.length ? clean : pool;
    const b = cand.reduce((a, x) => (Math.abs(x.t - ref.t) < Math.abs(a.t - ref.t) ? x : a)),
      i = bs.indexOf(b),
      pv = bs[i - 1];
    const on = b.t + Math.min(...b.q.map(c => c[1] - 2 * c[2])),
      off = b.t + Math.max(...b.q.map(c => c[1] + 2 * c[2])),
      s = this.saved;
    s.QRS = (off - on) * 1000;
    s.QT = (b.t + b.qt - on) * 1000;
    if (pv) s.RR = (b.t - pv.t) * 1000;
    else delete s.RR;
    delete s.PR;
    delete s.P;
    const P = !b.vent && !st.meta.noPR && st.meta.ps.filter(x => x.t < on - 0.03 && x.t > on - 0.42).pop();
    if (P) {
      const pon = P.t + Math.min(...P.c.map(c => c[1] - 1.8 * c[2])),
        poff = P.t + Math.max(...P.c.map(c => c[1] + 1.8 * c[2]));
      s.PR = (on - pon) * 1000;
      s.P = (poff - pon) * 1000;
    }
    const pk = this.peaks(ref.L),
      pi = pk.reduce((a, x, k) => (Math.abs(x - b.t) < Math.abs(pk[a] - b.t) ? k : a), 0),
      y = this.p ? this.p.a[1] : 20;
    if (pi > 0) {
      this.p = { a: [this.o.toX(pk[pi - 1]), y], b: [this.o.toX(pk[pi]), y] };
      this.n = 1;
    }
    this.note = `Medição automática do batimento em ${nf((b.t - v0).toFixed(1))} s${b.vent ? ' (batimento ventricular: sem PR)' : !P ? ' (sem P relacionada: sem PR)' : ''}${clean.includes(b) ? '' : ' (RR vizinho a extrassístole: QTc pouco confiável)'} — o compasso mostra o RR anterior, usado no QTc. Valores do aparelho, margem de ±10 ms.`;
    this.o.redraw();
  }
  m() {
    const p = this.p;
    if (!p) return null;
    const A = this.autoN();
    if (this.auto) this.n = A.n;
    const mm = this.o.pxmm(),
      mx = Math.abs(p.b[0] - p.a[0]) / mm,
      dt = (mx / SPD()) * 1000,
      dvmm = (p.a[1] - p.b[1]) / mm;
    return { mx, dt, per: dt / this.n, dvmm, dv: dvmm / GAIN(), how: A.how };
  }
  refresh() {
    const m = this.m(),
      r = this.bar.querySelector('.calread');
    this.bar.querySelector('.nlab').textContent =
      (this.n === 1 ? '1 intervalo' : this.n + ' intervalos') + (this.auto && m && m.how ? ' (auto)' : '');
    r.classList.toggle('help', !m || (m.mx < 1 && Math.abs(m.dvmm) < 1));
    if (!m || (m.mx < 1 && Math.abs(m.dvmm) < 1))
      r.textContent =
        'Arraste de um QRS a outro: o compasso encaixa nos picos e conta os RR sozinho. Ou use “Medir batimento” para P, PR, QRS e QT. Linha do braço = ajusta o tempo; ponto azul = tempo e voltagem; meio = move tudo. Setas fazem ajuste fino (Shift = 1 mm).';
    else {
      const s = [];
      if (m.mx >= 1) {
        s.push(
          `Δt ${Math.round(m.dt)} ms (${nf(m.mx.toFixed(1))} quadradinhos, ${nf((m.mx / 5).toFixed(1))} grandes)`
        );
        if (this.n > 1)
          s.push(
            `${m.how === 'exato' ? this.n + ' RR contados' : m.how === 'estimado' ? '≈ ' + this.n + ' RR (estimado)' : '÷ ' + this.n}: ${Math.round(m.per)} ms por intervalo`
          );
        if (m.per >= 150 && m.per <= 3000)
          s.push(
            `FC ${Math.round(60000 / m.per)} bpm se ${this.n > 1 ? 'cada intervalo' : 'o intervalo'} for um RR`
          );
      }
      if (Math.abs(m.dvmm) >= 1)
        s.push(
          `ΔV ${m.dv > 0 ? '+' : '−'}${nf(Math.abs(m.dv).toFixed(2))} mV (${nf(Math.abs(m.dvmm).toFixed(1))} mm no papel)`
        );
      r.textContent = s.join(' · ');
    }
    this.list();
  }
  save(k) {
    if (!k) return;
    const m = this.m();
    if (!m) {
      toast('Faça uma medida antes de salvar');
      return;
    }
    if (k === 'V') {
      if (Math.abs(m.dv) < 0.02) {
        toast('Meça uma voltagem: do início ao pico da onda');
        return;
      }
      this.vs.push(Math.abs(m.dv) * 10);
    } else if (k === 'ST') this.saved.ST = m.dv * 10;
    else {
      if (m.mx < 1) {
        toast('Meça um intervalo de tempo');
        return;
      }
      this.saved[k] = m.per;
    }
    this.list();
  }
  list() {
    const s = this.saved,
      o = [],
      ms = x => Math.round(x) + ' ms',
      mmv = x => x.toFixed(1).replace('.', ',') + ' mm';
    if (s.RR) o.push(`<b>RR</b> ${ms(s.RR)} → ${Math.round(60000 / s.RR)} bpm`);
    if (s.P)
      o.push(`<b>P</b> ${ms(s.P)} — ${s.P >= 120 ? 'alargada (≥ 120 ms: sugere SAE)' : 'normal (< 120 ms)'}`);
    if (s.PR)
      o.push(
        `<b>PR</b> ${ms(s.PR)} — ${s.PR < 120 ? 'curto (< 120 ms: pré-excitação, ritmo juncional ou atrial baixo)' : s.PR <= 200 ? 'normal (120–200 ms)' : 'prolongado (> 200 ms: BAV de 1º grau)'}`
      );
    if (s.QRS)
      o.push(
        `<b>QRS</b> ${ms(s.QRS)} — ${s.QRS < 110 ? 'normal' : s.QRS < 120 ? 'atraso de condução (110–119 ms)' : 'alargado (≥ 120 ms)'}`
      );
    if (s.QT) {
      if (s.RR) {
        const rr = s.RR / 1000,
          b = s.QT / Math.sqrt(rr),
          f = s.QT / Math.cbrt(rr);
        o.push(
          `<b>QT</b> ${ms(s.QT)} → QTc Bazett ${ms(b)} · Fridericia ${ms(f)} — ${b > 500 ? 'muito prolongado (> 500 ms: alto risco de torsades)' : b > 460 ? 'prolongado (> 460 ms)' : b > 450 ? 'prolongado em homens (> 450 ms; limite feminino 460 ms)' : b < 340 ? 'curto (< 340 ms)' : 'normal'}${s.RR < 600 ? ' · FC alta: prefira Fridericia' : ''}`
        );
      } else o.push(`<b>QT</b> ${ms(s.QT)} — salve também um RR para calcular o QTc`);
    }
    if (s.ST != null)
      o.push(
        `<b>ST</b> ${s.ST >= 0 ? '+' : '−'}${mmv(Math.abs(s.ST))} — ${s.ST >= 1 ? 'supra ≥ 1 mm (critério se em 2 derivações contíguas; V2–V3 têm limiar maior)' : s.ST <= -0.5 ? 'infra ≥ 0,5 mm' : 'abaixo dos limiares'}`
      );
    if (this.vs.length) {
      const t = this.vs.reduce((a, b) => a + b, 0);
      o.push(
        `<b>Voltagens</b> ${this.vs.map(mmv).join(' + ')} = ${mmv(t)}${this.vs.length === 2 ? ` — se forem S de V1 + R de V5/V6, Sokolow-Lyon ${t >= 35 ? 'positivo (≥ 35 mm)' : 'negativo (< 35 mm)'}` : ''}`
      );
    }
    if (this.note && o.length) o.unshift(`<i>${esc(this.note)}</i>`);
    const el = this.bar.querySelector('.calsaved');
    el.innerHTML = o.length
      ? o.map(x => `<span>${x}</span>`).join('') + '<button data-c="del">Apagar medidas</button>'
      : '';
    const d = el.querySelector('[data-c=del]');
    if (d)
      d.onclick = () => {
        this.saved = {};
        this.vs = [];
        this.note = '';
        this.list();
      };
  }
  draw(c, W, H) {
    this.refresh();
    const p = this.p;
    if (!p) return;
    const d = p.b[0] - p.a[0];
    c.save();
    if (this.march && Math.abs(d) >= 4) {
      c.strokeStyle = 'rgba(31,95,214,.38)';
      c.lineWidth = 1.2;
      c.beginPath();
      for (let k = -80; k <= 80; k++) {
        if (k === 0 || k === 1) continue;
        const x = p.a[0] + k * d;
        if (x < 0 || x > W) continue;
        c.moveTo(x, 0);
        c.lineTo(x, H);
      }
      c.stroke();
    }
    c.strokeStyle = '#1f5fd6';
    c.lineWidth = 1.5;
    c.setLineDash([5, 4]);
    c.beginPath();
    for (const q of [p.a, p.b]) {
      c.moveTo(q[0], 0);
      c.lineTo(q[0], H);
    }
    c.stroke();
    c.setLineDash([2, 3]);
    c.beginPath();
    c.moveTo(0, p.a[1]);
    c.lineTo(W, p.a[1]);
    if (Math.abs(p.b[1] - p.a[1]) >= 2) {
      c.moveTo(0, p.b[1]);
      c.lineTo(W, p.b[1]);
    }
    c.stroke();
    c.setLineDash([]);
    if (this.n > 1) {
      c.strokeStyle = 'rgba(31,95,214,.7)';
      c.lineWidth = 1.5;
      c.beginPath();
      for (let i = 1; i < this.n; i++) {
        const x = p.a[0] + (d * i) / this.n;
        c.moveTo(x, 6);
        c.lineTo(x, 24);
      }
      c.stroke();
    }
    c.strokeStyle = '#1f5fd6';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(p.a[0], 14);
    c.lineTo(p.b[0], 14);
    c.stroke();
    for (const [k, q] of [
      ['a', p.a],
      ['b', p.b]
    ]) {
      c.fillStyle = this.sel === k ? '#1f5fd6' : '#fff';
      c.beginPath();
      c.arc(q[0], 14, 6, 0, 7);
      c.fill();
      c.stroke();
      c.fillStyle = '#1f5fd6';
      c.beginPath();
      c.arc(q[0], q[1], 3.5, 0, 7);
      c.fill();
    }
    c.restore();
  }
}
/* ---------- marcação das ondas (“Mostrar achados”) ----------
   Usa os eventos do gerador para pintar P (azul), QRS (vermelho) e T (verde) e marcar espículas.
   Na folha de 12 derivações, as derivações-chave do padrão ganham moldura amarela. */
function waveBands(st) {
  if (!st || st._bands) return (st && st._bands) || [];
  const m = st.meta,
    out = [];
  for (const P of m.ps) {
    const a = P.t + Math.min(...P.c.map(c => c[1] - 1.8 * c[2])),
      b = P.t + Math.max(...P.c.map(c => c[1] + 1.8 * c[2]));
    out.push({ k: 'P', a, b });
  }
  for (const B of m.beats) {
    const a = B.t + Math.min(...B.q.map(c => c[1] - 2 * c[2])),
      b = B.t + Math.max(...B.q.map(c => c[1] + 2 * c[2])),
      tm = B.qt - 2.2 * B.sr;
    out.push({ k: 'QRS', a, b });
    out.push({ k: 'T', a: B.t + Math.max(tm - 2.4 * B.sl, b - B.t + 0.02), b: B.t + B.qt });
  }
  for (const t of m.spk) out.push({ k: 'K', a: t - 0.004, b: t + 0.004 });
  st._bands = out;
  return out;
}
/* as ondas aparecem numa faixa fina logo abaixo do traçado, para não cobrir o desenho */
const BAND = {
  P: 'rgba(31,95,214,.75)',
  QRS: 'rgba(200,55,45,.8)',
  T: 'rgba(12,127,82,.7)',
  K: 'rgba(120,60,200,.95)'
};
function drawBands(c, st, t0, t1, toX, y0, y1) {
  for (const w of waveBands(st)) {
    if (w.b < t0 || w.a > t1) continue;
    const xa = toX(Math.max(w.a, t0)),
      xb = toX(Math.min(w.b, t1));
    c.fillStyle = BAND[w.k];
    c.fillRect(xa, y0, Math.max(1.5, xb - xa), y1 - y0);
  }
}
const ovLegend = st =>
  `<span class="lg p">P</span><span class="lg q">QRS</span><span class="lg t">T</span>${st && st.meta.spk.length ? '<span class="lg k">espícula</span>' : ''}${st && st.meta.cont ? '<span class="lg c">atividade contínua (ondas f/F, FV): sem bandas</span>' : ''}<span class="lg h">derivação-chave</span>`;

class Mon {
  constructor(host) {
    host.innerHTML =
      '<div class="monwrap"><div class="monbar"><select data-a="lead" aria-label="Derivação do monitor">' +
      L12.map(L => `<option value="${L}">${LN(L)}</option>`).join('') +
      '</select>' +
      scaleSel() +
      '<button data-a="pause">Pausar</button><button data-a="paper">Papel e compasso</button><button data-a="ov" class="hide" aria-pressed="false">Mostrar achados</button></div><div class="mon"><canvas></canvas><canvas></canvas><div class="hud"></div></div><div class="ovleg hide"></div><div class="calbar hide"></div></div>';
    this.host = host;
    this.el = host.querySelector('.mon');
    [this.bg, this.fg] = this.el.querySelectorAll('canvas');
    this.hud = this.el.querySelector('.hud');
    this.sel = host.querySelector('[data-a=lead]');
    this.paper = reduce;
    this.paused = false;
    this.t = 0;
    this.sig = null;
    this.mm = 4;
    bindScale(host, this);
    this.syncScale();
    host.querySelector('[data-a=pause]').onclick = () => this.togglePause();
    host.querySelector('[data-a=paper]').onclick = () => this.setPaper(!this.paper);
    this.ov = false;
    this.ovBtn = host.querySelector('[data-a=ov]');
    this.ovLeg = host.querySelector('.ovleg');
    this.ovBtn.onclick = () => this.setOverlay(!this.ov);
    this.sel.onchange = () => {
      this.lead = this.sel.value;
      this.sig = this.st.noisy[this.lead];
      this.hudT();
      this.size();
    };
    this.ro = new ResizeObserver(() => this.size());
    this.ro.observe(this.el);
    this.cb = host.querySelector('.calbar');
    this.tS = 0;
    this.cal = new Caliper(this.cb, this.fg, {
      pxmm: () => this.mm,
      redraw: () => this.drawPaper(),
      enabled: () => this.paper,
      st: () => this.st,
      map: x => ({ t: this.tS + x / this.pps, L: this.lead }),
      toX: t => (t - this.tS) * this.pps,
      view: () => [this.tS, this.tS + this.win]
    });
    this.cb.classList.toggle('hide', !this.paper);
    mons.push(this);
  }
  hudT() {
    if (this.lead) this.hud.textContent = `${LN(this.lead)} · ${nf(SPD())} mm/s · ${GAIN()} mm/mV`;
  }
  load(st, keepT) {
    this.st = st;
    this.lead = st.meta.lead;
    this.sel.value = this.lead;
    this.sig = st.noisy[this.lead];
    /* começa com a tela já cheia: o traçado é desenhado até quase o fim da primeira varredura */
    if (!keepT) this.prefill = true;
    this.cal.reset(true);
    this.setOverlay(false, true);
    this.hudT();
    this.el.classList.toggle('paper', this.paper);
    this.size();
  }
  allowOverlay(on) {
    this.ovBtn.classList.toggle('hide', !on);
    if (!on) this.setOverlay(false, true);
  }
  setOverlay(on, quiet) {
    this.ov = on;
    this.ovBtn.setAttribute('aria-pressed', String(on));
    this.ovBtn.textContent = on ? 'Ocultar achados' : 'Mostrar achados';
    this.ovLeg.classList.toggle('hide', !on);
    if (on) {
      this.ovLeg.innerHTML = ovLegend(this.st);
      if (!this.paper) this.setPaper(true);
      else this.drawPaper();
    } else if (!quiet && this.paper) this.drawPaper();
  }
  togglePause() {
    this.paused = !this.paused;
    this.host.querySelector('[data-a=pause]').textContent = this.paused ? 'Continuar' : 'Pausar';
  }
  setPaper(on) {
    this.paper = on;
    this.cal.reset(false);
    this.cb.classList.toggle('hide', !on);
    this.el.classList.toggle('paper', on);
    this.host.querySelector('[data-a=paper]').textContent = on ? 'Voltar ao monitor' : 'Papel e compasso';
    this.size();
  }
  size() {
    const r = this.el.getBoundingClientRect(),
      d = devicePixelRatio || 1;
    if (!r.width) return;
    this.W = r.width;
    this.H = r.height;
    if (this.cal && this.lastW !== this.W) this.cal.reset(false);
    this.lastW = this.W;
    for (const c of [this.bg, this.fg]) {
      c.width = Math.round(this.W * d);
      c.height = Math.round(this.H * d);
      c.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
    }
    /* px por mm não depende da velocidade: a 25 mm/s cabem ~7 s no monitor (6 s no papel) */
    this.mm = clamp(this.W / (this.paper ? 150 : 175), this.paper ? 2.6 : 3.2, 7);
    this.pps = this.mm * SPD();
    this.win = this.W / this.pps;
    if (this.prefill) {
      this.t = this.win * 0.985;
      this.prefill = false;
    }
    this.grid();
    this.fg.getContext('2d').clearRect(0, 0, this.W, this.H);
    if (this.paper) this.drawPaper();
    else if (this.sig) this.backfill();
  }
  grid() {
    const c = this.bg.getContext('2d'),
      p = this.paper,
      mid = this.H * 0.55;
    c.fillStyle = p ? '#fff4f0' : '#06100d';
    c.fillRect(0, 0, this.W, this.H);
    const col = i =>
      i % 5 ? (p ? '#f8d8d0' : 'rgba(60,200,140,.07)') : p ? '#eba597' : 'rgba(60,200,140,.17)';
    for (let i = 0; i * this.mm <= this.W; i++) {
      c.fillStyle = col(i);
      c.fillRect(Math.round(i * this.mm), 0, 1, this.H);
    }
    for (const s of [1, -1])
      for (let i = s > 0 ? 0 : 1; ; i++) {
        const y = mid + s * i * this.mm;
        if (y < 0 || y > this.H) break;
        c.fillStyle = col(i);
        c.fillRect(0, Math.round(y), this.W, 1);
      }
  }
  backfill() {
    const t = this.t;
    this.t = Math.max(0, t - (t % this.win));
    this.tick(t - this.t, true);
  }
  tick(dt, force) {
    if (!this.sig || this.paper || (this.paused && !force)) return;
    const n = this.sig.length,
      t1 = this.t + dt,
      c = this.fg.getContext('2d'),
      mid = this.H * 0.55,
      k = this.mm * GAIN();
    c.strokeStyle = '#3cf0a6';
    c.lineWidth = 2;
    c.lineJoin = 'round';
    c.shadowColor = 'rgba(60,240,166,.55)';
    c.shadowBlur = 5;
    c.beginPath();
    let px = null;
    for (let i = Math.max(0, Math.floor(this.t * FS) - 1); i <= Math.floor(t1 * FS); i++) {
      const x = ((i / FS) % this.win) * this.pps,
        y = mid - this.sig[i % n] * k;
      if (px === null || x < px) c.moveTo(x, y);
      else c.lineTo(x, y);
      px = x;
    }
    c.stroke();
    c.shadowBlur = 0;
    const x = (t1 % this.win) * this.pps;
    c.clearRect(x + 2, 0, 18, this.H);
    if (x + 20 > this.W) c.clearRect(0, 0, x + 20 - this.W, this.H);
    this.t = t1;
  }
  drawPaper() {
    if (!this.sig || !this.paper) return;
    const c = this.fg.getContext('2d'),
      n = this.sig.length,
      mid = this.H * 0.55,
      k = this.mm * GAIN();
    c.clearRect(0, 0, this.W, this.H);
    const tS = Math.max(0, this.t - this.win);
    this.tS = tS;
    if (this.ov) drawBands(c, this.st, tS, tS + this.win, t => (t - tS) * this.pps, this.H - 16, this.H - 8);
    c.strokeStyle = '#1b1716';
    c.lineWidth = 1.5;
    c.beginPath();
    for (let i = Math.floor(tS * FS), j = 0; i <= Math.ceil((tS + this.win) * FS); i++, j++) {
      const x = (i / FS - tS) * this.pps,
        y = mid - this.sig[i % n] * k;
      j ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.stroke();
    this.cal.draw(c, this.W, this.H);
  }
}
let lastF = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - lastF) / 1000);
  lastF = now;
  for (const m of mons) if (m.el.offsetParent) m.tick(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- ECG de 12 derivações ---------- */
const LAY = [
  ['I', 'aVR', 'V1', 'V4'],
  ['II', 'aVL', 'V2', 'V5'],
  ['III', 'aVF', 'V3', 'V6']
];
class Ekg {
  constructor(host) {
    host.innerHTML = `<div class="ekg"><div class="ekbar"><span class="ekctl">${scaleSel()}</span><span class="eklab">DII longo embaixo</span><button data-a="ov" class="ovbtn hide" aria-pressed="false">Mostrar achados</button><div class="seg zm" aria-label="Zoom">${[1, 1.5, 2].map(z => `<button data-z="${z}" aria-pressed="${z === 1}">${nf(z)}×</button>`).join('')}</div></div><div class="ekscroll"><canvas></canvas></div><div class="ovleg hide"></div><div class="calbar"></div></div>`;
    this.el = host.firstChild;
    this.cv = this.el.querySelector('canvas');
    this.sc = this.el.querySelector('.ekscroll');
    this.z = 1;
    this.ov = false;
    this.hl = [];
    this.ovBtn = this.el.querySelector('[data-a=ov]');
    this.ovLeg = this.el.querySelector('.ovleg');
    this.ovBtn.onclick = () => this.setOverlay(!this.ov);
    bindScale(this.el, this);
    this.syncScale();
    this.el.querySelectorAll('.zm button').forEach(
      b =>
        (b.onclick = () => {
          this.z = +b.dataset.z;
          this.el
            .querySelectorAll('.zm button')
            .forEach(x => x.setAttribute('aria-pressed', String(x === b)));
          this.cal.reset(false);
          this.draw();
        })
    );
    this.ro = new ResizeObserver(() => {
      if (this.sc.clientWidth !== this.lw) {
        if (this.cal) this.cal.reset(false);
        this.draw();
      }
    });
    this.ro.observe(this.sc);
    this.cal = new Caliper(this.el.querySelector('.calbar'), this.cv, {
      pxmm: () => this.mm,
      redraw: () => this.draw(),
      enabled: () => !!this.st,
      st: () => this.st,
      map: (x, y) => {
        const mm = this.mm,
          spd = SPD(),
          col = 62.5 / spd,
          t = this.st.t0 + (x - 10 * mm) / (spd * mm),
          yy = y / mm,
          row = yy < 33 ? 0 : yy < 65 ? 1 : yy < 97 ? 2 : 3,
          c = clamp(Math.floor((t - this.st.t0) / col), 0, 3);
        return { t, L: row < 3 ? LAY[row][c] : 'II' };
      },
      toX: t => 10 * this.mm + (t - this.st.t0) * SPD() * this.mm,
      view: () => [this.st.t0, this.st.t0 + 250 / SPD()]
    });
    ekgs.push(this);
  }
  load(st, hl) {
    this.st = st;
    this.hl = hl || [];
    this.ov = false;
    this.ovBtn.setAttribute('aria-pressed', 'false');
    this.ovBtn.textContent = 'Mostrar achados';
    this.ovLeg.classList.add('hide');
    this.cal.reset(true);
    this.draw();
  }
  allowOverlay(on) {
    this.ovBtn.classList.toggle('hide', !on);
    if (!on && this.ov) this.setOverlay(false);
  }
  setOverlay(on) {
    this.ov = on;
    this.ovBtn.setAttribute('aria-pressed', String(on));
    this.ovBtn.textContent = on ? 'Ocultar achados' : 'Mostrar achados';
    this.ovLeg.classList.toggle('hide', !on);
    if (on) this.ovLeg.innerHTML = ovLegend(this.st);
    this.draw();
  }
  draw() {
    if (!this.st) return;
    const cw = this.sc.clientWidth;
    if (!cw) return;
    this.lw = cw;
    const mm = (Math.max(cw, 700) / 262) * this.z,
      W = 262 * mm,
      H = 130 * mm,
      d = devicePixelRatio || 1,
      cv = this.cv;
    this.mm = mm;
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
    const c = cv.getContext('2d');
    c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = '#fff6f2';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i <= 262; i++) {
      c.fillStyle = i % 5 ? '#f7d6cd' : '#e9a394';
      c.fillRect(Math.round(i * mm), 0, i % 5 ? 1 : 1.4, H);
    }
    for (let i = 0; i <= 130; i++) {
      c.fillStyle = i % 5 ? '#f7d6cd' : '#e9a394';
      c.fillRect(0, Math.round(i * mm), W, i % 5 ? 1 : 1.4);
    }
    /* 250 mm de papel útil: cada coluna tem 62,5 mm; o tempo que cabe depende da velocidade */
    const spd = SPD(),
      x0 = 10 * mm,
      t0 = this.st.t0,
      col = 62.5 / spd,
      yc = [17, 49, 81, 113].map(y => y * mm),
      k = GAIN() * mm,
      sig = this.st.noisy;
    c.strokeStyle = '#161211';
    c.lineWidth = Math.max(1.1, 0.32 * mm);
    c.lineJoin = 'round';
    const pulse = y => {
      c.beginPath();
      c.moveTo(1 * mm, y);
      c.lineTo(3 * mm, y);
      c.lineTo(3 * mm, y - k);
      c.lineTo(8 * mm, y - k);
      c.lineTo(8 * mm, y);
      c.lineTo(9.5 * mm, y);
      c.stroke();
    };
    const seg = (L, y, ta, tb) => {
      const a = sig[L];
      c.beginPath();
      for (let i = Math.floor(ta * FS), j = 0; i <= Math.floor(tb * FS) && i < a.length; i++, j++) {
        const x = x0 + (i / FS - t0) * spd * mm,
          yy = y - a[i] * k;
        j ? c.lineTo(x, yy) : c.moveTo(x, yy);
      }
      c.stroke();
    };
    if (this.ov) {
      const toX = t => x0 + (t - t0) * spd * mm;
      LAY.forEach((row, r) =>
        row.forEach((L, j) => {
          const ta = t0 + j * col,
            y0 = yc[r] - 15 * mm,
            y1 = yc[r] + 15 * mm;
          if (this.hl.includes(L)) {
            c.fillStyle = 'rgba(245,180,20,.08)';
            c.fillRect(x0 + j * 62.5 * mm, y0, 62.5 * mm, y1 - y0);
            c.strokeStyle = 'rgba(214,150,0,.9)';
            c.lineWidth = 2;
            c.strokeRect(x0 + j * 62.5 * mm + 1, y0 + 1, 62.5 * mm - 2, y1 - y0 - 2);
          }
          drawBands(c, this.st, ta, ta + col, toX, yc[r] + 11 * mm, yc[r] + 13 * mm);
        })
      );
      drawBands(c, this.st, t0, t0 + 4 * col, toX, yc[3] + 11 * mm, yc[3] + 13 * mm);
      c.strokeStyle = '#161211';
      c.lineWidth = Math.max(1.1, 0.32 * mm);
    }
    c.font = `700 ${Math.max(12, 3.4 * mm)}px Archivo,system-ui,sans-serif`;
    c.fillStyle = '#7a2a20';
    LAY.forEach((row, r) => {
      pulse(yc[r]);
      row.forEach((L, j) => {
        const ta = t0 + j * col;
        seg(L, yc[r], ta, ta + col);
        c.fillText(LN(L), x0 + j * 62.5 * mm + 1.5 * mm, yc[r] - 10 * mm);
        if (j) {
          c.beginPath();
          c.moveTo(x0 + j * 62.5 * mm, yc[r] - 3 * mm);
          c.lineTo(x0 + j * 62.5 * mm, yc[r] + 3 * mm);
          c.stroke();
        }
      });
    });
    pulse(yc[3]);
    seg('II', yc[3], t0, t0 + 4 * col);
    c.fillText('DII', x0 + 1.5 * mm, yc[3] - 10 * mm);
    this.cal.draw(c, W, H);
  }
}
