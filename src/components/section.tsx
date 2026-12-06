import type { ReactNode } from "react";

const tones = {
  default: "bg-background",
  muted: "bg-muted",
  dark: "bg-wine text-on-dark",
} as const;

type SectionProps = {
  id: string;
  title: ReactNode;
  /** Rótulo pequeno acima do título, ex.: "Cardápio". */
  eyebrow?: string;
  intro?: string;
  tone?: keyof typeof tones;
  /** Centraliza título e introdução. */
  center?: boolean;
  children?: ReactNode;
};

export function Section({
  id,
  title,
  eyebrow,
  intro,
  tone = "default",
  center = false,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`py-20 md:py-32 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className={`reveal ${center ? "mx-auto text-center" : ""}`}>
          {eyebrow && (
            <Eyebrow center={center} light={tone === "dark"}>
              {eyebrow}
            </Eyebrow>
          )}
          <h2
            id={`${id}-titulo`}
            className={`text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] ${center ? "mx-auto max-w-[22ch]" : "max-w-[20ch]"}`}
          >
            {title}
          </h2>
          {intro && (
            <p
              className={`mt-5 max-w-[56ch] text-xl ${tone === "dark" ? "text-on-dark/80" : "text-muted-foreground"} ${center ? "mx-auto" : ""}`}
            >
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({
  children,
  center = false,
  light = false,
}: {
  children: ReactNode;
  center?: boolean;
  /** Sobre fundo escuro. */
  light?: boolean;
}) {
  return (
    <p
      className={`${light ? "text-on-dark-accent" : "text-primary"} mb-5 flex items-center gap-3 text-base font-semibold tracking-[0.25em] uppercase ${center ? "justify-center" : ""}`}
    >
      {children}
    </p>
  );
}
