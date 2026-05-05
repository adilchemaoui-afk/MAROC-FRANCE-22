"use client";

import { supabase } from "@/lib/supabase";
import { useState } from "react";
import Link from "next/link";
import { Truck, ArrowLeft, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="min-h-screen flex bg-marine-50/30">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img src="/moroccan-arch.jpg" alt="Arc marocain" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-marine-900/30" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">Transport<span className="text-white/70">Maroc</span></span>
          </Link>
          <div>
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">Vos colis au Maroc,<br />sans friction.</h2>
            <p className="text-white/70">Connectez-vous pour suivre vos envois et consulter vos devis en temps réel.</p>
          </div>
          <p className="text-sm text-white/50">&copy; {new Date().getFullYear()} Transport Maroc 2</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden flex items-center gap-2.5 justify-center mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-marine-800">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-marine-950">Transport<span className="text-marine-600">Maroc</span></span>
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-gray-900">Espace Client</h1>
            <p className="mt-2 text-sm text-gray-500">Connectez-vous pour accéder à votre tableau de bord.</p>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 text-center">
              {error}
            </div>
          )}

          <div className="rounded-2xl bg-white p-6 md:p-8 shadow-xl border border-gray-100 space-y-5">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Votre mot de passe"
                    className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 pr-10 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-marine-600 focus:ring-marine-500" />
                  <span className="text-gray-600">Se souvenir de moi</span>
                </label>
                <button type="button" className="text-marine-700 font-medium hover:underline">Mot de passe oublié ?</button>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-marine-700 hover:bg-marine-800 text-white font-semibold rounded-xl shadow-lg shadow-marine-700/20 transition-colors disabled:opacity-50"
              >
                {isLoading ? "Connexion..." : "Se connecter"}
              </button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
              <div className="relative flex justify-center text-xs"><span className="bg-white px-3 text-gray-400 uppercase">ou</span></div>
            </div>

            <Link href="/register">
              <button className="w-full h-12 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                Créer un compte
              </button>
            </Link>
          </div>

          <Link href="/" className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft className="h-4 w-4" />Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
