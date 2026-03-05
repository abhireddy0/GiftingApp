import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';

export default function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState(null);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      api.verifyCheckout(sessionId).then(setSession).catch(() => {});
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-teal-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h1>
        <p className="text-slate-500 mb-6">
          Thank you for your order. We've received your payment and will start processing your kit right away.
        </p>
        {session && session.amount_total && (
          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-slate-500">Amount Paid</p>
            <p className="text-2xl font-bold text-teal-600">
              &#8377;{(session.amount_total / 100).toLocaleString('en-IN')}
            </p>
            {session.customer_email && (
              <p className="text-xs text-slate-400 mt-1">Receipt sent to {session.customer_email}</p>
            )}
          </div>
        )}
        <div className="flex flex-col gap-3">
          <Link
            to="/products"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight size={16} />
          </Link>
          <Link
            to="/"
            className="text-slate-500 hover:text-teal-600 text-sm font-medium transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
