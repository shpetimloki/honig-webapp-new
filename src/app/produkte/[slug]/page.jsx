import products from "@/data/products";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";


export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}


export default function ProductDetailPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) return notFound();

  return (
    <div className="bg-yellow-50 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4 text-yellow-900">{product.title}</h1>
        <Image
          src={product.image}
          alt={product.title}
          width={600}
          height={400}
          className="rounded shadow mb-6 object-cover"
        />
        <p className="text-lg text-gray-700 mb-6">{product.details}</p>
        <a
          href="/#produkte"
          className="inline-block bg-yellow-700 text-white px-4 py-2 rounded hover:bg-yellow-800 transition"
        >
          Zurück zur Übersicht
        </a>
      </main>
      <Footer />
    </div>
  );
}
