import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";
import { sendEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const sig = req.headers.get("stripe-signature") || "";

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      payload,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || "whsec_placeholder"
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const shipmentId = session.metadata?.shipmentId;

    if (shipmentId) {
      const { data: shipment } = await supabase
        .from("shipments")
        .update({ is_paid: true, status: "paye", updated_at: new Date().toISOString() })
        .eq("id", parseInt(shipmentId))
        .select()
        .single();

      if (shipment) {
        await supabase.from("payments").insert({
          shipment_id: shipment.id,
          stripe_payment_intent_id: session.payment_intent,
          amount: session.amount_total,
          status: "succeeded",
          currency: "eur",
        });

        await supabase.from("tracking_updates").insert({
          shipment_id: shipment.id,
          status: "paye",
          notes: "Paiement confirmé via Stripe",
        });

        await sendEmail(
          "adc.lecolibri@gmail.com",
          `Paiement confirmé - ${shipment.tracking_number}`,
          `<p>Le paiement pour l'envoi ${shipment.tracking_number} a été confirmé.</p>`
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
