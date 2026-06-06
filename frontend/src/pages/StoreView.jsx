import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';

export default function StoreView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setLoading(true);
    api.getStore(slug)
      .then(data => setStore(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem(`cart-${slug}`) || '[]');
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem(`cart-${slug}`, JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="loading-spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading store...</p>
        </div>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Store Not Found</h2>
          <p className="text-gray-500 mb-6">{error || 'This store does not exist.'}</p>
          <button onClick={() => navigate('/')} className="btn-primary">Create Your Own Store</button>
        </div>
      </div>
    );
  }

  const theme = store.settings?.theme || {};
  const primaryColor = theme.primary || '#A29BFE';
  const bgColor = theme.bg || '#FFFFFF';
  const accentColor = theme.accent || '#FD79A8';

  const filteredProducts = activeCategory === 'all'
    ? store.products
    : store.products.filter(p => p.category === activeCategory);

  const featured = store.products.filter(p => p.featured);
  const categories = [...new Set(store.products.map(p => p.category))];

  return (
    <div style={{ backgroundColor: bgColor }} className="min-h-screen">
      {/* Store Header */}
      <header className="sticky top-0 z-40 border-b" style={{ backgroundColor: bgColor, borderColor: primaryColor + '20', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{store.settings?.petInfo?.emoji || '🐾'}</span>
            <div>
              <Link to={`/store/${slug}`} className="font-display font-bold text-lg hover:opacity-80" style={{ color: primaryColor }}>
                {store.storeName}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{store.ownerName}</span>
            <Link to={`/store/${slug}/cart`} className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <span className="text-xl">🛒</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24" style={{ backgroundColor: primaryColor + '08' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">
              {store.tagline}
            </h1>
            <div className="text-lg text-gray-600 leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: store.description }} />
            <div className="flex gap-3">
              <a href="#products" className="btn-primary">Shop Now →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} slug={slug} primaryColor={primaryColor} accentColor={accentColor} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products */}
      <section id="products" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-gray-900">All Products</h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === 'all' ? 'text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              style={{ backgroundColor: activeCategory === 'all' ? primaryColor : undefined }}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat ? 'text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={{ backgroundColor: activeCategory === cat ? primaryColor : undefined }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} slug={slug} primaryColor={primaryColor} accentColor={accentColor} onAddToCart={addToCart} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <span className="text-4xl block mb-4">📦</span>
              <p className="text-gray-500">No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: primaryColor + '20' }}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            {store.storeName} — Powered by <Link to="/" className="font-semibold hover:underline" style={{ color: primaryColor }}>PetStore AI</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product, slug, primaryColor, accentColor, onAddToCart }) {
  return (
    <div className="card group">
      <Link to={`/store/${slug}/product/${product.id}`}>
        <div className="aspect-square bg-gray-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<div class=\"flex items-center justify-center h-full text-5xl\">🐾</div>'; }}
          />
        </div>
      </Link>
      <div className="p-4">
        <div className="text-xs font-medium text-gray-500 mb-1">{product.category}</div>
        <Link to={`/store/${slug}/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mb-1 hover:underline">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg" style={{ color: primaryColor }}>${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="text-sm font-medium px-4 py-2 rounded-lg transition-all hover:opacity-90 text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}