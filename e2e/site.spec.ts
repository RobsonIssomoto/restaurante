import { expect, test } from "@playwright/test";

const paginas = [
  { path: "/", h1: /Fogo, massa fresca/ },
  { path: "/cardapio", h1: /O que sai da nossa cozinha/ },
  { path: "/reservas", h1: /Reserve sua mesa/ },
  { path: "/eventos", h1: /Eventos e grupos/ },
  { path: "/sobre", h1: /Fogo, massa fresca/ },
  { path: "/unidades", h1: /casas, a mesma cozinha/ },
];

for (const p of paginas) {
  test(`página ${p.path} carrega com título`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.h1);
    await expect(page.getByRole("link", { name: "Reservar", exact: true })).toBeVisible();
  });
}

test("galeria amplia a foto, avança e fecha com Esc", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Ampliar foto: Salão principal/ }).click();
  const foto = page.getByRole("dialog", { name: "Foto ampliada" });
  await expect(foto).toContainText("1 de 6");
  await page.getByRole("button", { name: "Próxima foto" }).click();
  await expect(foto).toContainText("2 de 6");
  await page.keyboard.press("Escape");
  await expect(foto).toBeHidden();
});

test("página inexistente mostra o 404", async ({ page }) => {
  const res = await page.goto("/nao-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("saiu do cardápio");
});

test("reserva oferece só horários do dia e abre o WhatsApp", async ({ page, context }) => {
  // Não sai para a internet: o popup do WhatsApp recebe uma página vazia.
  await context.route("https://wa.me/**", (route) => route.fulfill({ body: "ok" }));
  await page.goto("/reservas");
  await page.getByLabel("Alecrim Centro").check();

  // Segunda-feira: a unidade Centro não abre.
  await page.getByLabel("Data", { exact: true }).fill("2030-01-07");
  await expect(page.getByText("A unidade não abre neste dia.")).toBeVisible();

  // Sexta-feira: almoço e jantar.
  await page.getByLabel("Data", { exact: true }).fill("2030-01-11");
  await page.getByLabel("Horário", { exact: true }).selectOption("20:00");
  await page.getByLabel("Pessoas").selectOption("4");
  await page.getByLabel("Nome").fill("Ana");

  const popupPromise = context.waitForEvent("page");
  await page.getByRole("button", { name: "Enviar reserva pelo WhatsApp" }).click();
  const popup = await popupPromise;
  const url = decodeURIComponent(popup.url());
  expect(url).toContain("Pessoas: 4");
  expect(url).toContain("11/01/2030 (sexta)");
});

test("grupo grande leva ao orçamento de evento", async ({ page }) => {
  await page.goto("/reservas");
  await page.getByLabel("Pessoas").selectOption("mais");
  await page.getByRole("link", { name: "Pedir orçamento de evento" }).click();
  await expect(page).toHaveURL(/\/eventos#orcamento/);
});

test("menu do celular abre e navega", async ({ page, isMobile }) => {
  test.skip(!isMobile, "só no celular");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#menu-celular").getByRole("link", { name: "Cardápio" }).click();
  await expect(page).toHaveURL(/\/cardapio$/);
});
