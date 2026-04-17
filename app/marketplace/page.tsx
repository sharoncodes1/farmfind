import Link from "next/link";
import Image from "next/image";
import { products } from "@/app/data/products";

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-[#f9fafb]">
      <div className="max-w-6xl mx-auto px-6 py-10">
      <Link
        href="/"
        className="text-sm text-green-700 hover:underline "
      >
        ← Back Home
      </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          FarmConnect Marketplace
        </h1>
        <p className="text-gray-600 mt-2">
          Buy fresh produce directly from verified farmers
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/marketplace/${product.id}`}
            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <div className="relative w-full h-48 bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900 group-hover:text-green-600">
                {product.name}
              </h2>

              <p className="text-green-600 font-bold mt-1">
                ₦{product.price.toLocaleString()}
              </p>

              <p className="text-xs text-gray-500 mt-2">
                {product.location} • {product.farmer}
              </p>

              <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                {product.description}
              </p>

              <div className="mt-4 text-sm text-green-700 font-medium">
                View Details →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
