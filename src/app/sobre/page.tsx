import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks";
import { PageTransition } from "@/components/page-transition";
import { Photo } from "@/components/photo";
import { Eyebrow, Section } from "@/components/section";
import { restaurante } from "@/config/restaurante";
import { chef, historia, premios } from "@/content/casa";

export const metadata: Metadata = {
  title: "Sobre",
  description: historia.short,
};

export default function SobrePage() {
  return (
    <PageTransition>
      <main>
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Eyebrow>Sobre</Eyebrow>
          <h1 className="max-w-[16ch] text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1]">
            {historia.title}
          </h1>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-20">
            <Photo
              alt="Fachada do restaurante ao entardecer"
              src="/fotos/fachada.jpg"
              tone={1}
              priority
              className="aspect-4/3 rounded-[2rem]"
            />
            <div className="space-y-5 text-xl">
              {historia.paragraphs.map((p) => (
                <p key={p} className="text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {restaurante.modules.chef && (
          <Section id="chef" eyebrow="Chef" title={chef.name} tone="muted">
            <div className="mt-10 grid items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-20">
              <Photo
                alt={`Retrato de ${chef.name}`}
                src="/fotos/chef.jpg"
                tone={2}
                className="aspect-3/4 rounded-[2rem]"
              />
              <div>
                <p className="text-primary font-semibold">{chef.role}</p>
                {chef.bio.map((p) => (
                  <p key={p} className="text-muted-foreground mt-4 text-xl">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Section>
        )}

        <Section id="premios" eyebrow="Reconhecimento" title="Prêmios">
          <ul className="border-border mt-12 border-t">
            {premios.map((p) => (
              <li
                key={p.title}
                className="border-border grid gap-1 border-b py-6 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-primary text-3xl">{p.year}</span>
                <span className="font-display text-2xl">{p.title}</span>
                <span className="text-muted-foreground text-base">{p.source}</span>
              </li>
            ))}
          </ul>
        </Section>

        <CtaBand title="Venha nos conhecer" />
      </main>
    </PageTransition>
  );
}
