import Link from "next/link";
import { CtaBand, DishCard, Marquee, ReviewCard, Stars } from "@/components/blocks";
import { AnchorNav } from "@/components/anchor-nav";
import { ButtonLink } from "@/components/button-link";
import { Carousel } from "@/components/carousel";
import { Gallery } from "@/components/gallery";
import { PageTransition } from "@/components/page-transition";
import { Photo } from "@/components/photo";
import { Eyebrow, Section } from "@/components/section";
import { UnitCard, UnitSummary } from "@/components/units";
import { restaurante } from "@/config/restaurante";
import { destaques } from "@/content/cardapio";
import { avaliacoes, chef, comodidades, eventos, galeria, historia, premios } from "@/content/casa";
import { unidades } from "@/content/unidades";
import { restaurantJsonLd } from "@/lib/seo";

const { modules, google } = restaurante;

const anchors = [
  { href: "#restaurante", label: "O restaurante" },
  { href: "#cardapio", label: "Cardápio" },
  ...(modules.chef ? [{ href: "#chef", label: "Chef" }] : []),
  ...(modules.galeria ? [{ href: "#galeria", label: "Galeria" }] : []),
  ...(modules.avaliacoes ? [{ href: "#avaliacoes", label: "Avaliações" }] : []),
  ...(modules.eventos ? [{ href: "#eventos", label: "Eventos" }] : []),
  { href: "#contato", label: "Contato" },
];

export default function Home() {
  return (
    <PageTransition>
      <main>
        {/* Dados para o Google (endereço, horários, cardápio e reserva). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd(unidades)).replace(/</g, "\\u003c"),
          }}
        />
        {/* Hero em largura total; sobe por baixo do cabeçalho, que fica transparente aqui. */}
        <section aria-labelledby="hero-titulo" className="relative isolate -mt-18">
          <div className="absolute inset-0 -z-10">
            <Photo
              alt="Salão do restaurante à noite, com mesas postas e luz baixa"
              src="/fotos/hero.jpg"
              priority
              className="h-full w-full"
              tone={0}
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/45 to-black/15"
          />
          {/* Escurece o lado do texto sem apagar a foto inteira. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-r from-black/65 via-black/30 to-transparent"
          />
          {/* Sombra no topo para o cabeçalho transparente continuar legível. */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-black/60 to-transparent"
          />
          <div className="text-on-dark mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-6 pt-40 pb-20">
            <p className="text-on-dark mb-5 flex items-center gap-3 text-base font-semibold tracking-[0.25em] uppercase [text-shadow:0_1px_10px_rgb(0_0_0/0.7)]">
              {restaurante.tagline} · desde 2014
            </p>
            <h1
              id="hero-titulo"
              className="max-w-[14ch] text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[1]"
            >
              {historia.title}
            </h1>
            <p className="text-on-dark/85 mt-6 max-w-[46ch] text-xl">{restaurante.description}</p>
            {/* Botões do mesmo tamanho; no celular ocupam a largura toda. */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/reservas" variant="light" className="sm:w-52">
                Reservar mesa
              </ButtonLink>
              <ButtonLink href="/cardapio" variant="outline-light" className="sm:w-52">
                Ver cardápio
              </ButtonLink>
            </div>
          </div>
        </section>

        <AnchorNav label="Nesta página" links={anchors} />

        {/* O restaurante */}
        <section id="restaurante" aria-labelledby="restaurante-titulo" className="py-20 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20">
            <div>
              <Eyebrow>O restaurante</Eyebrow>
              <h2
                id="restaurante-titulo"
                className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]"
              >
                Uma casa para comer bem e ficar mais um pouco
              </h2>
              <p className="text-muted-foreground mt-6 text-xl">{historia.short}</p>
              {/* Prêmios em destaque: argumento de confiança logo no começo. */}
              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {premios.slice(0, 2).map((p) => (
                  <li key={p.title} className="border-primary border-t-2 pt-4">
                    <span className="font-display text-primary block text-4xl">{p.year}</span>
                    <span className="mt-2 block font-semibold">{p.title}</span>
                    <span className="text-muted-foreground block text-sm">{p.source}</span>
                  </li>
                ))}
              </ul>
              <Link href="/sobre" className="text-primary mt-8 inline-block font-semibold">
                Nossa história →
              </Link>
            </div>
            <Photo
              alt="Cozinha aberta com chefs finalizando pratos"
              src="/fotos/cozinha.jpg"
              tone={1}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="reveal aspect-4/5 rounded-[2rem]"
            />
          </div>
        </section>

        <Marquee label="Destaques da casa" items={comodidades} />

        <Section
          id="cardapio"
          eyebrow="Cardápio"
          title="Os pratos que fazem a casa"
          intro="Uma seleção do nosso cardápio, que muda com a estação."
        >
          <div className="mt-12">
            <Carousel label="Pratos em destaque">
              {destaques.map((d, i) => (
                <DishCard key={d.name} dish={d} tone={i} />
              ))}
            </Carousel>
          </div>
          <ButtonLink href="/cardapio" className="mt-10">
            Ver cardápio completo
          </ButtonLink>
        </Section>

        {modules.chef && (
          <Section id="chef" eyebrow="Chef" title={chef.name} tone="muted">
            {/* Foto grande e a frase do chef em destaque (antes era uma seção à parte). */}
            <div className="mt-10 grid items-center gap-12 md:grid-cols-2 md:gap-20">
              <Photo
                alt={`Retrato de ${chef.name}`}
                src="/fotos/chef.jpg"
                tone={2}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="reveal aspect-4/5 rounded-[2rem]"
              />
              <div className="reveal">
                <p className="text-primary font-semibold">{chef.role}</p>
                <blockquote className="font-display mt-6 text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight">
                  “{historia.quote.text}”
                </blockquote>
                {chef.bio.map((p) => (
                  <p key={p} className="text-muted-foreground mt-6 text-lg">
                    {p}
                  </p>
                ))}
                <Link href="/sobre#chef" className="text-primary mt-8 inline-block font-semibold">
                  Conhecer o chef →
                </Link>
              </div>
            </div>
          </Section>
        )}

        {modules.galeria && (
          <Section id="galeria" eyebrow="Galeria" title="Ambientes">
            <div className="mt-12">
              <Gallery items={galeria} />
            </div>
          </Section>
        )}

        {/* Única seção vinho no meio da página: quebra a sequência de fundos claros. */}
        {modules.avaliacoes && (
          <Section id="avaliacoes" eyebrow="Avaliações" title="Quem esteve aqui" tone="dark">
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
              <Stars rating={Math.round(google.rating)} className="text-on-dark-accent" />
              <span>
                <strong>{google.rating.toFixed(1).replace(".", ",")} no Google</strong> ·{" "}
                {google.total.toLocaleString("pt-BR")} avaliações
              </span>
              <a
                href={google.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-dark-accent font-semibold"
              >
                Ver todas no Google →
              </a>
            </p>
            <div className="text-foreground mt-10">
              <Carousel label="Avaliações" itemClassName="w-[85%] sm:w-[48%] lg:w-[32%]">
                {avaliacoes.map((r) => (
                  <ReviewCard key={r.author} review={r} />
                ))}
              </Carousel>
            </div>
          </Section>
        )}

        {modules.eventos && (
          <section id="eventos" aria-labelledby="eventos-titulo" className="py-20 md:py-32">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20">
              <Photo
                alt="Mesa comprida posta para um jantar de grupo"
                src="/fotos/eventos.jpg"
                tone={3}
                className="reveal aspect-4/3 rounded-[2rem] md:order-2"
              />
              <div>
                <Eyebrow>Eventos</Eyebrow>
                <h2
                  id="eventos-titulo"
                  className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]"
                >
                  {eventos.title}
                </h2>
                <p className="text-muted-foreground mt-6 text-xl">{eventos.intro}</p>
                <ButtonLink href="/eventos" className="mt-8">
                  Conhecer o salão
                </ButtonLink>
              </div>
            </div>
          </section>
        )}

        {/* Com várias casas, a home mostra só o resumo; os detalhes ficam em /unidades. */}
        <Section
          id="contato"
          eyebrow="Contato"
          title={unidades.length > 1 ? "Nossas casas" : "Onde estamos"}
          tone="muted"
        >
          {unidades.length > 1 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {unidades.map((u) => (
                <UnitSummary key={u.slug} unit={u} />
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <UnitCard unit={unidades[0]} />
            </div>
          )}
        </Section>

        <CtaBand
          title="Sua mesa está esperando"
          text="Reserve em menos de um minuto e confirme pelo WhatsApp."
        />
      </main>
    </PageTransition>
  );
}
