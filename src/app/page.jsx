import Image from "next/image";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import products from "../data/products"; // ← zentrale Datenquelle mit slug etc.

export default function Home() {
  return (
    <div className="bg-yellow-50 min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12">
  <h1 className="text-4xl font-bold text-center text-yellow-900 mb-4">
    Unsere Honigsorten
  </h1>
  <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
    Entdecke unsere Auswahl an naturbelassenem Honig – mit Liebe geerntet und direkt aus Nordmazedonien zu dir gebracht.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    {products.map((p, i) => (
      <ProductCard key={i} {...p} />
    ))}
  </div>
</main>

      <Footer />
    </div>
  );
}


