import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Package, Clock, CheckCircle2, Truck, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

const statusConfig = {
  processing: { label: 'Processing', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700', icon: CheckCircle2 },
  shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-700', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700', icon: MapPin },
};

const paymentConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
  paid: { label: 'Paid', color: 'bg-green-100 text-green-700' },
  failed: { label: 'Failed', color: 'bg-red-100 text-red-700' },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders()
      .then(setOrders)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link to="/home" className="text-slate-400 hover:text-teal-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-teal-400 font-medium">My Orders</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Order History</h1>
          <p className="text-slate-400 mt-2">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={48} className="text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No orders yet</h3>
            <p className="text-slate-500 text-sm mb-6">Start shopping to see your orders here.</p>
            <Link to="/products" className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, i) => {
              const sc = statusConfig[order.status] || statusConfig.processing;
              const pc = paymentConfig[order.paymentStatus] || paymentConfig.pending;
              const StatusIcon = sc.icon;
              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 border-b border-slate-100 gap-3">
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Order #{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-sm text-slate-600 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${pc.color}`}>{pc.label}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${sc.color}`}>
                        <StatusIcon size={12} /> {sc.label}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="p-5">
                    <div className="space-y-3">
                      {order.items.map((item, j) => (
                        <div key={j} className="flex items-center gap-4">
                          {item.img && (
                            <img src={item.img} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                            <p className="text-xs text-slate-500">Qty: {item.qty} x {order.teamSize} = {item.qty * order.teamSize} pcs</p>
                          </div>
                          <p className="text-sm font-bold text-slate-900">&#8377;{(item.price * item.qty * order.teamSize).toLocaleString()}</p>
                        </div>
                      ))}
                      {order.boxName && (
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                            <Package size={18} className="text-slate-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-900">{order.boxName}</p>
                            <p className="text-xs text-slate-500">Gift Box x {order.teamSize}</p>
                          </div>
                          <p className="text-sm font-bold text-slate-900">&#8377;{(order.boxPrice * order.teamSize).toLocaleString()}</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <p className="text-sm text-slate-500">Team Size: {order.teamSize}</p>
                      <p className="text-lg font-bold text-slate-900">Total: &#8377;{order.totalAmount.toLocaleString()}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
