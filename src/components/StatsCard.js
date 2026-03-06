export default function StatsCard({ label, value, change, icon, trend }) {
  const isUp = trend === "up";
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition">
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          {label}
        </p>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {change && (
        <div className="flex items-center gap-1 mt-1">
          <span
            className={`text-xs font-semibold ${isUp ? "text-green-600" : "text-red-500"}`}
          >
            {isUp ? "\u2191" : "\u2193"} {change}
          </span>
          <span className="text-xs text-gray-400">vs yesterday</span>
        </div>
      )}
    </div>
  );
}
