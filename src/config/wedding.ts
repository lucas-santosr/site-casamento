/**
 * TODO conteúdo do site vive aqui. Itens marcados com [PREENCHER] ainda faltam.
 * Fotos em /public/img. As atuais foram recortadas dos prints do protótipo
 * (provisórias): troque pelos arquivos originais mantendo os mesmos nomes.
 */
export const wedding = {
  noivo: "Lucas",
  noiva: "Iara",
  dataISO: "2027-05-29T20:00:00-03:00",
  rsvpAte: "2027-04-29", // prazo de confirmação [PREENCHER — data sugerida]

  convite:
    "Com o coração cheio de alegria, convidamos você para celebrar conosco o início da nossa história como marido e mulher.",

  historiaIntro: "De uma conversa na internet a um altar em Fortaleza: cada capítulo nos trouxe até aqui.",
  historia: [
    { titulo: "Nos conhecemos no Twitter", texto: "Uma conversa despretensiosa na timeline virou mensagem, virou madrugada inteira de papo — e virou a gente." },
    { titulo: "Nossa viagem para a Argentina", texto: "A primeira grande aventura juntos: frio, vinho e a certeza de que queríamos dividir todos os próximos destinos." },
    { titulo: "O pedido", texto: "Entre lágrimas e risadas, o sim que deu início à contagem regressiva." },
    { titulo: "29 . 05 . 2027", texto: "O dia em que dizemos sim para sempre, cercados por quem amamos." },
  ],
  // Polaroids: legenda opcional (em caligrafia) abaixo de cada foto. Deixe "" para não mostrar.
  galeria: [
    { src: "/img/galeria-1.jpg", legenda: "" },
    { src: "/img/galeria-2.jpg", legenda: "" },
    { src: "/img/galeria-3.jpg", legenda: "" },
    { src: "/img/galeria-4.jpg", legenda: "" },
    { src: "/img/galeria-5.jpg", legenda: "" },
  ],
  fotoFinal: "/img/galeria-5.jpg",

  cerimonia: {
    local: "Paróquia Nossa Senhora da Glória",
    endereco: ["Av. Oliveira Paiva, 905 — Cidade dos Funcionários", "Fortaleza — CE, 60822-130"],
    quando: "29 de maio de 2027 · 20h00",
    nota: "Pedimos que cheguem com 30 minutos de antecedência.",
    desenho: "/img/igreja.webp",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Par%C3%B3quia+Nossa+Senhora+da+Gl%C3%B3ria+Av.+Oliveira+Paiva+905+Fortaleza",
    wazeUrl: "https://waze.com/ul?q=Av.%20Oliveira%20Paiva%2C%20905%2C%20Fortaleza&navigate=yes",
  },
  recepcao: {
    local: "Royal Gourmet",
    endereco: ["Rua Salvador Correia de Sá, 820 — Sapiranga-Coité", "Fortaleza — CE, 60833-183"],
    nota: "Logo após a cerimônia. Venha comemorar com a gente até o último brinde.",
    foto: "/img/recepcao.jpg",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Royal+Gourmet+Rua+Salvador+Correia+de+S%C3%A1+820+Fortaleza",
    wazeUrl: "https://waze.com/ul?q=Rua%20Salvador%20Correia%20de%20S%C3%A1%2C%20820%2C%20Fortaleza&navigate=yes",
  },

  dressCode: {
    titulo: "Passeio Completo",
    textos: [
      "O branco é exclusivo da noiva. Evite também cores muito claras, como amarelo manteiga e bege, decotes muito profundos e brilho excessivo — as atenções são para os noivos.",
      "Fora isso, explore as cores livremente: tons profundos, terrosos e joias combinam lindamente com a noite.",
    ],
    cores: ["#362418", "#724A3C", "#5D7A62", "#294778", "#651F24"],
  },

  // Usado como alternativa do RSVP se o banco não estiver configurado. Só dígitos, com DDI. [PREENCHER]
  whatsappContato: "5585999999999",

  pix: {
    chave: "[sua-chave-pix]", // [PREENCHER] CPF, e-mail, celular (+55...) ou chave aleatória
    nomeRecebedor: "LUCAS RODRIGUES", // como no banco, sem acento, até 25 caracteres
    cidade: "FORTALEZA", // sem acento, até 15 caracteres
  },
};
