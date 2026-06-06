import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';

export default function CartPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    api.getStore(slug).then(setStore).catch(() => {});
    const saved = JSON.parse(localStorage.getItem(`cart-${slug}`) || '[]');
    setCart(saved);
  }, [slug]);

  const updateQuantity = (productId, delta) => {
    const updated = cart.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0);
    setCart(updated);
    localStorage.setItem(`cart-${slug}`, JSON.stringify(updated));
  };

  const removeItem = (productId) => {
    const updated = cart.filter(item => item.id !== productId);
    setCart(updated);
    localStorage.setItem(`cart-${slug}`, JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to={`/store/${slug}`} className="text-gray-500 hover:text-gray-700">← Back to Store</Link>
          <span className="font-semibold text-gray-900">{store.storeName}</span>
          <div className="w-20"></div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <span className="text-6xl block mb-4">🛒</span>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add some products to get started!</p>
            <Link to={`/store/${slug}`} className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover bg-gray-100"
                    onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class=\"w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-2xl\">🐾</div>'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <Link to={`/store/${slug}/product/${item.id}`} className="font-semibold text-gray-900 hover:underline block truncate">
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-sm">−</button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-sm">+</button>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <div className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                    <button onClick={() => removeItem(item.id)} className="text-xs text-red-500 hover:underline">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex justify-between text-lg mb-2">
                <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-500 mb-6">Shipping calculated at checkout</p>
              <button
                onClick={() => navigate(`/store/${slug}/checkout`)}
                className="btn-primary w-full text-lg py-4"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}