import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Box,
  Plus,
  Minus,
  Trash2,
  Package,
  Shirt,
  Coffee,
  BookOpen,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  CreditCard,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useKit } from '../context/KitContext';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

const boxOptions = [
  { id: 'eco', name: 'Eco Kraft Box', desc: 'Recyclable kraft cardboard', price: 99, color: 'bg-amber-50 border-amber-200' },
  { id: 'premium', name: 'Premium Black Box', desc: 'Magnetic closure, matte finish', price: 249, color: 'bg-slate-50 border-slate-300' },
  { id: 'luxury', name: 'Luxury Gift Box', desc: 'Velvet-lined, ribbon closure', price: 499, color: 'bg-purple-50 border-purple-200' },
];

const productItems = [
  { id: 1, name: 'Branded T-Shirt', icon: Shirt, price: 299, category: 'Apparel' },
  { id: 2, name: 'Insulated Tumbler', icon: Coffee, price: 449, category: 'Drinkware' },
  { id: 3, name: 'A5 Notebook', icon: BookOpen, price: 199, category: 'Stationery' },
  { id: 4, name: 'Wireless Earbuds', icon: Smartphone, price: 899, category: 'Tech' },
  { id: 5, name: 'Canvas Tote Bag', icon: Package, price: 349, category: 'Bags' },
  { id: 6, name: 'Pen Set', icon: BookOpen, price: 149, category: 'Stationery' },
  { id: 7, name: 'Phone Stand', icon: Smartphone, price: 249, category: 'Tech' },
  { id: 8, name: 'Desk Plant', icon: Box, price: 199, category: 'Decor' },
];

export default function KitBuilderPage() {
  const [selectedBox, setSelectedBox] = useState(null);
  const [kitItems, setKitItems] = useState([]);
  const [teamSize, setTeamSize] = useState(25);
  const [step, setStep] = useState(1);

  const addItem = (item) => {
    const existing = kitItems.find(k => k.id === item.id);
    if (existing) {
      setKitItems(kitItems.map(k => k.id === item.id ? { ...k, qty: k.qty + 1 } : k));
    } else {
      setKitItems([...kitItems, { id: item.id, name: item.name, price: item.price, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setKitItems(kitItems.filter(k => k.id !== id));
  };

  const updateQty = (id, delta) => {
    setKitItems(kitItems.map(k => {
      if (k.id === id) {
        const newQty = k.qty + delta;
        return newQty > 0 ? { ...k, qty: newQty } : k;
      }
      return k;
    }));
  };

  const boxPrice = boxOptions.find(b => b.id === selectedBox)?.price || 0;
  const itemsTotal = kitItems.reduce((sum, k) => sum + k.price * k.qty, 0);
  const perKitPrice = boxPrice + itemsTotal;
  const totalPrice = perKitPrice * teamSize;

  const resetKit = () => {
    setSelectedBox(null);
    setKitItems([]);
    setStep(1);
  };

  const { openQuote } = useKit();

  const handleRequestQuote = () => {
    const boxName = boxOptions.find(b => b.id === selectedBox)?.name || '';
    const itemNames = kitItems.map(k => `${k.name} x${k.qty}`).join(', ');
    const summary = `Kit: ${boxName} | Items: ${itemNames} | Team Size: ${teamSize} | Est. Total: ₹${totalPrice.toLocaleString('en-IN')}`;
    openQuote(summary);
    toast.success('Quote form opened with your kit details!');
  };

  const handleBuyNow = async () => {
    try {
      const box = boxOptions.find(b => b.id === selectedBox);
      const data = await api.createCheckout({
        items: kitItems.map(k => ({ name: k.name, price: k.price, qty: k.qty })),
        boxName: box?.name,
        boxPrice: box?.price,
        teamSize,
      });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      toast.error(err.message || 'Checkout failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link to="/home" className="text-slate-400 hover:text-teal-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-teal-400 font-medium">Kit Builder</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">
            Build Your Custom Kit
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-slate-300 text-lg max-w-2xl">
            Choose a box, pick your products, and we'll handle the rest. Create the perfect kit in minutes.
          </motion.p>

          {/* Step Indicator */}
          <div className="flex items-center gap-4 mt-8">
            {[
              { num: 1, label: 'Choose Box' },
              { num: 2, label: 'Add Products' },
              { num: 3, label: 'Review' },
            ].map((s) => (
              <button
                key={s.num}
                onClick={() => { if (s.num === 1 || (s.num === 2 && selectedBox) || (s.num === 3 && kitItems.length > 0)) setStep(s.num); }}
                className="flex items-center gap-2"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step >= s.num ? 'bg-teal-600 text-white' : 'bg-white/10 text-slate-500'
                }`}>
                  {step > s.num ? <CheckCircle2 size={16} /> : s.num}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${step >= s.num ? 'text-teal-400' : 'text-slate-500'}`}>{s.label}</span>
                {s.num < 3 && <div className="w-8 h-0.5 bg-white/10 hidden sm:block" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Step 1: Choose Box */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Select Your Box Style</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {boxOptions.map((box) => (
                    <button
                      key={box.id}
                      onClick={() => setSelectedBox(box.id)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        selectedBox === box.id
                          ? 'border-teal-600 bg-teal-50 shadow-lg shadow-teal-600/10'
                          : `${box.color} hover:shadow-md`
                      }`}
                    >
                      <Box size={32} className={selectedBox === box.id ? 'text-teal-600' : 'text-slate-400'} />
                      <h3 className="text-lg font-bold text-slate-900 mt-4 mb-1">{box.name}</h3>
                      <p className="text-sm text-slate-500 mb-3">{box.desc}</p>
                      <p className="text-lg font-bold text-slate-900">&#8377;{box.price}</p>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => selectedBox && setStep(2)}
                  disabled={!selectedBox}
                  className="mt-8 bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next: Add Products <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {/* Step 2: Add Products */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Add Products to Your Kit</h2>
                  <button onClick={() => setStep(1)} className="text-sm text-teal-600 font-medium hover:text-teal-700">Change Box</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {productItems.map((item) => {
                    const inKit = kitItems.find(k => k.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                          inKit ? 'border-teal-200 bg-teal-50/50' : 'border-slate-100 bg-white hover:border-slate-200'
                        }`}
                      >
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                          <item.icon size={20} className="text-slate-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                          <p className="text-xs text-slate-500">{item.category} &middot; &#8377;{item.price}</p>
                        </div>
                        {inKit ? (
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold w-5 text-center">{inKit.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                              <Plus size={12} />
                            </button>
                            <button onClick={() => removeItem(item.id)} className="w-7 h-7 rounded-lg text-red-400 hover:bg-red-50 flex items-center justify-center">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addItem(item)}
                            className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                          >
                            <Plus size={12} /> Add
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(1)} className="border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all">
                    Back
                  </button>
                  <button
                    onClick={() => kitItems.length > 0 && setStep(3)}
                    disabled={kitItems.length === 0}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Review Kit <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Review Your Kit</h2>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Box</p>
                      <p className="text-sm font-bold text-slate-900">{boxOptions.find(b => b.id === selectedBox)?.name}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-700">&#8377;{boxPrice}</p>
                  </div>
                  {kitItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.name} <span className="text-slate-400">x{item.qty}</span></p>
                      </div>
                      <p className="text-sm font-bold text-slate-700">&#8377;{item.price * item.qty}</p>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">Per Kit Total</p>
                    <p className="text-lg font-bold text-teal-600">&#8377;{perKitPrice}</p>
                  </div>
                </div>

                <div className="mt-6 bg-white rounded-2xl border border-slate-100 p-6">
                  <label className="block text-sm font-bold text-slate-900 mb-3">Team Size / Quantity</label>
                  <input
                    type="range"
                    min={5}
                    max={500}
                    step={5}
                    value={teamSize}
                    onChange={(e) => setTeamSize(parseInt(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-slate-500">5 kits</span>
                    <span className="font-bold text-teal-600">{teamSize} kits</span>
                    <span className="text-slate-500">500 kits</span>
                  </div>
                  <div className="mt-4 p-4 bg-teal-50 rounded-xl text-center">
                    <p className="text-sm text-slate-600">Estimated Total</p>
                    <p className="text-3xl font-bold text-teal-600">&#8377;{totalPrice.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-slate-500 mt-1">&#8377;{perKitPrice} x {teamSize} kits</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-8">
                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all">
                      Back
                    </button>
                    <button onClick={handleRequestQuote} className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 flex items-center gap-2 flex-1 justify-center shadow-lg shadow-teal-600/20">
                      Request Quote <ArrowRight size={16} />
                    </button>
                    <button onClick={resetKit} className="border border-slate-200 text-slate-500 p-3 rounded-xl hover:bg-slate-50 transition-all" title="Start Over">
                      <RotateCcw size={16} />
                    </button>
                  </div>
                  <button onClick={handleBuyNow} className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 flex items-center gap-2 justify-center shadow-lg shadow-slate-900/20">
                    <CreditCard size={16} /> Buy Now — Pay with Stripe
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="sticky top-28 bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Kit Summary</h3>
              {!selectedBox && !kitItems.length ? (
                <div className="text-center py-8">
                  <Box size={32} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500">Start by selecting a box style</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedBox && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{boxOptions.find(b => b.id === selectedBox)?.name}</span>
                      <span className="font-bold text-slate-900">&#8377;{boxPrice}</span>
                    </div>
                  )}
                  {kitItems.map(item => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">{item.name} x{item.qty}</span>
                      <span className="font-bold text-slate-900">&#8377;{item.price * item.qty}</span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">Per Kit</span>
                      <span className="text-lg font-bold text-teal-600">&#8377;{perKitPrice}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{kitItems.length} items in kit</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
