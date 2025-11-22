import React from 'react';

export default function POSView({ products, addToCart }) {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">POS System</h1>
      <div className="grid grid-cols-5 gap-6">
        {products.map(p => (
          <button key={p.id} onClick={() => addToCart(p)} className="p-4 bg-white border rounded shadow hover:shadow-xl">
            <img src={p.image} alt={p.name} className="object-cover w-full h-40 rounded" />
            <h3 className="mt-2 font-bold">{p.name}</h3>
            <p className="text-xl font-bold text-indigo-600">${p.price}</p>
          </button>
        ))}
      </div>
    </div>
  );
}