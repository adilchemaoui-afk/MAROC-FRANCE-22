import { Resend } from "resend";

const resendKey = process.env.RESEND_API_KEY || "re_placeholder";

export const resend = new Resend(resendKey);

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    if (resendKey.includes("placeholder")) {
      console.log("[MOCK EMAIL] To:", to, "Subject:", subject);
      return { id: "mock_email_id" };
    }
    return await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to,
      subject,
      html,
    });
  } catch (e) {
    console.error("Email error:", e);
    return { id: null };
  }
}
