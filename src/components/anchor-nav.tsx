"use client";

import { useEffect, useRef, useState } from "react";

type AnchorLink = { href: string; label: string };

/**
 * Sub-navegação por âncoras, fixa abaixo do header (como no Baretto).
 * Destaca a seção visível e, no celular, rola a barra para manter o item ativo à vista.
 */
export function AnchorNav({ label, links }: { label: string; links: AnchorLink[] }) {
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    // Conta como ativa a seção que cruza a faixa logo abaixo das barras fixas.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>(`a[href="${active}"]`);
    const ul = list.current;
    if (!link || !ul) return;
    ul.scrollTo({ left: link.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="border-border bg-background/95 sticky top-18 z-20 border-b backdrop-blur-md"
    >
      <ul
        ref={list}
        className="no-scrollbar relative mx-auto flex max-w-6xl gap-7 overflow-x-auto px-6"
      >
        {links.map((l) => (
          <li key={l.href} className="shrink-0">
            <a
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              className="text-muted-foreground hover:text-foreground aria-[current=location]:text-primary aria-[current=location]:border-primary block border-b-2 border-transparent py-4 text-sm font-semibold tracking-[0.15em] uppercase no-underline"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
