"use client";
import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

const ALL_PRODUCTS = [
  { id: 1, name: "Organic Bananas", category: "Fruit", price: 1.2, stock: 340, organic: true, image: "\uD83C\uDF4C" },
  { id: 2, name: "Free-Range Eggs (12)", category: "Dairy & Eggs", price: 3.5, stock: 180, organic: true, image: "\uD83E\uDD5A" },
  { id: 3, name: "Sourdough Loaf", category: "Bakery", price: 2.8, stock: 95, organic: false, image: "\uD83C\uDF5E" },
  { id: 4, name: "Organic Whole Milk 2L", category: "Dairy & Eggs", price: 1.85, stock: 220, organic: true, image: "\uD83E\uDD5B" },
  { id: 5, name: "British Strawberries 400g", category: "Fruit", price: 2.5, stock: 150, organic: false, image: "\uD83C\uDF53" },
  { id: 6, name: "Organic Chicken Breast", category: "Meat", price: 6.99, stock: 65, organic: true, image: "\uD83C\uDF57" },
  { id: 7, name: "Atlantic Salmon Fillet", category: "Seafood", price: 5.49, stock: 42, organic: false, image: "\uD83E\uDDA3" },
  { id: 8, name: "Organic Avocados (3)", category: "Fruit", price: 2.0, stock: 200, organic: true, image: "\uD83E\uDD51" },
  { id: 9, name: "Cheddar Cheese 400g", category: "Dairy & Eggs", price: 3.25, stock: 130, organic: false, image: "\uD83E\uDDC0" },
  { id: 10, name: "Organic Broccoli", category: "Vegetables", price: 1.1, stock: 280, organic: true, image: "\uD83E\uDD66" },
  { id: 11, name: "Basmati Rice 1kg", category: "Pantry", price: 2.2, stock: 310, organic: false, image: "\uD83C\uDF5A" },
  { id: 12, name: "Fresh Orange Juice 1L", category: "Drinks", price: 2.75, stock: 175, organic: true, image: "\uD83E\uDDC3" },
  { id: 13, name: "Wholemeal Bread", category: "Bakery", price: 1.6, stock: 190, organic: false, image: "\uD83C\uDF5E" },
  { id: 14, name: "Greek Yoghurt 500g", category: "Dairy & Eggs", price: 2.1, stock: 145, organic: false, image: "\uD83E\uDD5B" },
  { id: 15, name: "Organic Carrots 1kg", category: "Vegetables", price: 0.95, stock: 320, organic: true, image: "\uD83E\uDD55" },
  { id: 16, name: "Lean Beef Mince 500g", category: "Meat", price: 4.5, stock: 88, organic: false, image: "\uD83E\uDD69" },
];

const CATEGORIES = ["All", ...Array.from(new Set(ALL_PRODUCTS.map((p) => p.category)))];

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filtered = useMemo(
    () =>
      ALL_PRODUCTS.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          p.name.toLowerCase().includes(search.toLowerCase())
      ),
    [category, search]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === product.id);
      if (exists)
        return prev.map((c) =>
          c.id === product.id ? { ...c, qty: c.qty + 1 } : c
        );
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-500 text-sm mt-1">
              {filtered.length} items available
            </p>
          </div>
          {cartCount > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-3 flex items-center gap-3">
              <span className="text-lg">{"\uD83D\uDED2"}</span>
              <div>
                <p className="text-sm font-semibold text-green-800">
                  {cartCount} item{cartCount > 1 ? "s" : ""} in basket
                </p>
                <p className="text-xs text-green-600">
                  Total: &pound;{cartTotal.toFixed(2)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  category === cat
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">{"\uD83D\uDD0D"}</p>
            <p className="text-gray-500">
              No products found. Try a different search or category.
            </p>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
