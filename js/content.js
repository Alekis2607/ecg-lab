/* ECG Lab — conteúdo didático: referências, padrões (critérios, mecanismo, conduta), eixo e casos clínicos. */
{
  /* ======== conteúdo: referências e padrões ======== */
  window.ECG_REF = {
    SBC22:
      'Samesima N, et al. Diretriz da Sociedade Brasileira de Cardiologia sobre a Análise e Emissão de Laudos Eletrocardiográficos – 2022. Arq Bras Cardiol. 2022;119(4):638-680.',
    BRADI18:
      'Kusumoto FM, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140:e382-e482.',
    AHA25:
      'American Heart Association. 2025 AHA Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care — Adult Advanced Life Support. Circulation. 2025.',
    ESCAF24:
      'Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J. 2024;45:3314-3414.',
    ACCAF23:
      'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. Circulation. 2024;149:e1-e156.',
    SBCAF25:
      'Cintra FD, Pisani CF, Rezende AGS, et al. Diretriz Brasileira de Fibrilação Atrial – 2025. Arq Bras Cardiol. 2025;122(9):e20250618.',
    ESCSVT19:
      'Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41:655-720.',
    ESCVA22:
      'Zeppenfeld K, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43:3997-4126.',
    ESCACS23:
      'Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44:3720-3826.',
    UDMI4:
      'Thygesen K, et al. Fourth Universal Definition of Myocardial Infarction (2018). Circulation. 2018;138:e618-e651.',
    AHA09BBB:
      'Surawicz B, et al. AHA/ACCF/HRS Recommendations for the Standardization and Interpretation of the Electrocardiogram, Part III: Intraventricular Conduction Disturbances. Circulation. 2009;119:e235-e240.',
    AHA09ST:
      'Rautaharju PM, et al. AHA/ACCF/HRS Recommendations for the Standardization and Interpretation of the Electrocardiogram, Part IV: The ST Segment, T and U Waves, and the QT Interval. Circulation. 2009;119:e241-e250.',
    AHA09HYP:
      'Hancock EW, et al. AHA/ACCF/HRS Recommendations for the Standardization and Interpretation of the Electrocardiogram, Part V: Electrocardiogram Changes Associated With Cardiac Chamber Hypertrophy. Circulation. 2009;119:e251-e261.',
    TDP10:
      'Drew BJ, et al. Prevention of Torsade de Pointes in Hospital Settings: A Scientific Statement from the AHA and ACCF. Circulation. 2010;121:1047-1060.',
    ESCPACE21:
      'Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42:3427-3520.',
    ESCPERI25:
      'Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041.',
    ESCPE19:
      'Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41:543-603.',
    CHAGAS23:
      'Marin-Neto JA, Rassi A Jr, Oliveira GMM, et al. Diretriz da SBC sobre Diagnóstico e Tratamento de Pacientes com Cardiomiopatia da Doença de Chagas – 2023. Arq Bras Cardiol. 2023;120(6):e20230269.',
    BRAUN:
      'Bonow RO, Mann DL, Tomaselli GF, Bhatt DL, Solomon SD, Libby P, Braunwald E (eds.). Braunwald’s Heart Disease: A Textbook of Cardiovascular Medicine. 13th ed. Philadelphia: Elsevier; 2026. Cap. Electrocardiography.',
    PTBXL20:
      'Wagner P, Strodthoff N, Bousseljot RD, Kreiseler D, Lunze FI, Samek W, Schaeffter T. PTB-XL, a large publicly available electrocardiography dataset. Sci Data. 2020;7:154.',
    PTBXL103:
      'Wagner P, Strodthoff N, Bousseljot R, Samek W, Schaeffter T. PTB-XL, a large publicly available electrocardiography dataset (version 1.0.3). PhysioNet. 2022. doi:10.13026/kfzx-aw45.',
    PHYSIONET:
      'Goldberger A, Amaral L, Glass L, et al. PhysioBank, PhysioToolkit, and PhysioNet: components of a new research resource for complex physiologic signals. Circulation. 2000;101(23):e215-e220.',
    SVT15:
      'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133:e506-e574.',
    SGARB96:
      'Sgarbossa EB, Pinski SL, Barbagelata A, et al. Electrocardiographic diagnosis of evolving acute myocardial infarction in the presence of left bundle-branch block. N Engl J Med. 1996;334(8):481-487.',
    SMITH12:
      'Smith SW, Dodd KW, Henry TD, Dvorak DM, Pearce LA. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the ST-elevation to S-wave ratio in a modified Sgarbossa rule. Ann Emerg Med. 2012;60(6):766-776.',
    DEWINTER08:
      'de Winter RJ, Verouden NJW, Wellens HJJ, Wilde AAM. A new ECG sign of proximal LAD occlusion. N Engl J Med. 2008;359(19):2071-2073.',
    WELLENS82:
      'de Zwaan C, Bär FW, Wellens HJ. Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery in patients admitted because of impending myocardial infarction. Am Heart J. 1982;103(4 Pt 2):730-736.',
    YAMAJI01:
      'Yamaji H, Iwasaki K, Kusachi S, et al. Prediction of acute left main coronary artery obstruction by 12-lead electrocardiography: ST segment elevation in lead aVR with less ST segment elevation in lead V1. J Am Coll Cardiol. 2001;38(5):1348-1354.',
    ERP15:
      'Macfarlane PW, Antzelevitch C, Haissaguerre M, et al. The Early Repolarization Pattern: A Consensus Paper. J Am Coll Cardiol. 2015;66(4):470-477.',
    LEADREV07:
      'Batchvarov VN, Malik M, Camm AJ. Incorrect electrode cable connection during electrocardiographic recording. Europace. 2007;9(11):1081-1090.',
    ELETRO04:
      'Diercks DB, Shumaik GM, Harrigan RA, Brady WJ, Chan TC. Electrocardiographic manifestations: electrolyte abnormalities. J Emerg Med. 2004;27(2):153-160.',
    OSBORN53:
      'Osborn JJ. Experimental hypothermia: respiratory and blood pH changes in relation to cardiac function. Am J Physiol. 1953;175(3):389-398.',
    ERC25SC:
      'Lott C, Karageorgos V, et al. European Resuscitation Council Guidelines 2025: Special Circumstances in Resuscitation. Resuscitation. 2025;215(Suppl 1):110753.'
  };
  const M = 'm12',
    T = '12';
  window.ECG_PATS = [
    {
      id: 'sinus',
      n: 'Ritmo sinusal normal',
      g: 'sin',
      lv: 1,
      v: M,
      syn: ['ritmo sinusal', 'sinusal', 'ritmo sinusal normal', 'ecg normal', 'normal'],
      conf: ['bra', 'tac', 'bav1', 'arr'],
      crit: [
        'Onda P positiva em DI, DII e aVF, uma antes de cada QRS',
        'FC entre 50 e 100 bpm (SBC 2022; a definição clássica usa 60–100)',
        'PR constante entre 120 e 200 ms; QRS < 120 ms',
        'No ECG de 12 derivações: eixo entre −30° e +90° e progressão normal de R de V1 a V6 (transição em V3–V4)'
      ],
      mec: 'O impulso nasce no nó sinusal, no alto do átrio direito, e despolariza os átrios de cima para baixo e da direita para a esquerda: o vetor da P aponta para baixo e para a esquerda (≈ +60°), por isso ela é positiva em DII e negativa em aVR.',
      sig: 'Ativação elétrica normal. Não exclui doença estrutural, isquemia ou distúrbio eletrolítico — o ritmo é só a primeira etapa da leitura sistemática.',
      cau: null,
      con: 'Nenhuma específica. Continuar a leitura: eixo, intervalos, sobrecargas, ST-T.',
      arm: 'P negativa em DII com PR curto sugere ritmo atrial baixo ou juncional, não sinusal. P negativa em DI com QRS negativo em DI: pense em troca de eletrodos dos braços ou dextrocardia.',
      ref: ['SBC22', 'BRAUN']
    },
    {
      id: 'bra',
      n: 'Bradicardia sinusal',
      g: 'sin',
      lv: 1,
      v: M,
      syn: ['bradicardia sinusal', 'bradi sinusal', 'bradicardia'],
      conf: ['junc', 'bav1', 'bav3', 'sinus'],
      crit: [
        'Ritmo sinusal (P positiva em DII antes de cada QRS)',
        'FC < 50 bpm pela SBC 2022 (< 60 bpm na definição clássica)',
        'PR e QRS normais'
      ],
      mec: 'Menor automaticidade do nó sinusal: a fase 4 do potencial de ação fica menos inclinada por tônus vagal (acetilcolina) ou fármacos, ou o próprio nó está doente.',
      sig: 'Pode ser fisiológica (atletas, sono) ou marcar doença do nó sinusal, intoxicação ou hipertensão intracraniana. A pergunta-chave é se há sintomas ou sinais de baixo débito.',
      cau: 'Treinamento físico, sono, reflexo vagal, betabloqueadores, BCC não di-hidropiridínicos (verapamil, diltiazem), digital, amiodarona, hipotireoidismo, hipotermia, hipercalemia, HIC (reflexo de Cushing), IAM inferior, doença do nó sinusal.',
      con: 'Assintomática: observar e revisar causas. Com instabilidade: atropina 1 mg IV a cada 3–5 min (máx. 3 mg); se refratária, marcapasso transcutâneo ou infusão de dopamina/epinefrina.',
      arm: 'BAV 2:1 com a P bloqueada escondida na T imita bradicardia sinusal — procure uma P extra deformando a onda T.',
      ref: ['BRADI18', 'AHA25', 'SBC22']
    },
    {
      id: 'tac',
      n: 'Taquicardia sinusal',
      g: 'sin',
      lv: 1,
      v: M,
      syn: ['taquicardia sinusal', 'taqui sinusal'],
      conf: ['flu', 'tsv', 'sinus', 'fa'],
      crit: [
        'P sinusal antes de cada QRS (pode se fundir com a T anterior em FC altas)',
        'FC > 100 bpm, em geral < 150–160 bpm em repouso',
        'Início e término graduais',
        'QRS estreito e regular'
      ],
      mec: 'Aumento da automaticidade do nó sinusal por estímulo simpático e catecolaminas — uma resposta fisiológica a alguma demanda.',
      sig: 'Quase sempre secundária: o ECG avisa que há algo a investigar (dor, febre, hipovolemia, hipóxia).',
      cau: 'Dor, ansiedade, febre, sepse, hipovolemia/hemorragia, anemia, hipóxia, TEP, IC descompensada, hipertireoidismo, cafeína, álcool ou abstinência, simpaticomiméticos, cocaína.',
      con: 'Tratar a causa. Não se cardioverte taquicardia sinusal nem se reduz a FC com antiarrítmicos sem entender o motivo.',
      arm: 'FC cravada em ~150 bpm sem variação: pense em flutter 2:1 e procure ondas F em DII e V1.',
      ref: ['SBC22', 'ESCSVT19']
    },
    {
      id: 'arr',
      n: 'Arritmia sinusal',
      g: 'sin',
      lv: 2,
      v: M,
      syn: ['arritmia sinusal', 'arritmia sinusal respiratoria', 'arritmia respiratoria'],
      conf: ['fa', 'esa', 'sinus', 'mob1'],
      crit: [
        'P sinusal de morfologia constante antes de cada QRS',
        'Variação cíclica dos ciclos PP/RR (> 120 ms entre o maior e o menor, ou > 10%)',
        'Na forma respiratória, a FC sobe na inspiração e cai na expiração'
      ],
      mec: 'O ciclo respiratório modula o tônus vagal sobre o nó sinusal: a inspiração reduz o vago e acelera o nó; a expiração faz o contrário.',
      sig: 'Achado fisiológico, sobretudo em crianças, jovens e atletas — sinal de boa variabilidade autonômica. A forma não respiratória é mais comum em idosos e na intoxicação digitálica.',
      cau: 'Fisiológica (respiratória); não respiratória: intoxicação digitálica, doença do nó sinusal.',
      con: 'Nenhuma na forma respiratória.',
      arm: 'Diferencie de FA: aqui há P idêntica antes de todo QRS e a variação é gradual e cíclica, não caótica.',
      ref: ['SBC22', 'BRAUN']
    },
    {
      id: 'fa',
      n: 'Fibrilação atrial',
      g: 'sv',
      lv: 1,
      v: M,
      syn: ['fibrilacao atrial', 'fa', 'fa de alta resposta'],
      conf: ['flu', 'arr', 'esa', 'tsv'],
      crit: [
        'Ausência de ondas P organizadas',
        'Ondas f irregulares na linha de base (350–600/min), finas ou grosseiras, mais visíveis em V1',
        'Intervalos RR irregularmente irregulares',
        'QRS geralmente estreito (exceto com aberrância, bloqueio de ramo ou pré-excitação)'
      ],
      mec: 'Múltiplas ondas de reentrada e focos ectópicos (frequentemente nas veias pulmonares) ativam os átrios de forma caótica; o nó AV deixa passar os impulsos de forma irregular, gerando RR irregular. A perda da contração atrial e a estase no apêndice atrial esquerdo favorecem trombos.',
      sig: 'É a arritmia sustentada mais comum. Traz risco de AVC e embolia sistêmica e pode causar ou agravar IC (taquicardiomiopatia).',
      cau: 'Idade, HAS, IC, valvopatia mitral, DAC, obesidade, apneia do sono, diabetes, hipertireoidismo, álcool, pós-operatório (sobretudo cardíaco), sepse, TEP, DPOC.',
      con: 'Instável: cardioversão elétrica sincronizada. Estável: controle de FC (betabloqueador, BCC não di-hidropiridínico ou digoxina) ou de ritmo, e anticoagulação guiada pelo risco tromboembólico (CHA₂DS₂-VA na ESC 2024; CHA₂DS₂-VASc na ACC/AHA 2023).',
      arm: 'Flutter com condução variável também é irregular, mas tem ondas F regulares em dente de serra. Arritmia sinusal e ESA frequentes mantêm P antes do QRS.',
      ref: ['ESCAF24', 'SBCAF25', 'ACCAF23']
    },
    {
      id: 'flu',
      n: 'Flutter atrial',
      g: 'sv',
      lv: 1,
      v: M,
      syn: ['flutter', 'flutter atrial', 'flutter atrial tipico'],
      conf: ['fa', 'tsv', 'tac', 'mob2'],
      crit: [
        'Ondas F em dente de serra, sem linha isoelétrica entre elas, 250–350/min (clássico ≈ 300/min)',
        'No flutter típico anti-horário, F negativas em DII, DIII e aVF e positivas em V1',
        'Condução AV fixa (2:1, 3:1, 4:1) ou variável',
        'Em 2:1, FC ventricular ≈ 150 bpm'
      ],
      mec: 'Macrorreentrada no átrio direito ao redor do anel tricúspide, passando pelo istmo cavotricuspídeo (flutter típico). A frente de onda sobe pelo septo interatrial, por isso as F são negativas nas inferiores.',
      sig: 'Risco tromboembólico semelhante ao da FA, com quem frequentemente coexiste. Condução 1:1 (ex.: antiarrítmico classe IC sem bloqueador do nó AV) pode ser grave.',
      cau: 'Cardiopatias estruturais, DPOC, pós-operatório cardíaco, cicatriz de cirurgia atrial, IC, TEP, hipertireoidismo; antiarrítmicos classe IC usados para FA.',
      con: 'Instável: cardioversão sincronizada (costuma responder a baixas energias). Estável: controle de FC e anticoagulação nos moldes da FA; a ablação do istmo cavotricuspídeo é altamente eficaz no flutter típico.',
      arm: 'Taquicardia regular de QRS estreito a 150 bpm: procure a segunda F escondida no QRS ou na T. Manobra vagal ou adenosina aumentam o bloqueio e revelam as ondas F.',
      ref: ['ESCSVT19', 'ESCAF24', 'SBC22']
    },
    {
      id: 'tsv',
      n: 'Taquicardia supraventricular por reentrada',
      g: 'sv',
      lv: 1,
      v: M,
      syn: [
        'tsv',
        'taquicardia supraventricular',
        'taquicardia paroxistica supraventricular',
        'tpsv',
        'trn',
        'taquicardia por reentrada nodal',
        'reentrada nodal',
        'trav'
      ],
      conf: ['flu', 'tac', 'fa', 'tvm'],
      crit: [
        'Taquicardia regular de QRS estreito (< 120 ms)',
        'FC tipicamente 150–250 bpm',
        'P ausentes ou retrógradas escondidas no QRS (pseudo-r′ em V1 e pseudo-s em DII na TRN)',
        'Início e término súbitos'
      ],
      mec: 'Reentrada que usa o nó AV: na TRN, o circuito fica entre as vias lenta e rápida do próprio nó (forma mais comum); na TRAV, o circuito é nó AV + via acessória.',
      sig: 'Em geral ocorre em coração estruturalmente normal. Causa palpitações, dispneia e pré-síncope; raramente instabilidade.',
      cau: 'Substrato anatômico (dupla via nodal ou via acessória) disparado por extrassístoles; cafeína, álcool, estresse.',
      con: 'Instável: cardioversão sincronizada. Estável: manobra vagal (Valsalva modificada), depois adenosina 6 mg IV em bolus rápido, seguida de 12 mg se necessário; BB ou BCC como alternativa. Nos recorrentes, a ablação por cateter é o tratamento definitivo de escolha.',
      arm: 'Flutter 2:1 (~150 bpm) e taquicardia sinusal são os grandes diferenciais: a adenosina interrompe a reentrada nodal, mas apenas desmascara flutter e sinusal.',
      ref: ['ESCSVT19', 'AHA25', 'SBC22']
    },
    {
      id: 'esa',
      n: 'Extrassístoles atriais',
      g: 'sv',
      lv: 2,
      v: M,
      syn: [
        'extrassistole atrial',
        'extrassistoles atriais',
        'esa',
        'extrasistole atrial',
        'extrassistole supraventricular'
      ],
      conf: ['esv', 'arr', 'fa', 'sinus'],
      crit: [
        'Onda P precoce (P′) de morfologia diferente da sinusal, muitas vezes sobre a T anterior',
        'QRS geralmente estreito, igual ao basal',
        'Pausa não compensatória (o nó sinusal é reiniciado)',
        'Pode ser bloqueada (P′ sem QRS) ou conduzida com aberrância'
      ],
      mec: 'Um foco atrial ectópico dispara antes do nó sinusal e, ao penetrá-lo, reinicia o seu ciclo — por isso a pausa seguinte é menor que a compensatória.',
      sig: 'Muito comuns e em geral benignas; quando frequentes podem desencadear FA ou flutter e se associam a maior risco de FA.',
      cau: 'Idade, estresse, cafeína, álcool, tabagismo, DPOC, IC, valvopatias, hipertireoidismo, distúrbios eletrolíticos.',
      con: 'Geralmente nenhuma; reduzir gatilhos. Sintomáticas: betabloqueador.',
      arm: 'ESA bloqueada imita pausa sinusal ou BAV: procure a P′ deformando a onda T antes da pausa.',
      ref: ['SBC22', 'ESCSVT19']
    },
    {
      id: 'esv',
      n: 'Extrassístoles ventriculares',
      g: 'vent',
      lv: 1,
      v: M,
      syn: [
        'extrassistole ventricular',
        'extrassistoles ventriculares',
        'esv',
        'bigeminismo',
        'bigeminismo ventricular',
        'trigeminismo',
        'extrasistole ventricular'
      ],
      conf: ['esa', 'tvm', 'riva', 'wpw'],
      crit: [
        'Batimento precoce com QRS largo (≥ 120 ms) e bizarro',
        'Sem onda P precedente relacionada',
        'ST-T com polaridade oposta à do QRS',
        'Pausa compensatória completa (o nó sinusal não é reiniciado)',
        'Bigeminismo 1:1, trigeminismo 2:1, par = 2 ESV seguidas'
      ],
      mec: 'Um foco ventricular ectópico (automaticidade, atividade deflagrada ou reentrada) despolariza os ventrículos fora do sistema de condução, célula a célula — por isso o QRS é largo. A morfologia nas 12 derivações aponta a origem (ex.: padrão de BRE com eixo inferior = via de saída do VD).',
      sig: 'Comuns e frequentemente benignas em coração normal; a relevância depende da carga, da morfologia e da presença de cardiopatia. Carga alta (≳ 10–20%) pode causar cardiomiopatia induzida por ESV.',
      cau: 'Idiopáticas (vias de saída do VD/VE), cardiopatia isquêmica, cardiomiopatias, doença de Chagas, IC, hipocalemia, hipomagnesemia, estimulantes (cafeína, álcool, cocaína), digital, hipóxia.',
      con: 'Avaliar cardiopatia estrutural (eco) e carga (Holter). Sintomáticas sem cardiopatia: betabloqueador/BCC ou ablação; corrigir eletrólitos e suspender estimulantes.',
      arm: 'ESA com condução aberrante também é larga: procure a P precoce antes do batimento e a pausa não compensatória.',
      ref: ['ESCVA22', 'SBC22']
    },
    {
      id: 'tvm',
      n: 'Taquicardia ventricular monomórfica',
      g: 'vent',
      lv: 1,
      v: M,
      syn: ['tv', 'taquicardia ventricular', 'tv monomorfica', 'taquicardia ventricular monomorfica', 'tvms'],
      conf: ['tsv', 'riva', 'tdp', 'fv'],
      crit: [
        '≥ 3 QRS largos (≥ 120 ms) consecutivos, FC > 100 bpm (geralmente 120–250)',
        'Morfologia uniforme e ritmo regular',
        'Dissociação AV, batimentos de captura e de fusão — muito específicos',
        'No ECG de 12 derivações: concordância precordial e eixo no noroeste (−90° a ±180°) favorecem TV'
      ],
      mec: 'O mecanismo mais comum é reentrada em torno de cicatriz (pós-IAM, Chagas, cardiomiopatias); focos automáticos ou deflagrados nas formas idiopáticas.',
      sig: 'Potencialmente fatal e pode degenerar em FV. Taquicardia de QRS largo deve ser tratada como TV até prova em contrário, sobretudo em cardiopatas.',
      cau: 'Cardiopatia isquêmica, cardiomiopatia dilatada ou hipertrófica, doença de Chagas, miocardite, DAVD, distúrbios eletrolíticos, intoxicações; formas idiopáticas (via de saída, fascicular).',
      con: 'Sem pulso: protocolo de PCR com desfibrilação. Com pulso e instável: cardioversão sincronizada. Estável: cardioversão eletiva ou antiarrítmico (procainamida, amiodarona); investigar cardiopatia e avaliar CDI.',
      arm: 'Dar adenosina ou verapamil achando que é TSV com aberrância pode precipitar colapso em uma TV.',
      ref: ['ESCVA22', 'AHA25', 'SBC22']
    },
    {
      id: 'tdp',
      n: 'Torsades de pointes',
      g: 'vent',
      lv: 2,
      v: M,
      syn: [
        'torsades',
        'torsades de pointes',
        'torsade',
        'tv polimorfica',
        'taquicardia ventricular polimorfica'
      ],
      conf: ['fv', 'tvm', 'qtl', 'tsv'],
      crit: [
        'TV polimórfica com QRS que mudam de amplitude e polaridade, girando em torno da linha de base',
        'FC 200–250 bpm, em salvas frequentemente autolimitadas',
        'Batimentos de base com QT longo',
        'Início típico após sequência curto-longo-curto, com ESV sobre a T'
      ],
      mec: 'A repolarização prolongada gera pós-potenciais precoces (atividade deflagrada) e dispersão da repolarização, que sustentam reentrada funcional polimórfica — o eixo do QRS gira, por isso as pontas “torcem”.',
      sig: 'Causa síncope e pode degenerar em FV e morte súbita.',
      cau: 'QT longo congênito (LQT1–3) ou adquirido: antiarrítmicos (classe IA, sotalol, dofetilida), macrolídeos, fluoroquinolonas, antipsicóticos, ondansetrona, metadona; hipocalemia, hipomagnesemia, bradicardia, BAVT.',
      con: 'Sulfato de magnésio 2 g IV (mesmo com Mg normal); suspender fármacos que prolongam o QT; corrigir K (alvo ~4,5–5,0 mEq/L); aumentar a FC (isoproterenol ou estimulação temporária) se dependente de pausa. Sem pulso: desfibrilação.',
      arm: 'TV polimórfica com QT normal sugere isquemia aguda — a prioridade é reperfusão e antiarrítmico, não magnésio.',
      ref: ['TDP10', 'ESCVA22', 'AHA25', 'AHA09ST']
    },
    {
      id: 'fv',
      n: 'Fibrilação ventricular',
      g: 'vent',
      lv: 1,
      v: M,
      syn: ['fv', 'fibrilacao ventricular'],
      conf: ['tdp', 'tvm', 'asy', 'fa'],
      crit: [
        'Ondulações caóticas e irregulares, sem QRS, ST ou T identificáveis',
        'Amplitude variável: grosseira ou fina',
        'Paciente sem pulso (PCR)'
      ],
      mec: 'Múltiplas frentes de onda reentrantes e desorganizadas; não há contração ventricular efetiva.',
      sig: 'Parada cardiorrespiratória em ritmo chocável. Cada minuto sem desfibrilação reduz a sobrevida.',
      cau: 'Isquemia aguda/IAM (principal), cardiomiopatias, canalopatias, distúrbios eletrolíticos, intoxicações, choque elétrico, degeneração de TV.',
      con: 'RCP de alta qualidade + desfibrilação imediata; epinefrina 1 mg a cada 3–5 min após o 2º choque; amiodarona (300 mg, depois 150 mg) ou lidocaína nos refratários; tratar causas reversíveis (5H/5T).',
      arm: 'Artefato (eletrodo solto, tremor) imita FV: avalie o paciente e o pulso antes de chocar. FV fina pode parecer assistolia — aumente o ganho e confira outra derivação.',
      ref: ['AHA25', 'ESCVA22']
    },
    {
      id: 'asy',
      n: 'Assistolia',
      g: 'vent',
      lv: 1,
      v: M,
      syn: ['assistolia', 'linha reta', 'assistolia ventricular', 'parada ventricular'],
      conf: ['fv', 'bav3', 'bra', 'junc'],
      crit: [
        'Ausência de atividade elétrica ventricular (linha isoelétrica)',
        'Pode haver apenas ondas P (parada ventricular)',
        'Confirmar cabos conectados, ganho adequado e outra derivação'
      ],
      mec: 'Não há despolarização ventricular: todos os marca-passos falharam e/ou há bloqueio total sem escape.',
      sig: 'PCR em ritmo não chocável, de pior prognóstico.',
      cau: 'Hipóxia, hipovolemia, acidose, hiper/hipocalemia, hipotermia, tamponamento, pneumotórax hipertensivo, trombose coronária ou pulmonar, toxinas (5H/5T); evolução final de FV ou AESP.',
      con: 'RCP de alta qualidade, epinefrina 1 mg IV/IO o quanto antes e a cada 3–5 min; não desfibrilar; buscar e tratar causas reversíveis.',
      arm: 'Antes de declarar assistolia, exclua FV fina e desconexão de cabos.',
      ref: ['AHA25']
    },
    {
      id: 'riva',
      n: 'Ritmo idioventricular acelerado (RIVA)',
      g: 'vent',
      lv: 3,
      v: M,
      syn: ['riva', 'ritmo idioventricular acelerado', 'idioventricular acelerado', 'ritmo idioventricular'],
      conf: ['tvm', 'bav3', 'junc', 'mp'],
      crit: [
        'QRS largo (≥ 120 ms), regular, sem P relacionada',
        'FC entre ~50 e 110 bpm, acima do escape ventricular e abaixo da TV',
        'Início e término graduais, com batimentos de fusão'
      ],
      mec: 'Um foco ventricular com automaticidade aumentada supera o nó sinusal quando este desacelera.',
      sig: 'Marcador clássico de reperfusão após trombólise ou angioplastia no IAM; em geral benigno e autolimitado.',
      cau: 'Reperfusão coronária, intoxicação digitálica, cocaína, miocardite, cardiomiopatias, distúrbios eletrolíticos.',
      con: 'Em geral observação; não suprimir com antiarrítmicos (pode ser o ritmo que sustenta o débito). Tratar a causa.',
      arm: 'A FC separa: < 40–50 bpm = escape idioventricular; 50–110 = RIVA; > 100–120 = TV.',
      ref: ['ESCVA22', 'SBC22']
    },
    {
      id: 'bav1',
      n: 'BAV de 1º grau',
      g: 'brad',
      lv: 1,
      v: M,
      syn: [
        'bav i',
        'bav i grau',
        'bloqueio av i grau',
        'bloqueio atrioventricular i grau',
        'bav primeiro grau'
      ],
      conf: ['mob1', 'sinus', 'bra', 'wpw'],
      crit: ['Toda onda P é conduzida (relação 1:1)', 'PR > 200 ms e constante', 'QRS geralmente estreito'],
      mec: 'Retardo da condução AV, quase sempre no próprio nó AV (às vezes no átrio ou no sistema His-Purkinje).',
      sig: 'Geralmente benigno e assintomático. PR muito longo (> 300 ms) pode gerar dissincronia AV e sintomas parecidos com a síndrome do marcapasso.',
      cau: 'Tônus vagal (atletas), betabloqueador, BCC, digital, amiodarona, degeneração do sistema de condução, IAM inferior, miocardite, febre reumática, doença de Lyme, hipercalemia.',
      con: 'Sem tratamento específico; revisar fármacos. Marcapasso só em casos selecionados com sintomas atribuíveis ao PR longo.',
      arm: 'Em FC alta a P pode ficar escondida na T anterior. Meça do início da P ao início do QRS.',
      ref: ['BRADI18', 'SBC22']
    },
    {
      id: 'mob1',
      n: 'BAV 2º grau Mobitz I (Wenckebach)',
      g: 'brad',
      lv: 2,
      v: M,
      syn: ['mobitz i', 'wenckebach', 'bav ii grau mobitz i', 'bav ii grau i', 'bloqueio av ii grau i'],
      conf: ['mob2', 'bav1', 'arr', 'esa'],
      crit: [
        'Aumento progressivo do PR até uma P não conduzida',
        'O maior incremento do PR ocorre no 2º batimento do ciclo, então os RR encurtam antes da pausa',
        'A pausa que contém a P bloqueada é menor que 2 ciclos PP',
        'O PR após a pausa é o mais curto do ciclo'
      ],
      mec: 'Bloqueio quase sempre no nó AV, com condução decremental: cada impulso encontra o nó mais refratário, até falhar.',
      sig: 'Geralmente benigno, transitório e com baixo risco de progressão para BAVT, sobretudo com QRS estreito.',
      cau: 'Tônus vagal (atletas, sono), drogas que deprimem o nó AV (BB, BCC, digital), IAM inferior, miocardite, pós-operatório.',
      con: 'Assintomático: observar e revisar fármacos. Sintomático: atropina costuma funcionar, porque o bloqueio é nodal.',
      arm: 'Para diferenciar de Mobitz II, compare o PR imediatamente antes e depois da P bloqueada: no Wenckebach, o PR pós-pausa é mais curto.',
      ref: ['BRADI18', 'SBC22', 'AHA25']
    },
    {
      id: 'mob2',
      n: 'BAV 2º grau Mobitz II',
      g: 'brad',
      lv: 2,
      v: M,
      syn: ['mobitz ii', 'bav ii grau mobitz ii', 'bav ii grau ii', 'bloqueio av ii grau ii'],
      conf: ['mob1', 'bav3', 'bav1', 'bra'],
      crit: [
        'PR constante nos batimentos conduzidos',
        'P subitamente não conduzida, sem prolongamento prévio do PR',
        'PR após a P bloqueada igual ao anterior',
        'Frequentemente com QRS largo (doença do sistema His-Purkinje)'
      ],
      mec: 'Bloqueio infranodal (feixe de His ou ramos), do tipo tudo ou nada.',
      sig: 'Alto risco de progressão súbita para BAV total e síncope (Stokes-Adams); indica doença do sistema de condução.',
      cau: 'Degeneração do sistema de condução (Lev/Lenègre), IAM anterior, doença de Chagas, miocardites, doenças infiltrativas, cirurgia valvar/TAVI.',
      con: 'Marcapasso definitivo indicado mesmo em assintomáticos quando não há causa reversível (ACC/AHA/HRS 2018). Instável: marcapasso transcutâneo; atropina tende a ser ineficaz.',
      arm: 'BAV 2:1 não permite distinguir Mobitz I de II (não há dois PR consecutivos para comparar); QRS largo sugere bloqueio infranodal.',
      ref: ['BRADI18', 'ESCPACE21', 'AHA25']
    },
    {
      id: 'bav3',
      n: 'BAV total (3º grau)',
      g: 'brad',
      lv: 1,
      v: M,
      syn: [
        'bavt',
        'bav total',
        'bav iii',
        'bav iii grau',
        'bloqueio av total',
        'bloqueio atrioventricular total'
      ],
      conf: ['mob2', 'bra', 'junc', 'riva'],
      crit: [
        'Dissociação AV completa: P e QRS sem relação',
        'PP regular e RR regular, cada um na sua frequência',
        'Frequência atrial maior que a ventricular',
        'Escape juncional (QRS estreito, 40–60 bpm) ou ventricular (QRS largo, 20–40 bpm)'
      ],
      mec: 'Nenhum impulso atrial alcança os ventrículos; um marca-passo abaixo do bloqueio assume. Quanto mais baixo o escape, mais lento e instável.',
      sig: 'Emergência potencial: baixo débito, síncope, morte súbita. Escape ventricular largo indica bloqueio infranodal e maior gravidade.',
      cau: 'Degeneração do sistema de condução, IAM (inferior: nodal e geralmente transitório; anterior: infranodal e grave), doença de Chagas, BB/BCC/digital, hipercalemia, Lyme, endocardite com abscesso, pós-cirurgia valvar/TAVI, congênito (lúpus materno).',
      con: 'Instável: marcapasso transcutâneo imediato (atropina pode ser tentada, mas falha no bloqueio infranodal), depois transvenoso; corrigir causas reversíveis; marcapasso definitivo.',
      arm: 'TV também tem P independente — a chave do BAVT é átrio mais rápido que ventrículo, com P que “marcham” através dos QRS.',
      ref: ['BRADI18', 'ESCPACE21', 'AHA25', 'SBC22']
    },
    {
      id: 'junc',
      n: 'Ritmo juncional',
      g: 'brad',
      lv: 2,
      v: M,
      syn: ['ritmo juncional', 'juncional', 'ritmo de escape juncional', 'ritmo nodal'],
      conf: ['bra', 'bav3', 'riva', 'sinus'],
      crit: [
        'QRS estreito (origem acima da bifurcação do His)',
        'FC 40–60 bpm (escape); 60–100 bpm = juncional acelerado',
        'P ausente ou retrógrada: negativa em DII, DIII e aVF, antes do QRS com PR < 120 ms ou logo após ele'
      ],
      mec: 'Quando o nó sinusal falha, células automáticas da junção AV assumem; a ativação retrógrada dos átrios, de baixo para cima, inverte a P nas derivações inferiores.',
      sig: 'Escape protetor na disfunção sinusal. O juncional acelerado sugere aumento de automaticidade (ex.: intoxicação digitálica, pós-operatório).',
      cau: 'Doença do nó sinusal, bradicardia por fármacos, IAM inferior, intoxicação digitálica, miocardite, pós-cirurgia cardíaca, hipercalemia, tônus vagal.',
      con: 'Tratar a causa e a repercussão; se instável, conduta de bradicardia (atropina, marcapasso). Suspender digital se houver suspeita de intoxicação.',
      arm: 'P invertida com PR curto também ocorre no ritmo atrial baixo; no juncional o PR é < 120 ms.',
      ref: ['SBC22', 'BRADI18']
    },
    {
      id: 'mp',
      n: 'Ritmo de marcapasso',
      g: 'brad',
      lv: 2,
      v: M,
      syn: ['marcapasso', 'ritmo de marcapasso', 'marca passo', 'mp', 'ritmo de mp'],
      conf: ['bre', 'riva', 'tvm', 'bav3'],
      crit: [
        'Espícula vertical estreita antes da P (estimulação atrial) e/ou do QRS (estimulação ventricular)',
        'Estimulação no ápice do VD gera QRS largo com morfologia de BRE e eixo superior',
        'Frequência regular, igual à programada',
        'VVI: só espícula ventricular; DDD: espícula atrial + ventricular com intervalo AV programado'
      ],
      mec: 'Um gerador implantado entrega estímulos pelos cabos-eletrodos; o miocárdio junto ao eletrodo despolariza e a ativação se propaga célula a célula, do ápice do VD para cima e para a esquerda.',
      sig: 'Indica dispositivo implantado ou temporário. Avaliar sempre captura e sensibilidade.',
      cau: 'Indicações usuais: BAV avançado ou total, doença do nó sinusal sintomática, FA com bradicardia, ressincronização na IC.',
      con: 'Verificar falha de captura (espícula sem QRS), falha de sensibilidade (espícula fora de hora) e falha de saída (pausa sem espícula); interrogar o dispositivo quando necessário.',
      arm: 'Espículas bipolares podem ser minúsculas no monitor: QRS largo tipo BRE em portador de MP pede busca atenta pela espícula.',
      ref: ['ESCPACE21', 'SBC22']
    },
    {
      id: 'brd',
      n: 'Bloqueio de ramo direito',
      g: 'cond',
      lv: 2,
      v: M,
      syn: ['brd', 'bloqueio ramo direito', 'brdhh'],
      conf: ['bre', 'wpw', 'brdbdas', 'brugada'],
      crit: [
        'QRS ≥ 120 ms',
        'rsR′ ou rSR′ em V1–V2 (R′ maior que r) — “orelhas de coelho”',
        'S larga e empastada em DI e V6 (≥ 40 ms ou maior que a R)',
        'T invertida secundária em V1–V3'
      ],
      mec: 'O VD é ativado tarde, por condução miócito a miócito a partir do VE; essa ativação tardia gera um vetor terminal lento para a direita e para a frente: R′ em V1 e S largo em DI e V6.',
      sig: 'Pode aparecer sem cardiopatia; se novo e agudo, considerar TEP ou IAM. No Brasil, BRD + bloqueio divisional anterossuperior é muito sugestivo de doença de Chagas.',
      cau: 'Variante normal, degeneração do sistema de condução, doença de Chagas, CIA, cor pulmonale, TEP agudo, cardiopatia isquêmica, pós-cirurgia cardíaca.',
      con: 'Isolado e assintomático: sem tratamento. Investigar o contexto (eco, sorologia para Chagas em área endêmica). Com sintomas isquêmicos agudos, conduzir como possível oclusão coronária (ESC 2023).',
      arm: 'QRS de 110–119 ms com rsR′ é BRD incompleto. Brugada tipo 1 também altera V1, mas com supra de ST em cúpula e sem S largo em DI/V6.',
      ref: ['AHA09BBB', 'SBC22', 'ESCACS23']
    },
    {
      id: 'bre',
      n: 'Bloqueio de ramo esquerdo',
      g: 'cond',
      lv: 2,
      v: M,
      syn: ['bre', 'bloqueio ramo esquerdo', 'breh', 'brehh'],
      conf: ['brd', 'iamAnt', 'mp', 'sve'],
      crit: [
        'QRS ≥ 120 ms',
        'QS ou rS profundo e largo em V1',
        'R larga, entalhada ou empastada em DI, aVL, V5–V6, sem q septal',
        'Pico da R > 60 ms em V5–V6; ST-T discordante do QRS'
      ],
      mec: 'O VE é ativado tarde a partir do VD; o septo passa a se despolarizar da direita para a esquerda, o que elimina o q septal em DI e V6, e a ativação lenta do VE alarga e entalha o QRS.',
      sig: 'Quase sempre associado a cardiopatia estrutural; causa dissincronia do VE. Mascara o diagnóstico de IAM (usar critérios de Sgarbossa ou Smith-Sgarbossa).',
      cau: 'HAS com HVE, cardiopatia isquêmica, cardiomiopatia dilatada, estenose aórtica, degeneração do sistema de condução, Chagas, pós-TAVI.',
      con: 'Investigar cardiopatia (eco). BRE com sintomas isquêmicos: conduzir como IAMCSST. IC com FE ≤ 35% e QRS ≥ 150 ms com morfologia de BRE: indicação de ressincronização.',
      arm: 'Ritmo de marcapasso no VD também produz padrão de BRE — procure a espícula. O supra de V1–V3 do BRE é secundário (discordante), não é IAM por si só.',
      ref: ['AHA09BBB', 'SBC22', 'ESCACS23', 'ESCPACE21']
    },
    {
      id: 'bdas',
      n: 'Bloqueio divisional anterossuperior (BDAS)',
      g: 'cond',
      lv: 2,
      v: T,
      syn: [
        'bdas',
        'bloqueio divisional anterossuperior',
        'hemibloqueio anterior esquerdo',
        'hbae',
        'bloqueio fascicular anterior esquerdo',
        'desvio eixo esquerda'
      ],
      conf: ['bdpi', 'iamInf', 'brdbdas', 'sinus'],
      crit: [
        'Eixo do QRS além de −45° (entre −45° e −90°)',
        'rS em DII, DIII e aVF, com S de DIII maior que S de DII',
        'qR em DI e aVL',
        'QRS < 120 ms quando isolado'
      ],
      mec: 'O fascículo anterossuperior do ramo esquerdo está bloqueado: o VE começa a ser ativado pela região posteroinferior (vetor inicial para baixo e para a direita → r nas inferiores, q em DI/aVL) e depois pela parede anterolateral alta (vetor principal para cima e para a esquerda → eixo superior).',
      sig: 'É a causa mais comum de desvio do eixo para a esquerda. Isolado, costuma ter bom prognóstico; associado a BRD forma bloqueio bifascicular (no Brasil, fortemente associado a Chagas).',
      cau: 'HAS com HVE, doença coronária (DA), doença de Chagas, degeneração do sistema de condução, cardiomiopatias, valvopatia aórtica.',
      con: 'Isolado: sem tratamento; investigar cardiopatia de base conforme o contexto.',
      arm: 'IAM inferior antigo também desvia o eixo para a esquerda, mas com QS nas inferiores; no BDAS há r inicial (rS).',
      ref: ['AHA09BBB', 'SBC22']
    },
    {
      id: 'bdpi',
      n: 'Bloqueio divisional posteroinferior (BDPI)',
      g: 'cond',
      lv: 3,
      v: T,
      syn: [
        'bdpi',
        'bloqueio divisional posteroinferior',
        'hemibloqueio posterior esquerdo',
        'hbpe',
        'bloqueio fascicular posterior esquerdo'
      ],
      conf: ['bdas', 'svd', 'tep', 'sinus'],
      crit: [
        'Eixo do QRS entre +90° e +180° (geralmente > +110°)',
        'rS em DI e aVL',
        'qR em DII, DIII e aVF, com R de DIII maior que R de DII',
        'QRS < 120 ms quando isolado'
      ],
      mec: 'Com o fascículo posteroinferior bloqueado, a ativação começa pela parede anterossuperior (vetor inicial para cima e para a esquerda) e depois desce para a parede inferior (vetor principal para baixo e para a direita).',
      sig: 'Raro isolado, porque o fascículo posterior é espesso e tem dupla irrigação. Associado a BRD indica doença extensa do sistema de condução, com risco de BAVT.',
      cau: 'Doença coronária extensa, doença de Chagas, degeneração do sistema de condução, cardiomiopatias.',
      con: 'É diagnóstico de exclusão: afastar SVD, biotipo longilíneo, IAM lateral e TEP antes de rotular. Associado a BRD e síncope: investigar BAV intermitente.',
      arm: 'Desvio do eixo para a direita é muito mais frequentemente causado por SVD, DPOC ou TEP do que por BDPI.',
      ref: ['AHA09BBB', 'SBC22']
    },
    {
      id: 'brdbdas',
      n: 'BRD + BDAS (bloqueio bifascicular)',
      g: 'cond',
      lv: 2,
      v: T,
      syn: ['brd bdas', 'brd e bdas', 'bloqueio bifascicular', 'brd + bdas', 'bifascicular'],
      conf: ['brd', 'bdas', 'bre', 'bdpi'],
      crit: [
        'Critérios de BRD: QRS ≥ 120 ms, rsR′ em V1, S larga em DI e V6',
        'Critérios de BDAS: eixo além de −45°, rS nas inferiores, qR em aVL',
        'Pode coexistir com BAV de 1º grau (o chamado “bloqueio trifascicular” é termo impreciso)'
      ],
      mec: 'Ramo direito e fascículo anterossuperior bloqueados: a condução depende só do fascículo posteroinferior.',
      sig: 'No Brasil, é a alteração eletrocardiográfica mais característica da cardiomiopatia chagásica crônica. Em geral, indica doença do sistema de condução com risco de evolução para BAV avançado.',
      cau: 'Doença de Chagas, degeneração do sistema de condução, doença coronária, cardiomiopatias, pós-cirurgia cardíaca/TAVI.',
      con: 'Investigar etiologia (sorologia para Chagas em contexto epidemiológico, eco, Holter). Com síncope: estudo eletrofisiológico ou monitorização prolongada; marcapasso se BAV documentado.',
      arm: 'Não confunda com BRE: aqui V1 tem R′ positivo; no BRE, V1 é QS.',
      ref: ['CHAGAS23', 'BRADI18', 'SBC22']
    },
    {
      id: 'wpw',
      n: 'Pré-excitação ventricular (padrão WPW)',
      g: 'cond',
      lv: 3,
      v: M,
      syn: [
        'wpw',
        'wolff parkinson white',
        'pre excitacao',
        'pre excitacao ventricular',
        'onda delta',
        'sindrome wpw'
      ],
      conf: ['brd', 'bre', 'esv', 'bav1'],
      crit: [
        'PR curto (< 120 ms)',
        'Onda delta: empastamento inicial do QRS',
        'QRS alargado (≥ 110–120 ms) por fusão',
        'Alterações secundárias de ST-T, opostas à delta'
      ],
      mec: 'Uma via acessória (feixe de Kent) conduz do átrio ao ventrículo sem o retardo do nó AV e pré-excita parte do miocárdio; o QRS é a fusão entre a ativação pela via e pelo sistema normal. A polaridade da delta nas 12 derivações localiza a via.',
      sig: 'Padrão WPW = pré-excitação no ECG; síndrome de WPW = pré-excitação + taquiarritmias (TRAV). A FA pré-excitada pode degenerar em FV.',
      cau: 'Via acessória congênita; associação com anomalia de Ebstein e algumas cardiomiopatias.',
      con: 'Sintomáticos: ablação por cateter (curativa). FA pré-excitada: cardioversão se instável; se estável, procainamida ou ibutilida — evitar bloqueadores do nó AV (adenosina, BB, BCC, digoxina, amiodarona IV).',
      arm: 'Pode imitar IAM inferior (pseudo-Q) ou SVD (R ampla em V1); o par PR curto + onda delta denuncia.',
      ref: ['ESCSVT19', 'SBC22']
    },
    {
      id: 'sve',
      n: 'Sobrecarga ventricular esquerda (SVE)',
      g: 'sob',
      lv: 2,
      v: T,
      syn: ['sve', 'sobrecarga ventricular esquerda', 'hve', 'hipertrofia ventricular esquerda'],
      conf: ['svd', 'bre', 'sae', 'sinus'],
      crit: [
        'Sokolow-Lyon: S de V1 + R de V5 ou V6 ≥ 35 mm',
        'Cornell: R de aVL + S de V3 > 28 mm (homens) ou > 20 mm (mulheres)',
        'Padrão strain: infra de ST e T assimétrica invertida em DI, aVL, V5–V6',
        'Pode haver SAE, desvio do eixo para a esquerda e QRS discretamente alargado'
      ],
      mec: 'O aumento da massa do VE amplia o vetor de despolarização para a esquerda e para trás (R altas em V5–V6, S profundas em V1–V2). A repolarização alterada (subendocárdio relativamente isquêmico e despolarização mais longa) inverte o vetor de ST-T — o strain.',
      sig: 'Marcador de lesão de órgão-alvo na HAS e de pior prognóstico cardiovascular; o strain indica hipertrofia mais avançada.',
      cau: 'HAS, estenose aórtica, insuficiência aórtica ou mitral, cardiomiopatia hipertrófica, coarctação da aorta.',
      con: 'Confirmar e quantificar com ecocardiograma; tratar a causa (controle pressórico adequado leva à regressão da hipertrofia).',
      arm: 'Critérios de voltagem têm baixa sensibilidade e alta especificidade; jovens magros e atletas podem ter voltagem alta sem hipertrofia. O strain pode imitar isquemia lateral.',
      ref: ['SBC22', 'AHA09HYP']
    },
    {
      id: 'svd',
      n: 'Sobrecarga ventricular direita (SVD)',
      g: 'sob',
      lv: 3,
      v: T,
      syn: ['svd', 'sobrecarga ventricular direita', 'hvd', 'hipertrofia ventricular direita'],
      conf: ['sve', 'brd', 'iamPost', 'bdpi'],
      crit: [
        'R predominante em V1 (R/S > 1) ou R de V1 ≥ 7 mm',
        'S profunda em V5–V6 (R/S < 1)',
        'Eixo desviado para a direita (> +90°, geralmente > +110°)',
        'Strain do VD (T invertida em V1–V3) e SAD associada'
      ],
      mec: 'O VD hipertrofiado passa a dominar o vetor do QRS, que aponta para a direita e para a frente: R alta em V1, S profunda em V6 e eixo à direita.',
      sig: 'Indica sobrecarga crônica de pressão do VD; a presença no ECG costuma significar doença já avançada.',
      cau: 'Hipertensão pulmonar (incluindo DPOC/cor pulmonale e TEP crônico), estenose pulmonar, estenose mitral, cardiopatias congênitas (tetralogia de Fallot, CIA com hipertensão pulmonar).',
      con: 'Ecocardiograma (pressão sistólica da artéria pulmonar, função do VD) e investigação da causa de hipertensão pulmonar.',
      arm: 'R ampla em V1 tem diferenciais: IAM posterior, BRD, WPW com via esquerda, dextrocardia, cardiomiopatia hipertrófica e troca de eletrodos precordiais.',
      ref: ['SBC22', 'AHA09HYP']
    },
    {
      id: 'sae',
      n: 'Sobrecarga atrial esquerda (SAE)',
      g: 'sob',
      lv: 3,
      v: T,
      syn: ['sae', 'sobrecarga atrial esquerda', 'p mitrale', 'aumento atrial esquerdo'],
      conf: ['sad', 'sve', 'sinus', 'bav1'],
      crit: [
        'P com duração ≥ 120 ms em DII',
        'P bífida (entalhe com picos separados por ≥ 40 ms) — P mitrale',
        'Componente negativo da P em V1 com área ≥ 1 mm × 1 mm (índice de Morris ≥ 0,04 mm·s)'
      ],
      mec: 'O AE é ativado depois do AD; quando aumentado, sua ativação fica mais longa e posterior, o que prolonga e entalha a P em DII e aprofunda o componente final negativo em V1.',
      sig: 'Sugere sobrecarga de pressão ou volume do AE e se associa a maior risco de FA.',
      cau: 'Estenose e insuficiência mitral, HAS com disfunção diastólica, IC, cardiomiopatia hipertrófica, estenose aórtica.',
      con: 'Ecocardiograma para avaliar o tamanho do AE e a causa de base.',
      arm: 'Atraso de condução interatrial pode produzir P larga e bífida sem aumento real do átrio.',
      ref: ['SBC22', 'AHA09HYP']
    },
    {
      id: 'sad',
      n: 'Sobrecarga atrial direita (SAD)',
      g: 'sob',
      lv: 3,
      v: T,
      syn: ['sad', 'sobrecarga atrial direita', 'p pulmonale', 'aumento atrial direito'],
      conf: ['sae', 'svd', 'sinus', 'tep'],
      crit: [
        'P apiculada com amplitude ≥ 2,5 mm em DII, DIII e aVF — P pulmonale',
        'Componente positivo inicial da P em V1 > 1,5 mm',
        'Duração da P normal (< 120 ms)'
      ],
      mec: 'O AD é ativado primeiro; quando aumentado, sua contribuição (para baixo e para a frente) cresce e soma-se ao início da ativação do AE, elevando a amplitude da P sem prolongá-la.',
      sig: 'Sugere sobrecarga de pressão do AD, frequentemente por hipertensão pulmonar.',
      cau: 'DPOC/cor pulmonale, hipertensão pulmonar, TEP, estenose pulmonar ou tricúspide, cardiopatias congênitas.',
      con: 'Ecocardiograma e investigação de hipertensão pulmonar.',
      arm: 'Taquicardia sinusal e estímulo simpático podem aumentar a P de forma transitória.',
      ref: ['SBC22', 'AHA09HYP']
    },
    {
      id: 'supra',
      n: 'Supradesnivelamento do ST (IAMCSST)',
      g: 'isq',
      lv: 1,
      v: 'm',
      syn: [
        'supra st',
        'supradesnivelamento st',
        'supradesnivelamento segmento st',
        'iamcsst',
        'iam supra',
        'infarto supra',
        'stemi',
        'elevacao st'
      ],
      conf: ['infra', 'bre', 'hiperk', 'brd'],
      crit: [
        'Elevação do ponto J ≥ 1 mm em ≥ 2 derivações contíguas',
        'Em V2–V3: ≥ 2 mm em homens ≥ 40 anos, ≥ 2,5 mm em homens < 40 anos e ≥ 1,5 mm em mulheres',
        'ST de convexidade superior, T hiperaguda; ondas Q surgem com a necrose',
        'Infra recíproco (imagem em espelho) reforça o diagnóstico'
      ],
      mec: 'A oclusão coronária aguda causa isquemia transmural; a corrente de lesão desloca o ST na direção do epicárdio lesado.',
      sig: 'Infarto agudo por provável oclusão coronária — emergência tempo-dependente. Use o modo 12 derivações para treinar a topografia.',
      cau: 'Ruptura ou erosão de placa aterosclerótica com trombose; menos comum: dissecção coronária espontânea, vasoespasmo, embolia coronária.',
      con: 'Reperfusão imediata: angioplastia primária idealmente em até 120 min do diagnóstico; sem esse acesso, fibrinólise em até 10 min do diagnóstico. AAS e anticoagulação; ECG de 12 derivações em até 10 min do primeiro contato.',
      arm: 'Uma derivação de monitor não define IAM: confirme no ECG de 12 derivações. Diferenciais: pericardite, repolarização precoce, BRE, HVE, aneurisma de VE, Brugada, hipercalemia.',
      ref: ['UDMI4', 'ESCACS23', 'SBC22']
    },
    {
      id: 'iamInf',
      n: 'IAM com supra — parede inferior',
      g: 'isq',
      lv: 1,
      v: T,
      syn: [
        'iam inferior',
        'infarto inferior',
        'supra inferior',
        'iamcsst inferior',
        'iam supra inferior',
        'inferior'
      ],
      conf: ['iamLat', 'iamAnt', 'peric', 'iamPost'],
      crit: [
        'Supra de ST em DII, DIII e aVF',
        'DIII > DII sugere coronária direita; supra em DI/V5–V6 sugere circunflexa',
        'Infra recíproco em DI e aVL',
        'Registrar V3R–V4R: supra ≥ 1 mm indica infarto de VD'
      ],
      mec: 'Oclusão da coronária que irriga a parede inferior (direita em ~80% dos casos, circunflexa no restante); o vetor de lesão aponta para baixo, gerando supra nas inferiores e espelho em DI/aVL.',
      sig: 'Frequente associação com bradiarritmias e BAV (nodal, geralmente transitório) e com infarto de VD.',
      cau: 'Aterotrombose da coronária direita ou da circunflexa.',
      con: 'Reperfusão imediata (angioplastia primária ou fibrinólise conforme o tempo). Se houver infarto de VD: evitar nitratos e diuréticos, otimizar volume.',
      arm: 'Infra em aVL pode ser o primeiro sinal de IAM inferior; supra difuso côncavo com infra de PR é pericardite, não IAM.',
      ref: ['UDMI4', 'ESCACS23', 'SBC22']
    },
    {
      id: 'iamAnt',
      n: 'IAM com supra — parede anterior',
      g: 'isq',
      lv: 1,
      v: T,
      syn: [
        'iam anterior',
        'infarto anterior',
        'supra anterior',
        'iamcsst anterior',
        'iam supra anterior',
        'anterosseptal',
        'anterior'
      ],
      conf: ['iamAntLat', 'iamInf', 'peric', 'brugada'],
      crit: [
        'Supra de ST de V1–V2 (septal) a V3–V4 (anterior)',
        'Critério de V2–V3 ajustado por sexo e idade (≥ 1,5 a 2,5 mm)',
        'T hiperaguda precoce; Q patológica com a evolução'
      ],
      mec: 'Oclusão da artéria descendente anterior: o vetor de lesão aponta para a frente, elevando o ST nas precordiais.',
      sig: 'Território extenso: maior risco de disfunção de VE, choque cardiogênico, arritmias ventriculares e BAV infranodal.',
      cau: 'Aterotrombose da descendente anterior.',
      con: 'Reperfusão imediata; avaliar função de VE e complicações mecânicas.',
      arm: 'Equivalentes de oclusão da DA sem supra clássico: padrão de Wellens (T bifásica/profundamente invertida em V2–V3, já sem dor) e de de Winter (infra ascendente com T apiculada nas precordiais).',
      ref: ['UDMI4', 'ESCACS23', 'SBC22']
    },
    {
      id: 'iamLat',
      n: 'IAM com supra — parede lateral alta',
      g: 'isq',
      lv: 2,
      v: T,
      syn: ['iam lateral', 'infarto lateral', 'lateral alta', 'supra lateral', 'iam lateral alto', 'lateral'],
      conf: ['iamAntLat', 'iamInf', 'iamAnt', 'peric'],
      crit: [
        'Supra de ST em DI e aVL (± V5–V6)',
        'Infra recíproco em DIII e aVF — muitas vezes mais evidente que o próprio supra'
      ],
      mec: 'Oclusão de um ramo diagonal da DA ou de um ramo marginal da circunflexa: o vetor de lesão aponta para cima e para a esquerda.',
      sig: 'Supra discreto e fácil de passar despercebido; território da circunflexa é eletricamente “silencioso”.',
      cau: 'Aterotrombose de diagonal ou circunflexa/marginal.',
      con: 'Reperfusão imediata, como em qualquer IAMCSST.',
      arm: 'Infra isolado em DIII/aVF com supra sutil em aVL não é “isquemia inferior” — é espelho de lateral alta.',
      ref: ['UDMI4', 'ESCACS23', 'SBC22']
    },
    {
      id: 'iamAntLat',
      n: 'IAM com supra — anterior extenso',
      g: 'isq',
      lv: 2,
      v: T,
      syn: [
        'iam anterior extenso',
        'anterior extenso',
        'anterolateral',
        'iam anterolateral',
        'infarto anterior extenso'
      ],
      conf: ['iamAnt', 'iamLat', 'peric', 'iamInf'],
      crit: ['Supra de ST de V1 a V6, DI e aVL', 'Infra recíproco nas inferiores (DII, DIII, aVF)'],
      mec: 'Oclusão proximal da descendente anterior (antes da 1ª diagonal), lesando parede anterior, septo e parede lateral.',
      sig: 'Grande área de miocárdio em risco: alta probabilidade de choque, IC e arritmias graves.',
      cau: 'Aterotrombose proximal da DA (ou tronco da coronária esquerda).',
      con: 'Reperfusão imediata, monitorização para choque e complicações mecânicas.',
      arm: 'Supra em aVR com infra difuso não é “anterior extenso”: sugere lesão de tronco ou multiarterial (isquemia subendocárdica difusa).',
      ref: ['UDMI4', 'ESCACS23']
    },
    {
      id: 'iamPost',
      n: 'IAM posterior (dorsal)',
      g: 'isq',
      lv: 3,
      v: T,
      syn: ['iam posterior', 'infarto posterior', 'iam dorsal', 'posterior', 'parede posterior'],
      conf: ['infra', 'svd', 'brd', 'iamInf'],
      crit: [
        'Infra horizontal de ST em V1–V3 (máximo em V2–V3)',
        'R ampla em V1–V2 (R/S > 1) com T positiva — imagem em espelho da Q e da T posteriores',
        'Confirmação: supra ≥ 0,5 mm em V7–V9'
      ],
      mec: 'As derivações anteriores enxergam a parede posterior “de costas”: o supra posterior aparece como infra em V1–V3, e a Q posterior como R ampla.',
      sig: 'Equivalente de IAMCSST, frequentemente subdiagnosticado como “infra de ST”.',
      cau: 'Oclusão da circunflexa ou de ramo posterolateral da coronária direita; pode acompanhar IAM inferior.',
      con: 'Registrar V7–V9 e, se confirmado, reperfusão imediata.',
      arm: 'Infra em V1–V3 com R ampla também ocorre em SVD e BRD — o contexto clínico e V7–V9 decidem.',
      ref: ['UDMI4', 'ESCACS23']
    },
    {
      id: 'infra',
      n: 'Infradesnivelamento do ST (isquemia)',
      g: 'isq',
      lv: 2,
      v: M,
      syn: [
        'infra st',
        'infradesnivelamento st',
        'infradesnivelamento segmento st',
        'isquemia subendocardica',
        'depressao st',
        'infra difuso'
      ],
      conf: ['supra', 'hipok', 'iamPost', 'sve'],
      crit: [
        'Depressão do ponto J ≥ 0,5 mm em ≥ 2 derivações contíguas',
        'Morfologia horizontal ou descendente (a ascendente rápida é menos específica)',
        'Infra difuso com supra em aVR sugere isquemia subendocárdica difusa'
      ],
      mec: 'Na isquemia subendocárdica, a corrente de lesão aponta para a cavidade ventricular, afastando-se dos eletrodos que olham para o VE (infra em DII, V4–V6) e aproximando-se de aVR (supra).',
      sig: 'Com sintomas e caráter dinâmico, sugere SCA sem supra. Infra ≥ 1 mm em ≥ 6 derivações com supra em aVR sugere lesão de tronco ou multiarterial.',
      cau: 'Isquemia (SCA, angina de demanda), espelho de supra, HVE com padrão strain, efeito digitálico (“em colher”), hipocalemia, taquicardia, bloqueio de ramo.',
      con: 'ECG seriado e troponina de alta sensibilidade; estratificação de risco; antitrombóticos conforme SCA sem supra; estratégia invasiva imediata se houver critérios de muito alto risco.',
      arm: 'Infra máximo em V1–V3 com R alta: pesquise IAM posterior (V7–V9), que é equivalente de supra.',
      ref: ['UDMI4', 'ESCACS23', 'SBC22']
    },
    {
      id: 'hiperk',
      n: 'Hipercalemia',
      g: 'ele',
      lv: 2,
      v: M,
      syn: ['hipercalemia', 'hiperpotassemia', 'hiperk', 'potassio alto', 't apiculada'],
      conf: ['iamAnt', 'qtl', 'bre', 'hipok'],
      crit: [
        'Ondas T altas, apiculadas, simétricas e de base estreita (alteração mais precoce, melhor vista em V2–V4)',
        'Achatamento e desaparecimento da onda P; PR prolongado',
        'Alargamento progressivo do QRS até padrão sinusoidal',
        'Pode evoluir para bradiarritmias, FV ou assistolia'
      ],
      mec: 'O K⁺ extracelular alto acelera a repolarização (T apiculada) e despolariza parcialmente a membrana em repouso, inativando canais de sódio: a condução fica lenta (P achatada, QRS largo).',
      sig: 'Emergência metabólica. A correlação entre o potássio sérico e o ECG é imperfeita — ECG alterado indica tratamento imediato.',
      cau: 'DRC/IRA, IECA/BRA, antagonistas mineralocorticoides, diuréticos poupadores de K, AINEs, rabdomiólise, lise tumoral, hemólise, acidose, insuficiência adrenal, succinilcolina.',
      con: 'Estabilizar a membrana: gluconato de cálcio 10% 15–30 mL IV (ou cloreto de cálcio 10% 5–10 mL); deslocar K para dentro da célula: insulina regular 10 U + glicose 25 g, β2-agonista inalatório, bicarbonato se acidose; remover K: diurético de alça, quelantes, diálise.',
      arm: 'T apiculada de base estreita (hipercalemia) × T hiperaguda de base larga (isquemia precoce).',
      ref: ['AHA25', 'SBC22', 'BRAUN']
    },
    {
      id: 'hipok',
      n: 'Hipocalemia',
      g: 'ele',
      lv: 3,
      v: M,
      syn: ['hipocalemia', 'hipopotassemia', 'hipok', 'potassio baixo', 'onda u'],
      conf: ['infra', 'qtl', 'hiperk', 'sinus'],
      crit: [
        'Achatamento ou inversão da onda T',
        'Onda U proeminente (> 1 mm, podendo superar a T), melhor vista em V2–V3',
        'Infradesnivelamento do ST',
        'Intervalo QU prolongado (a fusão T-U imita QT longo)'
      ],
      mec: 'A hipocalemia retarda a repolarização ventricular (sobretudo a fase 3), o que acentua a onda U.',
      sig: 'Aumenta o risco de ESV, TV e torsades e potencializa a toxicidade digitálica.',
      cau: 'Diuréticos de alça e tiazídicos, vômitos, diarreia, alcalose, insulina, β2-agonistas, hiperaldosteronismo, hipomagnesemia, baixa ingestão.',
      con: 'Repor potássio (oral ou IV conforme a gravidade) e corrigir magnésio; monitorizar se houver alterações no ECG ou arritmias.',
      arm: 'Medir o “QT” incluindo a onda U superestima o QT; trace a tangente da descida da T.',
      ref: ['AHA09ST', 'SBC22', 'BRAUN']
    },
    {
      id: 'qtl',
      n: 'QT longo',
      g: 'ele',
      lv: 3,
      v: M,
      syn: ['qt longo', 'sindrome qt longo', 'qt prolongado', 'qtc longo', 'qtc prolongado'],
      conf: ['hipok', 'tdp', 'hiperk', 'infra'],
      crit: [
        'QTc > 450 ms em homens e > 460 ms em mulheres (Bazett: QTc = QT/√RR)',
        'QTc > 500 ms: alto risco de torsades',
        'Medir em DII ou V5, do início do QRS ao fim da T (método da tangente)',
        'T alargada, às vezes bífida'
      ],
      mec: 'Menos corrente repolarizante de K⁺ (IKr, IKs) ou mais corrente despolarizante tardia (Na⁺, Ca²⁺) prolonga o potencial de ação e favorece pós-potenciais precoces.',
      sig: 'Substrato para torsades de pointes e morte súbita.',
      cau: 'Congênito (LQT1–3); fármacos (antiarrítmicos IA/III, macrolídeos, quinolonas, antipsicóticos, antidepressivos, ondansetrona, metadona); hipocalemia, hipomagnesemia, hipocalcemia, hipotermia, HIC, bradicardia, IAM.',
      con: 'Suspender fármacos que prolongam o QT, corrigir K e Mg, monitorizar se > 500 ms. Congênito: betabloqueador (nadolol/propranolol); CDI nos de alto risco.',
      arm: 'Bazett superestima o QTc em FC alta e subestima em FC baixa — use Fridericia ou Framingham nesses cenários.',
      ref: ['AHA09ST', 'TDP10', 'ESCVA22']
    },
    {
      id: 'peric',
      n: 'Pericardite aguda',
      g: 'peri',
      lv: 2,
      v: T,
      syn: ['pericardite', 'pericardite aguda', 'miopericardite'],
      conf: ['iamInf', 'iamAntLat', 'brugada', 'hiperk'],
      crit: [
        'Supra de ST côncavo e difuso, em várias paredes ao mesmo tempo',
        'Infra de PR (com supra de PR e infra de ST em aVR)',
        'Sem imagem em espelho (exceto aVR e V1) e sem ondas Q',
        'Evolução em estágios (Spodick): supra difuso → normalização → T invertida → normalização'
      ],
      mec: 'A inflamação do pericárdio lesa o epicárdio subjacente de forma difusa: o vetor de lesão aponta para o ápice (supra em quase todas as derivações) e a lesão atrial desloca o segmento PR.',
      sig: 'O ECG típico ajuda a separar de IAM; troponina elevada indica miopericardite.',
      cau: 'Viral/idiopática (maioria), pós-IAM e pós-pericardiotomia, urêmica, autoimune, neoplásica, tuberculosa (relevante no Brasil), bacteriana.',
      con: 'AINE (ibuprofeno ou AAS) em dose anti-inflamatória associado a colchicina, com restrição de esforço; investigar causas específicas nos casos de alto risco.',
      arm: 'Supra com convexidade superior, restrito a uma parede e com espelho é IAM até prova em contrário.',
      ref: ['ESCPERI25', 'SBC22']
    },
    {
      id: 'brugada',
      n: 'Padrão de Brugada tipo 1',
      g: 'peri',
      lv: 3,
      v: T,
      syn: ['brugada', 'sindrome de brugada', 'padrao de brugada', 'brugada tipo i'],
      conf: ['brd', 'iamAnt', 'peric', 'wpw'],
      crit: [
        'Supra de ST ≥ 2 mm em cúpula (coved) em ≥ 1 derivação de V1–V2 (incluindo posições altas, 2º/3º espaço intercostal)',
        'Seguido de onda T negativa',
        'Sem S largo em DI/V6 (diferente do BRD)'
      ],
      mec: 'Canalopatia — mais frequentemente perda de função do canal de sódio (SCN5A) — com desequilíbrio de correntes na via de saída do VD, gerando supra em V1–V2 e substrato para reentrada de fase 2.',
      sig: 'Risco de TV polimórfica/FV e morte súbita, sobretudo em homens jovens, à noite e com febre.',
      cau: 'Genética (autossômica dominante); desmascarado por febre, fármacos bloqueadores de sódio, alguns psicotrópicos e anestésicos, álcool e cocaína.',
      con: 'Tratar febre agressivamente e evitar fármacos de risco. CDI se PCR prévia ou síncope arrítmica; avaliação especializada.',
      arm: 'O tipo 2 (sela) não é diagnóstico isoladamente; posicionar V1–V2 mais alto aumenta a sensibilidade.',
      ref: ['ESCVA22', 'SBC22']
    },
    {
      id: 'tep',
      n: 'TEP agudo — padrão S1Q3T3',
      g: 'peri',
      lv: 3,
      v: T,
      syn: ['tep', 'tromboembolismo pulmonar', 's1q3t3', 'embolia pulmonar', 'sobrecarga aguda vd'],
      conf: ['brd', 'svd', 'bdpi', 'tac'],
      crit: [
        'Taquicardia sinusal (achado mais comum)',
        'S em DI, Q e T invertida em DIII (S1Q3T3)',
        'T invertida em V1–V4 (sobrecarga aguda do VD); BRD novo; desvio do eixo para a direita'
      ],
      mec: 'A dilatação aguda e a sobrecarga de pressão do VD desviam o vetor terminal para a direita (S em DI) e alteram a repolarização das derivações que olham para o VD.',
      sig: 'Os achados são sugestivos, mas de baixa sensibilidade e especificidade; sinais de sobrecarga de VD associam-se a pior prognóstico.',
      cau: 'TVP (pós-operatório, imobilização, câncer, gestação, anticoncepcional, trombofilias).',
      con: 'Estratificar probabilidade clínica; com alta probabilidade, anticoagular e confirmar com angiotomografia; trombólise no TEP de alto risco (instável).',
      arm: 'S1Q3T3 isolado tem baixo valor diagnóstico — ECG normal não exclui TEP.',
      ref: ['ESCPE19', 'SBC22']
    },
    {
      id: 'derrame',
      n: 'Derrame pericárdico — baixa voltagem e alternância elétrica',
      g: 'peri',
      lv: 3,
      v: T,
      syn: [
        'derrame pericardico',
        'alternancia eletrica',
        'baixa voltagem',
        'tamponamento',
        'tamponamento cardiaco'
      ],
      conf: ['tac', 'peric', 'sinus', 'tep'],
      crit: [
        'Baixa voltagem: QRS < 5 mm em todas as periféricas e/ou < 10 mm em todas as precordiais',
        'Alternância elétrica: amplitude do QRS alterna batimento a batimento',
        'Taquicardia sinusal'
      ],
      mec: 'O líquido pericárdico atenua os potenciais que chegam à pele (baixa voltagem); em derrames volumosos o coração “balança” dentro do saco, mudando o eixo a cada batimento (alternância).',
      sig: 'Alternância elétrica + taquicardia sugere derrame volumoso com risco de tamponamento.',
      cau: 'Neoplasias, uremia, pericardite viral ou tuberculosa, hipotireoidismo, pós-cirurgia cardíaca, trauma, dissecção aórtica. Baixa voltagem também ocorre em obesidade, DPOC, anasarca e amiloidose.',
      con: 'Ecocardiograma urgente; pericardiocentese se houver tamponamento; tratar a causa.',
      arm: 'Baixa voltagem isolada é inespecífica; a combinação com alternância e o quadro clínico (tríade de Beck, pulso paradoxal) é o que pesa.',
      ref: ['ESCPERI25', 'SBC22']
    },
    /* ---------- padrões adicionados na v0.6 ---------- */
    {
      id: 'bav21',
      n: 'BAV 2º grau 2:1',
      g: 'brad',
      lv: 2,
      v: M,
      syn: [
        'bav 2:1',
        'bav ii grau 2:1',
        'bloqueio av 2:1',
        'bloqueio 2:1',
        'bav 2 por 1',
        'bloqueio atrioventricular 2:1'
      ],
      conf: ['mob2', 'mob1', 'bra', 'bav3'],
      crit: [
        'Ondas P regulares, com exatamente uma P bloqueada para cada P conduzida',
        'PR constante nas P conduzidas',
        'FC ventricular igual à metade da frequência atrial',
        'QRS estreito sugere bloqueio no nó AV; QRS largo sugere bloqueio abaixo do feixe de His'
      ],
      mec: 'O bloqueio pode estar no nó AV (comportamento de Wenckebach) ou no sistema His-Purkinje (comportamento de Mobitz II). Como nunca há duas P conduzidas seguidas, não dá para ver se o PR se alonga antes da P bloqueada — por isso o 2:1 é classificado à parte.',
      sig: 'O nível do bloqueio define o prognóstico: no nó AV costuma ser benigno e responder a atropina; abaixo do His há risco de progressão para BAV total.',
      cau: 'Nível nodal: tônus vagal, betabloqueador, BCC não di-hidropiridínico, digital, IAM inferior. Nível infra-hissiano: doença degenerativa do sistema de condução, IAM anterior, doença de Chagas.',
      con: 'Procurar pistas do nível: QRS estreito, PR longo e melhora com atropina ou esforço favorecem o nó AV; QRS largo, PR normal e piora com atropina (mais impulsos chegando a um His doente) favorecem bloqueio infra-hissiano. Sintomático, ou infra-hissiano sem causa reversível: marcapasso definitivo.',
      arm: 'Com a P bloqueada escondida na onda T, o BAV 2:1 imita bradicardia sinusal. Um registro longo que mostre 3:2 ou 4:3 com PR crescente (Wenckebach) indica nível nodal.',
      ref: ['BRADI18', 'ESCPACE21', 'SBC22']
    },
    {
      id: 'bsa',
      n: 'Bloqueio sinoatrial de 2º grau',
      g: 'brad',
      lv: 3,
      v: M,
      syn: [
        'bloqueio sinoatrial',
        'bloqueio sinoatrial ii grau',
        'bloqueio sa',
        'bloqueio de saida sinoatrial',
        'bsa'
      ],
      conf: ['arr', 'esa', 'bav21', 'bra'],
      crit: [
        'Ritmo sinusal com pausas súbitas em que a P e o QRS desaparecem juntos',
        'Tipo II: a pausa é múltiplo exato do PP basal (em geral 2 × PP)',
        'Tipo I (Wenckebach sinoatrial): o PP encurta progressivamente antes da pausa',
        'P e PR iguais antes e depois da pausa'
      ],
      mec: 'O nó sinusal continua disparando no seu ritmo, mas o impulso não consegue sair para o átrio (bloqueio na junção sinoatrial). Por isso a pausa corresponde a ciclos sinusais inteiros que não aparecem no ECG.',
      sig: 'Faz parte da doença do nó sinusal. Pode ser assintomático ou causar tontura e síncope quando as pausas são longas ou frequentes.',
      cau: 'Doença do nó sinusal (degenerativa), tônus vagal aumentado, digital, betabloqueador, BCC, antiarrítmicos, IAM inferior, hipercalemia, miocardite.',
      con: 'Rever fármacos e causas reversíveis. Sintomas correlacionados às pausas: marcapasso definitivo (doença do nó sinusal sintomática). Assintomático: observar.',
      arm: 'Extrassístole atrial bloqueada também causa pausa sem QRS, mas há uma P precoce deformando a T anterior. Na parada sinusal a pausa não é múltiplo do PP.',
      ref: ['BRADI18', 'ESCPACE21', 'SBC22']
    },
    {
      id: 'tam',
      n: 'Taquicardia atrial multifocal',
      g: 'sv',
      lv: 3,
      v: M,
      syn: ['taquicardia atrial multifocal', 'taquicardia multifocal', 'tam', 'taquicardia atrial caotica'],
      conf: ['fa', 'tac', 'esa', 'flu'],
      crit: [
        'FC > 100 bpm',
        'Ondas P de pelo menos 3 morfologias diferentes na mesma derivação',
        'PP, PR e RR variáveis: ritmo irregular',
        'Linha de base isoelétrica entre as P (não há ondas f)'
      ],
      mec: 'Vários focos atriais disparam por automaticidade aumentada ou atividade deflagrada, cada um gerando uma P diferente. Hipóxia, acidose, hipocalemia, hipomagnesemia e catecolaminas favorecem esses focos.',
      sig: 'Marcador de doença de base grave, principalmente pulmonar; o prognóstico depende da doença subjacente.',
      cau: 'DPOC descompensada, insuficiência respiratória, pneumonia, sepse, IC, hipocalemia, hipomagnesemia, teofilina e β-agonistas.',
      con: 'Tratar a doença de base, oxigenar e corrigir K⁺ e Mg²⁺. A cardioversão elétrica não funciona. Se for preciso controlar a FC: verapamil ou diltiazem, ou betabloqueador seletivo quando não houver broncoespasmo.',
      arm: 'É irregular como a FA, mas na TAM existe P antes de cada QRS. Com FC < 100 bpm, o mesmo achado se chama ritmo atrial multifocal (marcapasso atrial migratório).',
      ref: ['ESCSVT19', 'SVT15', 'SBC22']
    },
    {
      id: 'faWpw',
      n: 'FA pré-excitada (FA com via acessória)',
      g: 'sv',
      lv: 3,
      v: M,
      syn: [
        'fa pre excitada',
        'fibrilacao atrial pre excitada',
        'fa com wpw',
        'fa wpw',
        'fa com pre excitacao',
        'fibrilacao atrial com wpw'
      ],
      conf: ['tvm', 'fa', 'tdp', 'bre'],
      crit: [
        'Ritmo irregularmente irregular e muito rápido (com frequência > 200 bpm)',
        'QRS largos e bizarros, com morfologia que muda batimento a batimento',
        'Mistura de batimentos pré-excitados, de fusão e às vezes normais',
        'Menor RR pré-excitado < 250 ms indica via acessória de alto risco'
      ],
      mec: 'A via acessória não tem a condução decremental do nó AV e deixa passar para os ventrículos grande parte dos impulsos da FA. O grau de pré-excitação muda de batimento a batimento, conforme quanto cada impulso usa a via ou o nó — por isso a morfologia do QRS varia.',
      sig: 'Emergência: frequências ventriculares muito altas podem degenerar em FV e morte súbita.',
      cau: 'Síndrome de WPW com FA (às vezes a primeira manifestação da via acessória).',
      con: 'Instável: cardioversão elétrica sincronizada. Estável: cardioversão elétrica ou ibutilida/procainamida IV. Não usar bloqueadores do nó AV (adenosina, betabloqueador, verapamil, diltiazem, digoxina) nem amiodarona IV. Depois: ablação da via acessória.',
      arm: 'A largura do QRS faz pensar em TV; a irregularidade grosseira e a morfologia que varia apontam para FA pré-excitada. Dar verapamil ou adenosina achando que é TSV pode precipitar FV.',
      ref: ['ESCSVT19', 'ESCAF24', 'AHA25']
    },
    {
      id: 'wellens',
      n: 'Padrão de Wellens',
      g: 'isq',
      lv: 3,
      v: T,
      syn: ['wellens', 'sindrome de wellens', 'padrao de wellens', 'onda t de wellens'],
      conf: ['tep', 'iamAnt', 'sve', 'dewinter'],
      crit: [
        'Tipo A: T bifásica (positiva → negativa) em V2–V3; tipo B: T profunda e simétrica em V2–V3, podendo ir de V1 a V6',
        'ST isoelétrico ou com supra mínimo (< 1 mm)',
        'Sem onda Q patológica e com progressão de R preservada',
        'Aparece no período sem dor, em paciente com angina recente'
      ],
      mec: 'Reflete reperfusão espontânea depois de isquemia transitória no território da descendente anterior: o miocárdio “atordoado” tem a repolarização alterada, o que aparece como inversão de T depois que a dor passa.',
      sig: 'Indica estenose crítica proximal da descendente anterior, com alto risco de IAM anterior extenso nos dias ou semanas seguintes.',
      cau: 'Doença coronária com lesão crítica proximal da descendente anterior (síndrome coronariana aguda sem supra).',
      con: 'Tratar como SCA de alto risco, com estratificação invasiva (cateterismo) precoce. Evitar teste de esforço, que pode precipitar a oclusão.',
      arm: 'A troponina pode ser normal ou pouco elevada e o paciente estar sem dor — isso não autoriza a alta. T invertida em V1–V3 também aparece no TEP, na SVD e no padrão juvenil.',
      ref: ['WELLENS82', 'ESCACS23', 'UDMI4']
    },
    {
      id: 'dewinter',
      n: 'Padrão de de Winter',
      g: 'isq',
      lv: 3,
      v: T,
      syn: ['de winter', 'dewinter', 'padrao de de winter', 'padrao de winter', 'onda t de de winter'],
      conf: ['hiperk', 'iamAnt', 'infra', 'wellens'],
      crit: [
        'Infra do ponto J de 1–3 mm com ST ascendente em V1–V6',
        'Ondas T altas, simétricas e proeminentes nas precordiais',
        'Supra discreto de ST (0,5–1 mm) em aVR',
        'Ausência de supra de ST clássico nas precordiais'
      ],
      mec: 'O mecanismo não é totalmente conhecido. A principal hipótese é uma alteração da ativação subendocárdica (fibras de Purkinje) que impede a evolução para o supra clássico, apesar da oclusão aguda da descendente anterior.',
      sig: 'Equivalente de IAMCSST: oclusão aguda da descendente anterior proximal. Na série original apareceu em cerca de 2% dos IAM anteriores.',
      cau: 'Oclusão aguda da descendente anterior proximal.',
      con: 'Manejar como IAMCSST: reperfusão imediata, de preferência angioplastia primária.',
      arm: 'As T altas lembram hipercalemia ou T hiperaguda isolada; o infra ascendente do ponto J e a dor torácica fazem o diagnóstico. Não espere surgir supra para indicar reperfusão.',
      ref: ['DEWINTER08', 'ESCACS23']
    },
    {
      id: 'avr',
      n: 'Supra de ST em aVR com infra difuso',
      g: 'isq',
      lv: 3,
      v: T,
      syn: [
        'supra de avr',
        'supra avr',
        'supra st avr',
        'infra difuso com supra avr',
        'lesao de tronco',
        'padrao de tronco'
      ],
      conf: ['infra', 'peric', 'iamAntLat', 'dewinter'],
      crit: [
        'Infra de ST ≥ 1 mm em 6 ou mais derivações (principalmente DI, DII e V4–V6)',
        'Supra de ST ≥ 1 mm em aVR e/ou V1',
        'Em geral com dor torácica, taquicardia ou instabilidade',
        'Não é IAMCSST de uma parede: o supra de aVR é o espelho do infra difuso'
      ],
      mec: 'Na isquemia subendocárdica circunferencial, o vetor de lesão aponta para a cavidade, para cima e para a direita. Isso gera infra nas derivações inferiores e laterais e supra em aVR, que “olha” para a cavidade.',
      sig: 'Sugere lesão de tronco da coronária esquerda, doença multiarterial grave ou isquemia por baixo débito (choque, anemia grave, taquiarritmia). Associa-se a pior prognóstico.',
      cau: 'Lesão de tronco ou de descendente anterior proximal, doença triarterial, hipotensão grave, anemia grave, taquiarritmias, pós-PCR.',
      con: 'SCA de muito alto risco: com instabilidade hemodinâmica, dor refratária ou IC aguda, estratégia invasiva imediata (< 2 h) pela ESC 2023. Investigar e corrigir causas de demanda.',
      arm: 'Supra de aVR isolado não é “IAM de aVR”. O mesmo padrão aparece em taquicardias rápidas e logo após cardioversão — reavalie depois de controlar a FC.',
      ref: ['ESCACS23', 'YAMAJI01', 'UDMI4']
    },
    {
      id: 'iamVd',
      n: 'IAM inferior com infarto de VD',
      g: 'isq',
      lv: 3,
      v: T,
      syn: [
        'iam de vd',
        'infarto de vd',
        'infarto de ventriculo direito',
        'iam ventriculo direito',
        'iam inferior com vd',
        'iam inferior e vd'
      ],
      conf: ['iamInf', 'iamPost', 'iamAnt', 'tep'],
      crit: [
        'Supra de ST inferior (DII, DIII, aVF) com DIII > DII',
        'Supra de ST em V1, às vezes com V2 isoelétrico ou com infra',
        'Supra ≥ 0,5 mm em V3R–V4R (≥ 1 mm em homens < 30 anos) confirma',
        'Clínica: hipotensão, turgência jugular e pulmões limpos'
      ],
      mec: 'A coronária direita proximal irriga o VD. Quando ela oclui antes dos ramos marginais, lesa a parede inferior e o VD. V1 é a precordial mais próxima do VD, por isso pode mostrar supra.',
      sig: 'Acompanha boa parte dos IAM inferiores. O VD infartado depende de pré-carga: hipotensão grave com nitrato ou diurético é o risco clássico. Associa-se a BAV e bradicardia.',
      cau: 'Oclusão proximal da coronária direita (raramente da circunflexa, em dominância esquerda).',
      con: 'Reperfusão imediata. Manter a pré-carga (volume com cautela), evitar nitratos e diuréticos e tratar bradiarritmias (marcapasso se necessário).',
      arm: 'IAM inferior com hipotensão e turgência jugular é infarto de VD até prova em contrário: registre V3R e V4R antes do nitrato. O supra de V1 não significa IAM anterior.',
      ref: ['ESCACS23', 'UDMI4']
    },
    {
      id: 'sgarb',
      n: 'IAM com BRE (critérios de Sgarbossa)',
      g: 'isq',
      lv: 3,
      v: T,
      syn: [
        'sgarbossa',
        'criterios de sgarbossa',
        'iam com bre',
        'bre com iam',
        'sgarbossa positivo',
        'smith sgarbossa'
      ],
      conf: ['bre', 'iamAnt', 'mp', 'sve'],
      crit: [
        'BRE de base: QRS ≥ 120 ms, QS em V1, R larga em DI e V6',
        'Supra de ST ≥ 1 mm concordante com o QRS: 5 pontos',
        'Infra de ST ≥ 1 mm em V1, V2 ou V3: 3 pontos',
        'Supra discordante ≥ 5 mm: 2 pontos (na regra de Smith, razão ST/S ≤ −0,25)',
        'Escore ≥ 3 tem alta especificidade para IAM'
      ],
      mec: 'No BRE a repolarização é secundária e discordante (ST oposto ao QRS). A isquemia transmural soma um vetor de lesão que torna o ST concordante ou excessivamente discordante.',
      sig: 'Identifica oclusão coronária aguda em paciente com BRE. A sensibilidade é baixa: critério negativo não exclui IAM.',
      cau: 'Oclusão coronária aguda em paciente com BRE (prévio ou novo).',
      con: 'Pela ESC 2023, BRE com sintomas de isquemia em curso é manejado como IAMCSST, com ou sem os critérios; critérios positivos reforçam a indicação de angioplastia primária.',
      arm: 'O supra de V1–V3 do BRE não complicado é discordante e esperado. Ritmo de marcapasso ventricular segue a mesma lógica (Sgarbossa modificado também se aplica).',
      ref: ['SGARB96', 'SMITH12', 'ESCACS23']
    },
    {
      id: 'repol',
      n: 'Repolarização precoce',
      g: 'peri',
      lv: 2,
      v: T,
      syn: [
        'repolarizacao precoce',
        'padrao de repolarizacao precoce',
        'repolarizacao precoce benigna',
        'onda j'
      ],
      conf: ['peric', 'iamAnt', 'brugada', 'hiperk'],
      crit: [
        'Entalhe (notch) ou empastamento (slur) no final do QRS, com pico do J ≥ 1 mm em ≥ 2 derivações contíguas inferiores e/ou laterais (V1–V3 não contam)',
        'QRS < 120 ms',
        'Supra de ST côncavo, em geral < 2 mm, com T ampla e concordante',
        'Sem infra de PR, sem espelho (exceto aVR) e estável em traçados seriados'
      ],
      mec: 'Diferenças regionais na corrente transitória de potássio (Ito) entre epicárdio e endocárdio criam um gradiente de voltagem no início da repolarização, que gera a onda J e o supra de ST.',
      sig: 'Muito comum em jovens, atletas e homens, e benigno na grande maioria. ST horizontal ou descendente nas inferiores, síncope arrítmica ou morte súbita na família pedem avaliação (síndrome de repolarização precoce).',
      cau: 'Variante normal; tônus vagal aumentado (atletas), juventude, sexo masculino.',
      con: 'Nenhuma no assintomático sem história sugestiva. Síncope arrítmica ou PCR recuperada: avaliação com especialista em arritmia.',
      arm: 'Diferencie de pericardite (supra difuso, infra de PR, razão ST/T em V6 > 0,25) e de IAM (convexo, com espelho, com evolução). Comparar com ECG anterior ajuda muito.',
      ref: ['ERP15', 'SBC22', 'ESCVA22']
    },
    {
      id: 'hipot',
      n: 'Hipotermia (onda J de Osborn)',
      g: 'ele',
      lv: 3,
      v: M,
      syn: ['hipotermia', 'onda de osborn', 'osborn', 'onda j de osborn'],
      conf: ['repol', 'bra', 'hiperk', 'brugada'],
      crit: [
        'Onda J de Osborn: corcova positiva na junção QRS-ST, maior em DII e V3–V6, que cresce quanto menor a temperatura',
        'Bradicardia sinusal com PR, QRS e QT prolongados',
        'Artefato de tremor muscular na linha de base',
        'Na hipotermia grave: FA de baixa resposta, BAV, FV ou assistolia'
      ],
      mec: 'O frio acentua a corrente transitória de potássio (Ito) do epicárdio e aumenta o gradiente epicárdio-endocárdio no início da repolarização, gerando a onda J. O frio também lentifica a condução e a despolarização espontânea do nó sinusal.',
      sig: 'Hipotermia moderada a grave. Há risco de FV, principalmente com manipulação brusca do paciente.',
      cau: 'Exposição ao frio, afogamento, intoxicações, sepse, hipotireoidismo grave, idosos e pacientes com rebaixamento de consciência; hipotermia terapêutica.',
      con: 'Reaquecimento (passivo, ativo externo ou interno, conforme a gravidade) e manipulação cuidadosa. Em PCR: RCP e reaquecimento extracorpóreo quando disponível; abaixo de 30 °C, até 3 choques (os seguintes só acima de 30 °C) e uma única dose de epinefrina 1 mg; entre 30 e 35 °C, choques normais e epinefrina a cada 6–10 min (ERC 2025).',
      arm: 'A onda J da hipotermia é maior e mais difusa que o entalhe da repolarização precoce; hipercalcemia e lesão neurológica aguda também podem gerá-la. O tremor pode simular FA ou flutter.',
      ref: ['ERC25SC', 'OSBORN53', 'SBC22']
    },
    {
      id: 'digital',
      n: 'Efeito digitálico',
      g: 'ele',
      lv: 3,
      v: M,
      syn: [
        'efeito digitalico',
        'impregnacao digitalica',
        'digital',
        'digoxina',
        'st em colher',
        'cuba digitalica'
      ],
      conf: ['infra', 'sve', 'hipok', 'qtl'],
      crit: [
        'Infra de ST côncavo e arredondado, “em colher”, mais visível nas derivações com R ampla (V4–V6, DII)',
        'Onda T achatada, invertida ou bifásica',
        'QT encurtado',
        'PR no limite superior ou levemente prolongado'
      ],
      mec: 'A digoxina inibe a Na⁺/K⁺-ATPase, aumenta o cálcio intracelular e encurta o potencial de ação ventricular (QT curto, ST côncavo). Também aumenta o tônus vagal e lentifica o nó AV (PR mais longo).',
      sig: 'Indica uso de digital, não intoxicação. A intoxicação aparece como arritmia: ESV frequentes e bigeminadas, taquicardia atrial com BAV, ritmo juncional acelerado, TV bidirecional, BAV.',
      cau: 'Uso de digoxina (IC, controle de FC na FA).',
      con: 'Nenhuma pelo achado isolado. Se houver suspeita de intoxicação (náuseas, alterações visuais, arritmia): dosar digoxina, potássio e função renal; anticorpo antidigoxina (Fab) nas arritmias graves.',
      arm: 'Não confunda com infra isquêmico (horizontal ou descendente) nem com strain da SVE. O efeito digitálico invalida o teste ergométrico para pesquisa de isquemia.',
      ref: ['SBC22', 'BRAUN', 'ACCAF23']
    },
    {
      id: 'hiperca',
      n: 'Hipercalcemia',
      g: 'ele',
      lv: 3,
      v: M,
      syn: ['hipercalcemia', 'calcio alto', 'qt curto por hipercalcemia'],
      conf: ['hipoca', 'digital', 'sinus', 'qtl'],
      crit: [
        'QT curto à custa do encurtamento do segmento ST',
        'A onda T parece começar logo após o QRS',
        'Em níveis muito altos: onda J, BAV e bradiarritmias'
      ],
      mec: 'O cálcio extracelular elevado encurta a fase 2 (platô) do potencial de ação, o que encurta o segmento ST e o QT.',
      sig: 'Costuma indicar hipercalcemia significativa (o ECG é pouco sensível). Traz risco de bradiarritmias e potencializa a toxicidade digitálica.',
      cau: 'Hiperparatireoidismo primário, neoplasias (metástases ósseas, PTHrP), intoxicação por vitamina D, doenças granulomatosas, imobilização, tiazídicos, lítio.',
      con: 'Dosar cálcio iônico; hidratação vigorosa com SF 0,9%, bisfosfonato (ou denosumabe) e calcitonina conforme a gravidade; tratar a causa.',
      arm: 'QT curto também ocorre com digital, hipertermia, taquicardia e na síndrome do QT curto congênita. Sempre corrija o QT pela FC.',
      ref: ['ELETRO04', 'AHA09ST']
    },
    {
      id: 'hipoca',
      n: 'Hipocalcemia',
      g: 'ele',
      lv: 3,
      v: M,
      syn: ['hipocalcemia', 'calcio baixo', 'qt longo por hipocalcemia'],
      conf: ['qtl', 'hipok', 'hiperca', 'sinus'],
      crit: [
        'QT longo à custa de um segmento ST longo e retificado',
        'Onda T de largura e forma normais',
        'Pode coexistir com sinais de hipomagnesemia ou hipocalemia'
      ],
      mec: 'O cálcio extracelular baixo prolonga a fase 2 (platô) do potencial de ação: o segmento ST alonga, mas a repolarização propriamente dita (fase 3, onda T) não muda.',
      sig: 'QT longo com risco de arritmia ventricular (torsades é rara na hipocalcemia isolada). Pode vir com tetania, parestesias e sinais de Chvostek e Trousseau.',
      cau: 'Hipoparatireoidismo (inclusive pós-tireoidectomia), deficiência de vitamina D, DRC, hipomagnesemia, pancreatite aguda, transfusão maciça (citrato), síndrome de lise tumoral.',
      con: 'Dosar cálcio iônico e magnésio. Sintomática ou com QT longo: gluconato de cálcio IV; corrigir o magnésio; tratar a causa.',
      arm: 'No QT longo por fármacos ou congênito a T é que alarga; na hipocalcemia o que alonga é o ST. Na hipocalemia o “QT” longo é na verdade um QU, com T achatada e onda U.',
      ref: ['ELETRO04', 'AHA09ST', 'TDP10']
    },
    {
      id: 'mpFalha',
      n: 'Disfunção de marcapasso',
      g: 'brad',
      lv: 3,
      v: M,
      syn: [
        'disfuncao de marcapasso',
        'falha de captura',
        'falha de sensibilidade',
        'undersensing',
        'perda de captura',
        'marcapasso com falha',
        'falha de comando'
      ],
      conf: ['mp', 'bav3', 'esv', 'riva'],
      crit: [
        'Falha de captura: espícula sem o QRS (ou a P) que deveria vir logo depois',
        'Falha de sensibilidade (undersensing): espículas que ignoram o ritmo próprio e caem sobre QRS, ST ou T',
        'Hipersensibilidade (oversensing): pausas sem espícula, por inibição indevida (ex.: miopotenciais)',
        'Sempre comparar com a frequência e o modo programados'
      ],
      mec: 'A captura depende de energia acima do limiar no ponto de contato do eletrodo; a sensibilidade depende de o gerador reconhecer a atividade própria do coração. Deslocamento ou fratura do eletrodo, fibrose, distúrbios eletrolíticos, fármacos e bateria baixa alteram limiar e sensibilidade.',
      sig: 'Falha de captura em paciente dependente pode causar bradicardia grave e síncope. Espícula sobre a onda T (undersensing) pode deflagrar arritmia ventricular.',
      cau: 'Deslocamento ou fratura do eletrodo, aumento do limiar (fibrose, isquemia, hipercalemia, antiarrítmicos), fim de bateria, programação inadequada.',
      con: 'Avaliar estabilidade; paciente dependente sem captura: marcapasso transcutâneo. Raio X de tórax (posição do eletrodo), eletrólitos e interrogação do dispositivo pela equipe de estimulação.',
      arm: 'Espícula sem captura logo depois de um QRS próprio pode ser falha de sensibilidade, não de captura: o miocárdio estava refratário. Ímã sobre o gerador força estimulação assíncrona — não é defeito.',
      ref: ['ESCPACE21', 'SBC22']
    },
    {
      id: 'troca',
      n: 'Troca dos eletrodos dos braços',
      g: 'peri',
      lv: 3,
      v: T,
      syn: [
        'troca de eletrodos',
        'troca dos eletrodos dos bracos',
        'inversao de eletrodos',
        'eletrodos trocados',
        'troca de cabos',
        'eletrodos invertidos'
      ],
      conf: ['dextro', 'bdpi', 'iamLat', 'svd'],
      crit: [
        'DI todo negativo: P, QRS e T invertidos',
        'aVR positiva (em geral com P e QRS positivos)',
        'DII e DIII trocam de lugar, assim como aVR e aVL; aVF não muda',
        'Precordiais normais, com progressão de R preservada'
      ],
      mec: 'Trocar os cabos do braço direito e do esquerdo inverte a polaridade de DI e troca entre si as derivações que dependem desses eletrodos (DII ↔ DIII, aVR ↔ aVL). O traçado “parece” ter eixo desviado para a direita, mas o coração é normal.',
      sig: 'Erro técnico frequente (0,4–4% dos ECGs) que pode simular desvio de eixo, dextrocardia, IAM lateral ou ritmo ectópico.',
      cau: 'Erro na colocação dos eletrodos ou na montagem dos cabos.',
      con: 'Repetir o ECG com os eletrodos na posição correta antes de qualquer conclusão.',
      arm: 'A dextrocardia também inverte DI, mas a R diminui de V1 para V6. Com P negativa em DI e precordiais normais, pense primeiro em troca de eletrodos.',
      ref: ['LEADREV07', 'SBC22']
    },
    {
      id: 'dextro',
      n: 'Dextrocardia',
      g: 'peri',
      lv: 3,
      v: T,
      syn: ['dextrocardia', 'situs inversus', 'dextrocardia com situs inversus'],
      conf: ['troca', 'svd', 'bdpi', 'iamLat'],
      crit: [
        'DI todo negativo (P, QRS e T) e aVR positiva',
        'Eixo desviado para a direita',
        'Progressão reversa nas precordiais: a R diminui de V1 para V6',
        'Com os eletrodos dos braços invertidos e as precordiais à direita (V1R–V6R), o traçado “normaliza”'
      ],
      mec: 'Com o coração no hemitórax direito, em espelho, os vetores de despolarização apontam para a direita: as derivações esquerdas “veem” o coração se afastando, e as direitas passam a vê-lo como as esquerdas veriam normalmente.',
      sig: 'Pode ser isolada ou parte do situs inversus (como na síndrome de Kartagener, com discinesia ciliar) e se associar a cardiopatias congênitas.',
      cau: 'Congênita: situs inversus totalis ou dextrocardia isolada (esta com mais cardiopatia congênita). Diferente da dextroposição, em que o coração é deslocado por doença pulmonar ou pleural.',
      con: 'Confirmar com exame físico (ictus à direita), radiografia e ecocardiograma; investigar cardiopatias associadas. Registrar o ECG com os eletrodos invertidos e as precordiais à direita.',
      arm: 'A troca dos eletrodos dos braços produz o mesmo DI e aVR, mas preserva a progressão normal nas precordiais.',
      ref: ['SBC22', 'BRAUN', 'LEADREV07']
    }
  ];
  window.ECG_EIXO = {
    n: 'Eixo elétrico do QRS',
    crit: [
      'Normal: −30° a +90° (SBC 2022)',
      'Desvio para a esquerda: −30° a −90°',
      'Desvio para a direita: +90° a +180°',
      'Desvio extremo (“terra de ninguém”): −90° a ±180°'
    ],
    steps: [
      'Olhe DI e aVF: os dois positivos → quadrante normal (0° a +90°); DI positivo e aVF negativo → entre 0° e −90°; DI negativo e aVF positivo → direita (+90° a +180°); os dois negativos → extremo.',
      'Se DI é positivo e aVF negativo, olhe DII: positivo → eixo entre 0° e −30° (ainda normal); negativo → desvio para a esquerda.',
      'Procure a derivação periférica mais isoelétrica (R ≈ S): o eixo é perpendicular a ela, para o lado da derivação perpendicular que for positiva.',
      'Lembre o sistema hexaxial: DI 0°, DII +60°, DIII +120°, aVF +90°, aVL −30°, aVR −150°.'
    ],
    cau: {
      esq: 'BDAS (causa mais comum), IAM inferior antigo, marcapasso no VD, WPW, hipercalemia, cardiopatias congênitas (ex.: defeito do septo AV); HVE pode desviar discretamente.',
      dir: 'SVD/hipertensão pulmonar, DPOC, TEP agudo, BDPI, IAM lateral, biotipo longilíneo e crianças, dextrocardia, troca dos eletrodos dos braços.',
      ext: 'TV, hipercalemia grave, ritmo de marcapasso, dextrocardia e troca de eletrodos.',
      normal: 'Coração normal; não exclui doença estrutural.'
    }
  };
  window.ECG_CASES = [
    {
      p: 'fa',
      show: 'm',
      ctx: () =>
        `Mulher de ${RI2(66, 82)} anos, hipertensa e diabética, procura o pronto-socorro com palpitações e cansaço há cerca de 3 dias. PA ${RI2(124, 142)}/${RI2(72, 86)} mmHg, sem dispneia, sem dor torácica, bem perfundida.`,
      q: 'Paciente estável. Além do controle da frequência cardíaca, qual decisão define o próximo passo terapêutico?',
      a: [
        'Estimar o risco tromboembólico (CHA₂DS₂-VA/VASc) e iniciar anticoagulação oral',
        'Cardioversão elétrica imediata no pronto-socorro',
        'Adenosina 6 mg IV em bolus para reverter o ritmo',
        'Iniciar AAS como prevenção de AVC'
      ],
      exp: 'Com estabilidade hemodinâmica, a prioridade é controlar a FC e avaliar o risco embólico: idade ≥ 65 anos, HAS e DM já pontuam o suficiente para indicar anticoagulação oral (preferencialmente anticoagulante oral direto). AAS não é recomendado para prevenção de AVC na FA. Cardioversão imediata fica reservada à instabilidade; com FA de vários dias sem anticoagulação, cardioverter sem anticoagulação prévia ou ecocardiograma transesofágico aumenta o risco de embolia. Adenosina não reverte FA.',
      ref: ['ESCAF24', 'SBCAF25', 'ACCAF23']
    },
    {
      p: 'flu',
      show: 'm',
      ov: { var: 2 },
      ctx: () =>
        `Homem de ${RI2(60, 76)} anos, DPOC, com palpitações regulares há 2 dias. FC em torno de 150 bpm, PA ${RI2(118, 132)}/${RI2(70, 82)} mmHg, sem sinais de baixo débito.`,
      q: 'Confirmado o diagnóstico, qual tratamento tem maior chance de evitar recorrência a longo prazo?',
      a: [
        'Ablação por cateter do istmo cavotricuspídeo',
        'Amiodarona oral contínua',
        'Digoxina isolada',
        'Implante de marcapasso'
      ],
      exp: 'O flutter típico depende do istmo cavotricuspídeo; a ablação desse istmo tem alta taxa de sucesso e é recomendada no flutter típico sintomático ou recorrente, superando os antiarrítmicos. A anticoagulação segue os mesmos critérios da FA.',
      ref: ['ESCSVT19', 'ESCAF24']
    },
    {
      p: 'tsv',
      show: 'm',
      ctx: () =>
        `Mulher de ${RI2(22, 36)} anos, palpitações de início súbito durante a academia, há 40 minutos. PA ${RI2(108, 122)}/${RI2(68, 78)} mmHg, lúcida, sem dor torácica ou dispneia.`,
      q: 'Qual a conduta inicial mais adequada?',
      a: [
        'Manobra vagal (Valsalva modificada); se falhar, adenosina 6 mg IV em bolus rápido',
        'Cardioversão elétrica sincronizada imediata',
        'Amiodarona 300 mg IV',
        'Metoprolol oral e alta para casa'
      ],
      exp: 'Taquicardia regular de QRS estreito em paciente estável: começar pela manobra vagal (a Valsalva modificada, com elevação das pernas ao final, aumenta a taxa de reversão) e, se não funcionar, adenosina 6 mg em bolus rápido seguida de flush, com 12 mg se necessário. Cardioversão fica para instabilidade.',
      ref: ['ESCSVT19', 'AHA25']
    },
    {
      p: 'tvm',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(58, 74)} anos, IAM prévio há 5 anos, chega com palpitações, tontura e sudorese. PA ${RI2(70, 80)}/${RI2(40, 50)} mmHg, sonolento, pulso carotídeo presente.`,
      q: 'Qual a conduta imediata?',
      a: [
        'Cardioversão elétrica sincronizada (sob sedação, se possível)',
        'Desfibrilação não sincronizada e iniciar RCP',
        'Adenosina 6 mg IV',
        'Amiodarona IV e reavaliar em 1 hora'
      ],
      exp: 'Taquicardia de QRS largo com pulso e sinais de instabilidade (hipotensão, rebaixamento) exige cardioversão sincronizada imediata. Desfibrilação não sincronizada é para TV sem pulso/FV. Adenosina e espera com antiarrítmico não são apropriadas no paciente instável.',
      ref: ['AHA25', 'ESCVA22']
    },
    {
      p: 'fv',
      show: 'm',
      ctx: () =>
        `Homem de ${RI2(50, 68)} anos colapsa na sala de espera. Não responde, não respira normalmente e não tem pulso. As pás do desfibrilador mostram o ritmo abaixo.`,
      q: 'Após identificar o ritmo, qual o próximo passo?',
      a: [
        'Desfibrilação imediata e retomar compressões logo após o choque',
        'Epinefrina 1 mg IV antes do primeiro choque',
        'Cardioversão sincronizada',
        'Checar o pulso por 30 segundos antes de decidir'
      ],
      exp: 'FV é ritmo chocável: choque o mais rápido possível e retomar RCP imediatamente por 2 minutos, sem pausa para checar pulso. A epinefrina entra após o 2º choque nos ritmos chocáveis. Não há como sincronizar com FV (não existe QRS).',
      ref: ['AHA25']
    },
    {
      p: 'asy',
      show: 'm',
      ctx: () =>
        `Mulher de ${RI2(70, 86)} anos encontrada irresponsiva no leito da enfermaria, sem pulso. A equipe inicia RCP e conecta o monitor.`,
      q: 'Confirmada a assistolia em mais de uma derivação, qual a conduta?',
      a: [
        'Manter RCP de alta qualidade e administrar epinefrina 1 mg IV/IO o quanto antes',
        'Desfibrilar com carga máxima',
        'Atropina 1 mg IV a cada 3–5 minutos',
        'Marcapasso transcutâneo imediato'
      ],
      exp: 'Assistolia é ritmo não chocável: RCP contínua, epinefrina o mais cedo possível e a cada 3–5 min, e busca ativa de causas reversíveis (5H/5T). Atropina saiu do algoritmo de PCR e o marcapasso não é recomendado na assistolia em PCR.',
      ref: ['AHA25']
    },
    {
      p: 'bav3',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(70, 84)} anos com síncope em casa. Na admissão está confuso, PA ${RI2(76, 88)}/${RI2(42, 52)} mmHg, extremidades frias.`,
      q: 'Qual a conduta imediata mais adequada?',
      a: [
        'Marcapasso transcutâneo enquanto se providencia o transvenoso',
        'Observação e Holter de 24 horas',
        'Amiodarona IV',
        'Adenosina IV'
      ],
      exp: 'BAVT com instabilidade exige estimulação imediata: marcapasso transcutâneo como ponte para o transvenoso (atropina pode ser tentada sem atrasar o marcapasso, mas costuma falhar no bloqueio infranodal). Depois, investigar causas reversíveis (fármacos, hipercalemia, isquemia) e indicar marcapasso definitivo.',
      ref: ['BRADI18', 'AHA25']
    },
    {
      p: 'mob2',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(66, 80)} anos, assintomática, faz ECG de rotina para cirurgia de catarata. Não usa betabloqueador, BCC ou digital; eletrólitos normais.`,
      q: 'Qual a recomendação mais adequada?',
      a: [
        'Indicar marcapasso definitivo',
        'Apenas observar, porque é assintomática',
        'Prescrever atropina oral',
        'Iniciar betabloqueador'
      ],
      exp: 'Mobitz II sem causa reversível tem indicação de marcapasso definitivo mesmo em assintomáticos, pelo risco de progressão súbita para BAV total (ACC/AHA/HRS 2018). Betabloqueador pioraria a condução; atropina não é tratamento de manutenção.',
      ref: ['BRADI18', 'ESCPACE21']
    },
    {
      p: 'bra',
      show: 'm',
      ctx: () =>
        `Homem de ${RI2(72, 86)} anos, em uso de metoprolol e diltiazem, com tontura e quase-síncope. PA ${RI2(80, 88)}/${RI2(46, 54)} mmHg, sonolento.`,
      q: 'Qual a conduta inicial?',
      a: [
        'Atropina 1 mg IV e suspender betabloqueador e diltiazem',
        'Adenosina 6 mg IV',
        'Amiodarona IV',
        'Observar até o efeito das medicações passar'
      ],
      exp: 'Bradicardia sintomática com sinais de instabilidade: atropina 1 mg IV (repetível até 3 mg); se refratária, marcapasso transcutâneo ou dopamina/epinefrina. A associação BB + BCC não di-hidropiridínico é causa clássica e reversível — suspender ambos.',
      ref: ['AHA25', 'BRADI18']
    },
    {
      p: 'iamInf',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(52, 70)} anos, dor retroesternal em aperto há ${RI2(1, 3)} horas, com sudorese. PA ${RI2(84, 94)}/${RI2(50, 58)} mmHg, turgência jugular a 45°, pulmões limpos.`,
      q: 'Antes de prescrever nitrato, qual a medida mais importante?',
      a: [
        'Registrar as derivações direitas (V3R–V4R) pela suspeita de infarto de VD',
        'Nitroglicerina sublingual para alívio da dor',
        'Furosemida IV pela turgência jugular',
        'Aguardar a troponina para confirmar o infarto'
      ],
      exp: 'IAM inferior com hipotensão, turgência jugular e pulmões limpos sugere infarto de VD (supra ≥ 0,5 mm em V3R/V4R confirma; ≥ 1 mm em homens < 30 anos). O VD infartado depende de pré-carga: nitratos e diuréticos podem causar hipotensão grave; a base do tratamento é reperfusão imediata e volume. Não se espera troponina para reperfundir um IAMCSST.',
      ref: ['ESCACS23', 'UDMI4']
    },
    {
      p: 'iamAnt',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(55, 72)} anos, dor torácica típica há 90 minutos, atendida em hospital sem hemodinâmica. O centro com angioplastia mais próximo fica a cerca de ${RI2(150, 210)} minutos.`,
      q: 'Qual a estratégia de reperfusão?',
      a: [
        'Fibrinólise em até 10 minutos do diagnóstico e transferência para centro com hemodinâmica',
        'Aguardar a transferência para angioplastia primária',
        'Tratamento clínico e cateterismo eletivo',
        'Angioplastia somente após 24 horas'
      ],
      exp: 'Se a angioplastia primária não puder ser feita em até 120 minutos do diagnóstico, a recomendação é fibrinólise (sem contraindicação) em até 10 minutos, seguida de transferência para estratégia farmacoinvasiva (cateterismo em 2–24 h, ou de resgate se a fibrinólise falhar).',
      ref: ['ESCACS23']
    },
    {
      p: 'iamPost',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(50, 68)} anos, dor torácica opressiva há 1 hora, sudorese. O médico do plantão diz que “não há supra” no ECG.`,
      q: 'Qual o próximo passo diagnóstico mais útil?',
      a: [
        'Registrar as derivações posteriores V7–V9',
        'Repetir o ECG em 6 horas',
        'Teste ergométrico',
        'Dosar D-dímero'
      ],
      exp: 'Infra horizontal de ST em V1–V3 com R ampla e T positiva é a imagem em espelho de um IAM posterior. Supra ≥ 0,5 mm em V7–V9 confirma e caracteriza equivalente de IAMCSST, com indicação de reperfusão imediata.',
      ref: ['UDMI4', 'ESCACS23']
    },
    {
      p: 'iamLat',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(48, 66)} anos, tabagista, com dor torácica há 2 horas. O residente aponta “infra de ST em DIII e aVF”.`,
      q: 'Qual a interpretação correta do infra nas inferiores?',
      a: [
        'Imagem em espelho de supra em DI e aVL — IAM lateral alto, com indicação de reperfusão',
        'Isquemia subendocárdica inferior — SCA sem supra',
        'Alteração inespecífica de repolarização',
        'Efeito digitálico'
      ],
      exp: 'Infra em DIII/aVF acompanhado de supra (mesmo discreto) em DI e aVL é recíproco de IAM lateral alto, território de diagonal ou circunflexa. É IAMCSST e exige reperfusão; o espelho costuma ser mais evidente que o próprio supra.',
      ref: ['UDMI4', 'ESCACS23']
    },
    {
      p: 'peric',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(19, 34)} anos, dor torácica que piora ao respirar fundo e melhora ao inclinar o tronco para a frente. Teve resfriado há 2 semanas. Ausculta com atrito pericárdico; troponina normal.`,
      q: 'Qual o tratamento de primeira linha?',
      a: [
        'AINE (ibuprofeno ou AAS) associado a colchicina, com restrição de esforço',
        'Cateterismo de urgência',
        'Fibrinólise',
        'Corticoide em dose alta como primeira escolha'
      ],
      exp: 'Pericardite aguda viral/idiopática: AINE em dose anti-inflamatória com redução gradual, associado a colchicina (reduz recorrência), e restrição de atividade física. Corticoide fica para contraindicação ou falha, pois se associa a mais recorrência. Supra difuso côncavo com infra de PR, sem espelho, afasta IAM.',
      ref: ['ESCPERI25']
    },
    {
      p: 'hiperk',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(56, 76)} anos, DRC estágio 4, em uso de enalapril e espironolactona, com fraqueza muscular. O potássio sérico ainda não ficou pronto.`,
      q: 'Qual a primeira medida?',
      a: [
        'Gluconato de cálcio IV para estabilizar a membrana',
        'Aguardar o potássio sérico antes de tratar',
        'Quelante de potássio oral isoladamente',
        'Bicarbonato de sódio em todos os casos'
      ],
      exp: 'ECG com alterações de hipercalemia é emergência: o cálcio IV estabiliza a membrana em minutos (não reduz o K⁺). Em seguida, insulina + glicose e β2-agonista deslocam o K⁺ para dentro da célula; depois, remover K⁺ (diurético, quelantes, diálise) e suspender IECA/espironolactona. Bicarbonato tem papel principalmente quando há acidose metabólica.',
      ref: ['AHA25']
    },
    {
      p: 'tdp',
      show: 'm',
      ctx: () =>
        `Mulher de ${RI2(52, 72)} anos internada por pneumonia, em uso de azitromicina e ondansetrona; K⁺ 3,1 mEq/L. Teve episódios de síncope. Monitor:`,
      q: 'Paciente com pulso entre as salvas. Qual o tratamento imediato?',
      a: [
        'Sulfato de magnésio 2 g IV, suspender os fármacos e repor potássio',
        'Amiodarona IV',
        'Sotalol oral',
        'Adenosina IV'
      ],
      exp: 'Torsades por QT longo adquirido: magnésio IV (mesmo com Mg normal), retirar os fármacos que prolongam o QT, corrigir K⁺ e, se recorrente e dependente de pausa, aumentar a FC (estimulação ou isoproterenol). Amiodarona e sotalol prolongam o QT e podem piorar.',
      ref: ['TDP10', 'AHA25']
    },
    {
      p: 'wpw',
      show: '12',
      ctx: () => `Homem de ${RI2(17, 28)} anos com crises recorrentes de palpitações. ECG fora da crise:`,
      q: 'Se ele desenvolver FA com QRS largo, rápido e irregular, qual fármaco deve ser evitado?',
      a: ['Verapamil ou diltiazem', 'Procainamida', 'Cardioversão elétrica sincronizada', 'Ibutilida'],
      exp: 'Na FA pré-excitada, bloquear o nó AV (verapamil, diltiazem, betabloqueador, adenosina, digoxina, amiodarona IV) favorece a condução pela via acessória e pode degenerar em FV. Instável: cardioversão; estável: procainamida ou ibutilida. O tratamento definitivo é a ablação da via.',
      ref: ['ESCSVT19']
    },
    {
      p: 'bre',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(62, 78)} anos com dor torácica típica há 40 minutos, sudorese. Não há ECG anterior para comparação.`,
      q: 'Qual a conduta mais adequada?',
      a: [
        'Conduzir como IAMCSST, com estratégia de angioplastia primária',
        'Dar alta se a primeira troponina for negativa',
        'Aguardar um ECG antigo para comparação antes de decidir',
        'Teste ergométrico'
      ],
      exp: 'Pela ESC 2023, BRE (ou BRD, ou ritmo de marcapasso) com sintomas sugestivos de isquemia em curso deve ser manejado como IAMCSST, sem esperar ECG prévio ou troponina. Os critérios de Sgarbossa/Smith-Sgarbossa ajudam a identificar oclusão.',
      ref: ['ESCACS23']
    },
    {
      p: 'brdbdas',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(44, 62)} anos, natural do interior de ${pick(['Goiás', 'Minas Gerais', 'Bahia', 'Piauí'])}, morou na infância em casa de taipa. Queixa palpitações e cansaço aos esforços.`,
      q: 'Qual exame aponta mais diretamente a etiologia provável?',
      a: [
        'Sorologia para Trypanosoma cruzi por dois métodos diferentes',
        'Cintilografia miocárdica de perfusão',
        'TSH e T4 livre',
        'Cateterismo cardíaco'
      ],
      exp: 'BRD associado a BDAS é a alteração mais característica da cardiomiopatia chagásica crônica. Com epidemiologia compatível, o diagnóstico laboratorial se faz com duas sorologias de métodos diferentes; depois, estratificar com eco e Holter.',
      ref: ['CHAGAS23', 'SBC22']
    },
    {
      p: 'sve',
      show: '12',
      ctx: () => `Homem de ${RI2(55, 72)} anos, hipertenso há 20 anos com controle irregular, assintomático.`,
      q: 'Qual exame confirma e quantifica a alteração sugerida pelo ECG?',
      a: [
        'Ecocardiograma (massa e espessura do VE)',
        'Teste ergométrico',
        'Cintilografia miocárdica',
        'Holter de 24 horas'
      ],
      exp: 'Os critérios de voltagem do ECG têm alta especificidade e baixa sensibilidade para hipertrofia. O ecocardiograma mede espessura e massa do VE e avalia função diastólica; o controle pressórico adequado leva à regressão da hipertrofia.',
      ref: ['SBC22', 'AHA09HYP']
    },
    {
      p: 'tep',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(32, 58)} anos no 3º dia de pós-operatório de artroplastia de quadril, com dispneia súbita. SpO₂ ${RI2(86, 90)}%, PA ${RI2(112, 128)}/${RI2(70, 80)} mmHg, sem hipotensão.`,
      q: 'Com alta probabilidade clínica e estabilidade hemodinâmica, qual a conduta?',
      a: [
        'Anticoagulação e angiotomografia de tórax',
        'Trombólise imediata',
        'D-dímero e alta se vier negativo',
        'Cateterismo coronário'
      ],
      exp: 'Com alta probabilidade clínica não se usa D-dímero para excluir TEP: inicia-se anticoagulação (sem contraindicação) e confirma-se com angiotomografia. Trombólise é reservada ao TEP de alto risco (com instabilidade). O S1Q3T3 é sugestivo, mas de baixa sensibilidade — taquicardia sinusal é o achado mais comum.',
      ref: ['ESCPE19']
    },
    {
      p: 'brugada',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(24, 40)} anos com febre de 39 °C por infecção urinária e um episódio de síncope noturna. O pai morreu subitamente aos 45 anos.`,
      q: 'Qual a medida imediata mais importante, além da monitorização?',
      a: [
        'Tratar a febre agressivamente e evitar fármacos que agravam o padrão de Brugada',
        'Amiodarona IV profilática',
        'Betabloqueador',
        'Teste ergométrico máximo'
      ],
      exp: 'A febre desmascara e agrava o padrão de Brugada e aumenta o risco de arritmia: antitérmico agressivo e evitar fármacos de risco (antiarrítmicos classe I, alguns psicotrópicos e anestésicos). Síncope arrítmica + padrão tipo 1 costuma indicar CDI, a ser avaliado pelo especialista.',
      ref: ['ESCVA22']
    },
    {
      p: 'derrame',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(46, 66)} anos com câncer de pulmão, dispneia progressiva há 1 semana. PA ${RI2(84, 92)}/${RI2(62, 70)} mmHg, turgência jugular, abafamento de bulhas e pulso paradoxal.`,
      q: 'Qual a conduta?',
      a: [
        'Ecocardiograma à beira-leito e pericardiocentese se houver tamponamento',
        'Furosemida IV',
        'Nitroglicerina IV',
        'Trombólise'
      ],
      exp: 'Baixa voltagem com alternância elétrica e taquicardia, somadas à tríade de Beck e ao pulso paradoxal, sugerem tamponamento. O eco confirma; a drenagem (pericardiocentese) é o tratamento. Diuréticos e vasodilatadores reduzem a pré-carga e podem precipitar colapso.',
      ref: ['ESCPERI25']
    },
    /* ---------- casos adicionados na v0.6 ---------- */
    {
      p: 'wellens',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(48, 66)} anos, tabagista, teve dor torácica em aperto ontem à noite, que durou cerca de 20 minutos e passou sozinha. Agora está sem dor; a troponina veio no limite superior da normalidade.`,
      q: 'Qual a conduta mais adequada?',
      a: [
        'Internar como SCA de alto risco e indicar cateterismo precoce',
        'Teste ergométrico ambulatorial para pesquisar isquemia',
        'Alta com orientação de retornar se a dor voltar',
        'Repetir a troponina em 7 dias'
      ],
      exp: 'T bifásica ou profundamente invertida em V2–V3 no período sem dor, sem Q e com progressão de R preservada, é o padrão de Wellens: estenose crítica proximal da descendente anterior. O risco de IAM anterior extenso é alto, mesmo com troponina normal. Teste de esforço é contraindicado porque pode precipitar a oclusão.',
      ref: ['WELLENS82', 'ESCACS23']
    },
    {
      p: 'dewinter',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(45, 65)} anos, dor torácica intensa há 40 minutos, com sudorese e náuseas. O plantonista diz que o ECG “não tem supra”.`,
      q: 'Qual a interpretação e a conduta?',
      a: [
        'Equivalente de IAMCSST (oclusão da descendente anterior): angioplastia primária imediata',
        'SCA sem supra: estratificar com troponina seriada',
        'Hipercalemia: gluconato de cálcio IV',
        'Repolarização precoce: alta com analgesia'
      ],
      exp: 'Infra ascendente do ponto J em V1–V6 com T altas e simétricas, e supra discreto em aVR, é o padrão de de Winter: oclusão aguda da descendente anterior proximal que não evolui com o supra clássico. Deve ser tratado como IAMCSST, com reperfusão imediata.',
      ref: ['DEWINTER08', 'ESCACS23']
    },
    {
      p: 'faWpw',
      show: 'm',
      ctx: () =>
        `Homem de ${RI2(18, 30)} anos com palpitações intensas há 1 hora. PA ${RI2(102, 114)}/${RI2(62, 72)} mmHg, lúcido, sem dor torácica.`,
      q: 'Paciente estável. Qual a opção adequada?',
      a: [
        'Procainamida ou ibutilida IV (ou cardioversão elétrica sincronizada)',
        'Verapamil IV para controlar a frequência',
        'Adenosina IV em bolus',
        'Digoxina IV'
      ],
      exp: 'Taquicardia irregular, muito rápida e com QRS largos de morfologia variável é FA pré-excitada. Bloqueadores do nó AV (verapamil, diltiazem, betabloqueador, adenosina, digoxina) e amiodarona IV favorecem a condução pela via acessória e podem levar a FV. Com estabilidade, usa-se procainamida ou ibutilida, ou cardioversão elétrica; depois, ablação da via.',
      ref: ['ESCSVT19']
    },
    {
      p: 'hipot',
      show: 'm',
      ctx: () =>
        `Homem de ${RI2(50, 75)} anos em situação de rua, encontrado sonolento numa madrugada fria. A temperatura central é de ${RI2(28, 31)} °C; tem pulso e respira espontaneamente.`,
      q: 'Qual o cuidado mais importante durante o atendimento?',
      a: [
        'Manipular com delicadeza, monitorizar e reaquecer: o miocárdio frio tem limiar baixo para FV',
        'Atropina IV para corrigir a bradicardia antes de reaquecer',
        'Marcapasso transcutâneo imediato',
        'Massagear vigorosamente as extremidades para aquecer'
      ],
      exp: 'Bradicardia com onda J de Osborn e QT longo, num paciente frio, é hipotermia. A bradicardia é fisiológica para a temperatura e costuma melhorar com o reaquecimento; atropina e marcapasso raramente ajudam. O coração frio é irritável: movimentos bruscos podem precipitar FV. Reaquecimento ativo conforme a gravidade.',
      ref: ['ERC25SC']
    },
    {
      p: 'mpFalha',
      show: 'm',
      ctx: () =>
        `Mulher de ${RI2(68, 84)} anos, marcapasso implantado há ${RI2(5, 14)} dias por BAV total, volta ao pronto-socorro com tonturas.`,
      q: 'Qual o próximo passo mais útil?',
      a: [
        'Radiografia de tórax e interrogação do marcapasso (suspeita de deslocamento do eletrodo)',
        'Atropina e alta para casa',
        'Trocar o gerador imediatamente, sem investigar',
        'Iniciar amiodarona'
      ],
      exp: 'Disfunção nas primeiras semanas após o implante sugere deslocamento do eletrodo. A radiografia mostra a posição do cabo e a interrogação do dispositivo mede limiar, sensibilidade e bateria. Se a paciente for dependente e estiver sem captura, usar marcapasso transcutâneo como ponte.',
      ref: ['ESCPACE21']
    },
    {
      p: 'troca',
      show: '12',
      ctx: () =>
        `ECG de rotina de uma mulher de ${RI2(30, 60)} anos, assintomática e sem cardiopatia conhecida. O laudo automático sugere “desvio do eixo para a direita; possível infarto lateral”.`,
      q: 'Qual o próximo passo?',
      a: [
        'Conferir a posição dos eletrodos e repetir o ECG',
        'Solicitar cateterismo',
        'Prescrever AAS e encaminhar à emergência',
        'Ecocardiograma de urgência'
      ],
      exp: 'P, QRS e T negativos em DI com aVR positiva e precordiais normais é a assinatura da troca dos eletrodos dos braços. Antes de qualquer conclusão, repete-se o ECG com os eletrodos na posição correta.',
      ref: ['LEADREV07']
    },
    {
      p: 'avr',
      show: '12',
      ctx: () =>
        `Homem de ${RI2(58, 76)} anos, dor torácica em aperto há 2 horas. PA ${RI2(84, 92)}/${RI2(50, 58)} mmHg, estertores em bases pulmonares.`,
      q: 'Qual a conduta?',
      a: [
        'Estratégia invasiva imediata (cateterismo em menos de 2 horas)',
        'Cateterismo eletivo em 72 horas',
        'Teste ergométrico após estabilização',
        'Fibrinólise como primeira escolha'
      ],
      exp: 'Infra de ST difuso com supra em aVR sugere lesão de tronco ou multiarterial. Com hipotensão e congestão, é SCA sem supra de muito alto risco: estratégia invasiva imediata (< 2 h). Fibrinólise não tem indicação na SCA sem supra.',
      ref: ['ESCACS23', 'YAMAJI01']
    },
    {
      p: 'sgarb',
      show: '12',
      ctx: () =>
        `Mulher de ${RI2(60, 80)} anos, com BRE já registrado num ECG de 2 anos atrás, chega com dor torácica típica há 1 hora e sudorese.`,
      q: 'Qual a conduta?',
      a: [
        'Angioplastia primária: BRE com isquemia em curso e critério de Sgarbossa positivo',
        'Aguardar a troponina, já que o BRE é antigo',
        'Alta, porque o BRE é conhecido',
        'Teste ergométrico'
      ],
      exp: 'ST concordante com o QRS (ou infra em V1–V3) num paciente com BRE é critério de Sgarbossa e indica oclusão coronária aguda. Pela ESC 2023, BRE com sintomas isquêmicos em curso é manejado como IAMCSST, seja o BRE novo ou antigo.',
      ref: ['SGARB96', 'SMITH12', 'ESCACS23']
    }
  ];

  /* ======== vinhetas extras (alt) e terceira etapa (s3) dos casos ========
     Cada caso sorteia uma vinheta entre ctx e alt, para o texto não entregar o diagnóstico.
     As vinhetas extras foram escritas para que a pergunta e as alternativas continuem valendo. */
  const ALT = {
    fa: () =>
      `Homem de ${RI2(68, 80)} anos com insuficiência cardíaca e hipertensão nota o coração “disparado” há 4 dias. PA ${RI2(118, 136)}/${RI2(70, 84)} mmHg, sem dor torácica, sem sinais de baixo débito.`,
    flu: () =>
      `Mulher de ${RI2(62, 78)} anos, hipertensa, com cansaço e palpitações regulares há 1 semana. FC em torno de 150 bpm, PA ${RI2(116, 132)}/${RI2(70, 80)} mmHg, sem sinais de baixo débito.`,
    tsv: () =>
      `Homem de ${RI2(18, 30)} anos, estudante, com palpitações de início súbito há 30 minutos, depois de muito café e uma noite sem dormir. PA ${RI2(110, 124)}/${RI2(66, 78)} mmHg, sem dor torácica.`,
    tvm: () =>
      `Mulher de ${RI2(58, 74)} anos com cardiomiopatia chagásica chega com palpitações e pré-síncope. PA ${RI2(68, 78)}/${RI2(40, 48)} mmHg, pálida, sudoreica, pulso fino.`,
    fv: () =>
      `Durante um teste ergométrico, homem de ${RI2(48, 66)} anos perde a consciência. Não tem pulso nem respiração normal. O monitor mostra o ritmo abaixo.`,
    asy: () =>
      `Homem de ${RI2(60, 80)} anos em hemodiálise é encontrado sem pulso no banheiro. A equipe inicia RCP e conecta o monitor.`,
    bav3: () =>
      `Mulher de ${RI2(72, 88)} anos trazida por dispneia e confusão mental. PA ${RI2(74, 86)}/${RI2(40, 50)} mmHg, FC em torno de 35 bpm, extremidades frias.`,
    mob2: () =>
      `Homem de ${RI2(62, 78)} anos, assintomático, faz ECG pré-operatório de herniorrafia. Não usa fármacos que deprimem a condução; eletrólitos normais.`,
    bra: () =>
      `Mulher de ${RI2(70, 86)} anos, em uso de atenolol e verapamil, desmaiou em casa. PA ${RI2(80, 88)}/${RI2(46, 54)} mmHg, sonolenta.`,
    iamInf: () =>
      `Mulher de ${RI2(55, 75)} anos, diabética, com dor epigástrica e náuseas há ${RI2(1, 3)} horas. PA ${RI2(82, 92)}/${RI2(48, 56)} mmHg, jugular túrgida, pulmões limpos.`,
    iamAnt: () =>
      `Homem de ${RI2(50, 70)} anos com dor torácica típica há 1 hora, atendido numa cidade do interior. O hospital com hemodinâmica mais próximo fica a cerca de ${RI2(160, 220)} minutos.`,
    iamPost: () =>
      `Mulher de ${RI2(52, 72)} anos com dor torácica e sudorese há 50 minutos. O plantonista diz que o ECG “só tem infra em V1–V3”.`,
    iamLat: () =>
      `Mulher de ${RI2(50, 70)} anos com dor torácica há 3 horas. O laudo automático do eletrocardiógrafo diz “infra inferior inespecífico”.`,
    peric: () =>
      `Mulher de ${RI2(20, 35)} anos com dor torácica há 3 dias, que piora ao deitar e ao respirar fundo e melhora sentada, inclinada para a frente. Teve quadro gripal há 10 dias; troponina normal.`,
    hiperk: () =>
      `Mulher de ${RI2(58, 78)} anos, diabética com DRC, em uso de losartana e espironolactona, com fraqueza e parestesias. O potássio ainda não ficou pronto.`,
    tdp: () =>
      `Homem de ${RI2(50, 75)} anos na UTI, em uso de haloperidol e levofloxacino, com magnésio baixo. Teve episódios de síncope. Monitor:`,
    wpw: () =>
      `Mulher de ${RI2(16, 26)} anos com crises de taquicardia desde a adolescência. ECG de repouso:`,
    bre: () =>
      `Mulher de ${RI2(60, 80)} anos, diabética, com desconforto torácico, dispneia e sudorese há 1 hora. Não há ECG anterior.`,
    brdbdas: () =>
      `Homem de ${RI2(46, 64)} anos, trabalhador rural do norte de ${pick(['Minas Gerais', 'Goiás', 'Bahia'])}, com tontura aos esforços. Conta que o avô tinha “coração grande”.`,
    sve: () =>
      `Mulher de ${RI2(58, 76)} anos, hipertensa mal controlada, assintomática, em consulta de rotina.`,
    tep: () =>
      `Homem de ${RI2(40, 70)} anos, 10 dias após fratura de fêmur, com dispneia súbita e dor pleurítica. SpO₂ ${RI2(86, 90)}%, PA ${RI2(114, 130)}/${RI2(70, 80)} mmHg.`,
    brugada: () =>
      `Homem de ${RI2(22, 40)} anos com gripe e febre de 39 °C teve síncope durante o sono. O irmão morreu dormindo aos 38 anos.`,
    derrame: () =>
      `Homem de ${RI2(45, 70)} anos com DRC em diálise, faltando às sessões há 2 semanas, com dispneia. PA ${RI2(82, 90)}/${RI2(60, 68)} mmHg, turgência jugular e bulhas abafadas.`
  };
  const S3 = {
    fa: {
      q: 'Que exame deve ser pedido para avaliar cardiopatia estrutural de base?',
      a: [
        'Ecocardiograma transtorácico',
        'Cateterismo cardíaco',
        'Teste ergométrico',
        'Tomografia de crânio'
      ],
      exp: 'O ecocardiograma transtorácico é recomendado para todo paciente com FA: avalia valvopatia, função ventricular e tamanho do átrio, que orientam o tratamento. Completam a avaliação inicial TSH, função renal, eletrólitos e hemograma.',
      ref: ['ESCAF24', 'SBCAF25']
    },
    iamInf: {
      q: 'Há hemodinâmica disponível em 60 minutos. Qual a estratégia de reperfusão?',
      a: [
        'Angioplastia primária',
        'Fibrinólise',
        'Cateterismo eletivo em 72 horas',
        'Tratamento clínico isolado'
      ],
      exp: 'Quando a angioplastia primária pode ser feita em até 120 minutos do diagnóstico, ela é a estratégia preferida, inclusive no infarto de VD.',
      ref: ['ESCACS23']
    },
    tep: {
      q: 'A angiotomografia confirma TEP. PA estável, mas VD dilatado e troponina elevada. Como classificar e conduzir?',
      a: [
        'Risco intermediário-alto: anticoagulação e monitorização, com trombólise de resgate se houver deterioração',
        'Alto risco: trombólise imediata',
        'Baixo risco: alta precoce com anticoagulante oral',
        'Filtro de veia cava como primeira opção'
      ],
      exp: 'Sem hipotensão, mas com disfunção de VD na imagem e troponina elevada, o TEP é de risco intermediário-alto. A conduta é anticoagular e monitorizar; a trombólise sistêmica fica como resgate se houver descompensação hemodinâmica.',
      ref: ['ESCPE19']
    },
    hiperk: {
      q: 'Depois do cálcio, que medida desloca o K⁺ para dentro das células mais rapidamente?',
      a: [
        'Insulina regular com glicose IV',
        'Furosemida oral',
        'Quelante oral de potássio',
        'Dieta pobre em potássio'
      ],
      exp: 'Insulina (com glicose para evitar hipoglicemia) e β2-agonista inalatório deslocam o potássio para o meio intracelular em minutos. Diuréticos, quelantes e diálise removem o potássio do corpo, mas agem mais devagar.',
      ref: ['AHA25']
    },
    brdbdas: {
      q: 'Sorologia positiva. Que exames estratificam o risco de morte na cardiomiopatia chagásica?',
      a: [
        'Ecocardiograma e Holter de 24 horas, compondo o escore de Rassi',
        'Cintilografia miocárdica de perfusão',
        'Teste de inclinação (tilt test)',
        'Biópsia endomiocárdica'
      ],
      exp: 'O escore de Rassi usa classe funcional, cardiomegalia na radiografia, alteração segmentar ou global no ecocardiograma, baixa voltagem no ECG, TV não sustentada no Holter e sexo masculino. Ecocardiograma e Holter são, portanto, os exames-chave da estratificação.',
      ref: ['CHAGAS23']
    },
    wpw: {
      q: 'Com crises recorrentes e sintomáticas, qual o tratamento definitivo recomendado?',
      a: [
        'Ablação por cateter da via acessória',
        'Amiodarona contínua',
        'Digoxina',
        'Implante de marcapasso'
      ],
      exp: 'Na pré-excitação sintomática, a ablação por cateter da via acessória é o tratamento de escolha: alta taxa de cura e baixo risco.',
      ref: ['ESCSVT19']
    },
    bav3: {
      q: 'Paciente estabilizado, sem causa reversível. Qual a conduta definitiva?',
      a: [
        'Marcapasso definitivo',
        'Alta com Holter ambulatorial',
        'Atropina oral contínua',
        'Teofilina contínua'
      ],
      exp: 'BAV total adquirido sem causa reversível tem indicação de marcapasso definitivo, com ou sem sintomas.',
      ref: ['BRADI18', 'ESCPACE21']
    },
    bre: {
      q: 'Depois da reperfusão, que exame avalia a cardiopatia de base associada ao BRE?',
      a: ['Ecocardiograma', 'Teste ergométrico', 'Holter de 24 horas', 'Tomografia de crânio'],
      exp: 'O BRE quase sempre se associa a doença estrutural. O ecocardiograma avalia a função ventricular e a dissincronia e ajuda a definir terapias como a ressincronização.',
      ref: ['AHA09BBB', 'ESCPACE21']
    }
  };
  window.ECG_CASES.forEach(c => {
    if (ALT[c.p]) c.alt = [ALT[c.p]];
    if (S3[c.p]) c.s3 = S3[c.p];
  });
  /* ======== derivações-chave de cada padrão (destacadas no traçado depois da resposta) ======== */
  window.ECG_HL = {
    sinus: ['II'],
    bra: ['II'],
    tac: ['II'],
    arr: ['II'],
    fa: ['V1', 'II'],
    flu: ['II', 'III', 'aVF', 'V1'],
    tsv: ['II', 'V1'],
    esa: ['II', 'V1'],
    esv: ['II', 'V1'],
    tvm: ['V1', 'V6', 'I', 'aVF'],
    tdp: ['II'],
    riva: ['II'],
    bav1: ['II'],
    mob1: ['II'],
    mob2: ['II', 'V1'],
    bav3: ['II'],
    junc: ['II', 'III', 'aVF'],
    mp: ['II', 'V1'],
    brd: ['V1', 'V2', 'I', 'V6'],
    bre: ['V1', 'I', 'aVL', 'V6'],
    bdas: ['I', 'aVL', 'II', 'III', 'aVF'],
    bdpi: ['I', 'aVL', 'II', 'III', 'aVF'],
    brdbdas: ['V1', 'II', 'III', 'aVF', 'aVL'],
    wpw: ['II', 'V1', 'V4'],
    sve: ['V1', 'V5', 'V6', 'aVL', 'V3'],
    svd: ['V1', 'V2', 'V5', 'V6'],
    sae: ['II', 'V1'],
    sad: ['II', 'III', 'aVF', 'V1'],
    iamInf: ['II', 'III', 'aVF', 'I', 'aVL'],
    iamAnt: ['V1', 'V2', 'V3', 'V4'],
    iamLat: ['I', 'aVL', 'III', 'aVF'],
    iamAntLat: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'I', 'aVL'],
    iamPost: ['V1', 'V2', 'V3'],
    infra: ['II', 'V4', 'V5', 'V6', 'aVR'],
    hiperk: ['V2', 'V3', 'V4'],
    hipok: ['V2', 'V3'],
    qtl: ['II', 'V3'],
    peric: ['II', 'aVF', 'V4', 'V5', 'V6', 'aVR'],
    brugada: ['V1', 'V2'],
    tep: ['I', 'III', 'V1', 'V2', 'V3'],
    derrame: ['II', 'V3', 'V4'],
    bav21: ['II', 'V1'],
    bsa: ['II'],
    tam: ['II', 'V1'],
    faWpw: ['II', 'V1'],
    wellens: ['V2', 'V3'],
    dewinter: ['V2', 'V3', 'V4', 'aVR'],
    avr: ['aVR', 'V1', 'I', 'II', 'V5', 'V6'],
    iamVd: ['II', 'III', 'aVF', 'V1'],
    sgarb: ['I', 'aVL', 'V5', 'V6', 'V1', 'V2', 'V3'],
    repol: ['V4', 'V5', 'V6', 'II'],
    hipot: ['II', 'V4', 'V5'],
    digital: ['V5', 'V6', 'II'],
    hiperca: ['II'],
    hipoca: ['II'],
    mpFalha: ['II'],
    troca: ['I', 'aVR', 'II', 'III'],
    dextro: ['I', 'aVR', 'V5', 'V6']
  };

  /* ======== gabarito do laudo sistemático ========
     Padrão: ritmo sinusal, sem distúrbio de condução, sem sobrecargas, ST-T normal.
     Aqui só o que muda. Um array aceita mais de uma resposta. FC, eixo, PR, QRS e QTc vêm do próprio traçado. */
  window.ECG_LAU = {
    fa: { rit: 'fa' },
    flu: { rit: 'flutter' },
    junc: { rit: 'juncional' },
    mp: { rit: 'marcapasso', stt: 'sec' },
    bav1: { cond: 'bav1' },
    bav21: { cond: 'bav2' },
    brd: { cond: 'brd', stt: ['sec', 'normal'] },
    bre: { cond: 'bre', stt: 'sec' },
    bdas: { cond: 'bdas' },
    bdpi: { cond: 'bdpi' },
    brdbdas: { cond: 'brdbdas', stt: ['sec', 'normal'] },
    wpw: { cond: 'wpw', stt: ['sec', 'normal'] },
    svd: { sob: ['svd', 'sad'], stt: ['sec', 'tneg'] },
    sae: { sob: ['sae'] },
    sad: { sob: ['sad'] },
    iamInf: { stt: 'supra' },
    iamAnt: { stt: 'supra' },
    iamLat: { stt: 'supra' },
    iamAntLat: { stt: 'supra' },
    iamPost: { stt: 'infra' },
    iamVd: { stt: 'supra' },
    infra: { stt: 'infra' },
    avr: { stt: 'infra' },
    wellens: { stt: 'tneg' },
    dewinter: { stt: ['infra', 'tapic'] },
    sgarb: { cond: 'bre', stt: ['supra', 'infra'] },
    hiperk: { stt: 'tapic' },
    hipok: { stt: 'tu' },
    peric: { stt: 'supra' },
    brugada: { stt: 'supra' },
    tep: { stt: 'tneg' },
    repol: { stt: 'supra' },
    hipot: { stt: 'outro' },
    digital: { stt: 'infra' }
  };
  /* padrões fora do laudo: ritmos sem QRS medível ou em que o laudo depende de detalhes que o formulário não cobre */
  window.ECG_LAU_SKIP = [
    'supra',
    'tvm',
    'tdp',
    'fv',
    'asy',
    'riva',
    'tsv',
    'bav3',
    'mob1',
    'mob2',
    'mpFalha',
    'faWpw',
    'tam',
    'bsa',
    'esv',
    'esa',
    'arr'
  ];

  function RI2(a, b) {
    return Math.floor(a + rnd() * (b - a + 1));
  }
}
