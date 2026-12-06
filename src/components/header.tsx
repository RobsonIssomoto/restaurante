"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, restaurante } from "@/config/restaurante";
import { buttonBase, buttonVariants } from "./button-link";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
      className="border-border bg-background/90 sticky top-0 z-30 border-b backdrop-blur-md"
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <Link href="/" className="font-display text-2xl leading-none no-underline">
          {restaurante.name}
          <span className="text-muted-foreground ml-2 hidden font-sans text-xs tracking-[0.25em] uppercase sm:inline">
            {restaurante.tagline}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground text-base no-underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/reservas"
            className={`${buttonBase} ${buttonVariants.primary} px-5 py-3 text-sm`}
          >
            Reservar
          </Link>
          <button
            type="button"
            className="border-border rounded-full border px-4 py-2.5 text-sm font-semibold md:hidden"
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
          className="bg-background fixed inset-x-0 top-18 bottom-0 z-30 h-[calc(100svh-4.5rem)] overflow-y-auto px-6 py-10 md:hidden"
        >
          <ul className="space-y-2">
            {[
              { href: "/", label: "Início" },
              ...navLinks,
              { href: "/reservas", label: "Reservas" },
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
