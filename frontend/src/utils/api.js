const API_BASE = '/api';

async function fetchJson(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  getPetTypes: () => fetchJson('/pet-types'),
  getCategories: (petType) => fetchJson(`/categories/${petType}`),
  getTheme: (petType) => fetchJson(`/theme/${petType}`),
  generateStore: (data) => fetchJson('/generate', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getStore: (slug) => fetchJson(`/store/${slug}`),
  getProduct: (slug, productId) => fetchJson(`/store/${slug}/products/${productId}`),
  submitOrder: (orderData) => fetchJson('/order', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
};

export default api;