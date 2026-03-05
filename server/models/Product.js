import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: [
      'Welcome Kits',
      'T-Shirts & Apparel',
      'Drinkware',
      'Bags & Backpacks',
      'Notebooks & Stationery',
      'Tech Accessories',
      'Trophies & Awards',
      'Festival Gift Boxes',
    ],
  },
  price: { type: Number, required: true, min: 0 },
  minOrder: { type: Number, required: true, default: 10 },
  customizable: { type: Boolean, default: false },
  popular: { type: Boolean, default: false },
  description: { type: String, trim: true },
  img: { type: String, required: true },
  cloudinaryId: { type: String },
  stock: { type: Number, default: 100, min: 0 },
}, { timestamps: true });

productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Product', productSchema);
