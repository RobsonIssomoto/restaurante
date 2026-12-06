import { restaurante } from "@/config/restaurante";
import type { Unit } from "@/content/unidades";

const schemaDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/**
 * Dados estruturados (schema.org/Restaurant) de cada unidade, para o Google
 * mostrar endereço, horários, cardápio e reserva na busca e no Maps.
 */
export function restaurantJsonLd(units: Unit[]) {
  const { url } = restaurante;
  return units.map((unit) => {
    const [locality, region] = unit.city.split(",").map((s) => s.trim());
    return {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "@id": `${url}/unidades#${unit.slug}`,
      name: unit.name,
      description: restaurante.description,
      url,
      image: `${url}/fotos/hero.jpg`,
      telephone: unit.phone,
      servesCuisine: restaurante.cuisine,
      priceRange: restaurante.priceRange,
      menu: `${url}/cardapio`,
      acceptsReservations: `${url}/reservas`,
      address: {
        "@type": "PostalAddress",
        streetAddress: unit.address,
        addressLocality: locality,
        addressRegion: region,
        addressCountry: "BR",
      },
      openingHoursSpecification: unit.hours.map((s) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: s.days.map((d) => schemaDays[d]),
        opens: s.open,
        closes: s.close,
      })),
    };
  });
}
