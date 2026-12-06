import { describe, expect, it } from "vitest";
import { unidades } from "@/content/unidades";
import { restaurantJsonLd } from "./seo";

describe("restaurantJsonLd", () => {
  const [centro] = restaurantJsonLd(unidades);

  it("gera um Restaurant por unidade, com endereço separado", () => {
    expect(restaurantJsonLd(unidades)).toHaveLength(unidades.length);
    expect(centro["@type"]).toBe("Restaurant");
    expect(centro.address).toMatchObject({ addressLocality: "Atibaia", addressRegion: "SP" });
  });

  it("converte os turnos para dias em inglês", () => {
    const dias = centro.openingHoursSpecification.flatMap((h) => h.dayOfWeek);
    expect(dias).toContain("Tuesday");
    expect(dias).not.toContain("Monday");
  });
});
