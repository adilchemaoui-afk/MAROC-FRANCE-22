"use client";

import { useState } from "react";
import { stripe } from "@/lib/stripe";
import { CreditCard, Loader2 } from "lucide-react";

interface PaymentButtonProps {
  shipmentId: number;
  price: number;
  onSuccess?: () => void;
}

export function PaymentButton({ shipmentId, price, onSuccess }: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shipmentId, price }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Erreur lors de la création du paiement");
      }
    } catch {
      alert("Erreur de connexion");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isLoading}
      className="inline-flex items-center gap-2 rounded-lg bg-marine-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-marine-800 transition-colors disabled:opacity-50"
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
      {isLoading ? "Traitement..." : "Payer maintenant"}
    </button>
  );
}
