import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';

const PET_ICONS = ['🐕', '🐱', '🐦', '🐟', '🦎', '🐹', '🐴', '🦜'];

export default function LandingPage() {
  const [petTypes, setPetTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPetTypes()
      .then(setPetTypes)
      .catch(() => setPetTypes([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐾</span>
              <span className="font-display font-bold text-xl text-gray-900">PetStore<span className="text-violet-600">AI</span></span>
            </div>
            <Link to="/create" className="btn-primary text-sm py-2 px-5">
              Create Your Store
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjLTEuMSAwLTItLjktMi0ydi00YzAtMS4xLjktMiAyLTJzMiAuOSAyIDJ2NGMwIDEuMS0uOSAyLTIgMnptLTEyIDBjLTEuMSAwLTItLjktMi0ydi00YzAtMS4xLjktMiAyLTJzMiAuOSAyIDJ2NGMwIDEuMS0uOSAyLTIgMnptNi0xMmMtMS4xIDAtMi0uOS0yLTJ2LTRjMC0xLjEuOS0yIDItMnMyIC45IDIgMnY0YzAgMS4xLS45IDItMiAyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="text-lg">⚡</span> AI-Powered Pet Store Builder
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Launch Your <span className="text-violet-600">Pet Store</span> in Minutes
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Answer a few questions about your pet audience and get a fully-designed, SEO-optimized online store with AI-generated products — no coding required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create" className="btn-primary text-lg px-10 py-4">
                Start Building Free →
              </Link>
              <a href="#how-it-works" className="btn-secondary text-lg px-10 py-4">
                See How It Works
              </a>
            </div>
            <div className="mt-8 text-sm text-gray-500">
              ✨ No credit card required • No inventory • Launch in under 5 minutes
            </div>
          </div>
        </div>
      </section>

      {/* Pet Type Carousel */}
      {petTypes.length > 0 && (
        <section className="py-12 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-3">
              {petTypes.map(pt => (
                <Link
                  key={pt.id}
                  to={`/create?pet=${pt.id}`}
                  className="flex items-center gap-2 bg-gray-50 hover:bg-violet-50 border border-gray-200 hover:border-violet-200 px-4 py-2.5 rounded-full text-sm font-medium text-gray-700 hover:text-violet-700 transition-all"
                >
                  <span className="text-lg">{pt.emoji}</span>
                  {pt.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Everything You Need to Sell</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">From store creation to checkout — we handle the tech so you can focus on your pets</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🤖', title: 'AI Store Builder', desc: 'Tell us about your pet niche and our AI generates a complete store with products, SEO, and design.' },
              { icon: '🎨', title: 'Beautiful Templates', desc: 'Pet-specific themes that look professional. Choose from designs optimized for dogs, cats, birds, and more.' },
              { icon: '📦', title: 'Instant Products', desc: 'AI-curated product catalog with descriptions, pricing, and images — ready to sell immediately.' },
              { icon: '🔍', title: 'SEO Optimized', desc: 'Every store comes with built-in SEO meta tags, descriptions, and pet-relevant keywords.' },
              { icon: '🛒', title: 'Built-in Checkout', desc: 'Shopping cart and order system included. Just share your store link and start accepting orders.' },
              { icon: '⚡', title: '5-Minute Launch', desc: 'From signup to live store in under 5 minutes. No coding, no design skills, no inventory needed.' },
            ].map((f, i) => (
              <div key={i} className="card p-8 hover:-translate-y-1 transition-transform duration-200">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Three simple steps to your own pet store</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Tell Us About Your Niche', desc: 'Choose your pet type, name your store, and pick your categories. It takes 30 seconds.' },
              { step: '2', title: 'AI Generates Your Store', desc: 'Our engine creates products, descriptions, SEO meta, and a beautiful storefront tailored to your pets.' },
              { step: '3', title: 'Share & Start Selling', desc: 'Get your unique store link. Share it with pet lovers and start receiving orders immediately.' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center text-2xl font-display font-bold mx-auto mb-6">
                  {s.step}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/create" className="btn-primary text-lg px-10 py-4">
              Create Your Store Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Pet Store Examples */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Stores for Every Pet</h2>
            <p className="text-xl text-gray-600">Pick your pet and get a store designed just for them</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { emoji: '🐕', label: 'Dog Store', color: 'bg-amber-50 border-amber-200', textColor: 'text-amber-700' },
              { emoji: '🐱', label: 'Cat Store', color: 'bg-purple-50 border-purple-200', textColor: 'text-purple-700' },
              { emoji: '🐦', label: 'Bird Store', color: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700' },
              { emoji: '🐟', label: 'Fish Store', color: 'bg-teal-50 border-teal-200', textColor: 'text-teal-700' },
              { emoji: '🦎', label: 'Reptile Store', color: 'bg-green-50 border-green-200', textColor: 'text-green-700' },
              { emoji: '🐹', label: 'Small Pet Store', color: 'bg-pink-50 border-pink-200', textColor: 'text-pink-700' },
              { emoji: '🐴', label: 'Horse Store', color: 'bg-gray-50 border-gray-200', textColor: 'text-gray-700' },
              { emoji: '🦜', label: 'Exotic Store', color: 'bg-indigo-50 border-indigo-200', textColor: 'text-indigo-700' },
            ].map((p, i) => (
              <Link
                key={i}
                to={`/create?pet=${p.label.split(' ')[0].toLowerCase()}`}
                className={`${p.color} border-2 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200`}
              >
                <div className="text-5xl mb-4">{p.emoji}</div>
                <h3 className={`font-display font-bold text-lg ${p.textColor}`}>{p.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-violet-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-6">
            Ready to Launch Your Pet Store?
          </h2>
          <p className="text-xl text-violet-100 mb-10 max-w-2xl mx-auto">
            Join thousands of pet enthusiasts who've created their dream pet store. Start free — no credit card required.
          </p>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 bg-white text-violet-700 font-bold py-4 px-10 rounded-xl text-lg hover:bg-violet-50 transition-colors shadow-xl"
          >
            🚀 Create Your Free Store
          </Link>
          <p className="mt-6 text-violet-200 text-sm">Free starter plan • Premium from $29/month</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">🐾</span>
            <span className="font-display font-bold text-xl text-white">PetStore<span className="text-violet-400">AI</span></span>
          </div>
          <p className="text-sm">AI-powered pet store builder — the fastest way to launch your pet-themed online store.</p>
        </div>
      </footer>
    </div>
  );
}