"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp, Star, Package, Shield, Clock, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-marine-50/50 via-white to-blue-50/30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-marine-50 border border-marine-100 px-4 py-2 text-sm font-semibold text-marine-800">
              <TrendingUp className="h-4 w-4" />
              500+ colis livrés · 4.8/5
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold text-marine-950 leading-[1.1] tracking-tight">
              De la France jusqu&apos;au
              <br />
              <span className="text-marine-700">sud du Maroc.</span>
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
              De la France vers toutes les villes du Maroc. Tarifs transparents,
              suivi en temps réel, livraison garantie de Tanger à Lagouira.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/devis">
                <span className="inline-flex items-center gap-2 rounded-xl bg-marine-800 px-6 py-3 text-base font-semibold text-white hover:bg-marine-900 transition-colors shadow-lg shadow-marine-800/20">
                  Calculer mon tarif
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link href="/login">
                <span className="inline-flex items-center rounded-xl border-2 border-gray-200 px-6 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Espace client
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full bg-marine-100 border-2 border-white flex items-center justify-center text-xs font-bold text-marine-700">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-sm font-semibold text-gray-700 ml-1">4.8/5</span>
              </div>
            </div>
          </div>

          {/* Right — Casablanca photo */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-marine-900/10 border border-gray-100">
              <img
                src="/hero-casablanca.jpg"
                alt="Casablanca - Mosquée Hassan II"
                className="w-full h-72 md:h-[28rem] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              {/* Badge top right */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold text-gray-900">4.8/5</span>
                </div>
              </div>

              {/* Badge bottom left */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-bold text-gray-900">500+ livrés</span>
                </div>
              </div>

              {/* Badge bottom right */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-marine-700" />
                  <span className="text-sm font-bold text-gray-900">Assuré</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
