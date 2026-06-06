/**
 * Store Generator Engine
 * Generates pet store content based on questionnaire answers.
 * Uses templates + intelligent content generation.
 */

const { v4: uuidv4 } = require('uuid');

const PET_TYPES = ['dog', 'cat', 'bird', 'fish', 'reptile', 'small-pet', 'horse', 'exotic'];
const PET_NAMES = {
  dog: { label: 'Dogs', emoji: '🐕', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=dog&backgroundColor=ffd666' },
  cat: { label: 'Cats', emoji: '🐱', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=cat&backgroundColor=f8a5c2' },
  bird: { label: 'Birds', emoji: '🐦', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=bird&backgroundColor=74b9ff' },
  fish: { label: 'Fish', emoji: '🐟', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=fish&backgroundColor=81ecec' },
  reptile: { label: 'Reptiles', emoji: '🦎', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=lizard&backgroundColor=55efc4' },
  'small-pet': { label: 'Small Pets', emoji: '🐹', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=hamster&backgroundColor=fab1a0' },
  horse: { label: 'Horses', emoji: '🐴', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=horse&backgroundColor=dfe6e9' },
  exotic: { label: 'Exotic Pets', emoji: '🦜', icon: 'https://api.dicebear.com/7.x/icons/svg?icon=parrot&backgroundColor=a29bfe' }
};

const COLOR_THEMES = {
  dog: { primary: '#D4A574', secondary: '#2D3436', accent: '#E17055', bg: '#FFF8F0' },
  cat: { primary: '#A29BFE', secondary: '#2D3436', accent: '#FD79A8', bg: '#F8F7FF' },
  bird: { primary: '#74B9FF', secondary: '#2D3436', accent: '#55EFC4', bg: '#F0F8FF' },
  fish: { primary: '#00CEC9', secondary: '#2D3436', accent: '#0984E3', bg: '#F0FFFE' },
  reptile: { primary: '#55EFC4', secondary: '#2D3436', accent: '#FDCB6E', bg: '#F0FFF4' },
  'small-pet': { primary: '#FAB1A0', secondary: '#2D3436', accent: '#E17055', bg: '#FFF5F0' },
  horse: { primary: '#636E72', secondary: '#2D3436', accent: '#B2BEC3', bg: '#F5F5F5' },
  exotic: { primary: '#A29BFE', secondary: '#2D3436', accent: '#FD79A8', bg: '#F8F0FF' }
};

const CATEGORIES_BY_TYPE = {
  dog: [
    { name: 'Food & Treats', description: 'Premium nutrition for your pup' },
    { name: 'Toys & Play', description: 'Keep them entertained for hours' },
    { name: 'Beds & Furniture', description: 'Cozy spots for naptime' },
    { name: 'Collars & Leashes', description: 'Stylish walking essentials' },
    { name: 'Grooming', description: 'Keep them looking their best' },
    { name: 'Clothing', description: 'Fashionable dog apparel' }
  ],
  cat: [
    { name: 'Food & Treats', description: 'Delicious meals for finicky felines' },
    { name: 'Toys', description: 'Chase, pounce, and play' },
    { name: 'Scratchers & Trees', description: 'Climbing and scratching paradise' },
    { name: 'Beds & Furniture', description: 'Luxury lounging spots' },
    { name: 'Litter & Accessories', description: 'Clean and tidy solutions' },
    { name: 'Collars & Harnesses', description: 'Adventure-ready gear' }
  ],
  bird: [
    { name: 'Food & Seeds', description: 'Nutritious blends for every beak' },
    { name: 'Cages & Stands', description: 'Spacious, safe homes' },
    { name: 'Toys & Foraging', description: 'Mental stimulation fun' },
    { name: 'Perches & Swings', description: 'Comfortable resting spots' },
    { name: 'Health & Care', description: 'Wellness essentials' }
  ],
  fish: [
    { name: 'Aquariums & Tanks', description: 'Underwater worlds' },
    { name: 'Filters & Pumps', description: 'Clean, clear water' },
    { name: 'Food & Nutrition', description: 'Balanced diets' },
    { name: 'Decor & Plants', description: 'Beautiful aquascaping' },
    { name: 'Water Care', description: 'Water conditioners & tests' }
  ],
  reptile: [
    { name: 'Enclosures', description: 'Perfect habitats' },
    { name: 'Heating & Lighting', description: 'Basking and UVB essentials' },
    { name: 'Food & Supplements', description: 'Nutrition for cold-blooded friends' },
    { name: 'Substrate & Decor', description: 'Natural environments' }
  ],
  'small-pet': [
    { name: 'Cages & Habitats', description: 'Cozy homes for small friends' },
    { name: 'Food & Treats', description: 'Nutritious munchies' },
    { name: 'Bedding & Litter', description: 'Soft, absorbent bedding' },
    { name: 'Toys & Exercise', description: 'Fun wheels and tunnels' }
  ],
  horse: [
    { name: 'Tack & Equipment', description: 'Saddles, bridles & more' },
    { name: 'Grooming', description: 'Keep coats gleaming' },
    { name: 'Supplements & Feed', description: 'Performance nutrition' },
    { name: 'Stable Supplies', description: 'Barn essentials' }
  ],
  exotic: [
    { name: 'Enclosures', description: 'Custom habitats' },
    { name: 'Heating & Humidity', description: 'Climate control' },
    { name: 'Food & Diet', description: 'Specialized nutrition' },
    { name: 'Enrichment', description: 'Mental stimulation' }
  ]
};

const PRODUCT_TEMPLATES = {
  'Food & Treats': [
    { name: 'Premium {pet} Kibble Blend', description: 'All-natural, grain-free nutrition with real meat protein. Packed with essential vitamins and minerals for a healthy, happy {pet}.', price: 34.99, image: `https://images.unsplash.com/photo-1565708097884-2052e0c0b331?w=400` },
    { name: 'Organic {pet} Treats Variety Pack', description: 'Hand-baked, all-natural treats in delicious flavors. Perfect for training or just showing love.', price: 18.99, image: `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400` },
    { name: '{pet} Dental Chews', description: 'Dual-action dental chews that clean teeth and freshen breath while satisfying natural chewing instincts.', price: 22.99, image: `https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400` },
    { name: 'Grain-Free {pet} Meal Topper', description: 'Boost mealtime with this delicious, nutrient-dense meal topper made from real ingredients.', price: 15.99, image: `https://images.unsplash.com/photo-1624114541251-0db1683df836?w=400` }
  ],
  'Toys & Play': [
    { name: 'Interactive {pet} Puzzle Toy', description: 'Challenge your {pet}\'s mind with this stimulating puzzle toy. Hides treats for foraging fun!', price: 24.99, image: `https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400` },
    { name: 'Durable {pet} Rope Toy', description: 'Tough, knotted rope toy perfect for tug-of-war and interactive play sessions.', price: 14.99, image: `https://images.unsplash.com/photo-1544568100-847a948585b9?w=400` },
    { name: 'Squeaky Plush {pet} Toy', description: 'Irresistibly cute plush toy with hidden squeaker for endless entertainment.', price: 12.99, image: `https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=400` }
  ],
  'Beds & Furniture': [
    { name: 'Orthopedic {pet} Bed', description: 'Memory foam comfort with washable cover. Supports joints and provides ultimate comfort.', price: 79.99, image: `https://images.unsplash.com/photo-1541188495357-ad2d2c0ad9c7?w=400` },
    { name: 'Cozy Cave {pet} Bed', description: 'Nest-style bed for {pet}s who love to burrow. Super soft fleece interior.', price: 54.99, image: `https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400` }
  ],
  'default': [
    { name: '{pet} Essential Starter Kit', description: 'Everything your {pet} needs to get started. Curated by our pet experts.', price: 49.99, image: `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400` },
    { name: 'Premium {pet} Care Package', description: 'Luxury essentials for the pampered {pet}. Perfect gift set.', price: 64.99, image: `https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400` },
    { name: '{pet} Travel Bundle', description: 'Everything for {pet} adventures on the go. Portable and convenient.', price: 39.99, image: `https://images.unsplash.com/photo-1544568100-847a948585b9?w=400` },
    { name: 'Natural {pet} Wellness Kit', description: 'Holistic wellness products to keep your {pet} healthy and happy.', price: 44.99, image: `https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400` }
  ]
};

const TAGLINES = {
  dog: 'Everything your best friend deserves',
  cat: 'Spoil your feline royalty',
  bird: 'Wings of joy, feathers of love',
  fish: 'Create your underwater paradise',
  reptile: 'Care for the extraordinary',
  'small-pet': 'Big love for small friends',
  horse: 'Equestrian excellence',
  exotic: 'Extraordinary pets deserve extraordinary care'
};

const SEO_DESCRIPTIONS = {
  dog: 'Premium dog supplies, food, toys, and accessories. Everything your canine companion needs for a happy, healthy life.',
  cat: 'Luxury cat furniture, toys, food, and accessories. Treat your feline friend to the best life has to offer.',
  bird: 'Everything for your feathered friend. Cages, food, toys, and supplies for happy, healthy birds.',
  fish: 'Aquarium supplies, fish food, tanks, and decor. Create the perfect underwater world for your fish.',
  reptile: 'Reptile habitats, lighting, heating, and food. Expert-curated supplies for your cold-blooded companion.',
  'small-pet': 'Habitats, bedding, food, and toys for hamsters, guinea pigs, rabbits and more.',
  horse: 'Equestrian supplies, tack, grooming, and nutrition for horses and riders.',
  exotic: 'Specialized habitats, diet, and care supplies for exotic pets of all kinds.'
};

function generateSlug(storeName) {
  return storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') + '-' + Math.random().toString(36).substring(2, 6);
}

function generateProducts(petType, niche, categories) {
  const products = [];
  const petInfo = PET_NAMES[petType] || PET_NAMES.dog;
  const petLabel = petInfo.label;
  
  let activeCategories = categories;
  if (!activeCategories || activeCategories.length === 0) {
    const allCats = CATEGORIES_BY_TYPE[petType] || CATEGORIES_BY_TYPE.dog;
    activeCategories = allCats.map(c => c.name);
  }

  activeCategories.forEach((catName) => {
    const templates = PRODUCT_TEMPLATES[catName] || PRODUCT_TEMPLATES['default'];
    const numProducts = Math.min(templates.length, 3 + Math.floor(Math.random() * 2));
    
    for (let i = 0; i < numProducts && i < templates.length; i++) {
      const tpl = templates[i];
      const productName = tpl.name.replace(/\{pet\}/g, petLabel);
      const productDesc = tpl.description.replace(/\{pet\}/g, petLabel);
      const price = tpl.price + (Math.random() > 0.5 ? Math.round(Math.random() * 10) : 0);
      
      products.push({
        id: uuidv4(),
        name: productName.replace(niche ? ' ' + niche : '', ''),
        description: productDesc,
        price: Math.round(price * 100) / 100,
        category: catName,
        image: tpl.image,
        stock: Math.floor(Math.random() * 50) + 10,
        featured: i === 0
      });
    }
  });

  return products;
}

function generateStore(data) {
  const { storeName, petType, niche, ownerName, tagline, categories } = data;
  const petInfo = PET_NAMES[petType] || PET_NAMES.dog;
  const theme = COLOR_THEMES[petType] || COLOR_THEMES.dog;
  const products = generateProducts(petType, niche, categories);

  const store = {
    id: uuidv4(),
    slug: generateSlug(storeName),
    storeName: storeName || `${petInfo.label} Paradise`,
    ownerName: ownerName || 'Pet Parent',
    petType,
    niche: niche || '',
    tagline: tagline || (TAGLINES[petType] || `Premium ${petInfo.label} Supplies`),
    description: `<p>Welcome to <strong>${storeName || petInfo.label + ' Paradise'}</strong> — your one-stop shop for everything ${petInfo.label.toLowerCase()}!</p><p>We curate only the finest products — from nutritious food and exciting toys to cozy beds and stylish accessories — because your ${petInfo.label.toLowerCase()} deserves nothing but the best.</p><p>Every product in our store is carefully selected by pet lovers who understand what makes tails wag (or purrs rumble).</p>`,
    seoDescription: SEO_DESCRIPTIONS[petType] || `Premium ${petInfo.label} supplies and accessories.`,
    theme,
    petInfo,
    products,
    categories: (CATEGORIES_BY_TYPE[petType] || CATEGORIES_BY_TYPE.dog).filter(c => !categories || categories.length === 0 || categories.includes(c.name)),
    created_at: new Date().toISOString()
  };

  return store;
}

module.exports = {
  generateStore,
  PET_TYPES,
  PET_NAMES,
  CATEGORIES_BY_TYPE,
  COLOR_THEMES
};