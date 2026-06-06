import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';

export default function ProductPage() {
  const { slug, productId } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    api.getStore(slug)
      .then(data => {
        setStore(data);
        const found = data.products.find(p => p.id === productId);
        if (found) {
          setProduct(found);
        } else {
          setError('Product not found');
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug, productId]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem(`cart-${slug}`) || '[]');
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    localStorage.setItem(`cart-${slug}`, JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Not Found</h2>
          <p className="text-gray-500 mb-6">{error || 'Product not found.'}</p>
          <Link to={`/store/${slug}`} className="btn-primary">Back to Store</Link>
        </div>
      </div>
    );
  }

  const theme = store.settings?.theme || {};
  const primaryColor = theme.primary || '#A29BFE';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={`/store/${slug}`} className="text-gray-500 hover:text-gray-700">
              ← Back to Store
            </Link>
            <span className="text-gray-300">|</span>
            <span className="font-semibold text-gray-900">{store.storeName}</span>
          </div>
          <Link to={`/store/${slug}/cart`} className="relative p-2 hover:bg-gray-100 rounded-lg">
            <span className="text-xl">🛒</span>
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class=\"flex items-center justify-center h-full text-8xl\">🐾</div>'; }}
            />
          </div>

          {/* Details */}
          <div>
            <div className="text-sm font-medium text-gray-500 mb-2">{product.category}</div>
            <h1 className="font-display text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="text-4xl font-bold mb-6" style={{ color: primaryColor }}>
              ${product.price.toFixed(2)}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-lg"
                >
                  −
                </button>
                <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-lg"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-6">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </div>

            <div className="flex gap-3">
              <button onClick={addToCart} className="btn-primary flex-1 text-lg py-4">
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Product Details</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✓ Carefully selected for quality</li>
                <li>✓ Pet-safe materials guaranteed</li>
                <li>✓ Fast shipping available</li>
                <li>✓ Satisfaction guaranteed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}