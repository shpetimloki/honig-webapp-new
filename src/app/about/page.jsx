import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    
    <div className="bg-yellow-50 min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-6 py-12">
        {/* Kleines Bild zentriert */}
        <div className="flex justify-center mb-8">
          <Image
            src="/produkte/komplett.jpg" // Oder dein bevorzugtes Bild
            alt="Unsere Honiggläser"
            width={300}
            height={200}
            className="rounded shadow-md"
            priority
          />
        </div>

        <h1 className="text-3xl font-bold mb-6 text-yellow-900">Über uns</h1>
        

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Wir sind ein kleiner, familiengeführter Imkereibetrieb mit Wurzeln in Nordmazedonien –
          einer Region, die für ihre unberührte Natur und artenreiche Flora bekannt ist. Unsere Bienenstöcke stehen
          in ökologisch intakten Landschaften, weit entfernt von Industrie und intensiver Landwirtschaft.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Mit großer Sorgfalt und Respekt gegenüber der Natur produzieren wir Honig in traditioneller Handarbeit.
          Dabei verzichten wir vollständig auf künstliche Zusätze oder industrielle Verarbeitung. Unser Ziel ist es,
          dir ein naturbelassenes, ehrliches Produkt anzubieten – direkt aus der Region, direkt vom Erzeuger.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed">
          Durch den Direktvertrieb über unsere Website möchten wir nicht nur die Qualität unseres Honigs bewahren,
          sondern auch faire Preise und Transparenz ermöglichen. Jeder Löffel erzählt die Geschichte von blühenden Wiesen,
          gesunden Bienenvölkern und echter Handarbeit.
        </p>
      </main>

      <Footer />
    </div>
  );
}
