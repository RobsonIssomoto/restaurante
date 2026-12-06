import { restaurante } from "@/config/restaurante";

/**
 * "Peça em casa" com os apps de delivery do restaurante (só o nome, sem logo
 * das marcas). Some sozinho com o módulo desligado ou sem apps na configuração.
 */
export function DeliveryLinks({
  tone = "light",
  className = "",
}: {
  /** "dark" para fundo escuro (rodapé). */
  tone?: "light" | "dark";
  className?: string;
}) {
  const { modules } = restaurante;
  // Tipo largo: com "as const" o TS sabe o tamanho exato e acharia o teste inútil.
  const delivery: readonly { label: string; url: string }[] = restaurante.delivery;
  if (!modules.delivery || delivery.length === 0) return null;

  const pill =
    tone === "dark"
      ? "border-on-dark/30 text-on-dark hover:bg-on-dark/10"
      : "border-border text-foreground hover:bg-muted";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span
        className={`mr-1 text-sm font-semibold ${tone === "dark" ? "text-on-dark" : "text-foreground"}`}
      >
        Peça em casa:
      </span>
      {delivery.map((app) => (
        <a
          key={app.label}
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-full border px-4 py-1.5 text-sm font-semibold no-underline transition-colors ${pill}`}
        >
          {app.label}
        </a>
      ))}
    </div>
  );
}
