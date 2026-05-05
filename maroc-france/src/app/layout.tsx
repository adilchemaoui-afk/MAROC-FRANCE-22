import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Transport Maroc 2 — Colis France Maroc",
  description: "Transport de colis, lettres, high-tech et produits du terroir entre le Maroc et la France. Devis gratuit, suivi en temps réel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased text-gray-900 bg-white">{children}</body>
    </html>
  );
}
