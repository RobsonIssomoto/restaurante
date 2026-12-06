"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Photo } from "./photo";

type GalleryItem = { alt: string; src?: string };

/**
 * Posição de cada foto no mosaico, repetindo a cada 6:
 * uma grande, duas pequenas, uma larga e duas médias.
 */
const spans = [
  "col-span-2 md:row-span-2 aspect-4/3 md:aspect-auto",
  "aspect-square",
  "aspect-square",
  "col-span-2 aspect-2/1",
  "md:col-span-2 aspect-square md:aspect-2/1",
  "md:col-span-2 aspect-square md:aspect-2/1",
];

/** Mosaico de fotos; ao tocar, abre em tela cheia com setas, Esc e teclado. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function move(step: 1 | -1) {
    setIndex((i) => (i === null ? i : (i + step + items.length) % items.length));
  }

  // Setas do teclado enquanto a foto está aberta (Esc já fecha o <dialog>).
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map((item, i) => (
          <li key={item.alt} className={`reveal ${spans[i % spans.length]}`}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar foto: ${item.alt}`}
              className="group block size-full cursor-zoom-in"
            >
              <Photo
                alt={item.alt}
                src={item.src}
                tone={i}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="zoom-on-hover size-full rounded-2xl md:rounded-3xl"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {current && (
          <div className="text-on-dark relative flex size-full flex-col items-center justify-center gap-4 p-4 md:p-12">
            <div className="relative size-full">
              {current.src ? (
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              ) : (
                <Photo alt={current.alt} tone={index ?? 0} className="size-full rounded-3xl" />
              )}
            </div>
            <p className="text-on-dark/80 text-center text-base">
              {current.alt} · {(index ?? 0) + 1} de {items.length}
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="bg-background/90 text-foreground absolute top-4 right-4 rounded-full px-4 py-2 text-sm font-semibold"
            >
              Fechar
            </button>
            <LightboxArrow label="Foto anterior" side="left" onClick={() => move(-1)} />
            <LightboxArrow label="Próxima foto" side="right" onClick={() => move(1)} />
          </div>
        )}
      </dialog>
    </>
  );
}

function LightboxArrow({
  label,
  side,
  onClick,
}: {
  label: string;
  side: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`bg-background/90 text-foreground absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full ${side === "left" ? "left-3 md:left-6" : "right-3 md:right-6"}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-5 ${side === "left" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  );
}
