import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventForm } from "@/components/forms";
import { PageTransition } from "@/components/page-transition";
import { Photo } from "@/components/photo";
import { Eyebrow, Section } from "@/components/section";
import { restaurante } from "@/config/restaurante";
import { eventos } from "@/content/casa";

export const metadata: Metadata = {
  title: "Eventos e grupos",
  description: eventos.intro,
};

export default function EventosPage() {
  if (!restaurante.modules.eventos) notFound();

  return (
    <PageTransition>
      <main>
        <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <div>
            <Eyebrow>Eventos</Eyebrow>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1]">{eventos.title}</h1>
            <p className="text-muted-foreground mt-6 text-xl">{eventos.intro}</p>
            <ul className="mt-8 space-y-3">
              {eventos.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden className="text-primary">
                    ✦
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Photo
            alt="Mesa comprida posta para um jantar de grupo"
            src="/fotos/eventos.jpg"
            tone={3}
            priority
            className="aspect-4/5 rounded-[2rem]"
          />
        </section>

        <Section
          id="orcamento"
          eyebrow="Orçamento"
          title="Conte sobre o seu evento"
          intro="Respondemos pelo WhatsApp com opções de menu e valores."
          tone="muted"
        >
          <div className="mt-12 max-w-3xl">
            <EventForm />
          </div>
        </Section>
      </main>
    </PageTransition>
  );
}
