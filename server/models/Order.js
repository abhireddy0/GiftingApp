import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, default: 1 },
    img: { type: String },
  }],
  boxName: { type: String },
  boxPrice: { type: Number },
  teamSize: { type: Number, default: 1 },
  totalAmount: { type: Number, required: true },
  stripeSessionId: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  status: { type: String, enum: ['processing', 'confirmed', 'shipped', 'delivered'], default: 'processing' },
}, { timestamps: true });

orderSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model('Order', orderSchema);
