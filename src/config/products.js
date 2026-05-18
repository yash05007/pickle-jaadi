import { IMAGES } from './images';

/**
 * PRODUCT DATA - THE PICKLE JAADI
 * =================================
 * All product information, prices, and descriptions.
 * Images are loaded from /public/images/products/
 */

export const PRODUCTS = [
  // ================== PICKLES ==================
  {
    id: 1,
    name: 'Mango Avakai',
    slug: 'mango-avakai',
    category: 'pickles',
    image: IMAGES.products.mangoAvakai,
    basePrice: 360,
    pricePerUnit: '₹360/kg',
    unit: 'kg',
    sizes: [
      { label: '250g', weight: 250, price: 90 },
      { label: '500g', weight: 500, price: 180 },
      { label: '1kg', weight: 1000, price: 360 },
    ],
    rating: 4.8,
    reviewCount: 248,
    isBestSeller: true,
    isNewArrival: false,
    description: 'Traditional Andhra-style mango pickle made with hand-picked raw mangoes, aromatic spices, and cold-pressed sesame oil. A perfect blend of tangy and spicy flavors that brings back grandma\'s kitchen memories.',
    shortDescription: 'Classic Andhra mango pickle with cold-pressed sesame oil.',
    ingredients: ['Raw Mangoes', 'Cold-pressed Sesame Oil', 'Red Chilli Powder', 'Mustard Seeds', 'Fenugreek Seeds', 'Salt', 'Turmeric'],
    shelfLife: '12 months',
    tags: ['andhra', 'mango', 'spicy', 'traditional'],
  },
  {
    id: 2,
    name: 'Sweet Mango Avakai',
    slug: 'sweet-mango-avakai',
    category: 'pickles',
    image: IMAGES.products.sweetMangoAvakai,
    basePrice: 320,
    pricePerUnit: '₹320/kg',
    unit: 'kg',
    sizes: [
      { label: '250g', weight: 250, price: 80 },
      { label: '500g', weight: 500, price: 160 },
      { label: '1kg', weight: 1000, price: 320 },
    ],
    rating: 4.6,
    reviewCount: 132,
    isBestSeller: false,
    isNewArrival: false,
    description: 'A delightful sweet and spicy variation of the classic mango pickle. Made with jaggery and special spices for those who love a hint of sweetness with their spice.',
    shortDescription: 'Sweet & spicy mango pickle with jaggery.',
    ingredients: ['Raw Mangoes', 'Jaggery', 'Cold-pressed Oil', 'Red Chilli Powder', 'Mustard Seeds', 'Salt'],
    shelfLife: '9 months',
    tags: ['sweet', 'mango', 'jaggery', 'mild'],
  },
  {
    id: 3,
    name: 'Tomato Pickle',
    slug: 'tomato-pickle',
    category: 'pickles',
    image: IMAGES.products.tomatoPickle,
    basePrice: 300,
    pricePerUnit: '₹300/kg',
    unit: 'kg',
    sizes: [
      { label: '250g', weight: 250, price: 75 },
      { label: '500g', weight: 500, price: 150 },
      { label: '1kg', weight: 1000, price: 300 },
    ],
    rating: 4.5,
    reviewCount: 89,
    isBestSeller: false,
    isNewArrival: true,
    description: 'Tangy and spicy tomato pickle made with sun-ripened tomatoes and authentic spices. Perfect accompaniment to rice, roti, or bread.',
    shortDescription: 'Tangy sun-ripened tomato pickle with authentic spices.',
    ingredients: ['Tomatoes', 'Cold-pressed Oil', 'Red Chilli Powder', 'Tamarind', 'Mustard Seeds', 'Garlic', 'Salt'],
    shelfLife: '6 months',
    tags: ['tomato', 'tangy', 'new'],
  },
  {
    id: 4,
    name: 'Oosirikai Pickle',
    slug: 'oosirikai-pickle',
    category: 'pickles',
    image: IMAGES.products.oosirikai,
    basePrice: 400,
    pricePerUnit: '₹400/kg',
    unit: 'kg',
    sizes: [
      { label: '250g', weight: 250, price: 100 },
      { label: '500g', weight: 500, price: 200 },
      { label: '1kg', weight: 1000, price: 400 },
    ],
    rating: 4.9,
    reviewCount: 317,
    isBestSeller: true,
    isNewArrival: false,
    description: 'Nutritious and delicious Indian gooseberry pickle. Packed with Vitamin C and authentic spices. The perfect balance of tangy, spicy, and healthy.',
    shortDescription: 'Vitamin C-rich gooseberry (Amla) pickle.',
    ingredients: ['Gooseberry (Amla)', 'Cold-pressed Sesame Oil', 'Red Chilli Powder', 'Mustard Seeds', 'Fenugreek', 'Salt'],
    shelfLife: '12 months',
    tags: ['amla', 'gooseberry', 'healthy', 'vitamin-c'],
  },
  {
    id: 5,
    name: 'Mudha Magaya',
    slug: 'mudha-magaya',
    category: 'pickles',
    image: IMAGES.products.mudhaMagaya,
    basePrice: 300,
    pricePerUnit: '₹300/kg',
    unit: 'kg',
    sizes: [
      { label: '250g', weight: 250, price: 75 },
      { label: '500g', weight: 500, price: 150 },
      { label: '1kg', weight: 1000, price: 300 },
    ],
    rating: 4.7,
    reviewCount: 176,
    isBestSeller: false,
    isNewArrival: true,
    description: 'Whole baby mangoes pickled in traditional Andhra style with a rich blend of spices. Each mango is hand-stuffed with aromatic masala for an explosion of flavors.',
    shortDescription: 'Whole baby mangoes hand-stuffed with aromatic masala.',
    ingredients: ['Whole Baby Mangoes', 'Cold-pressed Oil', 'Red Chilli Powder', 'Mustard Powder', 'Cumin', 'Salt'],
    shelfLife: '12 months',
    tags: ['whole-mango', 'andhra', 'traditional', 'new'],
  },
];

export const CATEGORIES = [
  { id: 'all', label: 'All Products', emoji: '🏪' },
  { id: 'pickles', label: 'Pickles', emoji: '🫙' },
];

export default PRODUCTS;
