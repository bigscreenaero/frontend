import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Heart, Star, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import HeroSlider from '../components/HeroSlider';
import OffersBanner from '../components/OffersBanner';

export default function Home() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { products } = useApp();
  
  // Get featured products
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Dynamic Hero Slider */}
      <HeroSlider />

      {/* 2. Simulated Admin Offer Banner */}
      <OffersBanner />

      {/* 2. Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0f1111] font-display">
            Browse Our Core Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Premium gear designed to interface seamlessly with your digital lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Projectors */}
          <Link
            to="/shop?category=projectors"
            className="group flex flex-col h-80 rounded-none overflow-hidden border border-[#d5d9d9] bg-[#f0f7f9] hover:shadow-md transition-all duration-300 p-4"
          >
            <div className="h-48 w-full overflow-hidden bg-gray-100 rounded-none">
              <img
                src="https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=800&auto=format&fit=crop"
                alt="Projecters"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-4 space-y-1 text-left">
              <span className="text-[9px] font-bold text-gray-500 tracking-widest uppercase">MODULE 01</span>
              <h3 className="text-sm font-bold text-[#0f1111]">Projecters</h3>
              <p className="text-xs text-gray-500">Home theater & portable lasers</p>
            </div>
          </Link>

          {/* Card 2: Smart TVs */}
          <Link
            to="/shop?category=tvs"
            className="group flex flex-col h-80 rounded-none overflow-hidden border border-[#d5d9d9] bg-[#f0f7f9] hover:shadow-md transition-all duration-300 p-4"
          >
            <div className="h-48 w-full overflow-hidden bg-gray-100 rounded-none">
              <img
                src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800&auto=format&fit=crop"
                alt="TV"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-4 space-y-1 text-left">
              <span className="text-[9px] font-bold text-gray-500 tracking-widest uppercase">MODULE 02</span>
              <h3 className="text-sm font-bold text-[#0f1111]">TV</h3>
              <p className="text-xs text-gray-500">High-fidelity flat screens</p>
            </div>
          </Link>

          {/* Card 3: HDMI Cables */}
          <Link
            to="/shop?category=hdmi-cables"
            className="group flex flex-col h-80 rounded-none overflow-hidden border border-[#d5d9d9] bg-[#f0f7f9] hover:shadow-md transition-all duration-300 p-4"
          >
            <div className="h-48 w-full overflow-hidden bg-gray-100 rounded-none">
              <img
                src="https://images.unsplash.com/photo-1610438235354-a6fa524e6a91?q=80&w=800&auto=format&fit=crop"
                alt="HDMI Cables"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-4 space-y-1 text-left">
              <span className="text-[9px] font-bold text-gray-500 tracking-widest uppercase">MODULE 03</span>
              <h3 className="text-sm font-bold text-[#0f1111]">HDMI Cables</h3>
              <p className="text-xs text-gray-500">HDMI 2.1 & Ethernet connectivity</p>
            </div>
          </Link>

          {/* Card 4: VC Cameras */}
          <Link
            to="/shop?category=vc-cameras"
            className="group flex flex-col h-80 rounded-none overflow-hidden border border-[#d5d9d9] bg-[#f0f7f9] hover:shadow-md transition-all duration-300 p-4"
          >
            <div className="h-48 w-full overflow-hidden bg-gray-100 rounded-none">
              <img
                src="https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?q=80&w=800&auto=format&fit=crop"
                alt="VC Cameras"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-4 space-y-1 text-left">
              <span className="text-[9px] font-bold text-gray-500 tracking-widest uppercase">MODULE 04</span>
              <h3 className="text-sm font-bold text-[#0f1111]">VC Cameras</h3>
              <p className="text-xs text-gray-500">High-resolution smart systems</p>
            </div>
          </Link>

        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0f1111] font-display">
              Trending Products
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Most requested active items on our store grid right now.
            </p>
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#007185] hover:text-cyan-600 hover:underline transition-colors uppercase"
          >
            All Products <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const isWish = isInWishlist(product.id);
            return (
              <div
                key={product.id}
                className="group relative flex flex-col bg-[#d6ebf0] border border-[#aed6df] rounded-none p-4 transition-all duration-300 hover:shadow-md overflow-hidden"
              >
                {/* Product Image Container */}
                <div className="relative aspect-square rounded-none overflow-hidden bg-white border border-[#aed6df] mb-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-none border border-gray-200 flex items-center gap-1 font-sans">
                    <Star size={10} className="fill-amber-500 text-amber-500" />
                    <span className="text-[10px] font-semibold text-gray-700">{product.rating.rate}</span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 h-7 w-7 rounded-none bg-white/90 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Heart size={14} className={isWish ? 'fill-red-500 text-red-500' : ''} />
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-gray-500 tracking-wider uppercase">
                      {product.category}
                    </span>
                    <h3 className="text-sm font-bold text-[#0f1111] line-clamp-1 hover:text-[#007185] hover:underline transition-colors">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed h-8">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
                    <div className="flex flex-col text-left">
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[10px] text-gray-500 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#0f1111] flex items-center gap-1.5">
                        <span>₹{product.price.toLocaleString('en-IN')}</span>
                        {product.discountPercent && (
                          <span className="text-[9px] bg-rose-500/10 border border-rose-500/20 text-rose-600 font-bold px-1 py-0.5">
                            {product.discountPercent}% OFF
                          </span>
                        )}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="h-8 px-4 rounded-none bg-cyan-400 border border-cyan-600/45 text-[10px] font-bold tracking-wider text-[#0f1111] hover:bg-cyan-500 flex items-center gap-1.5 transition-all duration-200 shadow-sm"
                    >
                      <ShoppingCart size={11} /> Add to Cart
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Promotional Highlights Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-none overflow-hidden border border-[#aed6df] bg-[#d6ebf0] p-8 sm:p-12 md:p-16 shadow-sm">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Promo Image */}
            <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first">
              <div className="relative w-full max-w-[320px]">
                <img
                  src="https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=800&auto=format&fit=crop"
                  alt="4K Laser Projector"
                  className="rounded-none border border-[#e7e7e7] object-cover aspect-video sm:aspect-square w-full shadow-md"
                />
              </div>
            </div>

            {/* Promo Info */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-[9px] font-bold text-cyan-600 bg-red border border-cyan-200 tracking-widest uppercase">
                <Sparkles size={10} /> INNOVATION SELECTION
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f1111] tracking-tight font-display">
                OptiView 4K Laser Projector
              </h2>
              
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl">
                Experience theater-grade viewing right in your living room. This state-of-the-art laser projection hub delivers a massive 120-inch display from just inches away, with 2500 ANSI lumens of exceptional brightness, HDR10, and high-fidelity Dolby Audio.
              </p>

              {/* Mini details list */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-600"></span> 4K UHD Resolution with HDR10
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-600"></span> Ultra-short throw projection
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-600"></span> 25,000 hours laser source lifespan
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-600"></span> Dolby Audio sound system
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/product/p1"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-wider text-[#0f1111] bg-cyan-400 rounded-none hover:bg-cyan-500 transition-colors border border-cyan-600/40 shadow-sm uppercase"
                >
                  Configure Projector <ArrowRight size={14} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
