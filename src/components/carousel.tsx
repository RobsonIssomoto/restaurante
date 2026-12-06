"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type CarouselProps = {
  label: string;
  children: ReactNode[];
  /** Largura de cada item, em classes Tailwind. */
  itemClassName?: string;
};

/**
 * Carrossel com scroll-snap em CSS, mais setas para quem usa mouse.
 * No celular continua deslizando com o dedo; a lista também rola pelo teclado.
 */
export function Carousel({
  label,
  children,
  itemClassName = "w-[80%] sm:w-[45%] lg:w-[32%]",
}: CarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function update() {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // O scroll-px-6 alinha o encaixe com o recuo lateral, então o início é scrollLeft 0.
    const sync = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function go(direction: 1 | -1) {
    const el = track.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (!el || !item) return;
    // Anda um item por clique (largura do item + o gap de 1rem).
    el.scrollBy({ left: direction * (item.offsetWidth + 16), behavior: "smooth" });
  }

  const arrow =
    "bg-background/90 text-foreground absolute top-[40%] z-10 hidden size-11 -translate-y-1/2 md:grid place-items-center rounded-full shadow-lg backdrop-blur transition hover:bg-white disabled:pointer-events-none disabled:opacity-0";

  return (
    <div className="relative">
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto scroll-smooth px-6 pb-2"
      >
        {children.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Anterior"
        onClick={() => go(-1)}
        disabled={atStart}
        className={`${arrow} left-2 md:-left-5`}
      >
        <Chevron className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Próximo"
        onClick={() => go(1)}
        disabled={atEnd}
        className={`${arrow} right-2 md:-right-5`}
      >
        <Chevron />
      </button>
    </div>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
