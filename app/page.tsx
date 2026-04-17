"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "./data/products";

const NAV_LINKS = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "For Farmers", href: "/farmers" },
  { label: "For Buyers", href: "/buyers" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
];

const STATS = [
  { value: "12,400+", label: "Registered Farmers" },
  { value: "₦2.1B", label: "Produce Traded" },
  { value: "60%", label: "More Profit for Farmers" },
  { value: "34", label: "States Covered" },
];

const SOLUTIONS = [
  {
    icon: "🌾",
    title: "Direct Marketplace",
    desc: "Farmers list produce directly. Buyers browse and purchase with no middlemen inflating the price.",
    bg: "bg-green-50",
    border: "border-green-100",
    titleColor: "text-green-800",
  },
  {
    icon: "📊",
    title: "Transparent Pricing",
    desc: "Real-time market prices powered by verified data. Every transaction is open — no surprises.",
    bg: "bg-amber-50",
    border: "border-amber-100",
    titleColor: "text-amber-800",
  },
  {
    icon: "🚚",
    title: "Logistics & Delivery",
    desc: "Integrated last-mile delivery network across 34 states. From farm to doorstep, fully tracked.",
    bg: "bg-blue-50",
    border: "border-blue-100",
    titleColor: "text-blue-800",
  },
  {
    icon: "💳",
    title: "Instant Payments",
    desc: "Farmers receive payment immediately upon order confirmation — no delays, no withheld funds.",
    bg: "bg-purple-50",
    border: "border-purple-100",
    titleColor: "text-purple-800",
  },
  {
    icon: "📱",
    title: "USSD & Mobile",
    desc: "No smartphone required. Farmers in rural areas access FarmConnect via simple USSD codes.",
    bg: "bg-teal-50",
    border: "border-teal-100",
    titleColor: "text-teal-800",
  },
  {
    icon: "🛡️",
    title: "Buyer Protection",
    desc: "Quality guarantees, inspection reports, and a full dispute resolution system on every order.",
    bg: "bg-rose-50",
    border: "border-rose-100",
    titleColor: "text-rose-800",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Farmer registers & lists produce",
    desc: "Sign up in minutes via app or USSD. Set your price, quantity, and pickup location.",
  },
  {
    step: "02",
    title: "Buyer browses & places order",
    desc: "Search by crop, region, price range, or certification. Order instantly or request a quote.",
  },
  {
    step: "03",
    title: "Logistics & quality check",
    desc: "Our partner logistics network picks up the produce and verifies quality at collection.",
  },
  {
    step: "04",
    title: "Delivery & instant payment",
    desc: "Buyer receives produce. Farmer is paid instantly. Both parties leave a review.",
  },
];

const TESTIMONIALS = [
  {
    name: "Musa Aliyu",
    role: "Tomato farmer, Kaduna",
    quote:
      "Before FarmConnect, I earned ₦18 per kg. Now I earn ₦30 directly. My income doubled in one harvest.",
    initials: "MA",
  },
  {
    name: "Chioma Nwosu",
    role: "Restaurant owner, Lagos",
    quote:
      "I source fresh produce for three restaurants through FarmConnect. The pricing is fair and delivery is always on time.",
    initials: "CN",
  },
  {
    name: "Emeka Okafor",
    role: "Rice farmer, Kebbi State",
    quote:
      "The USSD feature means I don't need data to manage my listings. It's simple, fast, and my profits speak for themselves.",
    initials: "EO",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
const firstProductId = products?.[0]?.id;

  return (
    <div className="font-sans text-gray-900 overflow-x-hidden">
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <span className="bg-green-600 text-white font-bold text-lg px-2 py-1 rounded-md">
              FC
            </span>
            <span className="font-bold text-lg text-gray-900">
              Farm<span className="text-green-600">Connect</span>
            </span>
          </Link>

          <ul className="hidden md:flex gap-8 list-none m-0 p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors no-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden sm:block text-sm font-medium text-gray-600 no-underline"
            >
              Sign in
            </a>
            <a
              href="/register"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg no-underline transition-colors"
            >
              Get Started
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1 bg-transparent border-0 cursor-pointer p-1"
            >
              <span className="w-5 h-0.5 bg-gray-700 block" />
              <span className="w-5 h-0.5 bg-gray-700 block" />
              <span className="w-5 h-0.5 bg-gray-700 block" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-gray-700 no-underline"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section className="bg-green-950 text-white px-6 py-24 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white opacity-5" />
        <div className="absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-white opacity-5" />

        <div className="max-w-6xl mx-auto relative">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Now live in 34 Nigerian states
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6 max-w-2xl">
            Nigerian farmers deserve{" "}
            <span className="text-green-400">every kobo they earn.</span>
          </h1>

          <p className="text-green-200 text-lg max-w-xl leading-relaxed mb-10">
            FarmConnect eliminates middlemen that take up to 60% of a farmer's
            income — connecting producers directly to buyers with fair pricing,
            instant payment, and reliable logistics.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link
  href={firstProductId ? `/marketplace/${firstProductId}` : "/marketplace"}
              className="bg-green-600 hover:bg-green-500 border-2 border-green-400 text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Explore Marketplace
            </Link>
            <a
              href="/register?type=farmer"
              className="border-2 border-white/30 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl no-underline transition-colors"
            >
              I'm a Farmer →
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 rounded-xl overflow-hidden border border-white/10 divide-x divide-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white/5 px-6 py-5">
                <div className="text-3xl font-extrabold tracking-tight">
                  {s.value}
                </div>
                <div className="text-green-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
              The Problem
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight mt-4 mb-5 leading-tight">
              Farmers grow the food.{" "}
              <span className="text-red-600">Middlemen take the profit.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              A tomato that leaves a farm in Kaduna for ₦18 per kg reaches a
              Lagos market at ₦55 per kg. The farmer sees less than a third of
              the final price — while doing all the work.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Nigeria wastes an estimated 40% of its perishable produce annually
              due to broken supply chains and a lack of direct market access for
              farmers.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                label: "Farm gate price",
                value: "₦18/kg",
                width: "w-1/3",
                bar: "bg-green-500",
                text: "text-green-700",
              },
              {
                label: "Middlemen collect",
                value: "₦37/kg",
                width: "w-2/3",
                bar: "bg-red-500",
                text: "text-red-600",
              },
              {
                label: "Final market price",
                value: "₦55/kg",
                width: "w-full",
                bar: "bg-gray-400",
                text: "text-gray-600",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="bg-white rounded-xl p-5 border border-gray-200"
              >
                <div className="flex justify-between mb-3">
                  <span className="text-sm text-gray-600">{row.label}</span>
                  <span className={`text-sm font-bold ${row.text}`}>
                    {row.value}
                  </span>
                </div>
                <div className="bg-gray-100 rounded-full h-2">
                  <div className={`${row.width} ${row.bar} h-2 rounded-full`} />
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-400 text-right">
              * Based on 2023 NAFDAC market data
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
              Our Solution
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight mt-4 mb-3">
              Everything a farm-to-buyer deal needs
            </h2>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              One platform. No gatekeepers. Built for Nigeria's agricultural
              reality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SOLUTIONS.map((s) => (
              <div
                key={s.title}
                className={`${s.bg} ${s.border} border rounded-xl p-7 hover:-translate-y-1 transition-transform`}
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className={`font-bold text-base mb-2 ${s.titleColor}`}>
                  {s.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-green-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-white/10 text-green-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
              How It Works
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight mt-4 text-white">
              From field to doorstep in 4 steps
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden">
            {STEPS.map((step) => (
              <div key={step.step} className="bg-green-900 p-8">
                <div className="text-4xl font-black text-green-400 opacity-50 mb-4 leading-none">
                  {step.step}
                </div>
                <h3 className="text-white font-bold text-base mb-3">
                  {step.title}
                </h3>
                <p className="text-green-300 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight text-center mb-12">
            Real stories. Real impact.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-xl p-7 border border-gray-200"
              >
                <p className="text-gray-600 text-sm leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-800 font-bold text-sm flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-green-800 to-green-950 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Join 12,000+ farmers already earning more
          </h2>
          <p className="text-green-200 text-lg mb-10 leading-relaxed">
            Free to register. No commissions on your first 3 orders.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/register?type=farmer"
              className="bg-white hover:bg-green-50 text-green-800 font-bold px-7 py-3.5 rounded-xl no-underline transition-colors"
            >
              Register as a Farmer
            </a>
            <a
              href="/register?type=buyer"
              className="border-2 border-white/40 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl no-underline transition-colors"
            >
              Register as a Buyer
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-500 px-6 pt-14 pb-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 pb-10 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-green-600 text-white font-bold text-sm px-2 py-1 rounded-md">
                FC
              </span>
              <span className="text-white font-bold">FarmConnect</span>
            </div>
            <p className="text-sm leading-relaxed">
              Connecting Nigeria&apos;s farmers directly to buyers — fairly,
              transparently, and fast.
            </p>
          </div>
          {[
            {
              heading: "Platform",
              links: ["Marketplace", "For Farmers", "For Buyers", "Pricing"],
            },
            {
              heading: "Company",
              links: ["About Us", "Blog", "Careers", "Press"],
            },
            {
              heading: "Support",
              links: ["Help Center", "Contact", "Privacy", "Terms"],
            },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="text-white text-sm font-semibold mb-4">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-green-400 text-sm no-underline transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto flex justify-between flex-wrap gap-4 pt-6 text-xs">
          <span>&copy; 2024 FarmConnect Nigeria Ltd. All rights reserved.</span>
          <span>Made with care for Nigerian farmers 🌱</span>
        </div>
      </footer>
    </div>
  );
}
