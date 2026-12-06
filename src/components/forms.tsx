"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { restaurante } from "@/config/restaurante";
import { eventos } from "@/content/casa";
import { unidades } from "@/content/unidades";
import { eventMessage, isPastDate, reservationMessage, slotsFor } from "@/lib/reserva";
import { whatsappLink } from "@/lib/whatsapp";
import { buttonBase, buttonVariants } from "./button-link";

const inputClass =
  "border-border bg-card w-full rounded-xl border px-4 py-3 text-base outline-none focus-visible:border-primary";

function Field({
  label,
  htmlFor,
  children,
  hint,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && <div className="text-muted-foreground mt-1.5 text-sm">{hint}</div>}
    </div>
  );
}

function UnitField({ value, onChange }: { value: string; onChange: (slug: string) => void }) {
  if (unidades.length === 1) return null;
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">Unidade</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {unidades.map((u) => (
          <label
            key={u.slug}
            className="border-border bg-card has-checked:border-primary has-checked:ring-primary flex cursor-pointer items-start gap-3 rounded-xl border p-4 has-checked:ring-1"
          >
            <input
              type="radio"
              name="unidade"
              value={u.slug}
              checked={value === u.slug}
              onChange={() => onChange(u.slug)}
              className="accent-primary mt-1.5"
            />
            <span>
              <span className="block font-semibold">{u.name}</span>
              <span className="text-muted-foreground text-sm">{u.neighborhood}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function openWhatsApp(phone: string, message: string) {
  window.open(whatsappLink(phone, message), "_blank", "noopener,noreferrer");
}

const { maxPessoas, intervaloMin, antecedenciaFechamentoMin } = restaurante.reservas;

export function ReservationForm() {
  const [unitSlug, setUnitSlug] = useState(unidades[0].slug);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("2");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const unit = unidades.find((u) => u.slug === unitSlug) ?? unidades[0];
  const slots = date ? slotsFor(unit, date, { intervaloMin, antecedenciaFechamentoMin }) : [];
  const bigGroup = people === "mais";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (isPastDate(date, new Date())) return setError("Escolha uma data a partir de hoje.");
    if (!slots.includes(time)) return setError("Escolha um horário disponível.");
    setError("");
    track("reserva_enviada", { unidade: unit.slug, pessoas: people });
    openWhatsApp(
      unit.whatsapp,
      reservationMessage({
        unitName: unit.name,
        date,
        time,
        people: Number(people),
        name: String(data.get("nome")),
        notes: String(data.get("observacoes") ?? ""),
      }),
    );
    setSent(true);
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-6"
      aria-describedby={error ? "reserva-erro" : undefined}
    >
      <UnitField
        value={unitSlug}
        onChange={(slug) => {
          setUnitSlug(slug);
          setTime("");
        }}
      />

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Data" htmlFor="data">
          <input
            id="data"
            name="data"
            type="date"
            required
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setTime("");
            }}
            className={inputClass}
          />
        </Field>
        <Field
          label="Horário"
          htmlFor="horario"
          hint={date && slots.length === 0 ? "A unidade não abre neste dia." : undefined}
        >
          <select
            id="horario"
            name="horario"
            required
            disabled={!date || slots.length === 0}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={`${inputClass} disabled:opacity-60`}
          >
            <option value="">{date ? "Escolha" : "Escolha a data"}</option>
            {slots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Pessoas" htmlFor="pessoas">
          <select
            id="pessoas"
            name="pessoas"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className={inputClass}
          >
            {Array.from({ length: maxPessoas }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "pessoa" : "pessoas"}
              </option>
            ))}
            <option value="mais">Mais de {maxPessoas}</option>
          </select>
        </Field>
      </div>

      {bigGroup ? (
        <div role="status" className="bg-muted rounded-2xl p-6">
          <p className="font-display text-2xl">Grupo grande? Vamos preparar algo especial.</p>
          <p className="text-muted-foreground mt-2 text-base">
            Para mais de {maxPessoas} pessoas, montamos o espaço e o cardápio com você.
          </p>
          {restaurante.modules.eventos && (
            <Link
              href="/eventos#orcamento"
              className={`${buttonBase} ${buttonVariants.primary} mt-5`}
            >
              Pedir orçamento de evento
            </Link>
          )}
        </div>
      ) : (
        <>
          <Field label="Nome" htmlFor="nome">
            <input id="nome" name="nome" required autoComplete="name" className={inputClass} />
          </Field>
          <Field label="Observações (opcional)" htmlFor="observacoes">
            <textarea
              id="observacoes"
              name="observacoes"
              rows={3}
              placeholder="Aniversário, cadeirinha para criança, restrição alimentar..."
              className={inputClass}
            />
          </Field>

          {error && (
            <p id="reserva-erro" role="alert" className="text-destructive font-semibold">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`${buttonBase} ${buttonVariants.primary} w-full sm:w-auto`}
          >
            Enviar reserva pelo WhatsApp
          </button>
          {sent && (
            <p role="status" className="text-accent font-semibold">
              Abrimos o WhatsApp com sua reserva pronta. É só enviar a mensagem para confirmar.
            </p>
          )}
          <ul aria-label="Antes de reservar" className="text-muted-foreground space-y-1.5 text-sm">
            {restaurante.reservas.avisos.map((aviso) => (
              <li key={aviso} className="flex gap-2">
                <span aria-hidden className="text-primary">
                  ✦
                </span>
                {aviso}
              </li>
            ))}
          </ul>
        </>
      )}
    </form>
  );
}

export function EventForm() {
  const [unitSlug, setUnitSlug] = useState(unidades[0].slug);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const unit = unidades.find((u) => u.slug === unitSlug) ?? unidades[0];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const date = String(data.get("data"));
    if (isPastDate(date, new Date())) return setError("Escolha uma data a partir de hoje.");
    setError("");
    track("evento_enviado", { unidade: unit.slug });
    openWhatsApp(
      unit.whatsapp,
      eventMessage({
        unitName: unit.name,
        type: String(data.get("tipo")),
        date,
        guests: Number(data.get("convidados")),
        name: String(data.get("nome")),
        notes: String(data.get("detalhes") ?? ""),
      }),
    );
    setSent(true);
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <UnitField value={unitSlug} onChange={setUnitSlug} />
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Tipo de evento" htmlFor="tipo">
          <select id="tipo" name="tipo" required className={inputClass}>
            {eventos.tipos.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Data" htmlFor="evento-data">
          <input id="evento-data" name="data" type="date" required className={inputClass} />
        </Field>
        <Field label="Convidados" htmlFor="convidados">
          <input
            id="convidados"
            name="convidados"
            type="number"
            min={1}
            max={500}
            required
            defaultValue={maxPessoas + 5}
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Nome" htmlFor="evento-nome">
        <input id="evento-nome" name="nome" required autoComplete="name" className={inputClass} />
      </Field>
      <Field label="Conte um pouco do evento (opcional)" htmlFor="detalhes">
        <textarea id="detalhes" name="detalhes" rows={4} className={inputClass} />
      </Field>
      {error && (
        <p role="alert" className="text-destructive font-semibold">
          {error}
        </p>
      )}
      <button type="submit" className={`${buttonBase} ${buttonVariants.primary} w-full sm:w-auto`}>
        Pedir orçamento pelo WhatsApp
      </button>
      {sent && (
        <p role="status" className="text-accent font-semibold">
          Abrimos o WhatsApp com seu pedido pronto. É só enviar a mensagem.
        </p>
      )}
    </form>
  );
}
