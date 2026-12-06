import { describe, expect, it } from "vitest";
import type { Shift } from "@/content/unidades";
import { formatDate, formatTime, groupHours, weekdayOf } from "./horarios";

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
