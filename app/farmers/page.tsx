import Link from "next/link";

export default function FarmersPage() {
  return (
    <div className="min-h-screen text-black bg-[#f9fafb]">
      <div className="max-w-6xl mx-auto px-6 py-16">
             <Link
               href="/"
               className="text-sm text-green-700 hover:underline "
             >
               ← Back Home
             </Link>
        <h1 className="text-3xl font-bold mb-4">For Farmers</h1>
        <p className="text-gray-600 mb-10 max-w-2xl">
          FarmConnect empowers farmers to sell directly to buyers without middlemen.
          Earn more, reach wider markets, and grow your agricultural business with ease.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Sell Directly</h3>
            <p className="text-sm text-gray-600">
              List your produce and connect directly with buyers across Nigeria.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Better Pricing</h3>
            <p className="text-sm text-gray-600">
              Eliminate middlemen and earn fair market value for your products.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Logistics Support</h3>
            <p className="text-sm text-gray-600">
              We help handle delivery so your goods reach buyers safely.
            </p>
          </div>

        </div>

        <div className="mt-12">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Join as a Farmer
          </button>
        </div>

      </div>
    </div>
  );
}