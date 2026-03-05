import mongoose from 'mongoose';

const kitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, default: 'My Custom Kit', trim: true },
  boxType: { type: String, enum: ['eco', 'premium', 'luxury'], required: true },
  boxPrice: { type: Number, required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
  }],
  teamSize: { type: Number, required: true, default: 25 },
  totalPerKit: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['draft', 'submitted', 'approved'], default: 'draft' },
}, { timestamps: true });

export default mongoose.model('Kit', kitSchema);
