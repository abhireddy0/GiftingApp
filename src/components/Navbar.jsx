import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Package, Menu, X, User, ShoppingBag, LogOut, ChevronDown, Shield, ClipboardList } from 'lucide-react';
import GetQuoteModal from './GetQuoteModal';
import { useKit } from '../context/KitContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems, isQuoteOpen, quoteProductName, openQuote, closeQuote } = useKit();
  const { user, logout } = useAuth();

  const hasDarkHero = ['/', '/home', '/products', '/about', '/contact', '/kit-builder', '/orders'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = () => setShowUserMenu(false);
    if (showUserMenu) {
      setTimeout(() => document.addEventListener('click', handleClick), 0);
      return () => document.removeEventListener('click', handleClick);
    }
  }, [showUserMenu]);

  const navLinks = [
    { name: 'Home', href: '/home' },
    { name: 'Products', href: '/products' },
    { name: 'Kit Builder', href: '/kit-builder' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isTransparent = hasDarkHero && !isScrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
            : hasDarkHero
              ? 'bg-transparent py-5'
              : 'bg-white shadow-sm py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white group-hover:bg-teal-700 transition-colors">
              <Package size={24} />
            </div>
            <span className={`text-xl font-bold tracking-tight ${isTransparent ? 'text-white' : 'text-slate-900'}`}>
              Gift<span className="text-teal-500">Wave</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-teal-500 ${
                  location.pathname === link.href
                    ? 'text-teal-500'
                    : isTransparent ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* Kit Badge */}
            <Link
              to="/kit-builder"
              className={`relative p-2 rounded-lg transition-colors hover:text-teal-500 ${
                isTransparent ? 'text-slate-200' : 'text-slate-600'
              }`}
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`text-sm font-medium transition-colors hover:text-teal-500 flex items-center gap-1.5 ${
                    isTransparent ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <div className="w-7 h-7 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden lg:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                    >
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                      <Link
                        to="/orders"
                        onClick={() => setShowUserMenu(false)}
                        className="w-full px-4 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2 transition-colors"
                      >
                        <ClipboardList size={14} /> My Orders
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setShowUserMenu(false)}
                          className="w-full px-4 py-2.5 text-left text-sm text-teal-600 hover:bg-teal-50 flex items-center gap-2 transition-colors"
                        >
                          <Shield size={14} /> Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={() => { logout(); setShowUserMenu(false); navigate('/home'); }}
                        className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/auth"
                className={`text-sm font-medium transition-colors hover:text-teal-500 flex items-center gap-1.5 ${
                  isTransparent ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                <User size={16} />
                Login
              </Link>
            )}
            <button
              onClick={() => openQuote()}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:shadow-teal-600/20 active:scale-95"
            >
              Get Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <Link to="/kit-builder" className="relative p-2">
              <ShoppingBag size={18} className={isTransparent ? 'text-white' : 'text-slate-900'} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen
                ? <X className={isTransparent ? 'text-white' : 'text-slate-900'} />
                : <Menu className={isTransparent ? 'text-white' : 'text-slate-900'} />
              }
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`font-medium ${location.pathname === link.href ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                {user && (
                  <Link
                    to="/orders"
                    className="text-slate-600 font-medium hover:text-teal-600 flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <ClipboardList size={16} /> My Orders
                  </Link>
                )}
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-teal-600 font-medium hover:text-teal-700 flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Shield size={16} /> Admin Dashboard
                  </Link>
                )}
                {user ? (
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); navigate('/home'); }}
                    className="text-red-600 font-medium hover:text-red-700 flex items-center gap-2"
                  >
                    <LogOut size={16} /> Sign Out ({user.name.split(' ')[0]})
                  </button>
                ) : (
                  <Link
                    to="/auth"
                    className="text-slate-600 font-medium hover:text-teal-600 flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User size={16} /> Login / Sign Up
                  </Link>
                )}
                <button
                  onClick={() => { setIsMobileMenuOpen(false); openQuote(); }}
                  className="bg-teal-600 text-white w-full py-3 rounded-xl font-semibold mt-2"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <GetQuoteModal isOpen={isQuoteOpen} onClose={closeQuote} defaultProduct={quoteProductName} />
    </>
  );
};

export default Navbar;
