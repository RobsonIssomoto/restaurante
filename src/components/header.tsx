"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { navLinks, restaurante } from "@/config/restaurante";
import { buttonBase, buttonVariants } from "./button-link";
import { hasDelivery } from "./delivery-links";

// Rolagem da página como "estado externo": no servidor conta como topo.
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 40;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeScroll, isScrolled, () => false);
  // Na home, sobre o hero: transparente e com texto claro até rolar.
  const overlay = pathname === "/" && !scrolled && !open;

  // Menu em tela cheia no celular: trava a rolagem do fundo e fecha com Esc.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${overlay ? "text-on-dark border-transparent bg-transparent" : "border-border bg-background/90 backdrop-blur-md"}`}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <Link href="/" className="font-display text-2xl leading-none no-underline">
          {restaurante.name}
          <span
            className={`${overlay ? "text-on-dark/75" : "text-muted-foreground"} ml-2 hidden font-sans text-xs tracking-[0.25em] uppercase sm:inline`}
          >
            {restaurante.tagline}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`text-base no-underline ${overlay ? "text-on-dark/85 hover:text-on-dark" : "text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Rola até os ícones de delivery no rodapé. */}
          {hasDelivery && (
            <a
              href="#delivery"
              className={`mr-3 hidden text-sm font-semibold no-underline lg:inline ${overlay ? "text-on-dark/85 hover:text-on-dark" : "text-muted-foreground hover:text-foreground"}`}
            >
              Peça delivery
            </a>
          )}
          <Link
            href="/reservas"
            className={`${buttonBase} ${buttonVariants.primary} px-5 py-3 text-sm`}
          >
            Reservar
          </Link>
          <button
            type="button"
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold md:hidden ${overlay ? "border-on-dark/50" : "border-border"}`}
            aria-expanded={open}
            aria-controls="menu-celular"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-celular"
          className="bg-background text-foreground fixed inset-x-0 top-18 bottom-0 z-30 h-[calc(100svh-4.5rem)] overflow-y-auto px-6 py-10 md:hidden"
        >
          <ul className="space-y-2">
            {[
              { href: "/", label: "Início" },
              ...navLinks,
              { href: "/reservas", label: "Reservas" },
              ...(hasDelivery ? [{ href: "#delivery", label: "Peça delivery" }] : []),
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="font-display aria-[current=page]:text-primary block py-2 text-4xl no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
