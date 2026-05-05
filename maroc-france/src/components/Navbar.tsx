"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Truck, Menu, X, User, LogOut, LayoutDashboard, Package } from "lucide-react";

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/devis", label: "Devis" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-marine-900">
            <Truck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-marine-900 tracking-tight">
            Transport<span className="text-marine-600">Maroc</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-gray-600 hover:text-marine-800 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-marine-800">Mes envois</Link>
              {isAdmin && <Link href="/admin" className="text-sm font-medium text-gray-600 hover:text-marine-800">Admin</Link>}
              <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600 transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-marine-800">Connexion</Link>
              <Link href="/devis">
                <span className="inline-flex items-center rounded-lg bg-marine-800 px-4 py-2 text-sm font-semibold text-white hover:bg-marine-900 transition-colors shadow-sm">
                  Devis gratuit
                </span>
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-sm font-medium text-gray-700 py-2">
              {l.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm text-gray-700 py-2">
                <Package className="h-4 w-4" /> Mes envois
              </Link>
              {isAdmin && (
                <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm text-gray-700 py-2">
                  <LayoutDashboard className="h-4 w-4" /> Admin
                </Link>
              )}
              <button onClick={() => { logout(); setOpen(false); }} className="flex items-center gap-2 text-sm text-red-600 py-2">
                <LogOut className="h-4 w-4" /> Déconnexion
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm text-gray-700 py-2">
              <User className="h-4 w-4" /> Connexion
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
