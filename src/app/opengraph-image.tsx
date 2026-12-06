import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { restaurante } from "@/config/restaurante";

// Prévia do link no WhatsApp, Instagram e Facebook. Gerada no build, vale para todas as páginas.
export const alt = `${restaurante.name} ${restaurante.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Lida uma vez, no carregamento do módulo (assim a imagem é gerada no build).
const foto = await readFile(join(process.cwd(), "public/fotos/hero.jpg"), "base64");

export default async function OpengraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", position: "relative" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
      <img
        src={`data:image/jpeg;base64,${foto}`}
        alt=""
        width={1200}
        height={630}
        style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "64px 72px",
          color: "#f8f3ea",
          backgroundImage: "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.15))",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", opacity: 0.85 }}>
          {restaurante.tagline}
        </div>
        <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, marginTop: 12 }}>
          {restaurante.name}
        </div>
        <div style={{ fontSize: 34, marginTop: 24, maxWidth: 900, opacity: 0.9 }}>
          {restaurante.description}
        </div>
      </div>
    </div>,
    size,
  );
}
