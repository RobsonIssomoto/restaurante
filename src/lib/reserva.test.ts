import { describe, expect, it } from "vitest";
import type { Unit } from "@/content/unidades";
import { eventMessage, formatPrice, isPastDate, reservationMessage, slotsFor } from "./reserva";

const unit: Unit = {
  slug: "teste",
  name: "Casa Teste",
  address: "",
  neighborhood: "",
  city: "",
  phone: "",
  whatsapp: "",
  mapQuery: "",
  capacity: 10,
  amenities: [],
  hours: [
    { days: [5], open: "12:00", close: "14:00" },
    { days: [5], open: "22:00", close: "00:00" },
  ],
};
const options = { intervaloMin: 30, antecedenciaFechamentoMin: 60 };

describe("slotsFor", () => {
  it("gera horários de cada turno até uma hora antes de fechar", () => {
    // 2026-12-11 é sexta.
    expect(slotsFor(unit, "2026-12-11", options)).toEqual([
      "12:00",
      "12:30",
      "13:00",
      "22:00",
      "22:30",
      "23:00",
    ]);
  });

  it("devolve vazio em dia fechado", () => {
    expect(slotsFor(unit, "2026-12-12", options)).toEqual([]);
  });
});

describe("isPastDate", () => {
  const today = new Date(2026, 11, 5);
  it("compara só a data", () => {
    expect(isPastDate("2026-12-04", today)).toBe(true);
    expect(isPastDate("2026-12-05", today)).toBe(false);
    expect(isPastDate("2027-01-01", today)).toBe(false);
  });
});

describe("mensagens", () => {
  it("monta a mensagem de reserva", () => {
    expect(
      reservationMessage({
        unitName: "Casa Teste",
        date: "2026-12-11",
        time: "20:00",
        people: 4,
        name: "Ana",
        notes: "  aniversário ",
      }),
    ).toBe(
      [
        "Olá! Gostaria de reservar uma mesa no Casa Teste.",
        "",
        "Nome: Ana",
        "Data: 11/12/2026 (sexta)",
        "Horário: 20:00",
        "Pessoas: 4",
        "Observações: aniversário",
      ].join("\n"),
    );
  });

  it("omite detalhes vazios no evento", () => {
    const msg = eventMessage({
      unitName: "Casa Teste",
      type: "Aniversário",
      date: "2026-12-11",
      guests: 30,
      name: "Ana",
      notes: " ",
    });
    expect(msg).toContain("Convidados: 30");
    expect(msg).not.toContain("Detalhes");
  });
});

describe("formatPrice", () => {
  it("mostra centavos só quando há", () => {
    expect(formatPrice(68)).toBe("R$ 68");
    expect(formatPrice(16.5)).toBe("R$ 16,50");
  });
});
