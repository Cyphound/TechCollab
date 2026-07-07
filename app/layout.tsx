import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechCollab — Encuentra tu equipo de desarrollo",
  description:
    "Plataforma de matchmaking para estudiantes y egresados de Informática e Ingeniería en Sistemas en Chile. Publica tu idea, encuentra colaboradores y construye proyectos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
