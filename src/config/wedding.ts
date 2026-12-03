/**
 * TODO conteúdo do site vive aqui. Troque os valores marcados com [PREENCHER].
 * Fotos: coloque em /public/img e aponte o caminho (ex.: "/img/capa.jpg").
 */
export const wedding = {
  noivo: "Lucas",
  noiva: "[Nome da noiva]",
  // Data/hora da cerimônia no fuso de Brasília. [PREENCHER]
  dataISO: "2027-09-18T16:00:00-03:00",
  rsvpAte: "2027-08-15", // prazo de confirmação [PREENCHER]
  hashtag: "#LucasE[Noiva]",

  fotos: {
    capa: "/img/capa.jpg",
    historia: ["/img/historia-1.jpg", "/img/historia-2.jpg", "/img/historia-3.jpg"],
    local: "/img/local.jpg",
    final: "/img/final.jpg",
  },

  convite:
    "Com muita alegria, convidamos você para celebrar conosco o início da nossa vida juntos. Sua presença tornará esse dia ainda mais especial.",

  historia: [
    { ano: "[Ano]", titulo: "Onde tudo começou", texto: "[Conte como vocês se conheceram.]" },
    { ano: "[Ano]", titulo: "O primeiro encontro", texto: "[Um momento marcante do namoro.]" },
    { ano: "[Ano]", titulo: "O pedido", texto: "[Como foi o pedido de casamento.]" },
  ],

  cerimonia: {
    titulo: "Cerimônia religiosa",
    local: "[Nome da igreja]",
    endereco: "[Rua, número — bairro, cidade/UF]",
    horario: "16:00",
    mapsUrl: "https://maps.google.com/?q=[endereco]",
    wazeUrl: "https://waze.com/ul?q=[endereco]",
  },
  recepcao: {
    titulo: "Recepção",
    local: "[Nome do espaço]",
    endereco: "[Rua, número — bairro, cidade/UF]",
    horario: "18:00",
    mapsUrl: "https://maps.google.com/?q=[endereco]",
    wazeUrl: "https://waze.com/ul?q=[endereco]",
  },

  programacao: [
    { hora: "15:30", titulo: "Chegada dos convidados", texto: "Recepção na igreja." },
    { hora: "16:00", titulo: "Cerimônia", texto: "O momento do nosso “sim”." },
    { hora: "18:00", titulo: "Recepção", texto: "Jantar, brindes e muita alegria." },
    { hora: "20:00", titulo: "Pista aberta", texto: "Hora de dançar com a gente." },
    { hora: "02:00", titulo: "Encerramento", texto: "Até a próxima celebração!" },
  ],

  dressCode: {
    titulo: "Traje social",
    texto:
      "Ficaremos felizes se você acompanhar a paleta do nosso dia. Pedimos, com carinho, que o branco e tons próximos fiquem reservados para a noiva.",
    cores: ["#1F3A2E", "#4E6B57", "#C9B79C", "#E9E1D3", "#8A6A4F"],
  },

  informacoes: {
    hospedagem: [
      { nome: "[Hotel 1]", detalhe: "[Distância / código de desconto]", url: "#" },
    ],
    transporte: "[Haverá transfer? Estacionamento no local? Descreva aqui.]",
    faq: [
      { p: "Posso levar acompanhante?", r: "O convite é nominal. Na confirmação, informe apenas as pessoas citadas no seu convite." },
      { p: "Crianças são bem-vindas?", r: "[Defina a regra para crianças.]" },
      { p: "Até quando devo confirmar?", r: "Pedimos que confirme até a data indicada na página de confirmação." },
    ],
    contato: { nome: "[Cerimonialista]", whatsapp: "5584999999999" }, // só dígitos, com DDI
  },

  pix: {
    // Chave Pix de quem recebe (CPF, e-mail, telefone +55..., ou chave aleatória). [PREENCHER]
    chave: "[sua-chave-pix]",
    // Nome do titular exatamente como no banco, sem acento, até 25 caracteres
    nomeRecebedor: "LUCAS RODRIGUES",
    cidade: "NATAL", // sem acento, até 15 caracteres
  },
};

export type Wedding = typeof wedding;
