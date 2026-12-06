import { restaurante } from "@/config/restaurante";

type App = (typeof restaurante.delivery)[number]["app"];

/**
 * Selos simples com as cores e o nome de cada app (não são os logos oficiais).
 * Para um cliente real, troque pelos arquivos de marca que os apps fornecem aos parceiros.
 */
const badges: Record<App, { bg: string; text: string; content: string; size: string }> = {
  ifood: { bg: "#ea1d2c", text: "#ffffff", content: "iFood", size: "text-[11px]" },
  "99food": { bg: "#ffd100", text: "#1a1a1a", content: "99", size: "text-base" },
};

/** Ícones dos apps de delivery no rodapé; o link "Peça delivery" do cabeçalho rola até aqui. */
export function DeliveryLinks({ className = "" }: { className?: string }) {
  if (!restaurante.modules.delivery) return null;
  return (
    <div id="delivery" className={`scroll-mt-24 ${className}`}>
      <p className="text-on-dark text-sm font-semibold tracking-[0.2em] uppercase">Peça delivery</p>
      <ul className="mt-3 flex gap-3" aria-label="Apps de delivery">
        {restaurante.delivery.map((d) => {
          const b = badges[d.app];
          return (
            <li key={d.app}>
              <a
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pedir pelo ${d.label}`}
                title={d.label}
                style={{ backgroundColor: b.bg, color: b.text }}
                className={`ring-on-dark/0 hover:ring-on-dark/60 grid size-11 place-items-center rounded-full font-extrabold tracking-tight ring-2 transition ${b.size}`}
              >
                <span aria-hidden>{b.content}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Há delivery para mostrar? Usado no link do cabeçalho. */
export const hasDelivery = restaurante.modules.delivery && restaurante.delivery.length > 0;
