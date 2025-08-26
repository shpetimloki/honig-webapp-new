import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ title, image, description, slug }) {
  return (
    <Link href={`/produkte/${slug}`} className="block bg-white p-4 shadow rounded hover:shadow-lg transition">
      <Image
        src={image}
        alt={title}
        width={400}
        height={250}
        className="rounded object-cover mb-4"
      />
      <h2 className="text-xl font-bold text-yellow-900">{title}</h2>
      <p className="text-gray-700 text-sm">{description}</p>
    </Link>
  );
}
