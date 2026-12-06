import type { Dish, MenuGroup } from "@/content/cardapio";
import type { Review } from "@/content/casa";
import { formatPrice } from "@/lib/reserva";
import type { ReactNode } from "react";
import { ButtonLink } from "./button-link";
import { DietIcons } from "./diet-icons";
import { Photo } from "./photo";

/** Preço único do prato (o primeiro valor, quando há vários). */
function mainPrice(dish: Dish): string {
  const value = Array.isArray(dish.price) ? dish.price.find((p) => p != null) : dish.price;
  return value == null ? "" : formatPrice(value);
}

/** Item do cardápio em linha: nome, ícones, preço(s) e descrição. */
export function MenuItem({
  dish,
  priceLabels,
  heading: Heading = "h4",
}: {
  dish: Dish;
  priceLabels?: string[];
  /** h3 quando o grupo não tem subtítulo, para não pular nível de título. */
  heading?: "h3" | "h4";
}) {
  const prices = Array.isArray(dish.price) ? dish.price : [dish.price];
  return (
    <article className={`border-border border-b ${dish.description ? "py-5" : "py-3"}`}>
      <div className="flex items-baseline gap-3">
        <Heading className="font-display text-xl">{dish.name}</Heading>
        <span aria-hidden className="border-border mb-1 min-w-4 flex-1 border-b border-dotted" />
        {prices.map((p, i) => (
          <p
            key={i}
            className={`font-display text-lg whitespace-nowrap ${priceLabels ? "w-16 text-right" : ""}`}
          >
            {priceLabels && <span className="sr-only">{priceLabels[i]}: </span>}
            {p == null ? <span className="text-muted-foreground">—</span> : formatPrice(p)}
          </p>
        ))}
      </div>
      {dish.description && (
        <p className="text-muted-foreground mt-1 max-w-[60ch] text-base">{dish.description}</p>
      )}
      <DietIcons badges={dish.badges} className="mt-2" />
    </article>
  );
}

/**
 * Grupo do cardápio: subtítulo opcional e a lista, sempre na largura toda do bloco.
 * `twoColumns` vem da categoria (ver `columnsOf`); grupos com colunas de preço ficam em uma.
 */
export function MenuGroupList({
  group,
  id,
  twoColumns = false,
}: {
  group: MenuGroup;
  id?: string;
  twoColumns?: boolean;
}) {
  const twoCols = twoColumns && !group.priceLabels;
  return (
    <div className="mt-12 first:mt-0">
      {group.name && (
        <div className="border-foreground mb-2 flex items-end justify-between gap-4 border-b pb-3">
          <div>
            <h3 id={id} className="text-2xl md:text-3xl">
              {group.name}
            </h3>
            {group.note && <p className="text-muted-foreground mt-1 text-base">{group.note}</p>}
          </div>
          {group.priceLabels && (
            <div aria-hidden className="text-muted-foreground flex gap-3 text-sm">
              {group.priceLabels.map((l) => (
                <span key={l} className="w-16 text-right">
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      <div className={twoCols ? "gap-x-14 lg:columns-2" : ""}>
        {group.dishes.map((d) => (
          <div key={d.name} className="break-inside-avoid">
            <MenuItem dish={d} priceLabels={group.priceLabels} heading={group.name ? "h4" : "h3"} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Cartão de prato com foto grande (destaques e carrossel). */
export function DishCard({ dish, tone = 0 }: { dish: Dish; tone?: number }) {
  return (
    <article className="group">
      <Photo
        alt={dish.name}
        src={dish.image}
        position={dish.imagePosition}
        tone={tone}
        sizes="(min-width: 1024px) 33vw, 80vw"
        className="zoom-on-hover aspect-4/5 rounded-3xl"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl">{dish.name}</h3>
        <p className="font-display text-xl whitespace-nowrap">{mainPrice(dish)}</p>
      </div>
      {dish.description && (
        <p className="text-muted-foreground mt-1 text-base">{dish.description}</p>
      )}
    </article>
  );
}

export function Stars({
  rating,
  className = "text-primary",
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span aria-label={`Nota ${rating} de 5`} className={`tracking-widest ${className}`}>
      {"★".repeat(rating)}
      <span className="text-border">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="bg-card border-border flex h-full flex-col rounded-3xl border p-8">
      <Stars rating={review.rating} />
      <blockquote className="font-display mt-4 flex-1 text-xl leading-snug">
        “{review.text}”
      </blockquote>
      <figcaption className="text-muted-foreground mt-6 text-base">
        <span className="text-foreground font-semibold">{review.author}</span> · {review.when}
      </figcaption>
    </figure>
  );
}

/** Faixa escura de CTA, como no fim da home das referências. */
export function CtaBand({ title, text }: { title: ReactNode; text?: string }) {
  return (
    <section aria-label="Reservar" className="bg-wine text-on-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:py-24">
        <div>
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.5vw,3.25rem)]">{title}</h2>
          {text && <p className="text-on-dark/80 mt-3 max-w-[48ch]">{text}</p>}
        </div>
        {/* Mesmo padrão do hero: botões iguais; no celular, largura toda. */}
        <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row">
          <ButtonLink href="/reservas" variant="light" className="sm:w-52">
            Reservar mesa
          </ButtonLink>
          <ButtonLink href="/cardapio" variant="outline-light" className="sm:w-52">
            Ver cardápio
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/** Faixa que rola sem parar (para com prefers-reduced-motion). */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 px-8">
          <span aria-hidden className="text-primary">
            ✦
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      role="region"
      aria-label={label}
      className="border-border bg-muted font-display overflow-hidden border-y py-5 text-xl md:text-2xl"
    >
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
