"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatsCard } from "@/components/StatsCard";
import { StatusBadge } from "@/components/StatusBadge";
import { formatPrice, formatDate, getStatusLabel } from "@/lib/utils";
import { Package, Truck, CheckCircle, DollarSign, Clock, Loader2, Search, Trash2, Save } from "lucide-react";
import type { Shipment, ContactMessage } from "@/types";

export default function AdminPage() {
  const { user, isAuthenticated, isAdmin, isLoading: authLoading } = useAuth();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState({ totalShipments: 0, pendingQuotes: 0, pendingPayment: 0, inTransit: 0, delivered: 0, revenue: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [newLocation, setNewLocation] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) return;
    const fetchData = async () => {
      setIsLoading(true);
      const { data: shipmentsData } = await supabase.from("shipments").select("*").order("created_at", { ascending: false });
      const { data: paymentsData } = await supabase.from("payments").select("*");
      const { data: contactsData } = await supabase.from("contacts").select("*").order("created_at", { ascending: false });

      if (shipmentsData) {
        setShipments(shipmentsData as Shipment[]);
        const totalShipments = shipmentsData.length;
        const pendingQuotes = shipmentsData.filter((s: Shipment) => s.status === "devis").length;
        const pendingPayment = shipmentsData.filter((s: Shipment) => s.status === "en_attente_paiement").length;
        const inTransit = shipmentsData.filter((s: Shipment) => ["en_preparation", "en_transit", "en_livraison"].includes(s.status)).length;
        const delivered = shipmentsData.filter((s: Shipment) => s.status === "livre").length;
        const revenue = (paymentsData || []).filter((p: any) => p.status === "succeeded").reduce((sum: number, p: any) => sum + p.amount, 0);
        setStats({ totalShipments, pendingQuotes, pendingPayment, inTransit, delivered, revenue });
      }
      if (contactsData) setContacts(contactsData as ContactMessage[]);
      setIsLoading(false);
    };
    fetchData();
  }, [isAuthenticated, isAdmin]);

  const updateStatus = async (id: number) => {
    await supabase.from("shipments").update({ status: newStatus, updated_at: new Date().toISOString() }).eq("id", id);
    await supabase.from("tracking_updates").insert({ shipment_id: id, status: newStatus, location: newLocation, notes: `Statut mis à jour: ${getStatusLabel(newStatus)}` });
    setEditingId(null);
    const { data } = await supabase.from("shipments").select("*").order("created_at", { ascending: false });
    if (data) setShipments(data as Shipment[]);
  };

  const deleteShipment = async (id: number) => {
    if (!confirm("Supprimer cet envoi définitivement ?")) return;
    await supabase.from("tracking_updates").delete().eq("shipment_id", id);
    await supabase.from("payments").delete().eq("shipment_id", id);
    await supabase.from("shipments").delete().eq("id", id);
    setShipments(shipments.filter((s) => s.id !== id));
  };

  if (authLoading) return <div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-marine-700" /></div>;

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-red-600 font-medium mb-2">Accès interdit</p>
          <p className="text-gray-500 text-sm">Vous devez être administrateur.</p>
        </div>
      </div>
    );
  }

  const filteredShipments = shipments.filter((s) =>
    s.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.recipient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">Tableau de bord administrateur</h1>

          <div className="flex gap-2 mb-6 border-b border-gray-200">
            {["overview", "shipments", "contacts"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? "border-marine-700 text-marine-700" : "border-transparent text-gray-500"}`}>
                {tab === "overview" ? "Vue d'ensemble" : tab === "shipments" ? "Tous les envois" : "Messages"}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatsCard title="Total envois" value={stats.totalShipments} icon={Package} color="bg-marine-100 text-marine-700" />
                <StatsCard title="Devis en attente" value={stats.pendingQuotes} icon={Clock} color="bg-amber-100 text-amber-700" />
                <StatsCard title="Paiements en attente" value={stats.pendingPayment} icon={DollarSign} color="bg-blue-100 text-blue-700" />
                <StatsCard title="En transit" value={stats.inTransit} icon={Truck} color="bg-indigo-100 text-indigo-700" />
                <StatsCard title="Livrés" value={stats.delivered} icon={CheckCircle} color="bg-emerald-100 text-emerald-700" />
                <StatsCard title="Revenus" value={formatPrice(stats.revenue)} icon={DollarSign} color="bg-emerald-100 text-emerald-700" />
              </div>

              <div className="rounded-2xl bg-white p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Envois récents</h3>
                {shipments.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left font-medium text-xs uppercase">N°</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Type</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Destination</th><th className="px-3 py-2 text-right font-medium text-xs uppercase">Prix</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Statut</th></tr></thead>
                      <tbody className="divide-y divide-gray-100">
                        {shipments.slice(0, 10).map((s) => (
                          <tr key={s.id}><td className="px-3 py-2 font-medium">{s.tracking_number}</td><td className="px-3 py-2 capitalize">{s.type}</td><td className="px-3 py-2">{s.destination}</td><td className="px-3 py-2 text-right">{formatPrice(s.price)}</td><td className="px-3 py-2"><StatusBadge status={s.status} /></td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : <p className="text-gray-500 py-8 text-center">Aucun envoi.</p>}
              </div>
            </div>
          )}

          {activeTab === "shipments" && (
            <div className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full h-10 rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20" />
              </div>
              <div className="rounded-2xl bg-white border border-gray-100 overflow-hidden">
                {isLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-marine-700" /></div> : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left font-medium text-xs uppercase">N°</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Type</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Origine → Dest</th><th className="px-3 py-2 text-right font-medium text-xs uppercase">Prix</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Statut</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Actions</th></tr></thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredShipments.map((s) => (
                          <tr key={s.id}>
                            <td className="px-3 py-2 font-medium">{s.tracking_number}</td>
                            <td className="px-3 py-2 capitalize">{s.type}</td>
                            <td className="px-3 py-2">{s.origin} → {s.destination}</td>
                            <td className="px-3 py-2 text-right">{formatPrice(s.price)}</td>
                            <td className="px-3 py-2">
                              {editingId === s.id ? (
                                <div className="flex items-center gap-2">
                                  <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="h-8 rounded-lg border border-gray-200 text-xs">
                                    <option value="devis">Devis</option>
                                    <option value="en_attente_paiement">Attente paiement</option>
                                    <option value="paye">Payé</option>
                                    <option value="en_preparation">Préparation</option>
                                    <option value="en_transit">En transit</option>
                                    <option value="en_livraison">Livraison</option>
                                    <option value="livre">Livré</option>
                                    <option value="annule">Annulé</option>
                                  </select>
                                  <input placeholder="Localisation" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} className="h-8 w-24 rounded-lg border border-gray-200 text-xs px-2" />
                                  <button onClick={() => updateStatus(s.id)} className="h-8 w-8 rounded-lg bg-marine-700 text-white flex items-center justify-center"><Save className="h-3.5 w-3.5" /></button>
                                </div>
                              ) : <StatusBadge status={s.status} />}
                            </td>
                            <td className="px-3 py-2">
                              <div className="flex items-center gap-1">
                                <button onClick={() => { setEditingId(s.id); setNewStatus(s.status); setNewLocation(""); }} className="h-7 w-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"><Save className="h-3.5 w-3.5" /></button>
                                <button onClick={() => deleteShipment(s.id)} className="h-7 w-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "contacts" && (
            <div className="rounded-2xl bg-white border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100"><h3 className="font-bold text-gray-900">Messages reçus</h3></div>
              {contacts.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left font-medium text-xs uppercase">Date</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Nom</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Email</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Sujet</th><th className="px-3 py-2 text-left font-medium text-xs uppercase">Message</th></tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {contacts.map((c) => (
                        <tr key={c.id} className={c.is_read ? "" : "bg-blue-50/30"}>
                          <td className="px-3 py-2 text-gray-400">{formatDate(c.created_at)}</td>
                          <td className="px-3 py-2 font-medium">{c.name}</td>
                          <td className="px-3 py-2">{c.email}</td>
                          <td className="px-3 py-2">{c.subject}</td>
                          <td className="px-3 py-2 max-w-xs truncate">{c.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="text-gray-500 py-8 text-center">Aucun message.</p>}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
