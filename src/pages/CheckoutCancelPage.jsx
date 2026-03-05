import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowLeft, MessageSquare } from 'lucide-react';

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={40} className="text-red-500" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Cancelled</h1>
        <p className="text-slate-500 mb-6">
          No worries — your order hasn't been placed. You can go back and try again, or request a custom quote instead.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            to="/kit-builder"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} /> Back to Kit Builder
          </Link>
          <Link
            to="/contact"
            className="border border-slate-200 text-slate-600 hover:bg-slate-50 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare size={16} /> Contact Us Instead
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
