import type { MetadataRoute } from "next";
import { restaurante } from "@/config/restaurante";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${restaurante.url}/sitemap.xml`,
  };
}
