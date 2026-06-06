import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../utils/api.js';

const STEPS = ['pet-type', 'store-details', 'categories', 'review'];

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [petTypes, setPetTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    petType: searchParams.get('pet') || '',
    storeName: '',
    ownerName: '',
    tagline: '',
    niche: '',
    categories: []
  });

  useEffect(() => {
    api.getPetTypes().then(data => {
      setPetTypes(data);
      if (!formData.petType && data.length > 0) {
        setFormData(prev => ({ ...prev, petType: data[0].id }));
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (formData.petType) {
      api.getCategories(formData.petType).then(setCategories).catch(() => setCategories([]));
    }
  }, [formData.petType]);

  const update = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const toggleCategory = (catName) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(catName)
        ? prev.categories.filter(c => c !== catName)
        : [...prev.categories, catName]
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api.generateStore(formData);
      navigate(`/store/${result.slug}`);
    } catch (err) {
      setError(err.message || 'Failed to generate store. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentPet = petTypes.find(p => p.id === formData.petType);
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-xl">🐾</span>
            <span className="font-display font-bold text-gray-900">PetStore<span className="text-violet-600">AI</span></span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Step {step + 1} of {STEPS.length}
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-12">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Step 1: Pet Type */}
        {step === 0 && (
          <div className="animate-fadeIn">
            <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">What type of pet store?</h1>
            <p className="text-gray-600 mb-8">Choose the pet category your store will focus on</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {petTypes.map(pt => (
                <button
                  key={pt.id}
                  onClick={() => update('petType', pt.id)}
                  className={`p-6 rounded-2xl border-2 text-center transition-all duration-200 ${
                    formData.petType === pt.id
                      ? 'border-violet-500 bg-violet-50 shadow-md'
                      : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <span className="text-4xl block mb-2">{pt.emoji}</span>
                  <span className={`font-semibold text-sm ${
                    formData.petType === pt.id ? 'text-violet-700' : 'text-gray-700'
                  }`}>{pt.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-8">
              <button onClick={() => setStep(1)} className="btn-primary w-full">
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Store Details */}
        {step === 1 && (
          <div className="animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{currentPet?.emoji}</span>
              <div>
                <h1 className="font-display text-3xl font-bold text-gray-900">Name your store</h1>
                <p className="text-gray-600">{currentPet?.label} store details</p>
              </div>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Store Name *</label>
                <input
                  type="text"
                  value={formData.storeName}
                  onChange={e => update('storeName', e.target.value)}
                  placeholder={`e.g., ${currentPet?.label} Paradise`}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={e => update('ownerName', e.target.value)}
                  placeholder="Your name or brand"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tagline</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={e => update('tagline', e.target.value)}
                  placeholder="A short description of your store"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Niche (optional)</label>
                <input
                  type="text"
                  value={formData.niche}
                  onChange={e => update('niche', e.target.value)}
                  placeholder="e.g., Organic, Luxury, Adventure, Eco-friendly"
                  className="input-field"
                />
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setStep(0)} className="btn-secondary flex-1">Back</button>
              <button
                onClick={() => formData.storeName ? setStep(2) : null}
                className={`btn-primary flex-1 ${!formData.storeName ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Categories */}
        {step === 2 && (
          <div className="animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{currentPet?.emoji}</span>
              <div>
                <h1 className="font-display text-3xl font-bold text-gray-900">Choose categories</h1>
                <p className="text-gray-600">Select the product categories for {formData.storeName || 'your store'}</p>
              </div>
            </div>
            <div className="space-y-3">
              {categories.map(cat => (
                <button
                  key={cat.name}
                  onClick={() => toggleCategory(cat.name)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    formData.categories.includes(cat.name)
                      ? 'border-violet-500 bg-violet-50'
                      : 'border-gray-100 bg-white hover:border-gray-200'
                  }`}
                >
                  <div className="font-semibold text-gray-900">{cat.name}</div>
                  <div className="text-sm text-gray-500">{cat.description}</div>
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              {formData.categories.length === 0 ? 'Leave empty to include all categories' : `${formData.categories.length} selected`}
            </p>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep(3)} className="btn-primary flex-1">Review & Generate →</button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Generate */}
        {step === 3 && (
          <div className="animate-fadeIn">
            <div className="text-center mb-8">
              <span className="text-5xl block mb-4">{currentPet?.emoji}</span>
              <h1 className="font-display text-3xl font-bold text-gray-900">Ready to Generate!</h1>
              <p className="text-gray-600">Review your choices and let AI build your store</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4 mb-8">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="text-gray-500">Pet Type</span>
                <span className="font-semibold">{currentPet?.emoji} {currentPet?.label}</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="text-gray-500">Store Name</span>
                <span className="font-semibold">{formData.storeName}</span>
              </div>
              {formData.ownerName && (
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <span className="text-gray-500">Owner</span>
                  <span className="font-semibold">{formData.ownerName}</span>
                </div>
              )}
              {formData.niche && (
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <span className="text-gray-500">Niche</span>
                  <span className="font-semibold">{formData.niche}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Categories</span>
                <span className="font-semibold">{formData.categories.length || 'All'}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="btn-secondary flex-1">Back</button>
              <button onClick={handleGenerate} disabled={loading} className="btn-primary flex-1 relative">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="loading-spinner w-5 h-5"></span>
                    Generating...
                  </span>
                ) : '🚀 Generate My Store'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}