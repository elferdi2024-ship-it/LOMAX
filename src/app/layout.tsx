/* filepath: src/app/layout.tsx */
import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Tenor_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  variable: "--font-tenor",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'LOMAX | Proptech Uruguaya - Propiedades con Blindaje Jurídico',
  description: 'La primera plataforma inmobiliaria en Uruguay con validación y auditoría de títulos previa al listado. Compra con seguridad absoluta, sin sorpresas catastrales ni deudas.',
  keywords: ['proptech uruguay', 'inmobiliaria montevideo', 'títulos perfectos', 'compra segura uruguay', 'bienes raices uruguay'],
  openGraph: {
    title: 'LOMAX | Proptech Uruguaya',
    description: 'La primera plataforma inmobiliaria en Uruguay con blindaje y validación jurídica total previa al listado.',
    url: 'https://lomax.com.uy',
    siteName: 'LOMAX Proptech',
    locale: 'es_UY',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`scroll-smooth ${cormorant.variable} ${outfit.variable} ${tenorSans.variable} h-full`}>
      <body className="bg-[#FAF9F6] text-[#1A1D20] font-sans antialiased min-h-full flex flex-col selection:bg-[#0D2C54] selection:text-white">
        {children}
      </body>
    </html>
  );
}



