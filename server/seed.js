import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';

const products = [
  { name: 'Premium Cotton Crew Neck T-Shirt', category: 'T-Shirts & Apparel', price: 299, minOrder: 50, customizable: true, popular: true, img: '/images/polo-tshirt.webp', description: 'High-quality 100% cotton crew neck t-shirt, perfect for corporate branding.' },
  { name: 'Insulated Stainless Steel Tumbler', category: 'Drinkware', price: 449, minOrder: 25, customizable: true, popular: true, img: '/images/tumbler.avif', description: 'Double-wall vacuum insulated tumbler, keeps drinks hot 12hrs or cold 24hrs.' },
  { name: 'Executive Welcome Box Set', category: 'Welcome Kits', price: 1299, minOrder: 10, customizable: true, popular: false, img: '/images/onboarding_kit_5.png', description: 'Premium welcome kit with notebook, pen, mug, and branded accessories.' },
  { name: 'Leather Notebook & Pen Gift Set', category: 'Notebooks & Stationery', price: 349, minOrder: 50, customizable: true, popular: false, img: '/images/stainless.jpeg', description: 'PU leather-bound A5 notebook with matching ballpoint pen in gift box.' },
  { name: 'Wireless Charging Mouse Pad', category: 'Tech Accessories', price: 799, minOrder: 25, customizable: false, popular: true, img: '/images/bottle.avif', description: '10W Qi wireless charging pad with anti-slip mouse surface.' },
  { name: 'Canvas Laptop Backpack', category: 'Bags & Backpacks', price: 899, minOrder: 20, customizable: true, popular: false, img: '/images/Modoker-Canvas-Laptop-Rucksack-Backpack.jpg', description: 'Vintage-style canvas backpack with USB charging port and laptop compartment.' },
  { name: 'Crystal Star Award Trophy', category: 'Trophies & Awards', price: 1599, minOrder: 5, customizable: true, popular: false, img: '/images/corporate-trophy.png', description: 'Elegant crystal star trophy with custom engraving for corporate recognition.' },
  { name: 'Diwali Premium Hamper Box', category: 'Festival Gift Boxes', price: 999, minOrder: 15, customizable: true, popular: true, img: '/images/diwali-gift.webp', description: 'Festive hamper with chocolates, dry fruits, greeting card, and diyas.' },
  { name: 'Corporate Welcome Kit', category: 'Welcome Kits', price: 799, minOrder: 20, customizable: true, popular: false, img: '/images/new joiner.jpg', description: 'Flat-lay style welcome kit with tote, notebook, badge, and essentials.' },
  { name: 'Polo Collar Corporate Tee', category: 'T-Shirts & Apparel', price: 499, minOrder: 50, customizable: true, popular: false, img: '/images/polo-tshirt.webp', description: 'Smart-casual polo t-shirt in premium pique cotton, ideal for team uniforms.' },
  { name: 'USB-C Hub & Cable Kit', category: 'Tech Accessories', price: 1199, minOrder: 15, customizable: false, popular: false, img: '/images/stainless.jpeg', description: '7-in-1 USB-C hub with HDMI, USB 3.0, and braided cables in carrying case.' },
  { name: 'New Joiner Starter Kit', category: 'Welcome Kits', price: 899, minOrder: 20, customizable: true, popular: true, img: '/images/new joiner.jpg', description: 'Complete new joiner kit with branded mug, notebook, pen, and welcome card.' },
];

async function seed() {
  await connectDB();

  // Clear existing data
  await Product.deleteMany({});
  console.log('Cleared existing products');

  // Seed products
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);

  // Create admin user if not exists
  const adminExists = await User.findOne({ email: 'admin@xyzgifting.com' });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      email: 'admin@xyzgifting.com',
      password: 'admin12345',
      company: 'XYZ Gifting',
      role: 'admin',
    });
    console.log('Created admin user: admin@xyzgifting.com / admin12345');
  }

  await mongoose.disconnect();
  console.log('Seed complete!');
}

seed().catch(console.error);
