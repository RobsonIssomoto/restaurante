"use client";

import { useEffect, useState } from "react";
import { restaurante } from "@/config/restaurante";
import type { Shift, Weekday } from "@/content/unidades";
import { openStatus, type OpenStatus } from "@/lib/horarios";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Dia da semana e minuto atuais no fuso do restaurante. */
function nowInRestaurant(): { day: Weekday; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: restaurante.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return {
    day: weekdays.indexOf(get("weekday")) as Weekday,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

/**
 * Selo "Aberto agora · fecha às 23h". Calculado só no navegador (o site é estático),
 * então aparece depois de carregar e se atualiza a cada minuto.
 */
export function OpenNow({ hours, className = "" }: { hours: Shift[]; className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const tick = () => {
      const { day, minutes } = nowInRestaurant();
      setStatus(openStatus(hours, day, minutes));
    };
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [hours]);

  if (!status) return null;

  const [dot, label, detail] = status.open
    ? status.soon
      ? ["bg-primary", "Fecha em breve", `às ${status.closesAt}`]
      : ["bg-leaf", "Aberto agora", `fecha às ${status.closesAt}`]
    : ["bg-destructive", "Fechado", status.opensAt ? `abre ${status.opensAt}` : ""];

  return (
    <p
      className={`bg-background border-border inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm ${className}`}
    >
      <span aria-hidden className={`size-2 rounded-full ${dot}`} />
      <span className="font-semibold">{label}</span>
      {detail && <span className="text-muted-foreground">· {detail}</span>}
    </p>
  );
}
