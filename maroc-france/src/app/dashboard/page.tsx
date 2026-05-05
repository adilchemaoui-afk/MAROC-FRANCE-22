"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatsCard } from "@/components/StatsCard";
import { ShipmentCard } from "@/components/ShipmentCard";
import { TrackingTimeline } from "@/components/TrackingTimeline";
import { PaymentButton } from "@/components/PaymentButton";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Package, Truck, CheckCircle, Clock, CreditCard, ArrowRight, Loader2, MapPin } from "lucide-react";
import type { Shipment, TrackingUpdate } from "@/types";

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [tracking, setTracking] = useState<TrackingUpdate[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inTransit: 0, delivered: 0, totalSpent: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("shipments");
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchData = async () => {
      setIsLoading(true);
      const { data } = await supabase.from("shipments").select("*").eq("user_id", user?.id).order("created_at", { ascending: false });
      if (data) {
        setShipments(data as Shipment[]);
        const total = data.length;
        const pending = data.filter((s: Shipment) => s.status === "devis" || s.status === "en_attente_paiement").length;
        const inTransit = data.filter((s: Shipment) => ["en_preparation", "en_transit", "en_livraison"].includes(s.status)).length;
        const delivered = data.filter((s: Shipment) => s.status === "livre").length;
        const totalSpent = data.filter((s: Shipment) => s.is_paid).reduce((sum: number, s: Shipment) => sum + s.price, 0);
        setStats({ total, pending, inTransit, delivered, totalSpent });
      }
      setIsLoading(false);
    };
    fetchData();
  }, [isAuthenticated, user]);

  const loadTracking = async (shipmentId: number) => {
    const { data } = await supabase.from("tracking_updates").select("*").eq("shipment_id", shipmentId).order("created_at", { ascending: false });
    if (data) setTracking(data as TrackingUpdate[]);
  };

  if (authLoading) {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-marine-700" /></div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-marine-50/30">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Connexion requise</h2>
          <p className="text-gray-500">Veuillez vous connecter pour accéder à votre espace client.</p>
          <Link href="/login">
            <span className="inline-flex items-center rounded-xl bg-marine-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-marine-800 cursor-pointer">Se connecter</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Bonjour, {user?.name || "Client"}</h1>
            <p className="text-gray-500 mt-1">Retrouvez vos devis, envois et paiements.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard title="Total envois" value={stats.total} icon={Package} color="bg-marine-100 text-marine-700" />
            <StatsCard title="En attente" value={stats.pending} icon={Clock} color="bg-amber-100 text-amber-700" />
            <StatsCard title="En transit" value={stats.inTransit} icon={Truck} color="bg-blue-100 text-blue-700" />
            <StatsCard title="Total payé" value={formatPrice(stats.totalSpent)} icon={CreditCard} color="bg-emerald-100 text-emerald-700" />
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200">
            {["shipments", "tracking"].map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setSelectedShipment(null); }}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? "border-marine-700 text-marine-700" : "border-transparent text-gray-500 hover:text-gray-700"}`}
              >
                {tab === "shipments" ? "Mes envois" : "Suivi"}
              </button>
            ))}
          </div>

          {activeTab === "shipments" && (
            <>
              {isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-marine-700" /></div>
              ) : shipments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {shipments.map((shipment) => (
                    <ShipmentCard
                      key={shipment.id}
                      shipment={shipment}
                      showPayButton={!shipment.is_paid}
                      onPay={(id) => {
                        const s = shipments.find((x) => x.id === id);
                        if (s) {
                          setSelectedShipment(s);
                          loadTracking(s.id);
                          setActiveTab("tracking");
                        }
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-white p-12 text-center border border-gray-100">
                  <Package className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">Vous n&apos;avez pas encore d&apos;envoi.</p>
                  <Link href="/devis">
                    <span className="inline-flex items-center rounded-xl bg-marine-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-marine-800 cursor-pointer gap-2">Faire un devis <ArrowRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              )}
            </>
          )}

          {activeTab === "tracking" && selectedShipment && (
            <div className="rounded-2xl bg-white p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-marine-700" />
                Suivi de {selectedShipment.tracking_number}
              </h3>
              <TrackingTimeline updates={tracking} />
              {!selectedShipment.is_paid && (
                <div className="mt-6 pt-6 border-t">
                  <PaymentButton shipmentId={selectedShipment.id} price={selectedShipment.price} />
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
