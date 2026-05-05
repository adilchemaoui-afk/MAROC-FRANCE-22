import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import Link from "next/link";
import {
  ArrowRight,
  Package,
  FileText,
  Smartphone,
  Wheat,
  Check,
  Clock,
  MapPin,
  Shield,
  Star,
  Search,
  Phone,
  Mail,
  User,
  Weight,
  DollarSign,
  Navigation,
} from "lucide-react";

const services = [
  { icon: Package, color: "bg-marine-100 text-marine-700", title: "Colis Standard", desc: "Vêtements, chaussures, objets, documents", tags: ["0.5 - 30 kg"] },
  { icon: FileText, color: "bg-amber-100 text-amber-600", title: "Courrier", desc: "Papiers administratifs, plis", tags: ["Jusqu'à 500 g"] },
  { icon: Smartphone, color: "bg-blue-100 text-blue-600", title: "High-Tech", desc: "Smartphones, laptops, accessoires", tags: ["Jusqu'à 5 kg"] },
  { icon: Wheat, color: "bg-emerald-100 text-emerald-600", title: "Terroir", desc: "Huile d'argan, épices, produits secs", tags: ["Jusqu'à 10 kg"] },
];

const steps = [
  { num: "1", title: "Créez votre compte", desc: "2 minutes. Une seule adresse à mémoriser." },
  { num: "2", title: "Calculez & payez", desc: "Prix au kilo affiché instantanément. CB sécurisée." },
  { num: "3", title: "On vient chercher", desc: "Enlèvement à domicile ou dépôt proche de chez vous." },
  { num: "4", title: "Vous suivez tout", desc: "Notifications en temps réel jusqu'à la livraison." },
];

const testimonials = [
  { text: "Colis de 15kg arrivé en 5 jours, parfait ! Service très professionnel.", name: "Karim B.", route: "Paris → Casablanca" },
  { text: "J'envoie des produits du terroir chaque mois. Jamais de problème, toujours à l'heure.", name: "Fatima Z.", route: "Lyon → Marrakech" },
  { text: "Le suivi est top et le prix est très honnête. Je recommande les yeux fermés !", name: "Ahmed L.", route: "Marseille → Rabat" },
];

const frenchCities = ["Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille", "Rennes"];
const moroccanCities = ["Casablanca", "Rabat", "Tanger", "Marrakech", "Fes", "Agadir", "Oujda", "Tetouan", "Ouarzazate", "Essaouira", "Kenitra", "Safi"];

const zones = [
  { zone: 1, cities: "Casablanca, Rabat, Tanger, Tétouan, Kénitra", price: "8.50", delay: "3-7 j" },
  { zone: 2, cities: "Marrakech, Fès, Oujda", price: "10.00", delay: "5-10 j" },
  { zone: 3, cities: "Agadir, Ouarzazate, Essaouira, Safi", price: "12.50", delay: "7-14 j" },
];

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />

        {/* Calculator */}
        <section className="py-16 md:py-20 bg-marine-50/50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-marine-950">Votre tarif en 3 clics</h2>
              <p className="mt-3 text-gray-500 max-w-lg mx-auto">Pas de formulaire interminable. Entrez vos infos, le prix apparaît instantanément.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xl shadow-gray-100/50 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2"><MapPin className="h-3.5 w-3.5 text-marine-600" /> Départ (France)</label>
                  <select className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-marine-500/20">
                    <option>Choisir une ville</option>
                    {frenchCities.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2"><Navigation className="h-3.5 w-3.5 text-marine-600" /> Arrivée (Maroc)</label>
                  <select className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-marine-500/20">
                    <option>Choisir une ville</option>
                    {moroccanCities.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2"><Weight className="h-3.5 w-3.5 text-marine-600" /> Poids (kg)</label>
                  <input type="number" step="0.5" placeholder="Ex: 15" className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2"><Package className="h-3.5 w-3.5 text-marine-600" /> Type de colis</label>
                  <select className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-marine-500/20">
                    <option>Colis Standard</option>
                    <option>Courrier</option>
                    <option>High-Tech</option>
                    <option>Terroir</option>
                  </select>
                </div>
              </div>
              <Link href="/devis">
                <span className="block w-full h-12 bg-marine-700 hover:bg-marine-800 text-white rounded-xl text-base font-semibold shadow-lg shadow-marine-700/20 flex items-center justify-center gap-2 cursor-pointer">
                  Calculer le prix <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing grid */}
        <section className="py-8">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-marine-600" />
                Tarifs dégressifs dès 10 kg
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-400 text-xs uppercase tracking-wider">
                      <th className="text-left pb-3 font-medium">Zone</th>
                      <th className="text-left pb-3 font-medium">Villes</th>
                      <th className="text-right pb-3 font-medium">Prix/kg</th>
                      <th className="text-right pb-3 font-medium">Délai</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {zones.map((z) => (
                      <tr key={z.zone}>
                        <td className="py-3"><div className="h-7 w-7 rounded-full bg-marine-700 text-white flex items-center justify-center text-xs font-bold">{z.zone}</div></td>
                        <td className="py-3 text-gray-700">{z.cities}</td>
                        <td className="py-3 text-right font-bold text-marine-700">{z.price} €</td>
                        <td className="py-3 text-right text-gray-500">{z.delay}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-marine-950">On transporte tout</h2>
              <p className="mt-3 text-gray-500">Des enveloppes aux meubles. Chaque colis mérite le même soin.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map((s) => (
                <div key={s.title} className="group rounded-2xl bg-white p-6 border border-gray-100 hover:shadow-lg hover:border-marine-200 transition-all">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.color} mb-4`}>
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{s.desc}</p>
                  {s.tags.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 text-xs text-gray-400"><Clock className="h-3 w-3" /> {t}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 md:py-20 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-marine-950">Comment ça marche ?</h2>
              <p className="mt-3 text-gray-500">Un processus pensé pour vous faire gagner du temps.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {steps.map((step) => (
                <div key={step.num} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-marine-50 border border-marine-100">
                    <div className="h-9 w-9 rounded-full bg-marine-700 text-white flex items-center justify-center text-sm font-bold shadow-md">{step.num}</div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-20 bg-marine-50/50">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-marine-950">Ils nous font confiance</h2>
              <p className="mt-2 text-gray-500">Des clients satisfaits, des colis livrés avec soin.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <div key={i} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.route}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tracking */}
        <section className="py-16 md:py-20 bg-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-marine-950">Où est mon colis ?</h2>
              <p className="mt-3 text-gray-500">Tapez votre numéro. On vous dit tout.</p>
            </div>
            <div className="flex gap-3 max-w-xl mx-auto mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input placeholder="N° de suivi (TM-XXXXXX)" className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-marine-500/20 focus:border-marine-500" />
              </div>
              <button className="h-12 bg-marine-700 hover:bg-marine-800 text-white rounded-xl px-6 text-sm font-semibold transition-colors">
                Localiser
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { icon: Clock, label: "Suivi temps réel", desc: "Chaque étape notifiée" },
                { icon: Shield, label: "Délai garanti", desc: "Remboursement si retard" },
                { icon: MapPin, label: "Porte-à-porte", desc: "Jusqu'au domicile" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 border border-gray-100">
                  <div className="h-10 w-10 rounded-full bg-marine-100 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-marine-700" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden py-20 md:py-28 bg-marine-800">
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0zM40 40h40v40H40z'/%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm font-medium text-white">
                  <Clock className="h-4 w-4" />Réponse sous 2 heures
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">Besoin d&apos;un devis personnalisé ?</h2>
                <p className="text-lg text-white/80">Remplissez ce formulaire. Notre équipe vous rappelle sous 2 heures avec un tarif sur mesure.</p>
                <div className="space-y-3">
                  {["Devis 100% gratuit et sans engagement", "Conseiller dédié pour les envois réguliers", "Premier envoi : -15% avec le code BIENVENUE"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-white/90">
                      <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"><Check className="h-3.5 w-3.5" /></div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Demande envoyée !"); }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
                      <input placeholder="Votre nom" className="w-full h-12 rounded-xl bg-white/10 border border-white/20 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm" />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
                      <input type="email" placeholder="Email" className="w-full h-12 rounded-xl bg-white/10 border border-white/20 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
                      <input placeholder="Téléphone" className="w-full h-12 rounded-xl bg-white/10 border border-white/20 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm" />
                    </div>
                    <div className="relative">
                      <Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
                      <input placeholder="Poids estimé (kg)" className="w-full h-12 rounded-xl bg-white/10 border border-white/20 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm" />
                    </div>
                  </div>
                  <button type="submit" className="w-full h-12 rounded-xl bg-white text-marine-800 font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
                    Recevoir mon devis <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-xs text-white/50">Vos données restent confidentielles. Pas de spam.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
