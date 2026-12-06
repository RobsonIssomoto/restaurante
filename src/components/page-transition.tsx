import { ViewTransition, type ReactNode } from "react";

/**
 * Fade com leve deslize ao trocar de página (navegações com <Link>).
 * Fica em cada page.tsx: o layout persiste e não dispara enter/exit. CSS em globals.css.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      {children}
    </ViewTransition>
  );
}
