"""Converte o pacote de ECGs reais (ptbxl-ecglab.json) para os arquivos que a plataforma lê.

Uso:  python tools/ptbxl_to_ecglab.py ptbxl-ecglab.json
Gera: data/reais/index.js      índice (padrão, laudo original, diagnósticos SCP, idade, sexo)
      data/reais/r<id>.js      um arquivo por traçado (12 derivações, 250 Hz, µV em int16, base64)

O pacote é gerado no navegador a partir do PTB-XL 1.0.3 (PhysioNet) pelo trecho em tools/ptbxl_browser.js:
só registros validados por humano, sem problema de eletrodo nem ruído anotado, com preferência
pelos grupos 9 e 10 (rótulos de maior qualidade), até 10 por padrão.
"""
import json, sys, pathlib

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'ptbxl-ecglab.json')
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'data' / 'reais'
out.mkdir(parents=True, exist_ok=True)
for f in out.glob('r*.js'):
    f.unlink()
b = json.loads(src.read_text(encoding='utf-8'))
recs = []
for r in b['recs']:
    (out / f"r{r['id']}.js").write_text(f"ECG_REAL_PUT({r['id']},'{r['d']}');\n", encoding='utf-8')
    recs.append({k: r[k] for k in ('id', 'p', 'age', 'sex', 'rep', 'scp', 'fold')})
used = {k for r in recs for k in r['scp']}
idx = {
    'source': b['source'],
    'fs': b['fs'],
    'n': b['recs'][0]['n'],
    'leads': b['leads'],
    'scp': {k: v for k, v in b['scp'].items() if k in used},
    'recs': recs,
}
(out / 'index.js').write_text(
    '/* ECGs reais do PTB-XL 1.0.3 (PhysioNet), gerado por tools/ptbxl_to_ecglab.py. Não editar à mão. */\n'
    'window.ECG_REAL = ' + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n',
    encoding='utf-8',
)
per = {}
for r in recs:
    per[r['p']] = per.get(r['p'], 0) + 1
print(f"{len(recs)} traçados em {len(per)} padrões:", ', '.join(f'{k} {v}' for k, v in sorted(per.items())))
