import React from 'react';
import { Package, Phone, Mail, MapPin, Map, Linkedin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center text-white">
                <Package size={20} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Gift<span className="text-teal-500">Wave</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
              Premium corporate welcome kits and branded merchandise designed to inspire, engage, and delight your team. We help companies build lasting impressions.
            </p>
            <div className="flex items-center gap-4">
              {[Linkedin, Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {['Home', 'About Us', 'Kit Builder', 'Case Studies', 'Blog'].map((link) => (
                <li key={link}><a href="#" className="hover:text-teal-500 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Products</h4>
            <ul className="space-y-4 text-sm">
              {['Welcome Kits', 'Apparel', 'Drinkware', 'Tech Gadgets', 'Stationery'].map((link) => (
                <li key={link}><a href="#" className="hover:text-teal-500 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <span>+91 6361560985</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <span>abhiintech7@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <span>Manyata Tech Park, Bangalore, Karnataka - 560045</span>
              </li>
              <li className="pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-900/30 border border-teal-800/50 text-teal-400 text-xs font-bold">
                  <Map size={14} />
                  <span>We serve PAN India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; 2025 GiftWave. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
