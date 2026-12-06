import type { Metadata } from "next";
import { ReservationForm } from "@/components/forms";
import { PageTransition } from "@/components/page-transition";
import { Eyebrow } from "@/components/section";
import { HoursList } from "@/components/units";
import { unidades } from "@/content/unidades";

export const metadata: Metadata = {
  title: "Reservas",
  description: "Escolha a unidade, a data, o horário e quantas pessoas. Confirmação pelo WhatsApp.",
};

export default function ReservasPage() {
  return (
    <PageTransition>
      <main className="mx-auto grid max-w-6xl gap-16 px-6 py-20 md:grid-cols-[3fr_2fr] md:py-28">
        <div>
          <Eyebrow>Reservas</Eyebrow>
          <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1]">Reserve sua mesa</h1>
          <p className="text-muted-foreground mt-6 mb-12 max-w-[50ch] text-xl">
            Só aparecem os horários em que a casa está aberta. Ao enviar, abrimos o WhatsApp com a
            reserva pronta para confirmar.
          </p>
          <ReservationForm />
        </div>

        <aside aria-label="Horários das unidades" className="space-y-8 md:pt-40">
          {unidades.map((u) => (
            <div key={u.slug} className="bg-muted rounded-3xl p-8">
              <h2 className="text-2xl">{u.name}</h2>
              <p className="text-muted-foreground mt-1 mb-5 text-base">
                {u.address}, {u.neighborhood}
              </p>
              <HoursList unit={u} />
            </div>
          ))}
        </aside>
      </main>
    </PageTransition>
  );
}
