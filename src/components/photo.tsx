import Image from "next/image";

type PhotoProps = {
  alt: string;
  /** Caminho em /public. Sem ele, mostra um placeholder com a descrição da foto. */
  src?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Varia o tom do placeholder para fotos vizinhas não ficarem iguais. */
  tone?: number;
  /** Ponto de foco do recorte (CSS object-position). */
  position?: string;
};

const placeholderTones = [
  "from-primary to-wine",
  "from-accent to-wine",
  "from-wine-soft to-primary",
  "from-primary-hover to-accent",
];

export function Photo({
  alt,
  src,
  className = "",
  sizes = "100vw",
  priority,
  tone = 0,
  position,
}: PhotoProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          // Next 16: "priority" foi descontinuado; foto principal carrega já e com prioridade.
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-linear-to-br ${placeholderTones[tone % placeholderTones.length]} ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 [background-image:radial-gradient(circle_at_30%_20%,white_0,transparent_45%)] opacity-20"
      />
      <span
        aria-hidden
        className="text-on-dark/70 absolute right-4 bottom-3 left-4 text-xs tracking-wide"
      >
        Foto: {alt}
      </span>
    </div>
  );
}
