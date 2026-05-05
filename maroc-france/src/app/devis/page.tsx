import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DevisForm } from "@/components/DevisForm";
import { Calculator, ArrowRight, Info } from "lucide-react";
import Link from "next/link";

export default function DevisPage() {
  return (
    <div className="min-h-screen bg-marine-50/30">
      <Navbar />
      <main>
        <div className="pt-12 pb-8">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-2 text-sm font-semibold text-marine-700 mb-5">
              <Calculator className="h-4 w-4" />
              Devis gratuit en ligne
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-marine-950 mb-3">Votre devis personnalisé</h1>
            <p className="text-gray-500 max-w-lg mx-auto">Remplissez le formulaire. Le prix est calculé automatiquement selon le poids et la destination.</p>
          </div>
        </div>

        <div className="pb-12">
          <DevisForm />
        </div>

        <div className="pb-16">
          <div className="mx-auto max-w-2xl px-4">
            <div className="rounded-2xl bg-white p-6 border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Info className="h-4 w-4 text-marine-600" />
                Grille tarifaire indicative
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="text-left pb-2 font-medium">Type</th>
                      <th className="text-right pb-2 font-medium">Base</th>
                      <th className="text-right pb-2 font-medium">+/kg</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr><td className="py-2 text-gray-700">Lettre / Document</td><td className="py-2 text-right font-medium">5,00 €</td><td className="py-2 text-right text-gray-400">—</td></tr>
                    <tr><td className="py-2 text-gray-700">Colis standard</td><td className="py-2 text-right font-medium">15,00 €</td><td className="py-2 text-right text-gray-400">+3,00 €</td></tr>
                    <tr><td className="py-2 text-gray-700">High-tech / Fragile</td><td className="py-2 text-right font-medium">25,00 €</td><td className="py-2 text-right text-gray-400">+5,00 €</td></tr>
                    <tr><td className="py-2 text-gray-700">Produits du terroir</td><td className="py-2 text-right font-medium">20,00 €</td><td className="py-2 text-right text-gray-400">+4,00 €</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-400 mt-3">* Prix indicatifs TTC. Le tarif final peut varier selon les dimensions exactes.</p>
              <Link href="/" className="inline-flex items-center gap-1 text-sm text-marine-700 font-medium mt-3 hover:underline">
                Voir les tarifs par ville <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
