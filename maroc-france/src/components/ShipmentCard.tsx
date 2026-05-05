"use client";

import Link from "next/link";
import { StatusBadge } from "./StatusBadge";
import { formatPrice, formatDate } from "@/lib/utils";
import { Package, Calendar, ArrowRight, CreditCard } from "lucide-react";

interface ShipmentCardProps {
  shipment: {
    id: number;
    tracking_number: string;
    type: string;
    origin: string;
    destination: string;
    status: string;
    price: number;
    is_paid: boolean;
    created_at: string;
    recipient_name: string;
  };
  showPayButton?: boolean;
  onPay?: (id: number) => void;
}

export function ShipmentCard({ shipment, showPayButton, onPay }: ShipmentCardProps) {
  const typeLabels: Record<string, string> = {
    colis: "Colis",
    lettre: "Lettre",
    "high-tech": "High-tech",
    terroir: "Terroir",
  };

  return (
    <div className="rounded-2xl bg-white p-5 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-marine-700" />
          <span className="font-semibold text-gray-900 text-sm">{shipment.tracking_number}</span>
        </div>
        <StatusBadge status={shipment.status} />
      </div>

      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span>{shipment.origin}</span>
          <ArrowRight className="h-3 w-3" />
          <span>{shipment.destination}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Calendar className="h-3 w-3" />
          {formatDate(shipment.created_at)}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {typeLabels[shipment.type] || shipment.type} · {shipment.recipient_name}
          </span>
          <span className="font-bold text-marine-700">{formatPrice(shipment.price)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <Link href={`/dashboard?shipment=${shipment.id}`} className="text-xs font-medium text-marine-700 hover:text-marine-900">
          Détails
        </Link>
        {showPayButton && !shipment.is_paid && onPay && (
          <button
            onClick={() => onPay(shipment.id)}
            className="inline-flex items-center gap-1 rounded-lg bg-marine-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-marine-800 transition-colors"
          >
            <CreditCard className="h-3 w-3" />
            Payer
          </button>
        )}
        {shipment.is_paid && (
          <span className="text-xs font-medium text-emerald-600">Payé</span>
        )}
      </div>
    </div>
  );
}
