import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#f9fafb]">
      <div className="max-w-6xl mx-auto px-6 py-16">
            <Link
        href="/"
        className="text-sm text-green-700 hover:underline "
      >
        ← Back Home
      </Link>
        <h1 className="text-3xl font-bold mb-10">How FarmConnect Works</h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">1. Farmers List Products</h3>
            <p className="text-sm text-gray-600">
              Farmers upload their produce with prices and details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">2. Buyers Browse & Order</h3>
            <p className="text-sm text-gray-600">
              Buyers search and purchase directly from farmers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">3. We Handle Delivery</h3>
            <p className="text-sm text-gray-600">
              FarmConnect ensures safe and fast logistics.
            </p>
          </div>

        </div>

        <div className="mt-12 text-center">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Explore Marketplace
          </button>
        </div>

      </div>
    </div>
  );
}