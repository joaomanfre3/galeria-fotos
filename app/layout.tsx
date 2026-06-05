import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Galeria de Fotos",
  description:
    "Uma galeria de fotos bonitas em grade, com tela cheia, navegação, busca por autor, favoritos e download. Imagens gratuitas, sem cadastro.",
  applicationName: "Galeria de Fotos",
  openGraph: {
    title: "Galeria de Fotos",
    description: "Galeria de fotos com tela cheia, favoritos e download. Sem cadastro.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
