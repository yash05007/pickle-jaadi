import { useLocation, Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useUI } from '../context/UIContext';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const { openWhatsApp } = useUI();
  const confettiRef = useRef(null);

  const order = state?.order;

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="text-6xl">🫙</div>
        <h2 className="text-2xl font-bold" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
          No order found
        </h2>
        <Link to="/" className="text-amber-600 underline" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Go to Home
        </Link>
      </div>
    );
  }

  const paymentLabels = {
    cod: '💵 Cash on Delivery',
    upi: '📱 UPI / QR Code',
    bank: '🏦 Bank Transfer',
  };

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="w-full py-12">
        <div className="page-container max-w-2xl">
          {/* Success Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-amber-100 text-center mb-8 animate-scale-in">
          {/* Success Icon */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, #D4770A, #F5A623)' }}
          >
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold mb-2" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            Order Placed! 🎉
          </h1>
          <p className="text-gray-500 mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Thank you for your order. We're preparing your pickles with love!
          </p>

          <div
            className="inline-block px-6 py-3 rounded-xl mb-6"
            style={{ backgroundColor: '#FEF3E2' }}
          >
            <p className="text-xs text-gray-500 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Order ID</p>
            <p className="text-xl font-bold" style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}>
              #{order.id}
            </p>
          </div>

          <p
            className="text-lg mb-6"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#D4770A', fontSize: '1.3rem' }}
          >
            Taste That Stays — always! 🫙
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm mb-6">
          <h2 className="text-lg font-bold mb-4" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            📦 Order Details
          </h2>

          {/* Items */}
          <div className="space-y-3 mb-4">
            {order.items.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize?.label}`}
                className="flex justify-between items-center py-2 border-b border-gray-50"
              >
                <div>
                  <p className="font-medium text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {item.selectedSize?.label} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-sm" style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-2 mb-3">
            <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <span className="text-gray-600">Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <span className="text-gray-600">Shipping</span>
              <span className={order.shippingCost === 0 ? 'text-green-600' : ''}>
                {order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost}`}
              </span>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <div className="flex justify-between font-bold text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <span style={{ color: '#2D1A00' }}>Total Paid</span>
              <span style={{ color: '#D4770A' }}>₹{order.total}</span>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm mb-6">
          <h2 className="text-lg font-bold mb-4" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            📍 Delivery Address
          </h2>
          <div style={{ fontFamily: "'Poppins', sans-serif" }}>
            <p className="font-semibold text-base mb-1" style={{ color: '#2D1A00' }}>{order.customer.name}</p>
            <p className="text-gray-600 text-sm">{order.customer.address}</p>
            <p className="text-gray-600 text-sm">{order.customer.city}, {order.customer.state} - {order.customer.pincode}</p>
            <p className="text-gray-600 text-sm mt-1">📱 {order.customer.phone}</p>
            <p className="text-amber-600 text-sm mt-1 font-medium">
              Payment: {paymentLabels[order.customer.paymentMethod] || order.customer.paymentMethod}
            </p>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div
          className="rounded-2xl p-6 text-center mb-6"
          style={{ background: 'linear-gradient(135deg, #2D1A00, #4A2800)' }}
        >
          <p className="text-white font-semibold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Questions about your order?
          </p>
          <p className="text-white/70 text-sm mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Contact us on WhatsApp for instant support
          </p>
          <button
            onClick={openWhatsApp}
            className="flex items-center justify-center gap-3 mx-auto px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105"
            style={{ backgroundColor: '#25D366' }}
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span style={{ fontFamily: "'Poppins', sans-serif" }}>Chat on WhatsApp</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link
            to="/"
            className="flex-1 py-3.5 rounded-2xl text-center font-semibold text-sm transition-all hover:scale-[1.02] border-2"
            style={{ borderColor: '#D4770A', color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
          >
            Go to Home
          </Link>
          <Link
            to="/products"
            id="order-continue-shopping-btn"
            className="flex-1 py-3.5 rounded-2xl text-center font-semibold text-sm text-white transition-all hover:opacity-90 hover:scale-[1.02]"
            style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
          >
            Shop More 🛒
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
