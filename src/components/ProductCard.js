"use client";

export default function ProductCard({ product, onAddToCart }) {
  const stockColor =
    product.stock > 100
      ? "text-green-600 bg-green-50"
      : product.stock > 30
        ? "text-yellow-600 bg-yellow-50"
        : "text-red-600 bg-red-50";

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition group">
      <div className="text-5xl text-center mb-4 group-hover:scale-110 transition-transform">
        {product.image}
      </div>
      <h3 className="font-semibold text-gray-900 text-sm leading-tight">
        {product.name}
      </h3>
      <div className="flex items-center gap-2 mt-1.5">
        <span className="text-xs text-gray-400">{product.category}</span>
        {product.organic && (
          <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">
            Organic
          </span>
        )}
      </div>
      <div className="flex items-center justify-between mt-3">
        <span className="text-xl font-bold text-gray-900">
          &pound;{product.price.toFixed(2)}
        </span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stockColor}`}>
          {product.stock} in stock
        </span>
      </div>
      <button
        onClick={() => onAddToCart(product)}
        className="w-full mt-4 bg-green-600 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-green-700 active:scale-[0.98] transition"
      >
        Add to Basket
      </button>
    </div>
  );
}
