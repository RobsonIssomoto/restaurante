import type { Metadata } from "next";
import { AnchorNav } from "@/components/anchor-nav";
import { CtaBand, DishCard, MenuGroupList } from "@/components/blocks";
import { Carousel } from "@/components/carousel";
import { DeliveryLinks } from "@/components/delivery-links";
import { DietLegend } from "@/components/diet-icons";
import { PageTransition } from "@/components/page-transition";
import { Eyebrow } from "@/components/section";
import { cardapio, columnsOf, dishesOf } from "@/content/cardapio";

export const metadata: Metadata = {
  title: "Cardápio",
  description: "Entradas, massas frescas, pratos na brasa, sobremesas e o bar completo.",
};

export default function CardapioPage() {
  return (
    <PageTransition>
      <main>
        <header className="mx-auto max-w-6xl px-6 pt-20 pb-12 md:pt-28">
          <Eyebrow>Cardápio</Eyebrow>
          <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1]">
            O que sai da nossa cozinha
          </h1>
          <p className="text-muted-foreground mt-6 max-w-[56ch] text-xl">
            Massa feita todos os dias, carnes e legumes no fogo de lenha. Os preços estão em reais e
            o cardápio muda com a estação.
          </p>
          <DietLegend className="mt-8" />
          <DeliveryLinks className="mt-6" />
        </header>

        <AnchorNav
          label="Categorias do cardápio"
          links={cardapio.map((c) => ({ href: `#${c.slug}`, label: c.name }))}
        />

        {cardapio.map((cat, ci) => {
          const featured = dishesOf(cat).filter((d) => d.featured);
          return (
            <section
              key={cat.slug}
              id={cat.slug}
              aria-labelledby={`${cat.slug}-titulo`}
              className={`py-16 md:py-24 ${ci % 2 ? "bg-muted" : ""}`}
            >
              <div className="mx-auto max-w-6xl px-6">
                <h2 id={`${cat.slug}-titulo`} className="text-[clamp(2.5rem,5vw,4rem)]">
                  {cat.name}
                </h2>
                {cat.description && (
                  <p className="text-muted-foreground mt-3 text-lg">{cat.description}</p>
                )}

                {/* Fotos só dos destaques: o cardápio completo fica na lista abaixo. */}
                {featured.length > 0 && (
                  <div className="mt-10">
                    <Carousel
                      label={`Destaques: ${cat.name}`}
                      itemClassName="w-[70%] sm:w-[40%] lg:w-[24%]"
                    >
                      {featured.map((d, i) => (
                        <DishCard key={d.name} dish={d} tone={ci + i} />
                      ))}
                    </Carousel>
                  </div>
                )}

                <div className="mt-12">
                  {cat.groups.map((g, gi) => (
                    <MenuGroupList
                      key={g.name ?? gi}
                      group={g}
                      id={g.name ? `${cat.slug}-${gi}` : undefined}
                      twoColumns={columnsOf(cat) === 2}
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <CtaBand title="Bateu a fome?" text="Garanta sua mesa para hoje ou para o fim de semana." />
      </main>
    </PageTransition>
  );
}
