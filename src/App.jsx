import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import {
  Gift,
  ArrowRight,
  Package,
  Star,
  ShieldCheck,
  Shirt,
  Coffee,
  Briefcase,
  BookOpen,
  Smartphone,
  Trophy,
  Sparkles,
  Box,
  MousePointer2,
  Palette,
  CheckCircle2,
  Building2,
  Globe2,
  Zap,
  Phone,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AuthPage from './pages/AuthPage';
import KitBuilderPage from './pages/KitBuilderPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import CheckoutCancelPage from './pages/CheckoutCancelPage';
import AdminPage from './pages/AdminPage';
import OrdersPage from './pages/OrdersPage';
import { KitProvider } from './context/KitContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/" replace />;
  return children;
}

const CategoryCard = ({ category, index }) => (
  <Link to="/products">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white p-7 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-2xl hover:shadow-teal-600/10 transition-all cursor-pointer relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all ${category.color} group-hover:scale-110 group-hover:rotate-3 duration-300`}>
        <category.icon size={26} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-teal-600 transition-colors">
        {category.name}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4">
        {category.tagline}
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
        Explore <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </motion.div>
  </Link>
);

function HomePage() {
  const categories = [
    { name: 'Welcome Kits', tagline: 'Complete onboarding sets for new hires.', icon: Package, color: 'bg-teal-50 text-teal-600' },
    { name: 'T-Shirts & Apparel', tagline: 'Premium quality branded team wear.', icon: Shirt, color: 'bg-blue-50 text-blue-600' },
    { name: 'Drinkware', tagline: 'Insulated bottles and designer sippers.', icon: Coffee, color: 'bg-orange-50 text-orange-600' },
    { name: 'Bags & Backpacks', tagline: 'Durable and stylish corporate bags.', icon: Briefcase, color: 'bg-indigo-50 text-indigo-600' },
    { name: 'Notebooks & Stationery', tagline: 'Elegant journals and writing tools.', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Tech Accessories', tagline: 'Smart gadgets for the modern workspace.', icon: Smartphone, color: 'bg-slate-100 text-slate-700' },
    { name: 'Trophies & Awards', tagline: 'Celebrate excellence with custom awards.', icon: Trophy, color: 'bg-yellow-50 text-yellow-600' },
    { name: 'Festival Gift Boxes', tagline: 'Curated hampers for special occasions.', icon: Sparkles, color: 'bg-purple-50 text-purple-600' },
  ];

  const [heroCount, setHeroCount] = useState({ companies: 0, kits: 0, products: 0 });
  useEffect(() => {
    const timer = setTimeout(() => setHeroCount({ companies: 500, kits: 100000, products: 50 }), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-500/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/15 blur-[150px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2.5 bg-teal-500/10 border border-teal-400/20 px-4 py-2 rounded-full mb-8"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
                </span>
                <span className="text-sm font-semibold text-teal-300">Trusted by 500+ companies across India</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-6"
              >
                Premium Corporate
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400">
                  Gifting Solutions
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed"
              >
                Welcome kits, branded merchandise, and custom gift boxes — designed to
                make every employee feel valued from day one.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Link to="/kit-builder" className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-8 py-4 rounded-xl font-bold text-base shadow-2xl shadow-teal-500/25 transition-all active:scale-95 flex items-center justify-center gap-2.5">
                  <Gift size={20} /> Build Your Kit
                </Link>
                <Link to="/products" className="bg-white/10 hover:bg-white/15 backdrop-blur border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-base transition-all active:scale-95 flex items-center justify-center gap-2.5">
                  Browse Products <ArrowRight size={18} />
                </Link>
              </motion.div>

              {/* Counter stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-10"
              >
                {[
                  { value: `${heroCount.companies}+`, label: 'Companies' },
                  { value: `${(heroCount.kits / 1000).toFixed(0)}K+`, label: 'Kits Delivered' },
                  { value: `${heroCount.products}+`, label: 'Products' },
                ].map((s, i) => (
                  <div key={i}>
                    <p className="text-2xl sm:text-3xl font-extrabold text-white">{s.value}</p>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right - Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-[2rem] blur-2xl scale-95" />
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-[2rem] border border-white/10 p-6">
                  <img
                    src="/images/new joiner.jpg"
                    alt="Premium Welcome Kit"
                    className="w-full aspect-square object-cover rounded-[1.5rem]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating cards */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -left-4 top-1/4 bg-white rounded-xl shadow-2xl shadow-slate-900/30 px-4 py-3 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                      <Package size={20} className="text-teal-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Custom Kits</p>
                      <p className="text-xs text-slate-500">From &#8377;499/kit</p>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -right-4 bottom-1/3 bg-white rounded-xl shadow-2xl shadow-slate-900/30 px-4 py-3 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Star size={20} className="text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">4.9/5 Rating</p>
                      <p className="text-xs text-slate-500">2,000+ Reviews</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-teal-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ===== TRUSTED BY ===== */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Trusted by leading companies</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-40">
            {['Google', 'Microsoft', 'Infosys', 'TCS', 'Wipro', 'Flipkart', 'Razorpay', 'Swiggy'].map((name) => (
              <span key={name} className="text-lg md:text-xl font-black text-slate-900 tracking-tight">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3 block"
            >
              What We Offer
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4"
            >
              Explore Our Categories
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-500 text-lg"
            >
              Premium merchandise for every corporate occasion — onboarding, festivals, awards, and more.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3 block">How It Works</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-5 leading-tight">Build Your Perfect Kit in 3 Steps</h2>
              <p className="text-slate-500 text-lg mb-10">Our interactive kit builder makes it easy to design custom gift kits that represent your brand.</p>

              <div className="space-y-5 mb-10">
                {[
                  { step: '1', title: 'Choose Your Box', desc: 'Eco-friendly kraft, premium black, or luxury velvet — pick the perfect packaging.', icon: Box, color: 'text-teal-600 bg-teal-50 border-teal-100' },
                  { step: '2', title: 'Pick Products', desc: 'Add from 50+ items — apparel, drinkware, tech accessories, stationery, and more.', icon: MousePointer2, color: 'text-blue-600 bg-blue-50 border-blue-100' },
                  { step: '3', title: 'Review & Order', desc: 'See real-time pricing, adjust team size, and checkout or request a custom quote.', icon: Palette, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-5 p-5 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-600/5 transition-all group"
                  >
                    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center border ${item.color} group-hover:scale-110 transition-transform`}>
                      <item.icon size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center">{item.step}</span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/kit-builder" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-bold text-base shadow-xl shadow-teal-600/20 transition-all active:scale-95 inline-flex items-center gap-2.5">
                Start Building <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-teal-100 rounded-full blur-3xl opacity-40" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-40" />
              <div className="relative bg-slate-100 rounded-[2rem] p-5 md:p-8 border border-slate-200">
                <img
                  src="/images/onboarding_kit_5.png"
                  alt="Welcome Kit Preview"
                  className="w-full aspect-square object-cover rounded-2xl shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-1/4 -left-3 bg-white rounded-xl shadow-xl px-4 py-2.5 flex items-center gap-2.5 border border-slate-100"
                >
                  <CheckCircle2 size={16} className="text-teal-500" />
                  <span className="text-xs font-bold text-slate-800">Branded Notebook</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute bottom-1/3 -right-3 bg-white rounded-xl shadow-xl px-4 py-2.5 flex items-center gap-2.5 border border-slate-100"
                >
                  <CheckCircle2 size={16} className="text-teal-500" />
                  <span className="text-xs font-bold text-slate-800">Premium Sipper</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== POPULAR KITS ===== */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3 block">Bestsellers</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">Popular Welcome Kits</h2>
              <p className="text-slate-500 max-w-lg">Curated collections trusted by 500+ companies to onboard talent with style.</p>
            </div>
            <Link to="/products" className="flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all whitespace-nowrap">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { name: 'The Executive Starter', price: '&#8377;1,299', desc: 'Notebook, pen, mug, tee & branded box', img: '/images/onboarding_kit_5.png', tag: 'Best Seller' },
              { name: 'Remote Work Essentials', price: '&#8377;899', desc: 'Laptop stand, mouse pad, bottle & earbuds', img: '/images/new joiner.jpg', tag: 'New' },
              { name: 'Eco-Friendly Welcome', price: '&#8377;999', desc: 'Bamboo set, organic tee & kraft packaging', img: '/images/diwali-gift.webp', tag: 'Trending' },
            ].map((kit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-teal-600/10 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden relative bg-slate-100">
                  <img
                    src={kit.img}
                    alt={kit.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {kit.tag}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-sm font-extrabold text-slate-900 shadow-lg" dangerouslySetInnerHTML={{ __html: kit.price }} />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-600 transition-colors mb-1">{kit.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{kit.desc}</p>
                  <div className="flex gap-3">
                    <Link to="/kit-builder" className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2.5 rounded-xl text-sm font-bold text-center transition-colors">
                      Customize
                    </Link>
                    <Link to="/products" className="flex-1 border border-slate-200 hover:border-teal-200 text-slate-700 hover:text-teal-600 py-2.5 rounded-xl text-sm font-bold text-center transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3 block">Why GiftWave</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Built Different</h2>
            <p className="text-slate-500 text-lg">Everything you need to deliver an exceptional gifting experience.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Fast Turnaround', desc: 'Get kits delivered in 3-5 business days. Rush orders in 24hrs.', color: 'bg-amber-50 text-amber-600' },
              { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every product is hand-checked before packing and dispatch.', color: 'bg-teal-50 text-teal-600' },
              { icon: Building2, title: 'Pan-India Delivery', desc: 'We deliver to any pincode across India with real-time tracking.', color: 'bg-blue-50 text-blue-600' },
              { icon: Globe2, title: 'Fully Customizable', desc: 'Your logo, your colors, your message — on every single item.', color: 'bg-purple-50 text-purple-600' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center p-7 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-600/5 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon size={26} />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Ready to Impress<br />Your Team?
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Get a custom quote in under 2 hours. Our gifting experts will design the perfect kit for your team.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="w-full sm:w-auto bg-teal-500 hover:bg-teal-400 text-slate-950 px-10 py-4 rounded-xl font-bold text-lg shadow-2xl shadow-teal-500/25 transition-all active:scale-95 text-center">
                Request a Quote
              </Link>
              <a href="tel:+916361560985" className="w-full sm:w-auto bg-white/10 hover:bg-white/15 backdrop-blur border border-white/10 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center gap-2">
                <Phone size={20} />
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <KitProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { borderRadius: '12px', padding: '14px 20px', fontSize: '14px', fontWeight: 500 },
              success: { iconTheme: { primary: '#0d9488', secondary: '#fff' } },
              error: { iconTheme: { primary: '#dc2626', secondary: '#fff' } },
            }}
          />
          <Routes>
            <Route path="/" element={<AuthPage />} />
            <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
            <Route path="/products" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
            <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
            <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/kit-builder" element={<ProtectedRoute><KitBuilderPage /></ProtectedRoute>} />
            <Route path="/checkout/success" element={<ProtectedRoute><CheckoutSuccessPage /></ProtectedRoute>} />
            <Route path="/checkout/cancel" element={<ProtectedRoute><CheckoutCancelPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
          </Routes>
        </KitProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
