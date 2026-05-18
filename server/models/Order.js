import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  customer: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    paymentMethod: { type: String, required: true }
  },
  items: [{
    id: String,
    name: String,
    price: Number,
    quantity: Number,
    selectedSize: {
      label: String,
      price: Number,
      weight: String
    }
  }],
  subtotal: { type: Number, required: true },
  shippingCost: { type: Number, required: true },
  total: { type: Number, required: true },
  status: {
    type: String,
    default: 'confirmed',
    enum: ['confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
  }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

export default Order;
