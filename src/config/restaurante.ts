// Dados do restaurante. Para trocar de cliente: este arquivo, os de src/content/ e as cores em globals.css.
// Demo pública: restaurante fictício. Não usar nome, logo ou fotos de um restaurante real sem autorização.
export const restaurante = {
  name: "Alecrim",
  tagline: "Cozinha & Bar",
  description:
    "Cozinha de fogo, massas frescas e um bar de drinques autorais. Reserve sua mesa em poucos toques.",
  url: "https://restaurante-demo.vercel.app",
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
  },
  reservas: {
    // Acima disso, a reserva vira pedido de evento/grupo.
    maxPessoas: 10,
    // Intervalo entre horários oferecidos, em minutos.
    intervaloMin: 30,
    // Último horário aceito antes do fechamento, em minutos.
    antecedenciaFechamentoMin: 60,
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
