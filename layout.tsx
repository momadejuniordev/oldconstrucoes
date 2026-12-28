import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "OLD Construções | Engenharia, Construção e Infraestrutura",
    template: "%s | OLD Construções",
  },
  description:
    "A OLD Construções é uma empresa moçambicana de engenharia civil e construção sediada em Tete, especializada em obras públicas e privadas, estradas, pontes, mineração e aluguer de equipamentos.",
  keywords: [
    "OLD Construções",
    "Engenharia Civil Moçambique",
    "Construção Tete",
    "Estradas e Pontes Moçambique",
    "Desenvolvimento de Infraestruturas",
    "Aluguer de Equipamentos Tete",
  ],
  openGraph: {
    title: "OLD Construções | Engenharia, Construção e Infraestrutura",
    description:
      "Soluções de engenharia e desenvolvimento de infraestruturas impulsionadas pela experiência, precisão e compromisso com a excelência.",
    url: "https://oldconstrucoes.co.mz",
    siteName: "OLD Construções",
    locale: "pt_MZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "OLD Construções",
    url: "https://oldconstrucoes.co.mz",
    foundingDate: "2017",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida da Independência, Bairro Josina Machel",
      addressLocality: "Tete",
      addressRegion: "Província de Tete",
      addressCountry: "MZ",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+258-84-901-8812",
      email: "comercial@oldconstrucoes.co.mz",
      contactType: "customer service",
    },
  };

  return (
    <html
      lang="pt"
      className={`${manrope.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#151918]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
