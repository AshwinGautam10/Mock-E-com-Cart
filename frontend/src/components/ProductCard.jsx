import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden transform transition hover:scale-105">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <strong>₹{product.price}</strong>
          <button onClick={onAdd} className="px-3 py-1 bg-indigo-600 text-white rounded">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
