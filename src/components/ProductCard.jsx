import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductImage from './ProductImage';
import toast from 'react-hot-toast';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= Math.floor(rating) ? 'star' : 'star-empty'} style={{ fontSize: '14px' }}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductCard({ product, showBadge = true }) {
  const { addItem } = useCart();
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);

  const selectedSize = product.sizes[selectedSizeIdx];

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, selectedSize);
    toast.success(`${product.name} (${selectedSize.label}) added to cart! 🛒`, {
      style: {
        borderRadius: '12px',
        background: '#2D1A00',
        color: '#FFF8F0',
        fontFamily: "'Poppins', sans-serif",
        fontSize: '14px',
      },
      iconTheme: { primary: '#F5A623', secondary: '#2D1A00' },
    });
  };

  return (
    <div className="hover-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-amber-100 flex flex-col group">
      {/* Image */}
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden" style={{ height: '200px' }}>
        <ProductImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        {showBadge && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isBestSeller && (
              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                ⭐ Best Seller
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                🆕 NEW
              </span>
            )}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 items-center text-center">
        <Link to={`/product/${product.slug}`}>
          <h3
            className="font-semibold text-base mb-1 hover:text-amber-600 transition-colors line-clamp-2 leading-tight"
            style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}
          >
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500">({product.reviewCount})</span>
        </div>

        {/* Size selector */}
        <div className="flex gap-1.5 mb-3 flex-wrap justify-center">
          {product.sizes.map((size, idx) => (
            <button
              key={size.label}
              onClick={() => setSelectedSizeIdx(idx)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-all duration-150 font-medium ${
                selectedSizeIdx === idx
                  ? 'border-amber-500 bg-amber-50 text-amber-700 font-bold'
                  : 'border-gray-200 text-gray-600 hover:border-amber-300'
              }`}
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {size.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center mb-3 mt-auto">
          <div>
            <span className="text-lg font-bold" style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}>
              ₹{selectedSize.price}
            </span>
            <span className="text-xs text-gray-500 ml-1">/ {selectedSize.label}</span>
          </div>
          <span className="text-xs text-gray-400 mt-1">{product.pricePerUnit}</span>
        </div>

        <button
          onClick={handleAddToCart}
          id={`add-to-cart-${product.slug}`}
          className="w-full py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-95"
          style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}
