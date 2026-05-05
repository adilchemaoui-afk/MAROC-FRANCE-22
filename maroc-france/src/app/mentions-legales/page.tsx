import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions légales</h1>
          <div className="space-y-8 text-gray-600 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Éditeur du site</h2>
              <p>Le site Transport Maroc 2 est édité par :<br /><br />
              <strong>Transport Maroc 2</strong><br />
              Siège social : 7 Rue de la Noue, 93170 Bagnolet, France<br />
              Email : adc.lecolibri@gmail.com<br />
              Téléphone : 07 53 25 68 97</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Hébergement</h2>
              <p>Le site est hébergé par Vercel Inc.<br />340 S Lemon Ave #4133, Walnut, CA 91789, USA</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Propriété intellectuelle</h2>
              <p>L'ensemble du contenu du site est la propriété exclusive de Transport Maroc 2. Toute reproduction sans autorisation préalable écrite est strictement interdite.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Conditions de transport</h2>
              <p>Transport Maroc 2 assure le transport de colis entre le Maroc et la France. Les délais sont indicatifs (3 à 7 jours). Transport Maroc 2 ne peut être tenu responsable des retards imputables aux services douaniers ou aux cas de force majeure.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Paiement</h2>
              <p>Les paiements sont sécurisés par Stripe. Les prix sont indiqués en euros TTC. En cas d'annulation avant expédition, un remboursement partiel pourra être accordé.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Protection des données</h2>
              <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous à adc.lecolibri@gmail.com pour exercer ces droits.</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Litiges</h2>
              <p>En cas de litige, une solution amiable sera privilégiée. À défaut d'accord, les tribunaux compétents seront ceux du ressort du siège social.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
