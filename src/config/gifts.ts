/**
 * Lista de presentes em formato de "cotas": o convidado presenteia com o valor,
 * vocês recebem o dinheiro e compram o que quiserem. Edite à vontade.
 */
export type Gift = {
  id: string;
  nome: string;
  descricao: string;
  valor: number; // em reais
  categoria: "Lua de mel" | "Casa" | "Experiências" | "Divertidos";
  imagem?: string; // ex.: "/img/presentes/jantar.jpg"
};

export const gifts: Gift[] = [
  { id: "jantar-lua-de-mel", nome: "Jantar romântico na lua de mel", descricao: "Um brinde a nós dois.", valor: 350, categoria: "Lua de mel" },
  { id: "passeio-barco", nome: "Passeio de barco", descricao: "Pôr do sol inesquecível.", valor: 500, categoria: "Lua de mel" },
  { id: "diaria-hotel", nome: "Uma diária no hotel", descricao: "Mais um dia de descanso.", valor: 800, categoria: "Lua de mel" },
  { id: "upgrade-voo", nome: "Upgrade no voo", descricao: "Conforto nas alturas.", valor: 1200, categoria: "Lua de mel" },
  { id: "jogo-panelas", nome: "Jogo de panelas", descricao: "Para os jantares de domingo.", valor: 600, categoria: "Casa" },
  { id: "cafeteira", nome: "Cafeteira", descricao: "Combustível do casal.", valor: 450, categoria: "Casa" },
  { id: "jogo-cama", nome: "Jogo de cama", descricao: "Noites tranquilas.", valor: 380, categoria: "Casa" },
  { id: "sofa", nome: "Cota do sofá novo", descricao: "Ajude a montar nossa sala.", valor: 1000, categoria: "Casa" },
  { id: "cinema", nome: "Noite de cinema", descricao: "Pipoca inclusa.", valor: 150, categoria: "Experiências" },
  { id: "show", nome: "Ingressos para um show", descricao: "Trilha sonora do casamento.", valor: 400, categoria: "Experiências" },
  { id: "noivo-dormir", nome: "Para o noivo não dormir no sofá", descricao: "Seguro de paz conjugal.", valor: 200, categoria: "Divertidos" },
  { id: "terapia-casal", nome: "Primeira sessão de terapia de casal", descricao: "Prevenção é tudo.", valor: 250, categoria: "Divertidos" },
];

/** Permite também um valor livre, escolhido pelo convidado. */
export const VALOR_LIVRE_MIN = 50;
