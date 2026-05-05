export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
}

export function formatDate(date: string | null): string {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function calculateShippingPrice(
  type: "colis" | "lettre" | "high-tech" | "terroir",
  weightKg: number,
  origin: string,
  destination: string
): number {
  const basePrices = {
    lettre: 500,
    colis: 1500,
    "high-tech": 2500,
    terroir: 2000,
  };

  const weightMultipliers = {
    lettre: 0,
    colis: 300,
    "high-tech": 500,
    terroir: 400,
  };

  const isInternational =
    (origin.toLowerCase().includes("maroc") && !destination.toLowerCase().includes("maroc")) ||
    (!origin.toLowerCase().includes("maroc") && destination.toLowerCase().includes("maroc"));

  const routeMultiplier = isInternational ? 1.0 : 0.8;
  const base = basePrices[type];
  const extraWeight = Math.max(0, weightKg - 1);
  const weightCost = extraWeight * weightMultipliers[type];

  return Math.round((base + weightCost) * routeMultiplier);
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    devis: "Devis",
    en_attente_paiement: "En attente de paiement",
    paye: "Payé",
    en_preparation: "En préparation",
    en_transit: "En transit",
    en_livraison: "En livraison",
    livre: "Livré",
    annule: "Annulé",
  };
  return labels[status] || status;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    devis: "bg-gray-100 text-gray-800",
    en_attente_paiement: "bg-yellow-100 text-yellow-800",
    paye: "bg-green-100 text-green-800",
    en_preparation: "bg-blue-100 text-blue-800",
    en_transit: "bg-indigo-100 text-indigo-800",
    en_livraison: "bg-purple-100 text-purple-800",
    livre: "bg-emerald-100 text-emerald-800",
    annule: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function generateTrackingNumber(): string {
  const prefix = "TM";
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}${random}`;
}
