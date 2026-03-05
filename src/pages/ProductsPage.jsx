import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  ChevronRight,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Package,
  Shirt,
  Coffee,
  Briefcase,
  BookOpen,
  Smartphone,
  Trophy,
  Sparkles,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useKit } from '../context/KitContext';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

const categories = [
  { name: 'Welcome Kits', icon: Package, count: 24 },
  { name: 'T-Shirts & Apparel', icon: Shirt, count: 38 },
  { name: 'Drinkware', icon: Coffee, count: 19 },
  { name: 'Bags & Backpacks', icon: Briefcase, count: 15 },
  { name: 'Notebooks & Stationery', icon: BookOpen, count: 22 },
  { name: 'Tech Accessories', icon: Smartphone, count: 31 },
  { name: 'Trophies & Awards', icon: Trophy, count: 12 },
  { name: 'Festival Gift Boxes', icon: Sparkles, count: 17 },
];

const products = [
  { id: 1, name: 'Premium Cotton Crew Neck T-Shirt', category: 'T-Shirts & Apparel', price: 299, minOrder: 50, customizable: true, img: '/images/polo-tshirt.webp', popular: true },
  { id: 2, name: 'Insulated Stainless Steel Tumbler', category: 'Drinkware', price: 449, minOrder: 25, customizable: true, img: '/images/tumbler.avif', popular: true },
  { id: 3, name: 'Executive Welcome Box Set', category: 'Welcome Kits', price: 1299, minOrder: 10, customizable: true, img: '/images/onboarding_kit_5.png', popular: false },
  { id: 4, name: 'Leather Notebook & Pen Gift Set', category: 'Notebooks & Stationery', price: 349, minOrder: 50, customizable: true, img: '/images/stainless.jpeg', popular: false },
  { id: 5, name: 'Wireless Charging Mouse Pad', category: 'Tech Accessories', price: 799, minOrder: 25, customizable: false, img: '/images/bottle.avif', popular: true },
  { id: 6, name: 'Canvas Laptop Backpack', category: 'Bags & Backpacks', price: 899, minOrder: 20, customizable: true, img: '/images/Modoker-Canvas-Laptop-Rucksack-Backpack.jpg', popular: false },
  { id: 7, name: 'Crystal Star Award Trophy', category: 'Trophies & Awards', price: 1599, minOrder: 5, customizable: true, img: '/images/corporate-trophy.png', popular: false },
  { id: 8, name: 'Diwali Premium Hamper Box', category: 'Festival Gift Boxes', price: 999, minOrder: 15, customizable: true, img: '/images/diwali-gift.webp', popular: true },
  { id: 9, name: 'Corporate Welcome Kit', category: 'Welcome Kits', price: 799, minOrder: 20, customizable: true, img: '/images/new joiner.jpg', popular: false },
  { id: 10, name: 'Polo Collar Corporate Tee', category: 'T-Shirts & Apparel', price: 499, minOrder: 50, customizable: true, img: '/images/polo-tshirt.webp', popular: false },
  { id: 11, name: 'USB-C Hub & Cable Kit', category: 'Tech Accessories', price: 1199, minOrder: 15, customizable: false, img: '/images/stainless.jpeg', popular: false },
  { id: 12, name: 'New Joiner Starter Kit', category: 'Welcome Kits', price: 899, minOrder: 20, customizable: true, img: '/images/new joiner.jpg', popular: true },
];

const minOrderOptions = [
  { label: 'Any Quantity', value: 0 },
  { label: '5+ pieces', value: 5 },
  { label: '10+ pieces', value: 10 },
  { label: '25+ pieces', value: 25 },
  { label: '50+ pieces', value: 50 },
];

const sortOptions = [
  { label: 'Popularity', value: 'popularity' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest First', value: 'newest' },
];

export default function ProductsPage() {
  const { addItem, openQuote } = useKit();

  const handleBuyProduct = async (product) => {
    try {
      const data = await api.createCheckout({
        items: [{ name: product.name, price: product.price, qty: 1 }],
      });
      if (data.url) window.location.href = data.url;
    } catch (err) {
      toast.error(err.message || 'Checkout failed');
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([100, 5000]);
  const [minOrderFilter, setMinOrderFilter] = useState(0);
  const [customizableOnly, setCustomizableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const toggleCategory = (name) => {
    setSelectedCategories(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
    setCurrentPage(1);
  };

  // Filter products
  let filtered = products.filter(p => {
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
    if (minOrderFilter > 0 && p.minOrder > minOrderFilter) return false;
    if (customizableOnly && !p.customizable) return false;
    return true;
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'newest') return b.id - a.id;
    // popularity
    return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
  });

  const perPage = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const activeCategoryName = selectedCategories.length === 1 ? selectedCategories[0] : 'All Products';

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat.name} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.name)}
                onChange={() => toggleCategory(cat.name)}
                className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <cat.icon size={16} className="text-slate-400 group-hover:text-teal-600 transition-colors" />
              <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors flex-1">{cat.name}</span>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{cat.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Price Range</h3>
        <div className="space-y-3">
          <input
            type="range"
            min={100}
            max={5000}
            step={100}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-teal-600"
          />
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span className="bg-slate-100 px-3 py-1 rounded-lg font-medium">&#8377;{priceRange[0]}</span>
            <span className="text-slate-300">-</span>
            <span className="bg-slate-100 px-3 py-1 rounded-lg font-medium">&#8377;{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Min Order Quantity */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Min Order Quantity</h3>
        <select
          value={minOrderFilter}
          onChange={(e) => { setMinOrderFilter(parseInt(e.target.value)); setCurrentPage(1); }}
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        >
          {minOrderOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Customizable Toggle */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Customizable</h3>
        <button
          onClick={() => { setCustomizableOnly(!customizableOnly); setCurrentPage(1); }}
          className="flex items-center gap-3 group"
        >
          <div className={`w-11 h-6 rounded-full transition-colors relative ${customizableOnly ? 'bg-teal-600' : 'bg-slate-200'}`}>
            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${customizableOnly ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </div>
          <span className="text-sm text-slate-600">Show customizable only</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />

      {/* Page Header */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link to="/home" className="text-slate-400 hover:text-teal-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-slate-400">Products</span>
            {selectedCategories.length === 1 && (
              <>
                <ChevronRight size={14} className="text-slate-600" />
                <span className="text-teal-400 font-medium">{selectedCategories[0]}</span>
              </>
            )}
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{activeCategoryName}</h1>
          <p className="text-slate-400 mt-2">{filtered.length} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md w-full">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-teal-300 transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            {/* Sort */}
            <div className="relative flex-1 md:flex-none">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full md:w-auto appearance-none border border-slate-200 rounded-xl px-4 py-3 pr-10 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>Sort: {opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* View Mode */}
            <div className="hidden sm:flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 bg-white rounded-2xl border border-slate-100 p-6">
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setIsMobileFilterOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white p-6 overflow-y-auto shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                    <X size={20} className="text-slate-500" />
                  </button>
                </div>
                <FilterSidebar />
              </div>
            </div>
          )}

          {/* Product Grid / List */}
          <div className="flex-1 min-w-0">
            {paginated.length === 0 ? (
              <div className="text-center py-20">
                <Package size={48} className="text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-700 mb-2">No products found</h3>
                <p className="text-slate-500 text-sm">Try adjusting your filters or search query.</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-teal-600/5 hover:border-teal-100 transition-all"
                  >
                    {/* Image */}
                    <div className="aspect-square bg-slate-100 relative overflow-hidden">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {product.customizable && (
                        <span className="absolute top-3 left-3 bg-teal-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                          Customizable
                        </span>
                      )}
                      {product.popular && (
                        <span className="absolute top-3 right-3 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-5">
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{product.category}</p>
                      <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-bold text-slate-900">From &#8377;{product.price}</span>
                        <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full font-medium">
                          Min Order: {product.minOrder} pcs
                        </span>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        <div className="flex gap-2">
                          <button
                            onClick={() => addItem({ id: product.id, name: product.name, price: product.price, img: product.img })}
                            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                          >
                            Add to Kit
                          </button>
                          <button
                            onClick={() => openQuote(product.name)}
                            className="flex-1 border border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-600 py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                          >
                            Get Quote
                          </button>
                        </div>
                        <button
                          onClick={() => handleBuyProduct(product)}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-4">
                {paginated.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-teal-600/5 hover:border-teal-100 transition-all flex"
                  >
                    {/* Image */}
                    <div className="w-40 md:w-56 shrink-0 bg-slate-100 relative overflow-hidden">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {product.customizable && (
                        <span className="absolute top-3 left-3 bg-teal-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                          Customizable
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{product.category}</p>
                        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xl font-bold text-slate-900">From &#8377;{product.price}</span>
                          <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full font-medium">
                            Min Order: {product.minOrder} pcs
                          </span>
                          {product.popular && (
                            <span className="text-xs text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full font-bold">
                              Popular
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 max-w-md flex-wrap">
                        <button
                          onClick={() => addItem({ id: product.id, name: product.name, price: product.price, img: product.img })}
                          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                        >
                          Add to Kit
                        </button>
                        <button
                          onClick={() => openQuote(product.name)}
                          className="flex-1 border border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-600 py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                        >
                          Get Quote
                        </button>
                        <button
                          onClick={() => handleBuyProduct(product)}
                          className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-teal-300 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                      page === currentPage
                        ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                        : 'border border-slate-200 text-slate-600 hover:border-teal-300 hover:text-teal-600'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-teal-300 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
