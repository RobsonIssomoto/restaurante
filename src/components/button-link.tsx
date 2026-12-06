import Link from "next/link";
import type { ComponentProps } from "react";

export const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  outline: "border border-current hover:bg-foreground/5",
  light: "bg-on-dark text-wine hover:bg-white",
  "outline-light": "border border-on-dark/70 text-on-dark hover:bg-white/10",
} as const;

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base leading-none font-semibold no-underline transition-colors";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof buttonVariants;
};

/** Link com cara de botão. Usa <Link> para rotas internas; serve também para externos. */
export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <Link className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...props} />;
}
