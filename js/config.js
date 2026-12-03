/* ECG Lab — configuração para quem vai testar a plataforma.
   Preencha um dos campos abaixo para que o botão "Reportar problema" envie o relato direto para você.
   Sem nada preenchido, o botão só copia o relato (com o código do traçado) para a área de transferência. */
window.ECG_CONFIG = {
  /* mostra o botão "Reportar problema" no comentário das questões */
  showReport: false,
  /* e-mail que recebe os relatos, ex.: 'seuemail@gmail.com' */
  feedbackEmail: '',
  /* opcional: link de um formulário (ex.: Google Forms com respostas pré-preenchidas).
     Use {codigo} e {texto} no link; eles são trocados pelo código do traçado e pelo relato. */
  feedbackForm: ''
};
