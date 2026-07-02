import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ChevronRight, Github, Twitter, Instagram, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#232f3e] border-t border-[#19222d] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Selling Points / Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#19222d]">
          <div className="flex items-center gap-4 p-4 rounded-none bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300">
            <div className="h-10 w-10 rounded-none bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <Truck size={20} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Global Express Delivery</h4>
              <p className="text-xs text-gray-300 mt-0.5">Free delivery for orders above $150</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-none bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300">
            <div className="h-10 w-10 rounded-none bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <RefreshCw size={20} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">30-Day Shield Return</h4>
              <p className="text-xs text-gray-300 mt-0.5">Hassle-free replacement policies</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-none bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300">
            <div className="h-10 w-10 rounded-none bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Encrypted Checkouts</h4>
              <p className="text-xs text-gray-300 mt-0.5">Fully secure payment processing tunnels</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="text-xl font-bold tracking-wider text-white font-display flex items-center gap-1">
              <span>VELOCE</span>
              <span className="text-cyan-400 font-extrabold text-sm">.in</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Premium consumer electronics, audio gear, and professional workspace accessories designed for modern high performance and clean aesthetics.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="h-8 w-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300">
                <Github size={16} />
              </a>
              <a href="#" className="h-8 w-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300">
                <Twitter size={16} />
              </a>
              <a href="#" className="h-8 w-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Collections</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shop?category=wearables" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1 group">
                  <ChevronRight size={12} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  Cyberwear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=audio" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1 group">
                  <ChevronRight size={12} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  Neurotech Audio
                </Link>
              </li>
              <li>
                <Link to="/shop?category=displays" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1 group">
                  <ChevronRight size={12} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  Holographics
                </Link>
              </li>
              <li>
                <Link to="/shop?category=accessories" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1 group">
                  <ChevronRight size={12} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  Tactical Gear
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1">
                  FAQ & Guides
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1">
                  Warranty & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1">
                  Shipping Rates
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-300 hover:text-cyan-400 hover:underline transition-colors flex items-center gap-1">
                  Privacy Protocols
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Join the Network</h3>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Subscribe to obtain access to beta product drops, limited collection runs, and 10% off your initial order.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative flex items-center">
                <Mail size={16} className="absolute left-3.5 text-gray-400" />
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border-0 text-[#0f1111] text-xs rounded-none py-2.5 pl-10 pr-4 w-full focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
                />
              </div>
              <button
                type="submit"
                disabled={subscribed}
                className="w-full py-2.5 rounded-none text-xs font-bold tracking-wider text-[#0f1111] bg-cyan-400 hover:bg-cyan-500 disabled:bg-emerald-500 disabled:text-white transition-all duration-300 shadow-sm border border-cyan-600/40"
              >
                {subscribed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payments */}
        <div className="pt-8 border-t border-[#19222d] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-400">
            © {new Date().getFullYear()} Veloce Corp. All rights reserved. Amazon-style clean aesthetic.
          </p>
          
          {/* Mock Payment Badges */}
          <div className="flex gap-2 text-[10px] text-slate-500">
            <span className="px-2 py-1 bg-white/10 rounded-none border border-white/5 text-gray-200">VISA</span>
            <span className="px-2 py-1 bg-white/10 rounded-none border border-white/5 text-gray-200">MASTERCARD</span>
            <span className="px-2 py-1 bg-white/10 rounded-none border border-white/5 text-gray-200">AMEX</span>
            <span className="px-2 py-1 bg-white/10 rounded-none border border-white/5 text-gray-200">APPLE PAY</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
