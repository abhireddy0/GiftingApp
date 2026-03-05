import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Navigate } from 'react-router-dom';
import {
  FileText,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Mail,
  Phone,
  Building2,
  Package,
  RefreshCw,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

const statusColors = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  quoted: 'bg-purple-100 text-purple-700',
  closed: 'bg-green-100 text-green-700',
  read: 'bg-yellow-100 text-yellow-700',
  replied: 'bg-green-100 text-green-700',
};

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function StatusDropdown({ current, options, onUpdate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold capitalize ${statusColors[current] || 'bg-slate-100 text-slate-600'}`}
      >
        {current}
        <ChevronDown size={12} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-20 min-w-[120px]">
          {options.map((s) => (
            <button
              key={s}
              onClick={() => { onUpdate(s); setOpen(false); }}
              className={`w-full text-left px-4 py-2 text-xs font-medium capitalize hover:bg-slate-50 ${s === current ? 'text-teal-600 font-bold' : 'text-slate-600'}`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState('quotes');
  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [q, c] = await Promise.all([api.getQuotes(), api.getContacts()]);
      setQuotes(Array.isArray(q) ? q : []);
      setContacts(Array.isArray(c) ? c : []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') loadData();
  }, [user]);

  if (authLoading) return null;
  if (!user || user.role !== 'admin') return <Navigate to="/home" replace />;

  const handleQuoteStatus = async (id, status) => {
    try {
      await api.updateQuoteStatus(id, status);
      setQuotes((prev) => prev.map((q) => (q._id === id ? { ...q, status } : q)));
      toast.success('Quote status updated');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleContactStatus = async (id, status) => {
    try {
      await api.updateContactStatus(id, status);
      setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
      toast.success('Contact status updated');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const newQuotes = quotes.filter((q) => q.status === 'new').length;
  const newContacts = contacts.filter((c) => c.status === 'new').length;

  const formatDate = (d) => {
    const date = new Date(d);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
      ' ' + date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-slate-400 mt-2">Manage quote requests and contact messages</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Quotes" value={quotes.length} icon={FileText} color="bg-teal-50 text-teal-600" />
          <StatCard label="New Quotes" value={newQuotes} icon={AlertCircle} color="bg-blue-50 text-blue-600" />
          <StatCard label="Total Messages" value={contacts.length} icon={MessageSquare} color="bg-purple-50 text-purple-600" />
          <StatCard label="Unread Messages" value={newContacts} icon={Clock} color="bg-orange-50 text-orange-600" />
        </div>

        {/* Tabs + Refresh */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1 bg-white rounded-xl border border-slate-100 p-1">
            <button
              onClick={() => setTab('quotes')}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                tab === 'quotes' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Quote Requests {newQuotes > 0 && <span className="ml-1.5 bg-white/20 px-2 py-0.5 rounded-full text-xs">{newQuotes}</span>}
            </button>
            <button
              onClick={() => setTab('contacts')}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                tab === 'contacts' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Contact Messages {newContacts > 0 && <span className="ml-1.5 bg-white/20 px-2 py-0.5 rounded-full text-xs">{newContacts}</span>}
            </button>
          </div>
          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-600 hover:border-teal-300 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-20">
            <RefreshCw size={32} className="animate-spin text-teal-600 mx-auto mb-4" />
            <p className="text-slate-500">Loading data...</p>
          </div>
        ) : tab === 'quotes' ? (
          quotes.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
              <FileText size={48} className="text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">No quote requests yet</h3>
              <p className="text-slate-500 text-sm">Quote requests from users will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {quotes.map((quote, i) => (
                <motion.div
                  key={quote._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg hover:shadow-teal-600/5 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-bold text-slate-900">{quote.name}</h3>
                        <StatusDropdown
                          current={quote.status}
                          options={['new', 'contacted', 'quoted', 'closed']}
                          onUpdate={(s) => handleQuoteStatus(quote._id, s)}
                        />
                      </div>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 mb-3">
                        <span className="flex items-center gap-1.5"><Mail size={14} /> {quote.email}</span>
                        {quote.phone && <span className="flex items-center gap-1.5"><Phone size={14} /> {quote.phone}</span>}
                        {quote.company && <span className="flex items-center gap-1.5"><Building2 size={14} /> {quote.company}</span>}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5">
                          <Package size={12} /> {quote.productType}
                        </span>
                        <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                          Qty: {quote.quantity}
                        </span>
                        {quote.budget && (
                          <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                            Budget: {quote.budget}
                          </span>
                        )}
                      </div>
                      {quote.message && (
                        <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-4 leading-relaxed">{quote.message}</p>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1.5">
                      <Clock size={12} /> {formatDate(quote.createdAt)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        ) : (
          contacts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
              <MessageSquare size={48} className="text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">No messages yet</h3>
              <p className="text-slate-500 text-sm">Contact form submissions will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {contacts.map((msg, i) => (
                <motion.div
                  key={msg._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg hover:shadow-teal-600/5 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-bold text-slate-900">{msg.name}</h3>
                        <StatusDropdown
                          current={msg.status}
                          options={['new', 'read', 'replied']}
                          onUpdate={(s) => handleContactStatus(msg._id, s)}
                        />
                      </div>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 mb-3">
                        <span className="flex items-center gap-1.5"><Mail size={14} /> {msg.email}</span>
                        {msg.phone && <span className="flex items-center gap-1.5"><Phone size={14} /> {msg.phone}</span>}
                        {msg.company && <span className="flex items-center gap-1.5"><Building2 size={14} /> {msg.company}</span>}
                      </div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Subject: {msg.subject}</p>
                      <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-4 leading-relaxed">{msg.message}</p>
                    </div>
                    <div className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1.5">
                      <Clock size={12} /> {formatDate(msg.createdAt)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
