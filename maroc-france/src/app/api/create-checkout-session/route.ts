import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { shipmentId, price } = await req.json();

    if (!shipmentId || !price) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: `Transport colis #${shipmentId}`,
              description: `Envoi via Transport Maroc 2`,
            },
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/paiement/succes?shipment_id=${shipmentId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/paiement/annule?shipment_id=${shipmentId}`,
      metadata: {
        shipmentId: String(shipmentId),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
