// Dados do restaurante. Para trocar de cliente: este arquivo, os de src/content/ e as cores em globals.css.
// Demo pública: restaurante fictício. Não usar nome, logo ou fotos de um restaurante real sem autorização.
export const restaurante = {
  name: "Alecrim",
  tagline: "Cozinha & Bar",
  description:
    "Massa feita todo dia, carnes na brasa de lenha e drinques autorais, em duas casas em Atibaia.",
  url: "https://restaurante-livid-one.vercel.app",
  // Usados nos dados para o Google (JSON-LD).
  cuisine: ["Italiana", "Brasileira"],
  priceRange: "$$",
  // Fuso das unidades: usado no selo "Aberto agora", qualquer que seja o fuso do visitante.
  timeZone: "America/Sao_Paulo",
  // WhatsApp geral (botão flutuante). Cada unidade tem o seu, usado nas reservas.
  whatsapp: "(11) 90000-0000",
  whatsappMessage: "Olá! Vim pelo site do Alecrim e gostaria de uma informação.",
  email: "contato@alecrim.exemplo",
  // Redes sociais do rodapé: deixe só as que o cliente usa.
  social: [
    { network: "instagram", label: "Instagram", url: "https://instagram.com/" },
    { network: "facebook", label: "Facebook", url: "https://facebook.com/" },
    { network: "tiktok", label: "TikTok", url: "https://tiktok.com/" },
  ],
  // Módulos opcionais: desligue o que o cliente não tiver.
  modules: {
    chef: true,
    eventos: true,
    avaliacoes: true,
    galeria: true,
    delivery: true,
  },
  // Apps de delivery (ícones no rodapé). Deixe só os que o cliente usa; troque pelos links da loja.
  delivery: [
    { app: "ifood", label: "iFood", url: "https://www.ifood.com.br/" },
    { app: "99food", label: "99Food", url: "https://99app.com/food/" },
  ],
  reservas: {
    // Acima disso, a reserva vira pedido de evento/grupo.
    maxPessoas: 10,
    // Intervalo entre horários oferecidos, em minutos.
    intervaloMin: 30,
    // Último horário aceito antes do fechamento, em minutos.
    antecedenciaFechamentoMin: 60,
    // Avisos curtos abaixo do botão de reserva.
    avisos: [
      "A mesa só fica garantida depois que a equipe confirmar pelo WhatsApp.",
      "Seguramos a mesa por até 15 minutos após o horário reservado.",
      "Não cobramos taxa para reservar.",
      "Para cancelar ou mudar o horário, responda a mesma conversa no WhatsApp.",
    ],
  },
  // Nota no Google (exemplo na fase 1; na fase 2 vem da Places API).
  google: {
    rating: 4.8,
    total: 1250,
    url: "https://www.google.com/maps",
  },
} as const;

type NavLink = { href: string; label: string };

/** Links do menu principal (header e rodapé). Somem quando o módulo está desligado. */
export const navLinks: NavLink[] = [
  { href: "/cardapio", label: "Cardápio" },
  { href: "/sobre", label: "Sobre" },
  ...(restaurante.modules.eventos ? [{ href: "/eventos", label: "Eventos" }] : []),
  { href: "/unidades", label: "Unidades" },
];
