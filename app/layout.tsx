import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grecia Joyería — Joyas que cuentan tu historia",
  description: "Joyería artesanal y fina. Anillos, collares, pulseras y más. Grecia Joyería — donde cada pieza brilla con vos.",
  keywords: "joyería, joyas, anillos, collares, pulseras, aretes, oro, plata, joyería artesanal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}