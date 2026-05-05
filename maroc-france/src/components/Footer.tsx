"use client";

import Link from "next/link";
import { Truck, Mail, Phone, MapPin, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-marine-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-marine-600">
                <Truck className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Transport<span className="text-marine-300">Maroc</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Service de livraison de colis depuis la France vers le Maroc. Tarifs transparents et traçabilité garantie.
            </p>
            <div className="flex items-center gap-1 text-amber-400">
              <span className="text-sm">&#9733;</span>
              <span className="text-xs text-gray-400">4.8/5 · Service de confiance</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Liens</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Accueil", href: "/" },
                { label: "Devis", href: "/devis" },
                { label: "Contact", href: "/contact" },
                { label: "Mentions légales", href: "/mentions-legales" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Paiement</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {["CB", "Visa", "Mastercard"].map((m) => (
                <span key={m} className="rounded-md bg-marine-900 px-2.5 py-1 text-xs font-medium text-gray-400 border border-marine-800">
                  {m}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Shield className="h-3.5 w-3.5" />
              SSL sécurisé
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-3.5 w-3.5 text-marine-400" />
                adc.lecolibri@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="h-3.5 w-3.5 text-marine-400" />
                07 53 25 68 97
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-3.5 w-3.5 text-marine-400 mt-0.5" />
                7 Rue de la Noue, 93170 Bagnolet
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-marine-900 pt-8 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Transport Maroc 2. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
