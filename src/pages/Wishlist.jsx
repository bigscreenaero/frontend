import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title */}
      <div className="text-left mb-8 border-b border-slate-900 pb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-display uppercase">
            Wishlist Cache
          </h1>
          <p className="text-xs text-slate-500">
            Your bookmarked modules and accessories stored for quick execution.
          </p>
        </div>
        <button
          onClick={() => navigate('/shop')}
          className="text-xs font-bold text-slate-400 hover:text-cyan-400 flex items-center gap-1 uppercase tracking-wider"
        >
          <ArrowLeft size={14} /> Catalog
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/10 border border-slate-900 rounded-none max-w-xl mx-auto">
          <div className="h-16 w-16 rounded-none bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-4">
            <Heart size={28} />
          </div>
          <h2 className="text-lg font-bold text-white">Wishlist cache is empty</h2>
          <p className="text-slate-500 text-xs mt-1 px-6">
            You haven't bookmarked any terminals yet. Add items here to save them for later.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-wider text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
          >
            Explore catalog <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col bg-[#d6ebf0] border border-[#aed6df] hover:border-[#aed6df] rounded-none p-4 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative aspect-square rounded-none overflow-hidden bg-white border border-[#aed6df] mb-4 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Remove from wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 h-7 w-7 rounded-none bg-slate-950/80 backdrop-blur-md border border-slate-800/80 flex items-center justify-center text-rose-500 hover:text-rose-400 transition-colors"
                  title="Remove from Wishlist"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between text-left">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-cyan-400/80 tracking-widest uppercase">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-semibold text-white line-clamp-1 hover:text-cyan-400 transition-colors">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed h-8">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-900/60">
                  <div className="flex flex-col text-left">
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-[10px] text-slate-500 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="text-base font-bold text-white font-display flex items-center gap-1.5">
                      <span>₹{product.price.toLocaleString('en-IN')}</span>
                      {product.discountPercent && (
                        <span className="text-[9px] bg-rose-500/10 border border-rose-500/20 text-rose-450 font-bold px-1 py-0.5">
                          {product.discountPercent}% OFF
                        </span>
                      )}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="h-8 px-2.5 rounded-none bg-slate-900 border border-slate-800 text-[10px] font-semibold text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 flex items-center gap-1 transition-all duration-300"
                    >
                      <ShoppingBag size={11} /> + CART
                    </button>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
