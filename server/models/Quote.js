import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  company: { type: String, trim: true },
  phone: { type: String, trim: true },
  productType: { type: String, required: true },
  quantity: { type: String, required: true },
  budget: { type: String },
  message: { type: String },
  status: { type: String, enum: ['new', 'contacted', 'quoted', 'closed'], default: 'new' },
}, { timestamps: true });

export default mongoose.model('Quote', quoteSchema);
