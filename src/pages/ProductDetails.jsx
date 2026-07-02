import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { products } = useApp();

  // Find the product
  const product = products.find((p) => p.id === id);

  // States
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('features'); // 'features', 'specs'
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);
  const [activeImage, setActiveImage] = useState('');

  // Reset states when product ID changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors && product.colors.length > 0 ? product.colors[0] : null);
      setSelectedSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : null);
      setQuantity(1);
      setActiveImage(product.image);
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Item Not Synced</h2>
        <p className="text-slate-500 text-sm mb-6">The requested product ID does not exist in the active core database.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold dark-accent-text text-white bg-indigo-400 rounded-none hover:bg-indigo-500 transition-colors"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 2000);
  };

  // Get related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const isWish = isInWishlist(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Back Link */}
      <div className="text-left">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400 transition-colors uppercase tracking-wider font-semibold"
        >
          <ArrowLeft size={14} /> Back
        </button>
      </div>

      {/* Main product Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-none overflow-hidden bg-slate-900/40 border border-slate-900 p-4">
            <img
              src={activeImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-none"
            />
          </div>
          
          {/* Dynamic thumbnail list */}
          <div className="grid grid-cols-5 gap-4">
            {(product.images && product.images.length > 0 ? product.images : [product.image]).map((imgUrl, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-square rounded-none overflow-hidden bg-slate-900/60 border cursor-pointer hover:border-slate-700 transition-all p-1 ${
                  (activeImage || product.image) === imgUrl ? 'border-indigo-400' : 'border-slate-900'
                }`}
              >
                <img
                  src={imgUrl}
                  alt=""
                  className="w-full h-full object-cover rounded-none opacity-85 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Product Details & Options */}
        <div className="lg:col-span-6 space-y-6 text-left">
          
          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase">
              {product.category}
            </span>
            
            <div className="flex items-center gap-1 bg-slate-900/60 px-2.5 py-1 rounded-none border border-slate-800">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-slate-300">{product.rating.rate}</span>
              <span className="text-slate-600 text-[10px]">({product.rating.count} reviews)</span>
            </div>
          </div>

          {/* Title & Price */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 flex-wrap">
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-base text-slate-500 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-2xl font-bold text-white font-display">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.discountPercent && (
                <span className="text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold px-2 py-0.5 tracking-wider">
                  {product.discountPercent}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {product.description}
          </p>

          <hr className="border-slate-900" />

          {/* Colors Selection */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Select Color: <span className="text-white ml-1">{selectedColor?.name}</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color.hex }}
                    className={`h-8 w-8 rounded-none border-2 transition-all flex items-center justify-center ${
                      selectedColor?.name === color.name
                        ? 'border-indigo-400 scale-110 shadow-lg shadow-indigo-500/20'
                        : 'border-transparent hover:border-slate-700'
                    }`}
                    title={color.name}
                  >
                    {selectedColor?.name === color.name && (
                      <Check
                        size={12}
                        className={color.hex === '#f8fafc' ? 'text-slate-950' : 'text-white'}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Select Size: <span className="text-white ml-1">{selectedSize}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-9 px-4 rounded-none border text-xs font-semibold tracking-wide transition-all ${
                      selectedSize === size
                        ? 'border-indigo-400 bg-indigo-400/5 text-indigo-400 shadow-md'
                        : 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch pt-2">
            
            {/* Quantity Selector */}
            <div className="flex items-center justify-between border border-slate-800 bg-slate-900/20 rounded-none px-4 py-3 sm:w-32">
              <button
                disabled={quantity <= 1}
                onClick={() => setQuantity(quantity - 1)}
                className="text-slate-400 hover:text-white disabled:text-slate-700 transition-colors"
              >
                -
              </button>
              <span className="text-xs font-bold text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold tracking-widest rounded-none transition-all duration-300 shadow-lg ${
                isAddedFeedback
                  ? 'bg-emerald-500 dark-accent-text text-white shadow-emerald-500/20'
                  : 'bg-indigo-400 dark-accent-text text-white hover:bg-indigo-500 shadow-indigo-500/10 hover:shadow-indigo-500/20'
              }`}
            >
              {isAddedFeedback ? (
                <>
                  <Check size={16} /> ADDED TO CART
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> ADD TO CART
                </>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product)}
              className="px-4 border border-slate-800 rounded-none hover:border-slate-700 text-slate-400 hover:text-rose-500 transition-colors flex items-center justify-center"
            >
              <Heart size={20} className={isWish ? 'fill-rose-500 text-rose-500' : ''} />
            </button>
          </div>

          <hr className="border-slate-900" />

          {/* Details Accordion / Tabs */}
          <div className="space-y-4">
            <div className="flex border-b border-slate-900">
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 mr-6 transition-all ${
                  activeTab === 'features'
                    ? 'border-indigo-400 text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                  activeTab === 'specs'
                    ? 'border-indigo-400 text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                Specifications
              </button>
            </div>

            {activeTab === 'features' ? (
              <ul className="space-y-2 pt-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-slate-300 items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0"></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid grid-cols-2 gap-4 pt-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="space-y-0.5">
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">{key}</p>
                    <p className="text-xs text-slate-200">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8 pt-8 border-t border-slate-900">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-display text-left">
            Related Modules
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const isWishItem = isInWishlist(p.id);
              return (
                <div
                  key={p.id}
                  className="group relative flex flex-col bg-[#d6ebf0] border border-[#aed6df] hover:border-[#aed6df] rounded-none p-4 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-square rounded-none overflow-hidden bg-white border border-[#aed6df] mb-3 flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Wishlist */}
                    <button
                      onClick={() => toggleWishlist(p)}
                      className="absolute top-2.5 right-2.5 h-6 w-6 rounded-none bg-slate-950/80 backdrop-blur-md border border-slate-900 flex items-center justify-center text-slate-400 hover:text-rose-500"
                    >
                      <Heart size={12} className={isWishItem ? 'fill-rose-500 text-rose-500' : ''} />
                    </button>
                  </div>

                  <h3 className="text-xs font-semibold text-white line-clamp-1 hover:text-indigo-400 text-left">
                    <Link to={`/product/${p.id}`}>{p.name}</Link>
                  </h3>
                  
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-xs font-bold text-slate-300 font-display">
                      ₹{p.price.toLocaleString('en-IN')}
                    </span>
                    <Link
                      to={`/product/${p.id}`}
                      className="text-[10px] text-indigo-400 hover:underline font-bold"
                    >
                      Configure
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
}
