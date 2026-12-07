// =============================================================
//  DADOS DO SITE — é só este ficheiro que tens de editar.
//
//  Para acrescentar uma entrevista: copia a última linha da lista,
//  cola-a por baixo e muda a data (AAAA-MM-DD), o canal e o programa.
//  Atenção às aspas e à vírgula no fim de cada linha.
//
//  Canais reconhecidos no pódio: Now, CNN Portugal (ou "CNN Portugal / TVI"),
//  CMTV, SIC (ou "SIC Notícias"), RTP 1, TVI.
//
//  O total, o pódio, o contador e a lista dos últimos 30 dias na queixa
//  são calculados automaticamente a partir desta lista.
// =============================================================
window.DADOS = {
  // hora a que o contador assume que foi a última entrevista
  horaUltima: "21:00",

  entrevistas: [
    { data: "2026-01-12", canal: "SIC", programa: "Entrevista" },
    { data: "2026-01-20", canal: "CMTV", programa: "Grande Entrevista" },
    { data: "2026-01-21", canal: "RTP 1", programa: "Grande Entrevista" },
    { data: "2026-01-22", canal: "TVI", programa: "TVI Jornal" },
    { data: "2026-01-25", canal: "Now", programa: "Entrevista" },
    { data: "2026-01-30", canal: "CNN Portugal / TVI", programa: "Entrevista exclusiva" },
    { data: "2026-02-03", canal: "TVI", programa: "\"Dois às 10\", com Cristina Ferreira" },
    { data: "2026-02-04", canal: "SIC", programa: "Entrevista" },
    { data: "2026-02-26", canal: "SIC Notícias", programa: "Entrevista" },
    { data: "2026-03-05", canal: "Now", programa: "Entrevista" },
    { data: "2026-03-06", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-03-10", canal: "Now", programa: "Entrevista" },
    { data: "2026-04-08", canal: "Now", programa: "Entrevista" },
    { data: "2026-04-12", canal: "CNN Portugal", programa: "Ventura vs. Pacheco Pereira" },
    { data: "2026-05-06", canal: "Now", programa: "Entrevista" },
    { data: "2026-05-12", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-05-13", canal: "CMTV", programa: "Participação no programa \"Olá, bom dia!\" para falar de vida, de fé e um pouco do seu percurso de vida." },
    { data: "2026-05-25", canal: "Now", programa: "Entrevista" },
    { data: "2026-06-02", canal: "CNN Portugal / TVI", programa: "CNN 20 Horas / Jornal Nacional TVI" },
    { data: "2026-06-16", canal: "SIC Notícias", programa: "Entrevista" },
    { data: "2026-06-22", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-06-24", canal: "RTP 1", programa: "Grande Entrevista" },
    { data: "2026-07-15", canal: "CMTV", programa: "Grande Jornal" },
    { data: "2026-07-16", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-07-22", canal: "SIC Notícias", programa: "Importa-se de Repetir?" },
    { data: "2026-07-27", canal: "CMTV", programa: "Grande Jornal (segunda entrevista)" },
    { data: "2026-07-29", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-07-31", canal: "Now", programa: "Grande Entrevista" },
    { data: "2026-08-04", canal: "Now", programa: "Entrevista" },
    { data: "2026-08-18", canal: "SIC Notícias", programa: "Grande Edição" },
    { data: "2026-09-01", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-09-07", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-09-10", canal: "Now", programa: "Entrevista" },
    { data: "2026-09-22", canal: "CNN Portugal", programa: "CNN Prime Time" },
    { data: "2026-09-25", canal: "Now", programa: "Entrevista" },
    { data: "2026-09-28", canal: "RTP 1", programa: "Entrevista" },
    { data: "2026-10-06", canal: "Now", programa: "Entrevista" },
    { data: "2026-10-09", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-10-12", canal: "RTP 1", programa: "Entrevista" },
    { data: "2026-10-13", canal: "CNN Portugal", programa: "Entrevista" },
    { data: "2026-10-20", canal: "SIC Notícias", programa: "Grande Entrevista" },
    { data: "2026-10-26", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-10-29", canal: "CNN Portugal", programa: "Redação em Direto" },
    { data: "2026-11-03", canal: "Now", programa: "Entrevista" },
    { data: "2026-11-14", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-11-16", canal: "Now", programa: "Entrevista - OE 2027" },
    { data: "2026-11-23", canal: "CNN Portugal / TVI", programa: "Entrevista" },
    { data: "2026-11-24", canal: "SIC", programa: "Entrevista" },
    { data: "2026-12-01", canal: "CMTV", programa: "Entrevista" },
    { data: "2026-12-03", canal: "CNN Portugal", programa: "Entrevista" },
  ]
};
