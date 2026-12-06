import type { MetadataRoute } from "next";
import { navLinks, restaurante } from "@/config/restaurante";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: restaurante.url, changeFrequency: "monthly", priority: 1 },
    { url: `${restaurante.url}/reservas`, changeFrequency: "monthly", priority: 0.9 },
    ...navLinks.map((l) => ({
      url: `${restaurante.url}${l.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
