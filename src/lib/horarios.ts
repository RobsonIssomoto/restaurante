import type { Shift, Weekday } from "@/content/unidades";

const dayShort = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;
const dayLong = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"] as const;
/** Ordem de exibição: a semana começa na segunda. */
const weekOrder: Weekday[] = [1, 2, 3, 4, 5, 6, 0];

/** "19:30" vira 1170. */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** 1170 vira "19:30". */
export function fromMinutes(total: number): string {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Fechamento em minutos; "00:00" ou qualquer hora antes da abertura conta como dia seguinte. */
export function closeMinutes(shift: Shift): number {
  const open = toMinutes(shift.open);
  const close = toMinutes(shift.close);
  return close <= open ? close + 24 * 60 : close;
}

/** "19:00" vira "19h"; "16:30" vira "16h30". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
}

function intervalsOf(hours: Shift[], day: Weekday): string {
  return hours
    .filter((s) => s.days.includes(day))
    .sort((a, b) => toMinutes(a.open) - toMinutes(b.open))
    .map((s) => `${formatTime(s.open)} às ${formatTime(s.close)}`)
    .join(" · ");
}

function dayRange(days: Weekday[]): string {
  const first = dayShort[days[0]];
  const last = dayShort[days[days.length - 1]];
  if (days.length === 1) return first;
  if (days.length === 2) return `${first} e ${last}`;
  return `${first} a ${last}`;
}

export type HoursRow = { days: string; hours: string };

/**
 * Agrupa dias seguidos com o mesmo horário, de segunda a domingo.
 * Ex.: [{ days: "Ter a Qui", hours: "12h às 15h · 19h às 23h" }, { days: "Seg", hours: "Fechado" }].
 */
export function groupHours(hours: Shift[]): HoursRow[] {
  const rows: { days: Weekday[]; hours: string }[] = [];
  for (const day of weekOrder) {
    const value = intervalsOf(hours, day) || "Fechado";
    const last = rows.at(-1);
    if (last && last.hours === value) last.days.push(day);
    else rows.push({ days: [day], hours: value });
  }
  return rows.map((r) => ({ days: dayRange(r.days), hours: r.hours }));
}

export type OpenStatus =
  { open: true; closesAt: string; soon: boolean } | { open: false; opensAt: string | null };

/** Minutos antes do fechamento em que o selo vira "fecha em breve". */
const SOON_MIN = 60;

/**
 * Situação da casa num dia e minuto (horário local do restaurante).
 * Considera turnos que passam da meia-noite, vindos do dia anterior.
 */
export function openStatus(hours: Shift[], day: Weekday, minutes: number): OpenStatus {
  const yesterday = ((day + 6) % 7) as Weekday;
  const current =
    hours.find(
      (s) => s.days.includes(day) && toMinutes(s.open) <= minutes && minutes < closeMinutes(s),
    ) ?? hours.find((s) => s.days.includes(yesterday) && minutes + 24 * 60 < closeMinutes(s));
  if (current) {
    const close = closeMinutes(current);
    const now =
      current.days.includes(day) && toMinutes(current.open) <= minutes
        ? minutes
        : minutes + 24 * 60;
    return { open: true, closesAt: formatTime(current.close), soon: close - now <= SOON_MIN };
  }
  for (let offset = 0; offset < 8; offset++) {
    const d = ((day + offset) % 7) as Weekday;
    const next = hours
      .filter((s) => s.days.includes(d) && (offset > 0 || toMinutes(s.open) > minutes))
      .sort((a, b) => toMinutes(a.open) - toMinutes(b.open))[0];
    if (next) {
      const when = offset === 0 ? "hoje" : offset === 1 ? "amanhã" : dayLong[d];
      return { open: false, opensAt: `${when} às ${formatTime(next.open)}` };
    }
  }
  return { open: false, opensAt: null };
}

/** "2026-12-11" vira o dia da semana (5 = sexta), sem fuso. */
export function weekdayOf(isoDate: string): Weekday {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() as Weekday;
}

/** "2026-12-11" vira "11/12/2026 (sexta)". */
export function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y} (${dayLong[weekdayOf(isoDate)]})`;
}
