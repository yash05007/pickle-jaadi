import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/ProductImage';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, shippingProgress, remainingForFreeShipping, freeShippingThreshold } = useCart();

  const handleRemove = (id, selectedSize) => {
    removeItem(id, selectedSize);
    toast.error('Item removed from cart', {
      style: { borderRadius: '12px', background: '#2D1A00', color: '#FFF8F0', fontFamily: "'Poppins', sans-serif" },
    });
  };

  const shippingCost = totalPrice >= freeShippingThreshold ? 0 : 60;
  const orderTotal = totalPrice + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="text-7xl animate-float">🛒</div>
        <h2 className="text-2xl md:text-3xl font-bold text-center" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
          Your cart is empty
        </h2>
        <p className="text-gray-500 text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Looks like you haven't added any delicious pickles yet!
        </p>
        <Link
          to="/products"
          className="px-8 py-4 rounded-2xl font-semibold text-white text-base transition-all hover:scale-105"
          style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
        >
          🫙 Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="w-full py-8">
        <div className="page-container max-w-5xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
              🛒 Your Cart
          </h1>
          <p className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        {/* Free shipping progress */}
        <div className="bg-white rounded-2xl p-4 mb-6 border border-amber-100">
          {totalPrice >= freeShippingThreshold ? (
            <div className="flex items-center gap-2 text-green-600">
              <span className="text-xl">🚚</span>
              <span className="font-semibold text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                🎉 You've unlocked FREE shipping!
              </span>
            </div>
          ) : (
            <>
              <div className="flex justify-between text-sm mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                <span className="text-gray-600">Add ₹{remainingForFreeShipping} more for free shipping 🚚</span>
                <span className="font-semibold" style={{ color: '#D4770A' }}>₹{totalPrice}/₹{freeShippingThreshold}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-full rounded-full progress-bar"
                  style={{ width: `${shippingProgress}%`, background: 'linear-gradient(90deg, #D4770A, #F5A623)' }}
                />
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col items-center max-w-2xl mx-auto gap-8">
          {/* Cart Items */}
          <div className="w-full space-y-4">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize?.label}`}
                className="bg-white rounded-2xl p-4 border border-amber-100 shadow-sm flex gap-4 items-center"
              >
                {/* Image */}
                <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-amber-50">
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-1"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {item.selectedSize?.label} · ₹{item.price}/{item.selectedSize?.label}
                  </p>

                  <div className="flex items-center gap-3">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-amber-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-amber-600 hover:bg-amber-50 font-bold transition-colors"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-semibold" style={{ color: '#2D1A00' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-amber-600 hover:bg-amber-50 font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-bold text-sm" style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}>
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                </div>

                {/* Remove */}
                <button
                  onClick={() => handleRemove(item.id, item.selectedSize)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                  aria-label="Remove item"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full">
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h2 className="text-xl font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                Order Summary
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                  <span className="font-semibold">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span className="text-gray-600">Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600 font-semibold' : 'font-semibold'}>
                    {shippingCost === 0 ? 'FREE 🚚' : `₹${shippingCost}`}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between font-bold text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span style={{ color: '#2D1A00' }}>Total</span>
                  <span style={{ color: '#D4770A' }}>₹{orderTotal}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                id="proceed-to-checkout-btn"
                className="w-full flex items-center justify-center py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
              >
                Proceed to Checkout →
              </Link>

              <Link
                to="/products"
                className="w-full flex items-center justify-center mt-3 py-3 rounded-2xl text-sm font-medium border-2 border-amber-200 text-amber-600 hover:bg-amber-50 transition-colors"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
