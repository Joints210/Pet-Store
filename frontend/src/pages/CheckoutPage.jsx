import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api.js';

export default function CheckoutPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    address: ''
  });

  useEffect(() => {
    api.getStore(slug).then(setStore).catch(() => {});
    const saved = JSON.parse(localStorage.getItem(`cart-${slug}`) || '[]');
    if (saved.length === 0) {
      navigate(`/store/${slug}/cart`);
    }
    setCart(saved);
  }, [slug, navigate]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName || !form.customerEmail) {
      setError('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const result = await api.submitOrder({
        storeId: store.id,
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        items: cart,
        total
      });

      // Clear cart
      localStorage.removeItem(`cart-${slug}`);
      navigate(`/store/${slug}/order-confirmed/${result.orderId}`);
    } catch (err) {
      setError(err.message || 'Failed to process order');
    } finally {
      setSubmitting(false);
    }
  };

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  const theme = store.settings?.theme || {};
  const primaryColor = theme.primary || '#A29BFE';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to={`/store/${slug}/cart`} className="text-gray-500 hover:text-gray-700">← Back to Cart</Link>
          <span className="font-semibold text-gray-900">{store.storeName}</span>
          <div className="w-20"></div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-5 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-2 order-2 md:order-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class=\"flex items-center justify-center h-full text-lg\">🐾</div>'; }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-lg" style={{ color: primaryColor }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="md:col-span-3 order-1 md:order-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-8">
              <h2 className="font-semibold text-gray-900 text-lg mb-6">Customer Information</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))}
                    placeholder="John Doe"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    value={form.customerEmail}
                    onChange={e => setForm(f => ({ ...f, customerEmail: e.target.value }))}
                    placeholder="john@example.com"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Shipping Address</label>
                  <textarea
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    placeholder="123 Main St, City, State, ZIP"
                    className="input-field h-24 resize-none"
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="bg-gray-50 rounded-xl p-4 mb-6 text-sm text-gray-600">
                  <p className="font-medium text-gray-900 mb-1">💳 Payment</p>
                  <p>This is a demo checkout. Orders will be recorded but no payment will be processed.</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full text-lg py-4 relative"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="loading-spinner w-5 h-5"></span>
                      Processing...
                    </span>
                  ) : `Place Order — $${total.toFixed(2)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}