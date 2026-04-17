import Link from "next/link";

export default function BuyersPage() {
  return (
    <div className="min-h-screen text-black bg-[#f9fafb]">
      <div className="max-w-6xl mx-auto px-6 py-16">

              <Link
        href="/"
        className="text-sm text-green-700 hover:underline "
      >
        ← Back Home
      </Link>
        <h1 className="text-3xl font-bold mb-4">For Buyers</h1>
        <p className="text-gray-600 mb-10 max-w-2xl">
          Buy fresh farm produce directly from trusted farmers at fair prices.
          No middlemen, no inflated costs — just quality food delivered to you.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Fresh Produce</h3>
            <p className="text-sm text-gray-600">
              Get access to farm-fresh food harvested daily.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Affordable Prices</h3>
            <p className="text-sm text-gray-600">
              Pay less by buying directly from farmers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Reliable Delivery</h3>
            <p className="text-sm text-gray-600">
              Fast and secure delivery to your doorstep.
            </p>
          </div>

        </div>

        <div className="mt-12">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Start Shopping
          </button>
        </div>

      </div>
    </div>
  );
}