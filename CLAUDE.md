# ECG Lab — guia do projeto para o Claude Code

Plataforma gamificada para estudar e praticar eletrocardiogramas. É de uso pessoal e está começando a ser enviada para algumas pessoas testarem. Quem desenvolve é o Álekis, estudante de medicina (UFMA Imperatriz), que está aprendendo a programar com o Claude Code.

## Como trabalhar com o Álekis

- Responder em português do Brasil. Toda a interface também é em pt-BR.
- Em cada etapa de configuração ou terminal, explicar **por que** a etapa existe, não só o comando.
- Se ele disser que se perdeu: passar **uma etapa por vez** e esperar ele responder "feito" antes da próxima.
- O conteúdo médico precisa de referência atual e de fonte reconhecida (diretrizes SBC, ESC, ACC/AHA, AHA, ERC). Não inventar critério, dose ou citação. Se não der para verificar, dizer isso.

## Estrutura

Site estático, sem build: abrir o `index.html` já funciona. Os scripts são “clássicos” (não são módulos ES) para continuar funcionando com o arquivo aberto direto; as declarações de nível superior são compartilhadas entre eles. **A ordem dos `<script>` no `index.html` importa.**

```
index.html            marcação: cabeçalho, 4 abas, janela (<dialog>) e a ordem dos scripts
css/styles.css        estilos (tema claro/escuro via light-dark; navegação embaixo em telas ≤ 720 px)
js/config.js          e-mail ou formulário que recebe os relatos dos testadores
js/engine.js          motor de sinais: sorteio com semente, modelo vetorial, geradores de cada padrão
js/content.js         conteúdo: referências, padrões, eixo, casos, derivações-chave (ECG_HL), gabarito do laudo (ECG_LAU)
js/ui/core.js         make(), código do traçado, estado salvo (v2), revisão espaçada, caderno de erros, conquistas, tema
js/ui/trace.js        compasso, monitor (Mon), folha de 12 derivações (Ekg), “Mostrar achados”
js/ui/answer.js       correção da resposta aberta e utilidades de eixo
js/ui/train.js        aba Treinar: sessões, build() das questões, comentário em abas, simulado
js/ui/real.js         formato “ECG real”: carrega os traçados do PTB-XL sob demanda, detecta R, alternativas e comentário
js/ui/laudo.js        laudo sistemático (formulário e correção item por item)
data/reais/           ECGs reais: index.js (índice, window.ECG_REAL) e um r<id>.js por traçado — gerados, não editar à mão
tools/                ptbxl_browser.js (seleção e conversão no navegador) e ptbxl_to_ecglab.py (gera data/reais/)
js/ui/sim.js          aba Simulador
js/ui/atlas.js        aba Atlas (miniaturas desenhadas sob demanda)
js/ui/progress.js     aba Progresso (calendário, evolução, mapa por tema, revisão, caderno, simulados, dados)
js/ui/main.js         navegação, atalhos, tour, relato de problema, PWA e inicialização
sw.js, manifest.webmanifest, icons/   PWA (instalar e usar offline; só vale com o site servido por http/https)
tests/smoke.mjs       teste de fumaça com Playwright (computador e celular)
```

## Como o sinal é gerado (engine.js)

- **Sorteio com semente.** `rnd()` substitui `Math.random` no motor; `seedRNG(s)` reinicia o sorteio. `make(p, ov, diff, seed)` chama `seedRNG` no início, então a mesma semente gera o mesmo traçado. **Nunca use `Math.random` dentro de gerador**, senão o código do traçado deixa de reproduzir a questão. (`newSeed()` usa `crypto` de propósito: é ela que cria sementes novas.)
- **Modelo vetorial.** Cada onda é um conjunto de gaussianas com amplitude, instante, largura e uma **direção 3D** (x = esquerda do paciente, y = inferior, z = anterior). O sinal de cada derivação é a projeção do vetor no eixo dela (`LD`). As precordiais têm ganho de 1,35.
- `v.mirror` espelha todas as derivações (dextrocardia); `v.mirrorLimb` espelha só as periféricas (troca dos eletrodos dos braços). O gerador devolve `mirror: 1` para o eixo calculado ser o espelhado.
- `v.loc` soma extras só em algumas derivações (`{ V2: { q: [[amp, instante, largura]], st, ta } }`): é assim que saem Brugada, Wellens, de Winter, Sgarbossa, repolarização precoce e efeito digitálico.
- **Eventos.** `P`, `B` (batimento), `C` (sinal contínuo: f, F, FV, torsades) e `K` (espícula de marcapasso).
- `baseV(o, nf)` sorteia a variação de cada questão; `o(chave, padrão)` deixa o simulador ou um caso fixar valores (`hr`, `pr`, `W`, `qtc`, `st`, `tA`, `noise`, `ax`, `amp`, `var`).
- `prof(v)` monta QRS e T conforme `v.kind` (`n`, `lafb`, `lpfb`, `rbbb`, `lbbb`, `lvh`, `rvh`, `wpw`, `tep`); `pv()` monta um batimento ventricular.
- Um gerador pode devolver `lau` para ajustar o gabarito do laudo àquela variação (ex.: SVE com ou sem SAE e strain).

## Conteúdo (content.js)

Cada padrão em `ECG_PATS`:

```js
{ id, n /* nome */, g /* grupo */, lv /* 1–3 */, v /* 'm12' | '12' | 'm' */,
  syn /* sinônimos aceitos na resposta aberta */, conf /* distratores */,
  crit, mec, sig, cau, con, arm, ref /* chaves de ECG_REF */ }
```

`ECG_CASES`: `{ p, show: 'm' | '12', ov, ctx(), q, a /* a[0] é a correta */, exp, ref }`. Depois da lista, `ALT` acrescenta vinhetas extras (`c.alt`) e `S3` uma terceira etapa (`c.s3 = { q, a, exp, ref }`). **Uma vinheta extra precisa continuar compatível com a pergunta e as alternativas do caso.**

`ECG_HL[id]`: derivações destacadas em “Mostrar achados”. `ECG_LAU[id]`: o que muda no gabarito do laudo (ritmo, condução, sobrecargas, ST-T); `ECG_LAU_SKIP`: padrões fora do laudo.

### Para adicionar um padrão novo
1. Escrever o gerador em `GEN` (engine.js) com o mesmo `id`, usando só `R`, `RI`, `pick`, `rnd`.
2. Escrever a entrada em `ECG_PATS` com todos os campos e referências reais (acrescentar a referência em `ECG_REF` se for nova).
3. Acrescentar `ECG_HL` e, se for de 12 derivações, `ECG_LAU` (ou incluir em `ECG_LAU_SKIP`).
4. Conferir no Simulador nas duas vistas e rodar `npm test` (o teste falha se faltar gerador ou referência).
5. Se fizer sentido, criar um caso clínico.

## Interface

- **Código do traçado**: `formato-chave-dificuldade-semente` (ex.: `12-bre-2-k3f9a`; caso: `caso-c3-2-…`). `qCode()` cria, `parseCode()` lê, `openCode()` abre. O link `index.html#q=CÓDIGO` abre direto a questão.
- **Estado salvo** em `localStorage` (`ecglab.v1`, formato v2; `migrate()` aceita o v1 antigo): XP, estatística por padrão (`n`, `c`, `box`, `due`), dias de estudo, caderno de erros, simulados, conquistas e preferências.
- **Revisão espaçada**: caixas de Leitner com intervalos de 0, 1, 2, 4, 8, 16 e 32 dias (`BOX`). Acertou → sobe uma caixa; errou → caixa 1, volta em 10 min.
- **ECG real**: código `real-r<id>-1-1` (id do registro PTB-XL). Os arquivos r<id>.js chamam `ECG_REAL_PUT(id, base64)`; o sinal é int16 em µV, derivação após derivação, 250 Hz, 10 s. Para gerar de novo: abrir o bucket do PTB-XL no navegador, rodar `tools/ptbxl_browser.js` no console e depois `python tools/ptbxl_to_ecglab.py ptbxl-ecglab.json`.
- **Bônus de velocidade** (+5 XP em < 15 s) só na resposta aberta, para não premiar chute.
- No BRD o eixo é calculado com as forças iniciais do QRS (o R′ terminal fica de fora), como na leitura clínica.

## Testes

```
npm install
npx playwright install chromium
npm test
```

Para formatar o código: `npm run format` (Prettier).

## Limitações conhecidas

- O monitor repete o mesmo trecho de 60 s; na emenda pode aparecer um pequeno salto uma vez por minuto.
- Com o encaixe no QRS ligado, medir PR ou QT à mão pode puxar o braço para o pico.
- Os valores de “Medir batimento” e as faixas de “Mostrar achados” saem do modelo (margem de cerca de ±10 ms), não de uma detecção no sinal com ruído.
- Não há derivações V3R/V4R nem V7–V9: IAM de VD e posterior são reconhecidos pelas 12 derivações padrão.
- O progresso fica só no navegador (dá para exportar e importar um arquivo).
- ECGs reais: só 23 padrões têm correspondência no PTB-XL; infartos ficaram de fora porque a base rotula sobretudo infarto antigo. Nos traçados reais não há “Mostrar achados” nem “Medir batimento” (dependem do modelo); o compasso manual e a detecção de R funcionam.

## Próximos passos possíveis

- **Colocar no ar** (Vercel, Netlify, Cloudflare Pages ou GitHub Pages) e preencher `js/config.js`.
- **Contas e progresso entre aparelhos** com Supabase (a mesma stack da plataforma de mentorias dele), trocando o `localStorage` por uma tabela. Se coletar dados de outras pessoas, incluir termo de uso e privacidade (LGPD).
- **Ampliar os ECGs reais**: mais registros por padrão (mudar POR_PADRAO em tools/ptbxl_browser.js) ou o CODE-15% (Minas Gerais, CC BY 4.0) para BAV 1º grau, BRD, BRE, FA e bradi/taquicardia sinusal.
- **Derivações extras** V3R/V4R e V7–V9.
