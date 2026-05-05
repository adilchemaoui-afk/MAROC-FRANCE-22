"use client";

import Link from "next/link";
import { XCircle, ArrowRight, CreditCard } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-marine-50/30 p-4">
      <div className="max-w-md w-full">
        <div className="rounded-3xl bg-white p-10 shadow-xl border border-gray-100 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Paiement annulé</h1>
          <p className="text-gray-500 mb-6">Le paiement a été annulé ou n'a pas pu être traité. Votre devis est toujours disponible dans votre espace client.</p>
          <div className="space-y-3">
            <Link href="/dashboard">
              <span className="block w-full h-12 bg-marine-700 hover:bg-marine-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 cursor-pointer">
                <CreditCard className="h-4 w-4" /> Réessayer le paiement
              </span>
            </Link>
            <Link href="/">
              <span className="block w-full h-12 border-2 border-gray-200 text-gray-700 rounded-xl font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50">
                Retour à l'accueil <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
