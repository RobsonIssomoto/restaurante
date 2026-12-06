import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-center px-6 py-24">
      <h1 className="text-[clamp(2.5rem,6vw,4.5rem)]">Esta página saiu do cardápio.</h1>
      <p className="text-muted-foreground mt-4 max-w-[50ch]">
        O endereço pode ter mudado ou sido digitado errado.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/" className="sm:w-60">
          Voltar para o início
        </ButtonLink>
        <ButtonLink href="/cardapio" variant="outline" className="sm:w-60">
          Ver cardápio
        </ButtonLink>
      </div>
    </main>
  );
}
