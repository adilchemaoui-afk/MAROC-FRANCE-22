"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { calculateShippingPrice, formatPrice, generateTrackingNumber } from "@/lib/utils";
import { Calculator, Send, Loader2, CheckCircle, ArrowRight } from "lucide-react";

export function DevisForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");

  const [type, setType] = useState<"colis" | "lettre" | "high-tech" | "terroir">("colis");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weight, setWeight] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const price = calculateShippingPrice(type, parseFloat(weight) || 1, origin, destination);

  const handleSubmit = async () => {
    if (!origin || !destination || !recipientName || !recipientPhone || !recipientAddress) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    setIsSubmitting(true);
    const trackingNum = generateTrackingNumber();

    try {
      const { data: shipment, error } = await supabase
        .from("shipments")
        .insert({
          tracking_number: trackingNum,
          type,
          origin,
          destination,
          weight: weight || null,
          length: length ? parseInt(length) : null,
          width: width ? parseInt(width) : null,
          height: height ? parseInt(height) : null,
          recipient_name: recipientName,
          recipient_phone: recipientPhone,
          recipient_address: recipientAddress,
          status: "devis",
          price,
          notes: notes || null,
          is_paid: false,
        })
        .select()
        .single();

      if (error) throw error;

      await supabase.from("tracking_updates").insert({
        shipment_id: shipment.id,
        status: "devis",
        location: origin,
        notes: "Devis créé",
      });

      setTrackingNumber(trackingNum);
      setSubmitted(true);
    } catch (err: any) {
      alert(err.message || "Erreur lors de la création du devis");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-10 shadow-xl border border-gray-100 max-w-lg mx-auto text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-marine-50">
          <CheckCircle className="h-8 w-8 text-marine-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Devis créé !</h3>
        <p className="text-gray-500 mb-4">Votre numéro de suivi :</p>
        <div className="text-2xl font-bold text-marine-700 mb-4 font-mono tracking-wider">{trackingNumber}</div>
        <p className="text-sm text-gray-400">
          {email ? "Un email récapitulatif vous a été envoyé." : "Conservez ce numéro pour suivre votre envoi."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xl border border-gray-100 max-w-xl mx-auto">
      {/* Steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[
          { num: 1, label: "Colis" },
          { num: 2, label: "Destinataire" },
          { num: 3, label: "Confirmation" },
        ].map((s, i) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold ${step >= s.num ? "bg-marine-700 text-white" : "bg-gray-100 text-gray-400"}`}>
                {s.num}
              </div>
              <span className={`text-[10px] font-medium ${step >= s.num ? "text-marine-700" : "text-gray-400"}`}>{s.label}</span>
            </div>
            {i < 2 && <div className={`w-8 h-0.5 ${step > s.num ? "bg-marine-700" : "bg-gray-100"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Type d&apos;envoi</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as typeof type)}
              className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
            >
              <option value="colis">Colis standard</option>
              <option value="lettre">Lettre / Document</option>
              <option value="high-tech">High-tech / Fragile</option>
              <option value="terroir">Produits du terroir</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Origine</label>
              <input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Ex: Paris, France"
                className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination</label>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Ex: Casablanca, Maroc"
                className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Poids estimé (kg)</label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Ex: 5.5"
              className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Dimensions (cm) — optionnel</label>
            <div className="grid grid-cols-3 gap-3">
              <input type="number" placeholder="Long." value={length} onChange={(e) => setLength(e.target.value)} className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm" />
              <input type="number" placeholder="Larg." value={width} onChange={(e) => setWidth(e.target.value)} className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm" />
              <input type="number" placeholder="Haut." value={height} onChange={(e) => setHeight(e.target.value)} className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm" />
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full h-12 bg-marine-700 hover:bg-marine-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            Continuer <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom du destinataire *</label>
            <input
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Téléphone *</label>
              <input
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email (pour le suivi)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresse du destinataire *</label>
            <textarea
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
              className="w-full min-h-[80px] rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (optionnel)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Instructions particulières..."
              className="w-full min-h-[60px] rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500"
            />
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 h-12 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
              Retour
            </button>
            <button onClick={() => setStep(3)} className="flex-1 h-12 bg-marine-700 hover:bg-marine-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
              Voir le prix <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-marine-50 p-5 border border-marine-100">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-marine-600" />
              Récapitulatif
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Type</span><span className="font-medium text-gray-800 capitalize">{type}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Origine</span><span className="font-medium text-gray-800">{origin}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Destination</span><span className="font-medium text-gray-800">{destination}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Poids</span><span className="font-medium text-gray-800">{weight || "1"} kg</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Destinataire</span><span className="font-medium text-gray-800">{recipientName}</span></div>
              <div className="border-t border-marine-100 pt-2 mt-2 flex justify-between items-baseline">
                <span className="text-gray-700 font-semibold">Total estimé</span>
                <span className="text-2xl font-extrabold text-marine-700">{formatPrice(price)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-100 p-3">
            <span className="text-amber-500 text-lg leading-none">&#9432;</span>
            <p className="text-xs text-amber-700">
              Prix indicatif TTC. Le tarif final peut être ajusté après vérification des dimensions exactes.
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 h-12 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
              Modifier
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 h-12 bg-marine-700 hover:bg-marine-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {isSubmitting ? "Envoi..." : "Confirmer le devis"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
