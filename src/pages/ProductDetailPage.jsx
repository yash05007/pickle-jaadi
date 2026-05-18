import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../config/products';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

function StarRating({ rating, large = false }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.floor(rating) ? 'star' : 'star-empty'}
          style={{ fontSize: large ? '20px' : '14px' }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="text-6xl">🫙</div>
        <h2 className="text-2xl font-bold" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
          Product not found
        </h2>
        <Link to="/products" className="text-amber-600 underline" style={{ fontFamily: "'Poppins', sans-serif" }}>
          ← Back to Products
        </Link>
      </div>
    );
  }

  const selectedSize = product.sizes[selectedSizeIdx];
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, selectedSize, quantity);
    toast.success(`${product.name} added to cart! 🛒`, {
      style: {
        borderRadius: '12px',
        background: '#2D1A00',
        color: '#FFF8F0',
        fontFamily: "'Poppins', sans-serif",
      },
      iconTheme: { primary: '#F5A623', secondary: '#2D1A00' },
    });
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, quantity);
    navigate('/cart');
  };

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="w-full py-8">
        <div className="page-container max-w-5xl">
          {/* Breadcrumb */}
          <div className="flex justify-center items-center gap-2 text-sm text-gray-500 mb-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span>/</span>
          <Link to="/products" className="hover:text-amber-600 transition-colors">Products</Link>
          <span>/</span>
          <span style={{ color: '#2D1A00' }}>{product.name}</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-10 mb-16 max-w-2xl mx-auto">
          {/* Product Image */}
          <div className="relative">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg p-6 flex items-center justify-center" style={{ minHeight: '400px' }}>
              <ProductImage
                src={product.image}
                alt={product.name}
                className="w-full object-contain max-h-96"
              />
            </div>
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isBestSeller && (
                <span className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                  ⭐ Best Seller
                </span>
              )}
              {product.isNewArrival && (
                <span className="bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                  🆕 New Arrival
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col items-center text-center">
            <span className="text-amber-600 text-sm font-medium capitalize mb-2 bg-amber-50 px-3 py-1 rounded-full w-fit" style={{ fontFamily: "'Poppins', sans-serif" }}>
              🫙 Pickles
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
              {product.name}
            </h1>

            <div className="flex items-center justify-center gap-3 mb-4">
              <StarRating rating={product.rating} large />
              <span className="text-amber-500 font-bold">{product.rating}</span>
              <span className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="text-gray-700 text-xl md:text-2xl leading-relaxed mb-6" style={{ fontFamily: "'Dancing Script', cursive" }}>
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-5 w-full flex flex-col items-center">
              <p className="font-semibold text-sm mb-2.5" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                Select Size:
              </p>
              <div className="flex gap-3 flex-wrap justify-center">
                {product.sizes.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`px-5 py-3 rounded-xl border-2 transition-all duration-200 font-medium text-sm ${
                      selectedSizeIdx === idx
                        ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-md scale-105'
                        : 'border-gray-200 text-gray-600 hover:border-amber-300'
                    }`}
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    <span className="block font-bold">{size.label}</span>
                    <span className="block text-xs mt-0.5">₹{size.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline justify-center gap-2 mb-5">
              <span className="text-4xl font-bold" style={{ color: '#D4770A', fontFamily: "'Playfair Display', serif" }}>
                ₹{selectedSize.price}
              </span>
              <span className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                / {selectedSize.label} · {product.pricePerUnit}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="font-medium text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                Quantity:
              </span>
              <div className="flex items-center border-2 border-amber-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-amber-600 hover:bg-amber-50 font-bold text-xl transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center font-semibold text-base" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-amber-600 hover:bg-amber-50 font-bold text-xl transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-6 flex-col sm:flex-row w-full max-w-md">
              <button
                id={`detail-add-cart-${product.slug}`}
                onClick={handleAddToCart}
                className="flex-1 py-4 rounded-2xl font-bold text-base text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-95"
                style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
              >
                🛒 Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:scale-[1.02] border-2"
                style={{ borderColor: '#D4770A', color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
              >
                ⚡ Buy Now
              </button>
            </div>

            {/* Info badges */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              <div className="bg-white rounded-xl p-3 border border-amber-100">
                <p className="text-xs text-gray-500 mb-0.5" style={{ fontFamily: "'Poppins', sans-serif" }}>Shelf Life</p>
                <p className="font-semibold text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>📅 {product.shelfLife}</p>
              </div>
              <div className="bg-white rounded-xl p-3 border border-amber-100">
                <p className="text-xs text-gray-500 mb-0.5" style={{ fontFamily: "'Poppins', sans-serif" }}>Free Shipping</p>
                <p className="font-semibold text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>🚚 Above ₹500</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-3xl p-6 md:p-8 mb-8 shadow-sm border border-amber-100 flex flex-col items-center text-center">
          <h2 className="text-xl font-bold mb-4" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            🌿 Ingredients
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {product.ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="px-3 py-1.5 rounded-full text-sm font-medium"
                style={{ backgroundColor: '#FEF3E2', color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
              You Might Also Like
            </h2>
            <div className="flex flex-wrap justify-center gap-6 w-full">
              {related.map((p) => (
                <div key={p.id} className="w-full sm:w-[320px]">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
