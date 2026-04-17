import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen text-black  bg-[#f9fafb]">
      <div className="max-w-5xl mx-auto px-6 py-16">
          <Link
        href="/"
        className="text-sm text-green-700 hover:underline "
      >
        ← Back Home
      </Link>
        <h1 className="text-3xl font-bold mb-6">About FarmConnect</h1>

        <p className="text-gray-600 leading-relaxed mb-6">
          FarmConnect is an agritech platform built to solve one of Africa’s biggest
          problems — inefficient agricultural distribution.
        </p>

        <p className="text-gray-600 leading-relaxed mb-6">
          Farmers often lose profits to middlemen, while buyers pay inflated prices
          for food. We bridge this gap by connecting farmers directly with consumers,
          restaurants, and businesses.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Our Mission</h3>
            <p className="text-sm text-gray-600">
              To create a fair, transparent agricultural marketplace where farmers
              earn more and buyers pay less.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Our Vision</h3>
            <p className="text-sm text-gray-600">
              To become Africa’s leading digital marketplace for agricultural trade.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}