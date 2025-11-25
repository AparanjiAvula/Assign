import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="p-4 bg-white shadow rounded-md border">
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-700">₹{product.price}</p>
      <p className="text-sm text-gray-500">{product.category}</p>
      <p className="mt-1 text-gray-600">{product.description}</p>

      <p className="text-sm mt-2">
        <span className="font-semibold">Stock:</span> {product.stock}
      </p>

      <p className="text-sm">
        <span className="font-semibold">Active:</span>{" "}
        {product.isActive ? "Yes" : "No"}
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {product.tags.map((t, i) => (
          <span key={i} className="px-2 py-1 text-xs bg-gray-200 rounded-md">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
