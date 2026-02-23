import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "DiagImmo — Comparez les devis diagnostics immobiliers | Gratuit",
    template: "%s | DiagImmo",
  },
  description:
    "Comparez gratuitement les devis de diagnostiqueurs certifiés en France. DPE, Amiante, Plomb, Loi Carrez, Électricité, Gaz. Recevez 3 devis sous 24h.",
  keywords: [
    "diagnostic immobilier",
    "devis diagnostic",
    "DPE",
    "amiante",
    "plomb",
    "loi carrez",
    "diagnostiqueur certifié",
    "comparateur diagnostic",
  ],
  authors: [{ name: "DiagImmo" }],
  creator: "DiagImmo",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "DiagImmo",
    title: "DiagImmo — Comparez les devis diagnostics immobiliers",
    description:
      "Comparez gratuitement les devis de diagnostiqueurs certifiés en France. Recevez 3 devis sous 24h.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DiagImmo — Comparez les devis diagnostics immobiliers",
    description: "Comparez gratuitement. 3 devis sous 24h.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
