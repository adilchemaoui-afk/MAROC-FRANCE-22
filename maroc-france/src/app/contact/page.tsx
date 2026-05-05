import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Loader2 } from "lucide-react";
import { sendEmail } from "@/lib/resend";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;
    setIsSubmitting(true);
    await sendEmail(email, "Confirmation de contact", `<p>Bonjour ${name}, nous avons bien reçu votre message.</p>`);
    setSent(true);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-marine-50/30">
      <Navbar />
      <main>
        <div className="pt-12 pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-extrabold text-marine-950 mb-2">Contactez-nous</h1>
              <p className="text-gray-500">Une question ? Nous vous répondons sous 24h ouvrées.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left — Info + Map */}
              <div className="space-y-6">
                <div className="rounded-2xl bg-white p-6 border border-gray-100">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-marine-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Email</p>
                        <p className="text-sm text-gray-500">adc.lecolibri@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-marine-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Téléphone</p>
                        <p className="text-sm text-gray-500">07 53 25 68 97</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-marine-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Adresse</p>
                        <p className="text-sm text-gray-500">7 Rue de la Noue<br />93170 Bagnolet, France</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-marine-600" />
                    Horaires d&apos;ouverture
                  </h3>
                  <p className="text-sm text-gray-600">
                    Lundi - Vendredi : 9h - 18h<br />
                    Samedi : 10h - 14h<br />
                    Dimanche : Fermé
                  </p>
                </div>

                {/* Morocco Map */}
                <div className="rounded-2xl bg-white p-5 border border-gray-100 text-center">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Nos destinations au Maroc</h3>
                  <img src="/morocco-map-clean.png" alt="Carte du Maroc" className="w-full h-48 object-contain rounded-xl" />
                  <div className="flex flex-wrap gap-2 justify-center mt-3">
                    {["Tanger", "Rabat", "Casablanca", "Marrakech", "Agadir", "Laayoune", "Lagouira"].map((city) => (
                      <span key={city} className="inline-flex items-center gap-1 rounded-full bg-marine-50 border border-marine-100 px-2.5 py-1 text-xs font-medium text-marine-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-marine-600" />
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — Form */}
              <div className="rounded-2xl bg-white p-6 md:p-8 border border-gray-100 shadow-lg">
                {sent ? (
                  <div className="text-center py-8">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                      <Send className="h-6 w-6 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Message envoyé !</h3>
                    <p className="text-gray-500">Nous vous répondrons sous 24h ouvrées.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom *</label>
                        <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Téléphone</label>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Sujet *</label>
                      <input required value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full h-12 bg-marine-700 hover:bg-marine-800 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      {isSubmitting ? "Envoi..." : "Envoyer le message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
