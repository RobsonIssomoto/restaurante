import { describe, expect, it } from "vitest";
import { whatsappLink } from "./whatsapp";

describe("whatsappLink", () => {
  it("remove a máscara e adiciona o código do Brasil", () => {
    expect(whatsappLink("(11) 91234-5678")).toBe("https://wa.me/5511912345678");
  });

  it("não duplica o código do país", () => {
    expect(whatsappLink("+55 11 91234-5678")).toBe("https://wa.me/5511912345678");
  });

  it("codifica a mensagem", () => {
    expect(whatsappLink("11912345678", "Olá, quero um site!")).toBe(
      "https://wa.me/5511912345678?text=Ol%C3%A1%2C%20quero%20um%20site!",
    );
  });
});
