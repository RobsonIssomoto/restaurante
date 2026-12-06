import { describe, expect, it } from "vitest";
import type { Shift } from "@/content/unidades";
import { formatDate, formatTime, groupHours, openStatus, weekdayOf } from "./horarios";

describe("formatTime", () => {
  it("omite minutos zerados", () => {
    expect(formatTime("19:00")).toBe("19h");
    expect(formatTime("16:30")).toBe("16h30");
    expect(formatTime("00:00")).toBe("0h");
  });
});

describe("groupHours", () => {
  it("agrupa dias seguidos iguais e marca os fechados", () => {
    const hours: Shift[] = [
      { days: [2, 3, 4, 5], open: "12:00", close: "15:00" },
      { days: [2, 3, 4, 5], open: "19:00", close: "23:00" },
      { days: [6, 0], open: "12:00", close: "16:30" },
    ];
    expect(groupHours(hours)).toEqual([
      { days: "Seg", hours: "Fechado" },
      { days: "Ter a Sex", hours: "12h às 15h · 19h às 23h" },
      { days: "Sáb e Dom", hours: "12h às 16h30" },
    ]);
  });

  it("ordena os turnos do dia pela abertura", () => {
    const hours: Shift[] = [
      { days: [1, 2, 3, 4, 5, 6, 0], open: "19:00", close: "00:00" },
      { days: [1, 2, 3, 4, 5, 6, 0], open: "11:30", close: "15:00" },
    ];
    expect(groupHours(hours)).toEqual([{ days: "Seg a Dom", hours: "11h30 às 15h · 19h às 0h" }]);
  });
});

describe("datas", () => {
  it("calcula o dia da semana sem depender do fuso", () => {
    expect(weekdayOf("2026-12-11")).toBe(5);
  });

  it("formata a data por extenso", () => {
    expect(formatDate("2026-12-13")).toBe("13/12/2026 (domingo)");
  });
});

describe("openStatus", () => {
  // Ter a Sáb: almoço 12h-15h e jantar 19h-0h. Domingo só almoço. Segunda fechado.
  const hours: Shift[] = [
    { days: [2, 3, 4, 5, 6, 0], open: "12:00", close: "15:00" },
    { days: [2, 3, 4, 5, 6], open: "19:00", close: "00:00" },
  ];

  it("aberto, e fecha em breve na última hora", () => {
    expect(openStatus(hours, 5, 13 * 60)).toEqual({ open: true, closesAt: "15h", soon: false });
    expect(openStatus(hours, 5, 14 * 60 + 30)).toEqual({ open: true, closesAt: "15h", soon: true });
  });

  it("fechado entre turnos abre hoje", () => {
    expect(openStatus(hours, 5, 16 * 60)).toEqual({ open: false, opensAt: "hoje às 19h" });
  });

  it("turno que passa da meia-noite ainda vale no dia seguinte", () => {
    expect(openStatus(hours, 6, 23 * 60 + 30)).toEqual({ open: true, closesAt: "0h", soon: true });
    // Turno das 19h às 2h de sábado, visto no domingo à 1h.
    const late: Shift[] = [{ days: [6], open: "19:00", close: "02:00" }];
    expect(openStatus(late, 0, 60)).toEqual({ open: true, closesAt: "2h", soon: true });
  });

  it("domingo à noite pula a segunda fechada", () => {
    expect(openStatus(hours, 0, 20 * 60)).toEqual({ open: false, opensAt: "terça às 12h" });
    expect(openStatus(hours, 1, 10 * 60)).toEqual({ open: false, opensAt: "amanhã às 12h" });
  });
});
