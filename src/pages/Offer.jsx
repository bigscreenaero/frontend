import React, { useState } from 'react';
import { Tag, Sparkles, Check, Copy, ShoppingCart, Percent, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Offer() {
  const navigate = useNavigate();
  const [copiedCode, setCopiedCode] = useState(null);

  const promoCodes = [
    { code: 'VELOCE20', discount: '20% OFF', desc: 'On all premium mechanical keyboards and keycaps.', minPurchase: 'No minimum order' },
    { code: 'DESKSETUP4000', discount: '₹4,000 OFF', desc: 'On order value above ₹25,000 for premium desk setup mats & accessories.', minPurchase: 'Min. order ₹25,000' },
    { code: 'NEXTGENAUDIO', discount: '15% OFF', desc: 'Exclusive discount on high-fidelity wireless and studio headphones.', minPurchase: 'No minimum order' }
  ];

  const featuredBundles = [
    {
      title: 'Ultimate Studio Bundle',
      price: '₹28,999',
      originalPrice: '₹39,999',
      savings: 'Save ₹11,000',
      badge: 'Limited stock',
      items: ['Veloce Pro Mechanical Keyboard', 'Studio HD Over-Ear Headphone', 'Desk Mat - Midnight Edition'],
      image: 'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Minimalist Workspace Set',
      price: '₹10,999',
      originalPrice: '₹14,999',
      savings: 'Save ₹4,000',
      badge: 'Best seller',
      items: ['Premium Ergonomic Wrist Rest', 'Aluminium Headphone Stand', 'RGB Desk Pad XL'],
      image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider text-indigo-400 bg-indigo-950/30 border border-indigo-900/40 rounded-none mb-6">
            <Percent size={12} />
            LIMITED TIME OFFERS
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 font-display text-white">
            Exclusive <span className="text-indigo-400">Promo Codes & Bundles</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Elevate your workspace for less. Copy the coupon codes below or check out our hand-crafted high-performance gear bundles.
          </p>
        </div>

        {/* Coupon Codes Section */}
        <div className="mb-20">
          <h2 className="text-xl font-bold text-white font-display mb-8 flex items-center gap-2">
            <Tag className="text-indigo-400" size={20} /> Active Promo Codes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promoCodes.map((promo, idx) => (
              <div 
                key={idx} 
                className="relative bg-slate-900/20 rounded-none border border-slate-900 overflow-hidden p-6 flex flex-col justify-between hover:border-slate-800 transition-all duration-300"
              >
                {/* Decorative border highlight */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-indigo-500/30"></div>
                
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-2xl font-black text-white font-display tracking-tight">
                      {promo.discount}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-slate-500 bg-slate-950 border border-slate-900 rounded-none px-2 py-0.5">
                      {promo.minPurchase}
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs font-medium mb-2 leading-relaxed">{promo.desc}</p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between bg-slate-950 border border-slate-900 rounded-none p-2.5">
                    <code className="text-indigo-400 font-mono font-bold text-xs select-all tracking-wider pl-2">
                      {promo.code}
                    </code>
                    <button
                      onClick={() => handleCopyCode(promo.code)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase rounded-none transition-all ${
                        copiedCode === promo.code
                          ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                          : 'bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {copiedCode === promo.code ? (
                        <>
                          <Check size={10} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={10} /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Handcrafted Bundles Section */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="text-indigo-400" size={20} /> Hand-picked Tech Bundles
              </h2>
              <p className="text-slate-500 text-xs mt-1">Combine high-quality accessories together and enjoy massive savings.</p>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-wider text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/15"
            >
              <ShoppingCart size={14} /> Shop All Products
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredBundles.map((bundle, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/20 rounded-none border border-slate-900 overflow-hidden grid grid-cols-1 md:grid-cols-5 hover:border-slate-800 transition-all duration-300"
              >
                <div className="md:col-span-2 relative h-48 md:h-full min-h-[200px]">
                  <img 
                    src={bundle.image} 
                    alt={bundle.title} 
                    className="w-full h-full object-cover" 
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center px-2.5 py-0.5 rounded-none text-[9px] font-bold tracking-wider uppercase bg-slate-905 border border-slate-800 text-slate-300 backdrop-blur-sm">
                    {bundle.badge}
                  </span>
                </div>

                <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-white font-display">{bundle.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">{bundle.price}</span>
                      <span className="text-xs text-slate-500 line-through">{bundle.originalPrice}</span>
                      <span className="text-[10px] font-bold text-indigo-400 bg-indigo-950/30 border border-indigo-900/30 px-2 py-0.5 rounded-none">
                        {bundle.savings}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {bundle.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="h-1.5 w-1.5 rounded-none bg-indigo-400"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      navigate('/shop');
                    }}
                    className="w-full mt-6 py-2.5 text-center text-xs font-bold tracking-wider text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900/60 rounded-none transition-all"
                  >
                    View Products
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Alert Info */}
        <div className="bg-slate-900/10 border border-slate-900/60 p-4 rounded-none max-w-3xl mx-auto flex items-start gap-3">
          <AlertCircle className="text-indigo-400 shrink-0 mt-0.5" size={16} />
          <p className="text-[10px] text-slate-500 leading-relaxed">
            *Promo codes are valid for a limited time only and cannot be combined with other offers. Bundle products are subject to availability. Veloce reserves the right to modify or cancel promo events at any time.
          </p>
        </div>

      </div>
    </div>
  );
}
