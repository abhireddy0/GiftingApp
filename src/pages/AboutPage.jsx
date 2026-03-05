import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Target,
  Eye,
  Heart,
  Leaf,
  Users,
  Package,
  Globe2,
  Zap,
  Award,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const values = [
  { icon: Heart, title: 'People First', desc: 'Every product we create is designed to make people feel valued and appreciated.', color: 'bg-rose-50 text-rose-600' },
  { icon: Leaf, title: 'Sustainability', desc: 'Eco-friendly materials and responsible sourcing are at the core of our operations.', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Award, title: 'Quality Promise', desc: 'We never compromise on quality. Every item passes rigorous quality checks.', color: 'bg-amber-50 text-amber-600' },
  { icon: Zap, title: 'Speed & Reliability', desc: 'Fast turnaround times with reliable delivery across India and beyond.', color: 'bg-blue-50 text-blue-600' },
];

const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', img: '/images/onboarding_kit_5.png' },
  { name: 'Priya Sharma', role: 'Head of Design', img: '/images/onboarding_kit_5.png' },
  { name: 'Rahul Verma', role: 'Operations Lead', img: '/images/onboarding_kit_5.png' },
  { name: 'Sneha Patel', role: 'Client Relations', img: '/images/onboarding_kit_5.png' },
];

const milestones = [
  { year: '2018', title: 'Founded', desc: 'Started with a small team and a big vision for corporate gifting.' },
  { year: '2019', title: 'First 100 Clients', desc: 'Reached 100 corporate clients within our first year.' },
  { year: '2021', title: 'Pan-India Delivery', desc: 'Expanded logistics to cover all major cities across India.' },
  { year: '2023', title: '1M+ Kits Delivered', desc: 'Crossed the milestone of 1 million kits delivered.' },
  { year: '2024', title: 'Eco Collection Launch', desc: 'Launched our sustainable, eco-friendly product line.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm mb-6">
            <Link to="/home" className="text-slate-400 hover:text-teal-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-teal-400 font-medium">About Us</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Crafting Joy, One Kit at a Time
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-lg max-w-2xl"
          >
            We're a passionate team dedicated to transforming corporate gifting into meaningful experiences that build culture and strengthen connections.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-xl hover:shadow-teal-600/5 transition-all"
            >
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Target size={28} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To help companies create lasting first impressions through thoughtfully curated welcome kits and corporate merchandise. We believe every new hire, client, or partner deserves to feel valued from day one.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-xl hover:shadow-teal-600/5 transition-all"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Eye size={28} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                To become India's most trusted corporate gifting partner, known for innovation, sustainability, and exceptional quality. We envision a world where every workplace moment is celebrated.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Corporate Clients', icon: Users },
              { value: '1M+', label: 'Kits Delivered', icon: Package },
              { value: '50+', label: 'Product Categories', icon: Globe2 },
              { value: '24hrs', label: 'Avg. Turnaround', icon: Zap },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={24} />
                </div>
                <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What We Stand For</h2>
            <p className="text-slate-600">Our core values guide every decision we make and every product we deliver.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:shadow-teal-600/5 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${v.color} group-hover:scale-110 transition-transform`}>
                  <v.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Journey</h2>
            <p className="text-slate-600">From a small idea to India's fastest-growing corporate gifting platform.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                    {m.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-teal-100 mt-2" />}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{m.title}</h3>
                  <p className="text-sm text-slate-500">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet the Team</h2>
            <p className="text-slate-600">The people behind every perfectly curated kit.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-white shadow-lg group-hover:shadow-xl transition-shadow">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{person.name}</h3>
                <p className="text-sm text-slate-500">{person.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Work With Us?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">Let's create something memorable for your team together.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-bold transition-all active:scale-95 flex items-center gap-2">
              Get in Touch <ArrowRight size={18} />
            </Link>
            <Link to="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all active:scale-95">
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
