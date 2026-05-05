import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("contacts")
      .insert({ name, email, phone: phone || null, subject, message })
      .select()
      .single();

    if (error) throw error;

    await sendEmail(
      email,
      "Nous avons bien reçu votre message",
      `<p>Bonjour ${name},</p><p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>`
    );

    return NextResponse.json({ success: true, contact: data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
