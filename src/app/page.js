import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const features = [
    {
      title: "Fresh & Organic",
      desc: "Locally sourced produce from trusted UK farms, delivered fresh daily to all 14 stores.",
      icon: "\uD83C\uDF31",
    },
    {
      title: "Online Ordering",
      desc: "Browse our full catalogue, build your basket, and choose delivery or click-and-collect.",
      icon: "\uD83D\uDED2",
    },
    {
      title: "Real-Time Stock",
      desc: "Live inventory powered by our cloud platform so you always know availability.",
      icon: "\uD83D\uDCCA",
    },
    {
      title: "Fast Delivery",
      desc: "Same-day delivery within a 10-mile radius of any Green Basket store.",
      icon: "\uD83D\uDE9A",
    },
  ];

  const stores = [
    "Westville HQ", "Camden", "Shoreditch", "Bristol", "Manchester",
    "Leeds", "Birmingham", "Edinburgh", "Cardiff", "Liverpool",
    "Brighton", "Oxford", "Cambridge", "Bath",
  ];

  const stats = [
    { value: "14", label: "UK Stores" },
    { value: "50K+", label: "Weekly Customers" },
    { value: "2,400+", label: "Products" },
    { value: "96%", label: "Delivery Success" },
  ];

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
              Now serving 14 UK locations
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] mb-5 tracking-tight">
              Fresh groceries,
              <br />
              delivered your way
            </h1>
            <p className="text-lg text-green-100/90 mb-8 leading-relaxed max-w-lg">
              Organic and locally sourced goods from Green Basket. Shop online
              with real-time stock visibility or visit any of our stores.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="bg-white text-green-800 font-bold px-7 py-3.5 rounded-xl hover:bg-green-50 transition shadow-lg shadow-black/10"
              >
                Shop Now
              </Link>
              <Link
                href="/stores"
                className="border-2 border-white/30 text-white font-bold px-7 py-3.5 rounded-xl hover:bg-white/10 transition"
              >
                Find a Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-extrabold text-green-700">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900">
            Why shop with Green Basket?
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            We combine the freshness of local markets with the convenience of
            modern technology.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-4xl mb-4 block">{f.icon}</span>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stores */}
      <section className="bg-green-50/70 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Our Stores</h2>
            <p className="text-gray-500 mt-2">
              Visit any of our 14 locations across the UK
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {stores.map((store, i) => (
              <Link
                key={i}
                href="/stores"
                className="bg-white rounded-xl p-3.5 text-center text-sm font-semibold text-gray-700 shadow-sm hover:shadow-md hover:bg-green-600 hover:text-white transition-all duration-200"
              >
                {store}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-br from-green-700 to-emerald-600 rounded-3xl p-12 md:p-16 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start shopping today
          </h2>
          <p className="text-green-100 mb-8 max-w-md mx-auto">
            Join thousands of customers who trust Green Basket for fresh,
            organic groceries delivered to their door.
          </p>
          <Link
            href="/products"
            className="bg-white text-green-700 font-bold px-8 py-3.5 rounded-xl hover:bg-green-50 transition shadow-lg inline-block"
          >
            Browse Products
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
