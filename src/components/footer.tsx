import Link from "next/link";
import { navLinks, restaurante } from "@/config/restaurante";
import { unidades } from "@/content/unidades";
import { groupHours } from "@/lib/horarios";
import { DeliveryLinks } from "./delivery-links";
import { SocialLinks } from "./social-icons";
import { HoursText } from "./units";

export function Footer() {
  return (
    <footer className="bg-wine text-on-dark/80 text-base">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="font-display text-on-dark text-3xl no-underline">
            {restaurante.name}
          </Link>
          <p className="mt-3 max-w-[30ch]">{restaurante.description}</p>
          <SocialLinks className="mt-6" />
          <DeliveryLinks tone="dark" className="mt-6" />
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-on-dark font-sans text-sm font-semibold tracking-[0.2em] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2">
            {[...navLinks, { href: "/reservas", label: "Reservas" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-on-dark no-underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {unidades.map((u) => (
          <div key={u.slug}>
            <h2 className="text-on-dark font-sans text-sm font-semibold tracking-[0.2em] uppercase">
              {u.name}
            </h2>
            <address className="mt-4 not-italic">
              {u.address}
              <br />
              {u.neighborhood}, {u.city}
            </address>
            <ul className="mt-3 space-y-1 text-sm">
              {groupHours(u.hours).map((row) => (
                <li key={row.days}>
                  <span className="text-on-dark">{row.days}:</span> <HoursText hours={row.hours} />
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm">
              <a href={`tel:${u.phone.replace(/\D/g, "")}`} className="hover:text-on-dark">
                {u.phone}
              </a>
            </p>
          </div>
        ))}
      </div>

      <div className="border-on-dark/15 border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-6 text-sm">
          <span>© {restaurante.name}. Restaurante fictício para demonstração.</span>
        </div>
      </div>
    </footer>
  );
}
