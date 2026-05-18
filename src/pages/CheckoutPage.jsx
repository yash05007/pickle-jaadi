import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka', 'Kerala',
  'Maharashtra', 'Delhi', 'Gujarat', 'Rajasthan', 'West Bengal',
  'Uttar Pradesh', 'Madhya Pradesh', 'Bihar', 'Punjab', 'Haryana',
  'Odisha', 'Assam', 'Jharkhand', 'Uttarakhand', 'Himachal Pradesh',
  'Jammu and Kashmir', 'Goa', 'Chhattisgarh', 'Other',
];

function InputField({ label, id, type = 'text', value, onChange, error, required, placeholder, children }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children || (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors ${
            error ? 'border-red-400 bg-red-50' : 'border-amber-200 focus:border-amber-400 bg-white'
          }`}
          style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00' }}
        />
      )}
      {error && <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice, totalItems, clearCart } = useCart();

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [isPlacing, setIsPlacing] = useState(false);

  const shippingCost = totalPrice >= 500 ? 0 : 60;
  const orderTotal = totalPrice + shippingCost;

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Valid 10-digit Indian mobile number required';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.state) errs.state = 'State is required';
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) errs.pincode = 'Valid 6-digit pincode required';
    return errs;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handlePlaceOrder = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toast.error('Please fill all required fields correctly', {
        style: { borderRadius: '12px', background: '#2D1A00', color: '#FFF8F0', fontFamily: "'Poppins', sans-serif" },
      });
      return;
    }

    setIsPlacing(true);
    await new Promise((r) => setTimeout(r, 1500));

    // Generate order ID
    const orderId = 'PJ' + Date.now().toString().slice(-8).toUpperCase();
    const order = {
      id: orderId,
      items,
      total: orderTotal,
      shippingCost,
      subtotal: totalPrice,
      customer: form,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };

    // Save to localStorage (as backup)
    const orders = JSON.parse(localStorage.getItem('pickle_jaadi_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('pickle_jaadi_orders', JSON.stringify(orders));

    // Save to MongoDB Backend
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
      });
      console.log('Order saved to database successfully');
    } catch (err) {
      console.error('Failed to save order to database:', err);
      // We don't block the user if DB fails, they still go to WhatsApp/Confirmation
    }

    clearCart();
    setIsPlacing(false);

    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="w-full py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            Checkout
          </h1>
          <p className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Complete your order details below
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 page-container max-w-3xl">
          {/* Form */}
          <div className="w-full space-y-6">
            {/* Personal Info */}
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h2 className="text-lg font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                👤 Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Full Name" id="checkout-name" value={form.name} onChange={handleChange('name')} error={errors.name} required placeholder="Your full name" />
                <InputField label="Email Address" id="checkout-email" type="email" value={form.email} onChange={handleChange('email')} error={errors.email} required placeholder="email@example.com" />
                <InputField label="Mobile Number" id="checkout-phone" type="tel" value={form.phone} onChange={handleChange('phone')} error={errors.phone} required placeholder="10-digit mobile number" />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h2 className="text-lg font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                📍 Delivery Address
              </h2>
              <div className="space-y-4">
                <InputField label="Street Address" id="checkout-address" value={form.address} onChange={handleChange('address')} error={errors.address} required placeholder="House no, street name, landmark" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <InputField label="City" id="checkout-city" value={form.city} onChange={handleChange('city')} error={errors.city} required placeholder="City" />
                  <InputField label="State" id="checkout-state" error={errors.state} required>
                    <select
                      id="checkout-state"
                      value={form.state}
                      onChange={handleChange('state')}
                      className={`w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors ${
                        errors.state ? 'border-red-400 bg-red-50' : 'border-amber-200 focus:border-amber-400 bg-white'
                      }`}
                      style={{ fontFamily: "'Poppins', sans-serif", color: '#2D1A00' }}
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </InputField>
                  <InputField label="Pincode" id="checkout-pincode" value={form.pincode} onChange={handleChange('pincode')} error={errors.pincode} required placeholder="6-digit pincode" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h2 className="text-lg font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                💳 Payment Method
              </h2>
              <div className="space-y-3">
                {[
                  { id: 'cod', label: '💵 Cash on Delivery', desc: 'Pay when your order arrives' },
                  { id: 'upi', label: '📱 UPI / QR Code', desc: 'GPay, PhonePe, Paytm, BHIM' },
                  { id: 'bank', label: '🏦 Bank Transfer', desc: 'Direct bank transfer (NEFT/IMPS)' },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      form.paymentMethod === method.id ? 'border-amber-400 bg-amber-50' : 'border-gray-200 hover:border-amber-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={form.paymentMethod === method.id}
                      onChange={handleChange('paymentMethod')}
                      className="accent-amber-500"
                    />
                    <div>
                      <p className="font-semibold text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>{method.label}</p>
                      <p className="text-xs text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full">
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h2 className="text-xl font-bold mb-5" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                Order Summary
              </h2>

              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize?.label}`} className="flex justify-between text-xs" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    <span className="text-gray-600 truncate mr-2">{item.name} ({item.selectedSize?.label}) ×{item.quantity}</span>
                    <span className="font-semibold text-gray-800 flex-shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 mb-4">
                <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span className="text-gray-600">Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600 font-semibold' : 'font-semibold'}>
                    {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 mb-6">
                <div className="flex justify-between font-bold text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  <span style={{ color: '#2D1A00' }}>Total</span>
                  <span style={{ color: '#D4770A' }}>₹{orderTotal}</span>
                </div>
              </div>

              <button
                id="place-order-btn"
                onClick={handlePlaceOrder}
                disabled={isPlacing}
                className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ backgroundColor: '#D4770A', fontFamily: "'Poppins', sans-serif" }}
              >
                {isPlacing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  '🎉 Place Order'
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                🔒 Secure & Safe Checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
