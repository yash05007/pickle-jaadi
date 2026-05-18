import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../config/products';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchSearch = searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
    if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    // Default: best sellers first
    if (a.isBestSeller && !b.isBestSeller) return -1;
    if (!a.isBestSeller && b.isBestSeller) return 1;
    return 0;
  });

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Page Header */}
      <div
        className="py-12 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #2D1A00, #7B3F00)' }}
      >
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Our Products
        </h1>
        <p className="text-white/70 text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Handcrafted with love, made with the finest ingredients
        </p>
        <p className="text-amber-400 text-lg mt-1" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Taste That Stays
        </p>
      </div>

      <div className="w-full py-8">
        <div className="page-container">
          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center items-center w-full max-w-2xl mx-auto">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <input
              type="text"
              id="product-search"
              placeholder="Search our delicious pickles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-amber-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm text-center"
              style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00' }}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-xl border border-amber-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 w-full sm:w-auto text-center font-medium"
            style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00', textAlignLast: 'center' }}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-6 text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
        </p>

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-6">
            {sortedProducts.map((product) => (
              <div key={product.id} className="w-full sm:w-[320px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center">
            <div className="text-6xl mb-4">🫙</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              No products found
            </h3>
            <p className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Try a different search term
            </p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
