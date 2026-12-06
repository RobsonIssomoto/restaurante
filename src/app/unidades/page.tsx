import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { Eyebrow } from "@/components/section";
import { UnitCard } from "@/components/units";
import { unidades } from "@/content/unidades";

const plural = unidades.length > 1;

export const metadata: Metadata = {
  title: plural ? "Unidades" : "Onde estamos",
  description: "Endereços, horários, mapa e como chegar.",
};

export default function UnidadesPage() {
  return (
    <PageTransition>
      <main className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Eyebrow>{plural ? "Unidades" : "Onde estamos"}</Eyebrow>
        <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1]">
          {plural ? `${unidades.length} casas, a mesma cozinha` : "Venha nos visitar"}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[52ch] text-xl">
          Horários, comodidades e o caminho até a sua mesa.
        </p>
        <div className="mt-14 space-y-8">
          {unidades.map((u) => (
            <UnitCard key={u.slug} unit={u} />
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
