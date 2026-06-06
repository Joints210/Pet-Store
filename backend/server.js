const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb } = require('./db');
const { generateStore, PET_TYPES, PET_NAMES, CATEGORIES_BY_TYPE, COLOR_THEMES } = require('./store-generator');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get available pet types
app.get('/api/pet-types', (req, res) => {
  res.json(PET_TYPES.map(key => ({
    id: key,
    ...PET_NAMES[key]
  })));
});

// Get categories for a pet type
app.get('/api/categories/:petType', (req, res) => {
  const { petType } = req.params;
  const categories = CATEGORIES_BY_TYPE[petType] || CATEGORIES_BY_TYPE.dog;
  res.json(categories);
});

// Get theme for a pet type
app.get('/api/theme/:petType', (req, res) => {
  const { petType } = req.params;
  const theme = COLOR_THEMES[petType] || COLOR_THEMES.dog;
  res.json(theme);
});

// Generate a store (questionnaire submission)
app.post('/api/generate', (req, res) => {
  try {
    const data = req.body;
    
    if (!data.storeName || !data.petType) {
      return res.status(400).json({ error: 'storeName and petType are required' });
    }

    const store = generateStore(data);
    const db = getDb();

    db.prepare(`
      INSERT INTO stores (id, slug, owner_name, store_name, pet_type, niche, tagline, description, products, settings)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      store.id,
      store.slug,
      store.ownerName,
      store.storeName,
      store.petType,
      store.niche,
      store.tagline,
      store.description,
      JSON.stringify(store.products),
      JSON.stringify({
        theme: store.theme,
        petInfo: store.petInfo,
        categories: store.categories,
        seoDescription: store.seoDescription
      })
    );

    res.json(store);
  } catch (err) {
    console.error('Error generating store:', err);
    res.status(500).json({ error: 'Failed to generate store' });
  }
});

// Get a store by slug
app.get('/api/store/:slug', (req, res) => {
  try {
    const db = getDb();
    const row = db.prepare('SELECT * FROM stores WHERE slug = ?').get(req.params.slug);
    
    if (!row) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const store = {
      id: row.id,
      slug: row.slug,
      storeName: row.store_name,
      ownerName: row.owner_name,
      petType: row.pet_type,
      niche: row.niche,
      tagline: row.tagline,
      description: row.description,
      products: JSON.parse(row.products || '[]'),
      settings: JSON.parse(row.settings || '{}'),
      createdAt: row.created_at
    };

    res.json(store);
  } catch (err) {
    console.error('Error getting store:', err);
    res.status(500).json({ error: 'Failed to get store' });
  }
});

// Get a single product from a store
app.get('/api/store/:slug/products/:productId', (req, res) => {
  try {
    const db = getDb();
    const row = db.prepare('SELECT * FROM stores WHERE slug = ?').get(req.params.slug);
    
    if (!row) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const products = JSON.parse(row.products || '[]');
    const product = products.find(p => p.id === req.params.productId);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product, storeName: row.store_name, slug: row.slug });
  } catch (err) {
    console.error('Error getting product:', err);
    res.status(500).json({ error: 'Failed to get product' });
  }
});

// Submit an order
app.post('/api/order', (req, res) => {
  try {
    const { storeId, customerName, customerEmail, items, total } = req.body;
    
    if (!storeId || !customerName || !customerEmail || !items || !total) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const orderId = uuidv4();
    const db = getDb();

    db.prepare(`
      INSERT INTO orders (id, store_id, customer_name, customer_email, items, total, status)
      VALUES (?, ?, ?, ?, ?, ?, 'confirmed')
    `).run(orderId, storeId, customerName, customerEmail, JSON.stringify(items), total);

    res.json({
      success: true,
      orderId,
      message: 'Order confirmed! Thank you for your purchase.'
    });
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Catch-all for SPA routing (production)
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`PetStore AI backend running on http://0.0.0.0:${PORT}`);
});