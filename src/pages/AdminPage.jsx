import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/orders`);
      if (!res.ok) throw new Error('Failed to fetch orders');
      
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      } else {
        throw new Error(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      console.error(err);
      setError('Could not connect to the database. Make sure your backend server is running.');
      toast.error('Failed to load orders', {
        style: { borderRadius: '12px', background: '#2D1A00', color: '#FFF8F0', fontFamily: "'Poppins', sans-serif" }
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  return (
    <div style={{ backgroundColor: '#FFF8F0', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="w-full px-4 md:px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-3" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
            Admin Dashboard
          </h1>
          <p className="text-gray-600" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Manage and view all your Pickle Jaadi orders
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-2xl text-center border border-red-200" style={{ maxWidth: '600px', margin: '0 auto', fontFamily: "'Poppins', sans-serif" }}>
            <p className="font-bold mb-2">Error Loading Orders</p>
            <p className="text-sm">{error}</p>
            <button 
              onClick={fetchOrders}
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-xl text-sm hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-amber-100 shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="text-6xl mb-4">🫙</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              No orders yet
            </h3>
            <p className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
              When customers place orders, they will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-8" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
              <h2 className="text-xl font-bold" style={{ color: '#2D1A00', fontFamily: "'Playfair Display', serif" }}>
                Total Orders: <span style={{ color: '#D4770A' }}>{orders.length}</span>
              </h2>
              <button 
                onClick={fetchOrders}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-amber-200 text-amber-700 rounded-xl hover:bg-amber-50 transition-colors text-sm font-medium shadow-sm"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                🔄 Refresh
              </button>
            </div>

            {orders.map((order) => (
              <div key={order._id || order.id} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-amber-200">
                {/* Header: ID, Date, Status */}
                <div className="flex flex-col items-center text-center border-b border-gray-100 pb-4 mb-6 gap-4">
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                      Order <span style={{ color: '#D4770A' }}>#{order.id}</span>
                    </h3>
                    <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Placed on: {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-amber-100 text-amber-800 uppercase tracking-wide">
                      {order.status || 'New'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-10">
                  {/* Left Column: Items & Totals */}
                  <div className="w-full max-w-lg">
                    <h4 className="font-bold text-gray-800 mb-4 flex justify-center items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      <span>📦</span> Order Items
                    </h4>
                    <div className="space-y-4 mb-6">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                          <div>
                            <p className="font-semibold text-sm" style={{ color: '#2D1A00', fontFamily: "'Poppins', sans-serif" }}>
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                              {item.selectedSize?.label} × {item.quantity}
                            </p>
                          </div>
                          <p className="font-bold text-sm" style={{ color: '#D4770A', fontFamily: "'Poppins', sans-serif" }}>
                            ₹{item.price * item.quantity}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#FEF3E2] p-4 rounded-xl">
                      <div className="flex justify-between text-sm mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-semibold">₹{order.subtotal}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-3 border-b border-amber-200/50 pb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        <span className="text-gray-600">Shipping</span>
                        <span className="font-semibold">{order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost}`}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        <span style={{ color: '#2D1A00' }}>Total Paid</span>
                        <span style={{ color: '#D4770A' }}>₹{order.total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Customer Details */}
                  <div className="w-full max-w-lg">
                    <h4 className="font-bold text-gray-800 mb-4 flex justify-center items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      <span>👤</span> Customer Details
                    </h4>
                    <div className="bg-white border border-gray-100 p-5 rounded-xl space-y-4 shadow-sm text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">Name</p>
                        <p className="font-semibold text-sm" style={{ color: '#2D1A00' }}>{order.customer.name}</p>
                      </div>
                      <div className="flex flex-col gap-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                          <p className="font-semibold text-sm" style={{ color: '#2D1A00' }}>{order.customer.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Email</p>
                          <p className="font-semibold text-sm truncate" style={{ color: '#2D1A00' }}>{order.customer.email}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">Delivery Address</p>
                        <p className="font-semibold text-sm leading-relaxed" style={{ color: '#2D1A00' }}>
                          {order.customer.address}<br />
                          {order.customer.city}, {order.customer.state} - {order.customer.pincode}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">Payment Method</p>
                        <span className="inline-block px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold uppercase tracking-wider">
                          {order.customer.paymentMethod}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
