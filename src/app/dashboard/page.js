"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";

const STORES_LIST = [
  "All Stores", "Westville HQ", "Camden", "Shoreditch", "Bristol",
  "Manchester", "Leeds", "Birmingham", "Edinburgh", "Cardiff",
  "Liverpool", "Brighton", "Oxford", "Cambridge", "Bath",
];

const METRICS = [
  { label: "Revenue (Today)", value: "\u00A3142,380", change: "+8.2%", trend: "up", icon: "\uD83D\uDCB7" },
  { label: "Orders Processed", value: "2,847", change: "+12.5%", trend: "up", icon: "\uD83D\uDCE6" },
  { label: "Delivery Success", value: "96.3%", change: "+1.1%", trend: "up", icon: "\uD83D\uDE9A" },
  { label: "Low Stock Alerts", value: "23", change: "-15%", trend: "down", icon: "\u26A0\uFE0F" },
];

const ORDERS = [
  { id: "GB-20487", customer: "Sarah Mitchell", store: "Camden", total: 47.8, status: "Delivered", time: "14:32" },
  { id: "GB-20486", customer: "James Thompson", store: "Shoreditch", total: 23.5, status: "In Transit", time: "14:28" },
  { id: "GB-20485", customer: "Emily Roberts", store: "Westville", total: 89.2, status: "Preparing", time: "14:15" },
  { id: "GB-20484", customer: "David Kim", store: "Bristol", total: 34.6, status: "Delivered", time: "14:02" },
  { id: "GB-20483", customer: "Lisa Wang", store: "Manchester", total: 56.9, status: "Delivered", time: "13:55" },
  { id: "GB-20482", customer: "Tom Hardy", store: "Leeds", total: 72.3, status: "In Transit", time: "13:41" },
];

const ALERTS = [
  { product: "Organic Bananas", store: "Leeds", stock: 12, threshold: 50 },
  { product: "Free-Range Eggs", store: "Brighton", stock: 8, threshold: 30 },
  { product: "Sourdough Loaf", store: "Oxford", stock: 5, threshold: 20 },
  { product: "Whole Milk 2L", store: "Cardiff", stock: 15, threshold: 40 },
  { product: "Chicken Breast 500g", store: "Bath", stock: 3, threshold: 15 },
  { product: "Cheddar Cheese", store: "Edinburgh", stock: 9, threshold: 25 },
];

const HOURLY = [
  { hour: "6AM", orders: 45, revenue: 1820 },
  { hour: "7AM", orders: 89, revenue: 3650 },
  { hour: "8AM", orders: 156, revenue: 6890 },
  { hour: "9AM", orders: 234, revenue: 9450 },
  { hour: "10AM", orders: 312, revenue: 14200 },
  { hour: "11AM", orders: 289, revenue: 12800 },
  { hour: "12PM", orders: 378, revenue: 18900 },
  { hour: "1PM", orders: 345, revenue: 16700 },
  { hour: "2PM", orders: 267, revenue: 11500 },
];

const STORE_PERF = [
  { store: "Camden", orders: 342, revenue: 15420, avg: 45.09, rate: 97.2 },
  { store: "Westville HQ", orders: 298, revenue: 13680, avg: 45.91, rate: 98.5 },
  { store: "Manchester", orders: 276, revenue: 12340, avg: 44.71, rate: 95.1 },
  { store: "Shoreditch", orders: 251, revenue: 11230, avg: 44.74, rate: 96.8 },
  { store: "Bristol", orders: 198, revenue: 8920, avg: 45.05, rate: 94.3 },
  { store: "Leeds", orders: 187, revenue: 8450, avg: 45.19, rate: 95.7 },
  { store: "Birmingham", orders: 174, revenue: 7830, avg: 45.0, rate: 96.1 },
];

function StatusBadge({ status }) {
  const map = {
    "Delivered": "bg-green-50 text-green-700",
    "In Transit": "bg-blue-50 text-blue-700",
    "Preparing": "bg-yellow-50 text-yellow-700",
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${map[status] || "bg-gray-50 text-gray-600"}`}>
      {status}
    </span>
  );
}

export default function Dashboard() {
  const [store, setStore] = useState("All Stores");

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Store Manager Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Real-time analytics across all Green Basket locations</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Live
            </span>
            <select
              value={store}
              onChange={(e) => setStore(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2 text-sm bg-white font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {STORES_LIST.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {METRICS.map((m, i) => (
            <StatsCard key={i} {...m} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hourly Performance */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-1">Today&apos;s Performance</h2>
            <p className="text-xs text-gray-400 mb-5">Hourly orders and revenue</p>
            <div className="space-y-3">
              {HOURLY.map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-10 flex-shrink-0">{d.hour}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full"
                      style={{ width: `${(d.orders / 400) * 100}%` }}
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-600">
                      {d.orders} orders
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-gray-500 w-16 text-right">
                    &pound;{(d.revenue / 1000).toFixed(1)}k
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Low Stock Alerts</h2>
              <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                {ALERTS.length} items
              </span>
            </div>
            <div className="space-y-1">
              {ALERTS.map((a, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{a.product}</p>
                    <p className="text-xs text-gray-400">{a.store}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-red-600">{a.stock} left</p>
                    <div className="w-16 bg-gray-100 rounded-full h-1.5 mt-1">
                      <div
                        className="bg-red-500 h-full rounded-full"
                        style={{ width: `${(a.stock / a.threshold) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 text-xs font-semibold text-gray-400 uppercase">Order</th>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400 uppercase">Store</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Total</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Time</th>
                </tr>
              </thead>
              <tbody>
                {ORDERS.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="py-3 font-semibold text-gray-900">{o.id}</td>
                    <td className="py-3 text-gray-600">{o.customer}</td>
                    <td className="py-3 text-gray-600">{o.store}</td>
                    <td className="py-3 text-right font-bold">&pound;{o.total.toFixed(2)}</td>
                    <td className="py-3 text-right"><StatusBadge status={o.status} /></td>
                    <td className="py-3 text-right text-gray-400">{o.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Store Performance */}
        <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6 mb-8">
          <h2 className="font-bold text-gray-900 mb-4">Store Performance (Today)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 text-xs font-semibold text-gray-400 uppercase">Store</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Orders</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Revenue</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Avg Order</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-400 uppercase">Delivery Rate</th>
                </tr>
              </thead>
              <tbody>
                {STORE_PERF.map((s) => (
                  <tr key={s.store} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="py-3 font-semibold text-gray-900">{s.store}</td>
                    <td className="py-3 text-right text-gray-600">{s.orders}</td>
                    <td className="py-3 text-right font-bold">&pound;{s.revenue.toLocaleString()}</td>
                    <td className="py-3 text-right text-gray-600">&pound;{s.avg.toFixed(2)}</td>
                    <td className="py-3 text-right">
                      <span className={`font-semibold ${s.rate >= 96 ? "text-green-600" : "text-yellow-600"}`}>
                        {s.rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
