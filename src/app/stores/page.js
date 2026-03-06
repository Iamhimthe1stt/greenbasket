"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STORES = [
  { name: "Westville HQ", address: "12 High Street, Westville, WV1 2AB", phone: "01onal 234 5678", hours: "7:00 AM - 10:00 PM", type: "headquarters", city: "Westville" },
  { name: "Camden", address: "45 Camden Road, London, NW1 9QR", phone: "020 7123 4567", hours: "7:00 AM - 11:00 PM", type: "supermarket", city: "London" },
  { name: "Shoreditch", address: "88 Brick Lane, London, E1 6RF", phone: "020 7234 5678", hours: "8:00 AM - 10:00 PM", type: "express", city: "London" },
  { name: "Bristol", address: "22 Park Street, Bristol, BS1 5JA", phone: "0117 123 4567", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Bristol" },
  { name: "Manchester", address: "15 Deansgate, Manchester, M3 1AZ", phone: "0161 234 5678", hours: "7:00 AM - 11:00 PM", type: "supermarket", city: "Manchester" },
  { name: "Leeds", address: "8 Briggate, Leeds, LS1 6AZ", phone: "0113 234 5678", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Leeds" },
  { name: "Birmingham", address: "33 New Street, Birmingham, B2 4QA", phone: "0121 234 5678", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Birmingham" },
  { name: "Edinburgh", address: "55 Princes Street, Edinburgh, EH2 2DG", phone: "0131 234 5678", hours: "8:00 AM - 9:00 PM", type: "express", city: "Edinburgh" },
  { name: "Cardiff", address: "10 Queen Street, Cardiff, CF10 2BU", phone: "029 2034 5678", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Cardiff" },
  { name: "Liverpool", address: "27 Bold Street, Liverpool, L1 4DN", phone: "0151 234 5678", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Liverpool" },
  { name: "Brighton", address: "14 North Street, Brighton, BN1 1EB", phone: "01273 234 567", hours: "8:00 AM - 9:00 PM", type: "express", city: "Brighton" },
  { name: "Oxford", address: "6 Cornmarket Street, Oxford, OX1 3EX", phone: "01865 234 567", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Oxford" },
  { name: "Cambridge", address: "19 Sidney Street, Cambridge, CB2 3HX", phone: "01223 234 567", hours: "7:00 AM - 10:00 PM", type: "supermarket", city: "Cambridge" },
  { name: "Bath", address: "3 Milsom Street, Bath, BA1 1DA", phone: "01225 234 567", hours: "8:00 AM - 9:00 PM", type: "express", city: "Bath" },
];

const typeStyles = {
  headquarters: { bg: "bg-purple-50", text: "text-purple-700", label: "HQ + Store" },
  supermarket: { bg: "bg-green-50", text: "text-green-700", label: "Supermarket" },
  express: { bg: "bg-blue-50", text: "text-blue-700", label: "Express" },
};

export default function StoresPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? STORES : STORES.filter((s) => s.type === filter);

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Our Stores</h1>
            <p className="text-gray-500 text-sm mt-1">Find your nearest Green Basket location</p>
          </div>
          <div className="flex gap-2">
            {[
              { k: "all", l: "All (14)" },
              { k: "supermarket", l: "Supermarket" },
              { k: "express", l: "Express" },
              { k: "headquarters", l: "HQ" },
            ].map((f) => (
              <button
                key={f.k}
                onClick={() => setFilter(f.k)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  filter === f.k
                    ? "bg-green-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-green-300"
                }`}
              >
                {f.l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((store, i) => {
            const ts = typeStyles[store.type];
            return (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-gray-900 text-lg">{store.name}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${ts.bg} ${ts.text}`}>
                    {ts.label}
                  </span>
                </div>
                <div className="space-y-2.5 text-sm text-gray-500">
                  <p className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {store.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {store.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {store.hours}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </main>
  );
}
