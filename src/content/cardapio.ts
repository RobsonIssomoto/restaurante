export type Badge = "vegetariano" | "vegano" | "sem-gluten";

export type Dish = {
  name: string;
  /** Opcional: bebidas simples ficam só com nome e preço. */
  description?: string;
  /** Em reais. Vários valores quando o grupo tem `priceLabels` (ex.: taça e garrafa); null = não vende. */
  price: number | (number | null)[];
  badges?: Badge[];
  /** Caminho em /public; sem foto, aparece um placeholder. */
  image?: string;
  /** Ponto de foco do recorte (CSS object-position), ex.: "center 80%". */
  imagePosition?: string;
  /** Aparece no carrossel da categoria e nos destaques da home. Ideal: até 6 por categoria. */
  featured?: boolean;
};

/** Subcategoria, ex.: "Vinhos" dentro de "Bar". Sem nome, é a lista direta da categoria. */
export type MenuGroup = {
  name?: string;
  note?: string;
  /** Cabeçalho das colunas de preço, ex.: ["Taça", "Garrafa"]. */
  priceLabels?: string[];
  dishes: Dish[];
};

export type MenuCategory = {
  slug: string;
  name: string;
  description?: string;
  /** Força 1 ou 2 colunas; sem isso, decide pela quantidade de itens (ver `columnsOf`). */
  columns?: 1 | 2;
  groups: MenuGroup[];
};

/** Categorias com mais itens que isso viram duas colunas no desktop. */
export const MAX_ITENS_UMA_COLUNA = 8;

export const badgeLabels: Record<Badge, string> = {
  vegetariano: "Vegetariano",
  vegano: "Vegano",
  "sem-gluten": "Sem glúten",
};

export const cardapio: MenuCategory[] = [
  {
    slug: "entradas",
    name: "Entradas",
    description: "Para dividir enquanto a mesa se acomoda.",
    groups: [
      {
        dishes: [
          {
            name: "Burrata na brasa",
            image: "/fotos/burrata.jpg",
            description:
              "Burrata cremosa, tomates tostados, pesto de alecrim e pão de fermentação natural.",
            price: 68,
            badges: ["vegetariano"],
            featured: true,
          },
          {
            name: "Polvo grelhado",
            image: "/fotos/polvo.jpg",
            imagePosition: "center 85%",
            description: "Polvo na chapa, batatas ao murro, páprica defumada e azeite de ervas.",
            price: 89,
            badges: ["sem-gluten"],
            featured: true,
          },
          {
            name: "Croquetes de costela",
            description: "Costela desfiada, maionese de alho negro e picles da casa.",
            price: 46,
          },
          {
            name: "Carpaccio de wagyu",
            description: "Lâminas finas, alcaparras fritas, rúcula e lascas de parmesão.",
            price: 72,
            badges: ["sem-gluten"],
          },
          {
            name: "Pão da casa",
            description: "Fermentação natural, manteiga de ervas e azeite.",
            price: 24,
            badges: ["vegetariano"],
          },
        ],
      },
    ],
  },
  {
    slug: "massas",
    name: "Massas frescas",
    description: "Feitas todos os dias na nossa cozinha.",
    groups: [
      {
        dishes: [
          {
            name: "Pappardelle ao ragu",
            image: "/fotos/pappardelle.jpg",
            description: "Ragu de rabada cozido por oito horas e parmesão 24 meses.",
            price: 92,
            featured: true,
          },
          {
            name: "Ravioli de abóbora",
            image: "/fotos/ravioli.jpg",
            description: "Recheio de abóbora assada, manteiga de sálvia e amêndoas.",
            price: 78,
            badges: ["vegetariano"],
            featured: true,
          },
          {
            name: "Spaghetti alla diavola",
            description: "Tomate San Marzano, pimenta calabresa, alho e manjericão.",
            price: 64,
            badges: ["vegano"],
          },
          {
            name: "Tagliatelle ao limão",
            description: "Manteiga, limão-siciliano, pimenta-do-reino e parmesão.",
            price: 69,
            badges: ["vegetariano"],
          },
          {
            name: "Gnocchi de batata",
            description: "Molho de quatro queijos e nozes tostadas.",
            price: 74,
            badges: ["vegetariano"],
          },
          {
            name: "Linguine ai frutti di mare",
            image: "/fotos/frutosdomar.jpg",
            description: "Camarão, lula, mexilhões, tomate-cereja e vinho branco.",
            price: 118,
            featured: true,
          },
        ],
      },
    ],
  },
  {
    slug: "principais",
    name: "Pratos principais",
    description: "Carnes, peixes e legumes no fogo de lenha.",
    groups: [
      {
        name: "Carnes",
        dishes: [
          {
            name: "Ancho na lenha",
            image: "/fotos/ancho.jpg",
            description: "400 g de ancho, farofa de manteiga, legumes na brasa e chimichurri.",
            price: 142,
            badges: ["sem-gluten"],
            featured: true,
          },
          {
            name: "Costela de 12 horas",
            image: "/fotos/costela.jpg",
            description: "Costela bovina defumada, mandioca cremosa e vinagrete.",
            price: 118,
            badges: ["sem-gluten"],
            featured: true,
          },
          {
            name: "Filé ao poivre",
            description: "Medalhão de filé, molho de pimenta verde e batatas rústicas.",
            price: 128,
            badges: ["sem-gluten"],
          },
          {
            name: "Porchetta",
            description: "Barriga de porco assada, purê de maçã e couve crocante.",
            price: 98,
          },
          {
            name: "Galeto na brasa",
            description: "Galeto marinado em ervas, polenta frita e salada verde.",
            price: 79,
          },
        ],
      },
      {
        name: "Peixes e frutos do mar",
        dishes: [
          {
            name: "Peixe do dia",
            image: "/fotos/peixe.jpg",
            imagePosition: "center 90%",
            description:
              "Peixe fresco na folha de bananeira, purê de mandioquinha e vinagrete de ervas.",
            price: 118,
            badges: ["sem-gluten"],
            featured: true,
          },
          {
            name: "Polvo à lagareiro",
            description: "Polvo assado, batatas ao murro, alho e azeite.",
            price: 136,
            badges: ["sem-gluten"],
          },
          {
            name: "Risoto de camarão",
            description: "Arbóreo, camarões na brasa, limão e ervas frescas.",
            price: 112,
            badges: ["sem-gluten"],
          },
        ],
      },
      {
        name: "Da horta",
        dishes: [
          {
            name: "Cogumelos na brasa",
            description: "Mix de cogumelos, polenta cremosa e crocante de castanhas.",
            price: 74,
            badges: ["vegano", "sem-gluten"],
          },
          {
            name: "Couve-flor assada inteira",
            description: "Tahine, romã, hortelã e grão-de-bico crocante.",
            price: 68,
            badges: ["vegano", "sem-gluten"],
          },
          {
            name: "Risoto de beterraba",
            description: "Queijo de cabra, nozes e folhas da horta.",
            price: 72,
            badges: ["vegetariano", "sem-gluten"],
          },
        ],
      },
    ],
  },
  {
    slug: "sobremesas",
    name: "Sobremesas",
    groups: [
      {
        dishes: [
          {
            name: "Pudim de tapioca",
            image: "/fotos/pudim.jpg",
            description: "Calda de coco queimado e flor de sal.",
            price: 36,
            badges: ["sem-gluten", "vegetariano"],
            featured: true,
          },
          {
            name: "Tiramisù da casa",
            description: "Mascarpone, café coado e cacau.",
            price: 38,
            badges: ["vegetariano"],
          },
          {
            name: "Petit gâteau de doce de leite",
            description: "Sorvete de creme e farofa de castanha.",
            price: 39,
            badges: ["vegetariano"],
          },
          {
            name: "Sorbet de frutas",
            description: "Duas bolas, sabores do dia.",
            price: 26,
            badges: ["vegano", "sem-gluten"],
          },
        ],
      },
    ],
  },
  {
    slug: "bar",
    name: "Bar",
    description: "Drinques autorais, clássicos, vinhos e opções sem álcool.",
    groups: [
      {
        name: "Drinques autorais",
        dishes: [
          {
            name: "Alecrim Tonic",
            image: "/fotos/gintonic.jpg",
            description: "Gin, tônica, alecrim tostado e limão-siciliano.",
            price: 42,
            featured: true,
          },
          {
            name: "Negroni de café",
            image: "/fotos/negroni.jpg",
            description: "Gin, vermute, Campari infusionado com café.",
            price: 46,
            featured: true,
          },
          {
            name: "Caju Sour",
            description: "Cachaça envelhecida, caju, limão e clara.",
            price: 40,
          },
          {
            name: "Fogo de Chão",
            description: "Mezcal, abacaxi grelhado, pimenta e sal defumado.",
            price: 48,
          },
          {
            name: "Jardim",
            description: "Vodka, pepino, manjericão e espumante.",
            price: 42,
          },
        ],
      },
      {
        name: "Clássicos",
        dishes: [
          { name: "Caipirinha", price: 32 },
          { name: "Aperol Spritz", price: 38 },
          { name: "Dry Martini", price: 44 },
          { name: "Moscow Mule", price: 39 },
        ],
      },
      {
        name: "Vinhos",
        note: "Carta completa com o sommelier.",
        priceLabels: ["Taça", "Garrafa"],
        dishes: [
          { name: "Espumante brut · Serra Gaúcha", price: [32, 149] },
          { name: "Sauvignon Blanc · Chile", price: [34, 159] },
          { name: "Rosé · Provence", price: [38, 189] },
          { name: "Pinot Noir · Argentina", price: [36, 175] },
          { name: "Malbec reserva · Mendoza", price: [null, 219] },
          { name: "Chianti Classico · Itália", price: [null, 249] },
        ],
      },
      {
        name: "Cervejas",
        dishes: [
          { name: "Pilsen artesanal 600 ml", price: 29 },
          { name: "IPA da casa 500 ml", price: 34 },
          { name: "Weiss 500 ml", price: 32 },
          { name: "Sem álcool long neck", price: 18 },
        ],
      },
      {
        name: "Sem álcool",
        dishes: [
          { name: "Limonada de manjericão", price: 18 },
          { name: "Suco natural do dia", price: 16 },
          { name: "Soda italiana", price: 19 },
          { name: "Água com ou sem gás", price: 9 },
          { name: "Refrigerante", price: 9 },
        ],
      },
    ],
  },
];

/** Pratos de uma categoria, de todos os grupos. */
export const dishesOf = (c: MenuCategory) => c.groups.flatMap((g) => g.dishes);

/** 1 coluna para categorias curtas (entradas, sobremesas); 2 para as longas (principais, bar). */
export const columnsOf = (c: MenuCategory): 1 | 2 =>
  c.columns ?? (dishesOf(c).length > MAX_ITENS_UMA_COLUNA ? 2 : 1);

/** Destaques da home: até 8 pratos marcados com `featured`, na ordem do cardápio. */
export const destaques = cardapio
  .flatMap((c) => dishesOf(c).filter((d) => d.featured && !Array.isArray(d.price)))
  .slice(0, 8);
