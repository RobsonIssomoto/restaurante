import type { Unit } from "@/content/unidades";
import { closeMinutes, formatDate, fromMinutes, toMinutes, weekdayOf } from "./horarios";

type SlotOptions = { intervaloMin: number; antecedenciaFechamentoMin: number };

/**
 * Horários de reserva da unidade na data escolhida, do início de cada turno até
 * `antecedenciaFechamentoMin` antes de fechar. Dia fechado devolve lista vazia.
 */
export function slotsFor(unit: Unit, isoDate: string, options: SlotOptions): string[] {
  const day = weekdayOf(isoDate);
  const slots = new Set<number>();
  for (const shift of unit.hours.filter((s) => s.days.includes(day))) {
    const last = closeMinutes(shift) - options.antecedenciaFechamentoMin;
    for (let t = toMinutes(shift.open); t <= last; t += options.intervaloMin) slots.add(t);
  }
  return [...slots].sort((a, b) => a - b).map(fromMinutes);
}

/** Datas no formato "AAAA-MM-DD" se comparam como texto. */
export function isPastDate(isoDate: string, today: Date): boolean {
  const t = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return isoDate < t;
}

export type ReservationData = {
  unitName: string;
  date: string;
  time: string;
  people: number;
  name: string;
  notes?: string;
};

export function reservationMessage(data: ReservationData): string {
  const lines = [
    `Olá! Gostaria de reservar uma mesa no ${data.unitName}.`,
    "",
    `Nome: ${data.name}`,
    `Data: ${formatDate(data.date)}`,
    `Horário: ${data.time}`,
    `Pessoas: ${data.people}`,
  ];
  if (data.notes?.trim()) lines.push(`Observações: ${data.notes.trim()}`);
  return lines.join("\n");
}

export type EventData = {
  unitName: string;
  type: string;
  date: string;
  guests: number;
  name: string;
  notes?: string;
};

export function eventMessage(data: EventData): string {
  const lines = [
    `Olá! Gostaria de um orçamento para evento no ${data.unitName}.`,
    "",
    `Nome: ${data.name}`,
    `Tipo de evento: ${data.type}`,
    `Data: ${formatDate(data.date)}`,
    `Convidados: ${data.guests}`,
  ];
  if (data.notes?.trim()) lines.push(`Detalhes: ${data.notes.trim()}`);
  return lines.join("\n");
}

/** 68 vira "R$ 68"; 16.5 vira "R$ 16,50". */
export function formatPrice(value: number): string {
  return Number.isInteger(value) ? `R$ ${value}` : `R$ ${value.toFixed(2).replace(".", ",")}`;
}
