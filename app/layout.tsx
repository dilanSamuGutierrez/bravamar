import type { Metadata } from "next";
import { Young_Serif, Onest, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const young = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young",
  display: "swap"
});

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap"
});

const spline = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Bravamar · cebichería & barra nikkei — Barranco, Lima",
  description:
    "Pescado del día de Villa María, leche de tigre que pica lo justo y barra nikkei frente al Pacífico. Bravamar, Bajada de Baños, Barranco.",
  openGraph: {
    title: "Bravamar · cebichería & barra nikkei",
    description: "Del mercado a la barra. Barranco, Lima.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${young.variable} ${onest.variable} ${spline.variable}`}>
      <body className="paper antialiased">{children}</body>
    </html>
  );
}
