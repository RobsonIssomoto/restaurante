/** 0 = domingo ... 6 = sábado. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Um turno de funcionamento, ex.: almoço de terça a sexta. Horas em "HH:MM". */
export type Shift = { days: Weekday[]; open: string; close: string };

export type Unit = {
  slug: string;
  name: string;
  address: string;
  neighborhood: string;
  city: string;
  phone: string;
  whatsapp: string;
  /** Texto usado no Google Maps (embed e "Como chegar"). */
  mapQuery: string;
  hours: Shift[];
  capacity: number;
  amenities: string[];
};

// Endereços fictícios: o mapa aponta para o bairro, não para um estabelecimento real.
export const unidades: Unit[] = [
  {
    slug: "centro",
    name: "Alecrim Centro",
    address: "Rua das Oliveiras, 120",
    neighborhood: "Centro",
    city: "Atibaia, SP",
    phone: "(11) 4000-0001",
    whatsapp: "(11) 90000-0001",
    mapQuery: "Centro, Atibaia - SP",
    hours: [
      { days: [2, 3, 4, 5], open: "12:00", close: "15:00" },
      { days: [2, 3, 4], open: "19:00", close: "23:00" },
      { days: [5, 6], open: "19:00", close: "00:00" },
      { days: [6, 0], open: "12:00", close: "16:30" },
    ],
    capacity: 80,
    amenities: ["Estacionamento com manobrista", "Acessível para cadeira de rodas", "Área kids"],
  },
  {
    slug: "jardim",
    name: "Alecrim Jardim",
    address: "Avenida dos Ipês, 845",
    neighborhood: "Jardim do Lago",
    city: "Atibaia, SP",
    phone: "(11) 4000-0002",
    whatsapp: "(11) 90000-0002",
    mapQuery: "Jardim do Lago, Atibaia - SP",
    hours: [
      { days: [3, 4, 5, 6, 0], open: "18:30", close: "23:30" },
      { days: [6, 0], open: "12:00", close: "16:00" },
    ],
    capacity: 120,
    amenities: ["Estacionamento próprio", "Varanda pet friendly", "Música ao vivo às sextas"],
  },
];
