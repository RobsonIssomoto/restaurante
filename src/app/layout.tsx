import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { restaurante } from "@/config/restaurante";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const fullName = `${restaurante.name} ${restaurante.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(restaurante.url),
  title: { default: fullName, template: `%s | ${restaurante.name}` },
  description: restaurante.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: fullName,
    title: fullName,
    description: restaurante.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
        {/* Visitas por página (grátis na Vercel, sem cookies). Fora da Vercel não faz nada. */}
        <Analytics />
      </body>
    </html>
  );
}
