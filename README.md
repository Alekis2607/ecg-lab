# ECG Lab

Plataforma gamificada para estudar e praticar eletrocardiogramas. Versão 0.7.0.

## O que tem

- **Treinar**, com cinco formatos:
  - **Monitor**: ritmos animados.
  - **12 derivações**.
  - **Eixo elétrico**.
  - **Caso clínico**: diagnóstico, conduta e, em alguns casos, uma terceira etapa. Cada caso tem mais de uma vinheta, para o texto não entregar o diagnóstico.
  - **Laudo sistemático**: ritmo, FC, eixo, PR, QRS, QTc, condução, sobrecargas, ST-T e conclusão, corrigidos item por item.
  - **ECG real**: 217 traçados de pacientes da base PTB-XL (PhysioNet), laudados por cardiologistas, em 23 padrões. O comentário mostra o laudo original e os diagnósticos padronizados do registro.
- **Sessões**:
  - **Treino livre**.
  - **Revisão do dia**: repetição espaçada por caixas de Leitner.
  - **Caderno de erros**: refaz a questão com o mesmo traçado.
  - **Simulado**: cronometrado, com relatório por tema.
- **61 padrões**, cada um com critérios, mecanismo, significado, causas, conduta, armadilha e referências (diretrizes SBC, ESC, ACC/AHA, AHA, ERC e artigos originais).
- **Mostrar achados**: depois de responder, marca P, QRS e T embaixo do traçado e destaca as derivações-chave do padrão.
- **Compasso eletrônico**:
  - mede tempo e voltagem;
  - encaixa no QRS e conta os RR sozinho;
  - mede o batimento (P, PR, QRS, QT e QTc por Bazett e Fridericia);
  - calcula o Sokolow.
- **Simulador**, **atlas** com miniatura de cada traçado e **progresso**:
  - calendário de estudo;
  - evolução semanal;
  - mapa por tema;
  - conquistas;
  - exportar e importar o progresso.
- **Código do traçado**: cada questão tem um código (ex.: `12-bre-2-k3f9a`) que reabre exatamente o mesmo traçado. É o que permite relatar um problema e reproduzi-lo depois.
- **Funciona como app** (PWA): dá para instalar no celular e usar offline, desde que o site esteja publicado.

## Rodar no computador

Basta abrir o `index.html` no navegador. Para servir pelo endereço local (necessário para testar a instalação como app):

```
npm run dev
```

e abrir http://localhost:5173.

## Testar

```
npm install
npx playwright install chromium
npm test
```

## Publicar e mandar para quem vai testar

É um site estático (HTML, CSS e JavaScript, sem build), então pode ser publicado de graça na Vercel, na Netlify, no Cloudflare Pages ou no GitHub Pages.

Antes de publicar, preencha o `js/config.js` com o seu e-mail ou com o link de um formulário. Assim, o botão **Reportar problema** manda o relato (com o código do traçado) direto para você.

Cada pessoa que abrir o link tem o próprio progresso, salvo no navegador dela. Ao publicar uma versão nova, mude o nome do cache em `sw.js` (ex.: `ecglab-0.6.1`), para os aparelhos baixarem os arquivos novos.

## ECGs reais

Vêm do PTB-XL 1.0.3 (Wagner P, et al. Sci Data. 2020;7:154; PhysioNet, doi:10.13026/kfzx-aw45). Foram usados só registros validados por humano, sem problema de eletrodo nem ruído anotado, com preferência pelos grupos 9 e 10 (rótulos de maior qualidade), até 10 por padrão, reamostrados de 500 para 250 Hz. Para refazer ou ampliar o banco, veja `tools/ptbxl_browser.js` e `tools/ptbxl_to_ecglab.py`.

> Fora do formato “ECG real”, os traçados são sintéticos, gerados por um modelo vetorial do coração, e servem para treino de reconhecimento. Não substituem traçados reais nem a avaliação clínica.
