import React, { useState, useEffect } from 'react';
import { Save, Edit2 } from 'lucide-react';

export default function QuickPriceUpdate({ products = [], cafeId, isAdmin, onAfterSave }) {
  const mockProducts = [
    { id: 1, name: 'Espresso', price: 25 },
    { id: 2, name: 'Latte', price: 35 },
    { id: 3, name: 'Cappuccino', price: 32 },
    { id: 4, name: 'Americano', price: 28 },
  ];

  const productList = products.length > 0 ? products : mockProducts;
  const [editingId, setEditingId] = useState(null);
  const [prices, setPrices] = useState(
    productList.reduce((acc, p) => ({ ...acc, [p.id]: p.price }), {})
  );

  useEffect(() => {
    const list = products.length > 0 ? products : mockProducts;
    setPrices(list.reduce((acc, p) => ({ ...acc, [p.id]: p.price }), {}));
    setEditingId(null);
  }, [products]);

  const getAuthToken = () => localStorage.getItem('uygunabak_token') || localStorage.getItem('token');

  const handleSave = async (productId) => {
    try {
      const url = isAdmin
        ? `/api/admin/cafes/${cafeId}/products/${productId}`
        : `/api/owner/products/${productId}`;
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify({ price: Number(prices[productId]) }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setEditingId(null);
      onAfterSave?.();
    } catch (error) {
      console.error('Güncelleme hatası:', error);
      alert('Fiyat güncellenemedi.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Hızlı fiyat güncelleme</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {productList.slice(0, 8).map((product) => (
          <div key={product.id} className="bg-slate-50 rounded-lg p-4 border border-slate-200 hover:shadow-md transition">
            <p className="font-semibold text-slate-900 mb-3">{product.name}</p>

            <div className="flex gap-2">
              <div className="flex-1">
                {editingId === product.id ? (
                  <input
                    type="number"
                    value={prices[product.id]}
                    onChange={(e) => setPrices({ ...prices, [product.id]: e.target.value })}
                    className="w-full px-3 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    autoFocus
                  />
                ) : (
                  <p className="text-2xl font-bold text-teal-600">{prices[product.id]}₺</p>
                )}
              </div>

              {editingId === product.id ? (
                <button
                  type="button"
                  onClick={() => handleSave(product.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg transition"
                >
                  <Save className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingId(product.id)}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
