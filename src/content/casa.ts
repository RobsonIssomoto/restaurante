// Textos da casa: história, chef, prêmios, galeria, avaliações e eventos (todos de exemplo).

export const historia = {
  title: "Fogo, massa fresca e mesa cheia",
  short:
    "O Alecrim nasceu em 2014 de uma vontade simples: cozinhar no fogo de lenha, fazer a massa todo dia e receber como em casa.",
  paragraphs: [
    "O Alecrim nasceu em 2014 de uma vontade simples: cozinhar no fogo de lenha, fazer a massa todo dia e receber como em casa. Começamos com doze mesas numa rua tranquila do centro.",
    "Dez anos depois, são duas casas, uma horta própria e fornecedores da região que conhecemos pelo nome. O cardápio muda com a estação, mas o ragu de oito horas nunca sai.",
  ],
  quote: {
    text: "Comida boa é a que faz a conversa durar mais um pouco.",
    author: "Rafael Rocha, chef e fundador",
  },
};

export const chef = {
  name: "Rafael Rocha",
  role: "Chef e fundador",
  bio: [
    "Formado em gastronomia, Rafael passou por cozinhas em Bolonha e São Paulo antes de voltar para o interior e abrir o Alecrim.",
    "Sua cozinha junta a técnica das massas italianas ao fogo de lenha brasileiro, com ingredientes de pequenos produtores.",
  ],
};

export const premios = [
  { year: "2025", title: "Melhor restaurante da região", source: "Guia Gastronômico (exemplo)" },
  { year: "2024", title: "Top 50 massas do Brasil", source: "Ranking (exemplo)" },
  { year: "2023", title: "Prêmio Revelação", source: "Revista de Gastronomia (exemplo)" },
];

export const galeria = [
  { alt: "Salão principal com mesas de madeira e luz baixa", src: "/fotos/galeria1.jpg" },
  { alt: "Forno a lenha aceso na cozinha aberta", src: "/fotos/galeria2.jpg" },
  { alt: "Balcão do bar com drinques autorais", src: "/fotos/galeria3.jpg" },
  { alt: "Varanda com plantas", src: "/fotos/galeria4.jpg" },
  { alt: "Mesa posta com massas e vinho", src: "/fotos/galeria5.jpg" },
  { alt: "Horta própria nos fundos da casa", src: "/fotos/galeria6.jpg" },
];

export type Review = { author: string; rating: number; text: string; when: string };

export const avaliacoes: Review[] = [
  {
    author: "Carla M.",
    rating: 5,
    text: "O pappardelle ao ragu é o melhor que já comi. Atendimento atencioso e ambiente aconchegante.",
    when: "há 2 semanas",
  },
  {
    author: "Rafael T.",
    rating: 5,
    text: "Fizemos o aniversário da minha mãe no salão privativo. Tudo impecável, do drinque à sobremesa.",
    when: "há 1 mês",
  },
  {
    author: "Juliana P.",
    rating: 4,
    text: "Reservei pelo site em um minuto. O ancho na lenha vale cada centavo.",
    when: "há 1 mês",
  },
  {
    author: "Pedro A.",
    rating: 5,
    text: "Ótimas opções vegetarianas, coisa rara em casa de brasa. Voltaremos!",
    when: "há 2 meses",
  },
];

export const eventos = {
  title: "Eventos e grupos",
  intro:
    "Aniversários, confraternizações e jantares de empresa. Nosso salão privativo recebe até 40 pessoas, com cardápio fechado e drinques da casa.",
  features: [
    "Salão privativo para até 40 pessoas",
    "Menus fechados a partir de 3 tempos",
    "Open bar de drinques autorais",
    "Som ambiente e projetor",
  ],
  tipos: ["Aniversário", "Confraternização", "Evento corporativo", "Casamento ou noivado", "Outro"],
};

export const comodidades = [
  "Massa fresca todos os dias",
  "Forno a lenha",
  "Opções veganas",
  "Horta própria",
  "Drinques autorais",
  "Salão privativo",
];
