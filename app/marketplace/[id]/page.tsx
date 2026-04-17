import { products } from "@/app/data/products";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (p) => String(p.id).trim() === String(id).trim()
  );

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Link href="/marketplace" className="text-green-600 underline">
          Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <Link
          href="/marketplace"
          className="text-sm text-green-700 hover:underline"
        >
          ← Back to Marketplace
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">
        
        <div className="relative w-full h-[400px] bg-gray-100 rounded-xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="text-2xl font-semibold text-green-600 mt-2">
              ₦{product.price.toLocaleString()}
            </p>

            <div className="flex gap-2 mt-4">
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                {product.location}
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                {product.farmer}
              </span>
            </div>

            <p className="mt-6 text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              Add to Cart
            </button>

            <button className="border border-green-600 text-green-700 px-6 py-3 rounded-lg hover:bg-green-50">
              Contact Farmer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}