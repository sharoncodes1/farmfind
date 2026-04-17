import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-sm">
      <h1 className="font-bold text-xl text-green-700">FarmConnect</h1>

      <div className="flex gap-6 text-sm">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/marketplace">Marketplace</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
