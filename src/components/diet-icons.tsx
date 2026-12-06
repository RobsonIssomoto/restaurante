import type { ReactNode } from "react";
import { badgeLabels, type Badge } from "@/content/cardapio";

type IconBadge = Badge;
const iconBadges: IconBadge[] = ["vegetariano", "vegano", "sem-gluten"];

const colors: Record<IconBadge, string> = {
  vegetariano: "text-leaf",
  vegano: "text-leaf",
  "sem-gluten": "text-foreground/75",
};

const paths: Record<IconBadge, ReactNode> = {
  // Folha.
  vegetariano: (
    <>
      <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z" />
      <path d="M5 19 13 11" />
    </>
  ),
  // Broto de duas folhas.
  vegano: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12C12 7 9 4 4 4c0 5 3 8 8 8Z" />
      <path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z" />
    </>
  ),
  // Trigo cortado (padrão para "sem glúten").
  "sem-gluten": (
    <>
      <path d="M12 21V8" />
      <path d="M12 8c-2-1-3-3-3-5 2 1 3 3 3 5Zm0 0c2-1 3-3 3-5-2 1-3 3-3 5Z" />
      <path d="M12 13c-2-1-3.5-2.5-3.5-4.5 2 .5 3.5 2.5 3.5 4.5Zm0 0c2-1 3.5-2.5 3.5-4.5-2 .5-3.5 2.5-3.5 4.5Z" />
      <path d="M12 18c-2-1-3.5-2.5-3.5-4.5 2 .5 3.5 2.5 3.5 4.5Zm0 0c2-1 3.5-2.5 3.5-4.5-2 .5-3.5 2.5-3.5 4.5Z" />
      <path d="M4 4l16 16" />
    </>
  ),
};

export function DietIcon({
  badge,
  className = "size-5",
}: {
  badge: IconBadge;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${colors[badge]} ${className}`}
    >
      {paths[badge]}
    </svg>
  );
}

/** Ícones de um prato, com o nome do selo para leitores de tela e ao passar o mouse. */
export function DietIcons({ badges, className = "" }: { badges?: Badge[]; className?: string }) {
  const list = iconBadges.filter((b) => badges?.includes(b));
  if (!list.length) return null;
  return (
    <ul className={`flex items-center gap-1.5 ${className}`} aria-label="Selos">
      {list.map((b) => (
        <li key={b} title={badgeLabels[b]}>
          <DietIcon badge={b} className="size-4" />
          <span className="sr-only">{badgeLabels[b]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Legenda dos ícones. */
export function DietLegend({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Legenda dos ícones"
      className={`text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 text-base ${className}`}
    >
      {iconBadges.map((b) => (
        <li key={b} className="flex items-center gap-2">
          <DietIcon badge={b} />
          {badgeLabels[b]}
        </li>
      ))}
    </ul>
  );
}
