import Link from "next/link";
import type { Unit } from "@/content/unidades";
import { groupHours } from "@/lib/horarios";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "./button-link";
import { OpenNow } from "./open-now";

/** Google Maps Embed sem chave de API (gratuito). */
export function MapEmbed({ query, title }: { query: string; title: string }) {
  return (
    <iframe
      title={title}
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="border-border aspect-4/3 w-full rounded-2xl border"
    />
  );
}

export function HoursList({ unit }: { unit: Unit }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-base">
      {groupHours(unit.hours).map((row) => (
        <div key={row.days} className="contents">
          <dt className="font-semibold whitespace-nowrap">{row.days}</dt>
          <dd className={row.hours === "Fechado" ? "text-muted-foreground" : ""}>
            <HoursText hours={row.hours} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Cada faixa ("12h às 15h") fica inteira numa linha; só quebra entre as faixas. */
export function HoursText({ hours }: { hours: string }) {
  return hours.split(" · ").map((range, i) => (
    <span key={range}>
      {i > 0 && " · "}
      <span className="whitespace-nowrap">{range}</span>
    </span>
  ));
}

export function UnitCard({ unit, showMap = true }: { unit: Unit; showMap?: boolean }) {
  const fullAddress = `${unit.address}, ${unit.neighborhood}, ${unit.city}`;

  return (
    <article
      id={unit.slug}
      aria-labelledby={`unidade-${unit.slug}`}
      className="bg-card border-border grid scroll-mt-28 gap-8 rounded-3xl border p-6 md:grid-cols-2 md:p-10"
    >
      <div>
        <h3 id={`unidade-${unit.slug}`} className="text-3xl">
          {unit.name}
        </h3>
        <address className="text-muted-foreground mt-2 not-italic">{fullAddress}</address>
        <OpenNow hours={unit.hours} className="mt-4" />

        <h4 className="mt-6 mb-2 text-sm font-semibold tracking-[0.2em] uppercase">Horários</h4>
        <HoursList unit={unit} />

        <h4 className="mt-6 mb-2 text-sm font-semibold tracking-[0.2em] uppercase">A casa</h4>
        <ul className="text-muted-foreground space-y-1 text-base">
          <li>Capacidade para {unit.capacity} pessoas</li>
          {unit.amenities.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>

        <p className="mt-6 text-base">
          Telefone:{" "}
          <a
            href={`tel:${unit.phone.replace(/\D/g, "")}`}
            className="font-semibold whitespace-nowrap"
          >
            {unit.phone}
          </a>{" "}
          · WhatsApp:{" "}
          <a
            href={whatsappLink(unit.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold whitespace-nowrap"
          >
            {unit.whatsapp}
          </a>
        </p>

        <UnitButtons unit={unit} />
      </div>
      {showMap && <MapEmbed query={unit.mapQuery} title={`Mapa: ${unit.name}`} />}
    </article>
  );
}

const mapsUrlOf = (unit: Unit) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.mapQuery)}`;

/** Reservar e Google Maps: mesma largura lado a lado; sem espaço, cada um ocupa a linha. */
function UnitButtons({ unit }: { unit: Unit }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <ButtonLink href="/reservas" className="flex-1 basis-56 px-5 whitespace-nowrap">
        Reservar nesta unidade
      </ButtonLink>
      <ButtonLink
        href={mapsUrlOf(unit)}
        variant="outline"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 basis-56 px-5 whitespace-nowrap"
      >
        Ver no Google Maps
      </ButtonLink>
    </div>
  );
}

/** Versão curta para a home: o essencial e um link para os detalhes em /unidades. */
export function UnitSummary({ unit }: { unit: Unit }) {
  return (
    <article
      aria-labelledby={`resumo-${unit.slug}`}
      className="bg-card border-border reveal flex flex-col rounded-3xl border p-6 md:p-8"
    >
      <h3 id={`resumo-${unit.slug}`} className="text-3xl">
        {unit.name}
      </h3>
      <address className="text-muted-foreground mt-2 not-italic">
        {unit.address}, {unit.neighborhood}
      </address>
      <OpenNow hours={unit.hours} className="mt-4 self-start" />
      <p className="mt-4 text-base">
        <a href={`tel:${unit.phone.replace(/\D/g, "")}`} className="font-semibold">
          {unit.phone}
        </a>
      </p>
      <div className="mt-auto">
        <UnitButtons unit={unit} />
        <Link
          href={`/unidades#${unit.slug}`}
          className="text-primary mt-5 inline-block font-semibold"
        >
          Horários, mapa e estrutura →
        </Link>
      </div>
    </article>
  );
}
