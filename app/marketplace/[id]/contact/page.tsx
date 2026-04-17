import Link from "next/link";

export default function Contact() {
  return (
    <div className="p-10 max-w-xl mx-auto">
      <Link href="/" className="text-sm text-green-700 hover:underline ">
        ← Back Home
      </Link>
      <h1 className="text-2xl font-bold mb-6">Partner With Us</h1>

      <p className="text-gray-600 mb-4">
        Are you a farmer, distributor, or investor? Reach out to us.
      </p>

      <form className="flex flex-col gap-4">
        <input placeholder="Full Name" className="border p-3 rounded" />
        <input placeholder="Email" className="border p-3 rounded" />
        <textarea placeholder="Message" className="border p-3 rounded" />
        <button className="bg-green-600 text-white py-3 rounded">Submit</button>
      </form>
    </div>
  );
}
