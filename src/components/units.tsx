import type { Unit } from "@/content/unidades";
import { groupHours } from "@/lib/horarios";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "./button-link";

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
          <dt className="font-semibold">{row.days}</dt>
          <dd className={row.hours === "Fechado" ? "text-muted-foreground" : ""}>{row.hours}</dd>
        </div>
      ))}
    </dl>
  );
}

export function UnitCard({ unit, showMap = true }: { unit: Unit; showMap?: boolean }) {
  const fullAddress = `${unit.address}, ${unit.neighborhood}, ${unit.city}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.mapQuery)}`;
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(unit.mapQuery)}&navigate=yes`;

  return (
    <article
      aria-labelledby={`unidade-${unit.slug}`}
      className="bg-card border-border grid gap-8 rounded-3xl border p-6 md:grid-cols-2 md:p-10"
    >
      <div>
        <h3 id={`unidade-${unit.slug}`} className="text-3xl">
          {unit.name}
        </h3>
        <address className="text-muted-foreground mt-2 not-italic">{fullAddress}</address>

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
          <a href={`tel:${unit.phone.replace(/\D/g, "")}`} className="font-semibold">
            {unit.phone}
          </a>{" "}
          · WhatsApp:{" "}
          <a
            href={whatsappLink(unit.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold"
          >
            {unit.whatsapp}
          </a>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/reservas">Reservar nesta unidade</ButtonLink>
          <ButtonLink href={mapsUrl} variant="outline" target="_blank" rel="noopener noreferrer">
            Google Maps
          </ButtonLink>
          <ButtonLink href={wazeUrl} variant="outline" target="_blank" rel="noopener noreferrer">
            Waze
          </ButtonLink>
        </div>
      </div>
      {showMap && <MapEmbed query={unit.mapQuery} title={`Mapa: ${unit.name}`} />}
    </article>
  );
}
