import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OffersBanner() {
  const { offerSettings } = useApp();

  const isAdminOfferActive = offerSettings.isOfferActive;

  // If the admin deactivated the campaign, do not render the banner on the homepage
  if (!isAdminOfferActive) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
      <div 
        className="relative rounded-none overflow-hidden border border-slate-800 p-6 sm:p-8 md:px-12 md:py-10 shadow-lg transition-all duration-500 animate-scale bg-slate-900 bg-cover bg-center min-h-[280px] flex items-center"
        style={{ backgroundImage: offerSettings.image ? `url(${offerSettings.image})` : 'none' }}
      >
        {/* Semi-transparent dark overlay for high text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-900/35 z-0"></div>
        
        {/* Subtle grid pattern overlay for high-tech premium aesthetics */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-0"></div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          {/* Promo Left Column */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl sm:text-3xl font-extrabold text-white font-display tracking-tight leading-tight uppercase">
              {offerSettings.title || "Grand Opening: Get 30% OFF On Audio & Projectors"}
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-medium">
              {offerSettings.description || "Elevate your home cinema setup today. Apply the code at checkout to claim premium discount benefits on active home theaters and high-resolution projectors."}
            </p>
          </div>

          {/* Promo Right Column (CTA Button) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center w-full">
            {/* Grand CTA Button on the right side */}
            <Link
              to="/shop?category=offers"
              className="group relative w-full sm:w-auto px-10 py-5 bg-[#007185] hover:bg-[#008da6] text-slate-950 font-black text-xl tracking-wider uppercase rounded-none transition-all duration-300 transform hover:scale-[1.03] shadow-2xl flex items-center justify-center gap-2 overflow-hidden border-none"
            >
              {/* Button shine animation */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine"></span>
              <span>{offerSettings.buttonText || "50-80% OFF"}</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
