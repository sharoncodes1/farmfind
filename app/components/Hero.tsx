export default function Hero() {
  return (
    <section className="text-center py-20 px-6 bg-green-50">
      <h1 className="text-4xl font-bold mb-4">
        Connecting Farmers Directly to Buyers
      </h1>
      <p className="text-gray-600 mb-6 max-w-xl mx-auto">
        Cut out middlemen. Fair prices. Efficient logistics.
      </p>

      <div className="flex justify-center gap-4">
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Start Selling
        </button>
        <button className="border px-6 py-3 rounded-lg">Browse Products</button>
      </div>
    </section>
  );
}
