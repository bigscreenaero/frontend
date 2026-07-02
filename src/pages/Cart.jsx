import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft, Plus, Minus, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Shipping logic
  const shippingThreshold = 1499;
  const shippingCost = cartTotal >= shippingThreshold || cartTotal === 0 ? 0 : 150.00;
  const taxRate = 0.08; // 8%
  const taxCost = cartTotal * taxRate;
  
  // Promo code logic
  const discountRate = promoApplied ? 0.15 : 0; // 15% discount
  const discountCost = cartTotal * discountRate;
  
  const grandTotal = cartTotal - discountCost + shippingCost + taxCost;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'VELOCE15') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon sequence code.');
      setPromoApplied(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title */}
      <div className="text-left mb-8 border-b border-slate-900 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-display uppercase">
          Terminal Cart
        </h1>
        <p className="text-xs text-slate-500">
          Review your configured hardware modules and apparel modules before order encryption.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/10 border border-slate-900 rounded-none max-w-xl mx-auto">
          <div className="h-16 w-16 rounded-none bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-4">
            <ShoppingBag size={28} />
          </div>
          <h2 className="text-lg font-bold text-white">Your cart is empty</h2>
          <p className="text-slate-500 text-xs mt-1 px-6">
            There are no hardware modules loaded in this cache. Explore our catalog to add gear.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-wider text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
          >
            Explore catalog <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* List Header */}
            <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-[10px] uppercase font-bold tracking-wider text-slate-500 border-b border-slate-900">
              <div className="col-span-6 text-left">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor?.name || 'none'}-${item.selectedSize || 'none'}`}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-slate-900/20 border border-slate-900 hover:border-slate-850 rounded-none transition-all"
                >
                  
                  {/* Image & details */}
                  <div className="col-span-1 sm:col-span-6 flex gap-4 text-left">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 object-cover rounded-none bg-slate-950 border border-slate-800 flex-shrink-0"
                    />
                    <div className="space-y-1.5 py-1">
                      <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 font-medium">
                        {item.selectedColor && (
                          <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-none capitalize">
                            <span
                              className="h-1.5 w-1.5 rounded-none"
                              style={{ backgroundColor: item.selectedColor.hex }}
                            ></span>
                            {item.selectedColor.name}
                          </span>
                        )}
                        {item.selectedSize && (
                          <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-none">
                            Size: {item.selectedSize}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-center flex flex-col justify-center">
                    <div>
                      <span className="sm:hidden text-[10px] text-slate-500 font-bold uppercase mr-2">Price:</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="text-[10px] text-slate-500 line-through block sm:inline mr-1">
                          ₹{item.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-sm font-medium text-slate-200">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Qty Controls */}
                  <div className="col-span-1 sm:col-span-2 flex justify-start sm:justify-center">
                    <div className="flex items-center gap-2.5 border border-slate-800 bg-slate-950/80 rounded-none px-2.5 py-1">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.selectedColor?.name, item.selectedSize, item.quantity - 1)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-semibold text-slate-200 w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.selectedColor?.name, item.selectedSize, item.quantity + 1)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Total and Delete */}
                  <div className="col-span-1 sm:col-span-2 flex sm:flex-col justify-between items-center sm:items-end gap-2 text-right">
                    <div className="sm:hidden">
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedColor?.name, item.selectedSize)}
                        className="text-rose-500 flex items-center gap-1 text-[10px] uppercase font-bold"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                    <span className="text-sm font-bold text-cyan-400">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedColor?.name, item.selectedSize)}
                      className="hidden sm:inline-block text-slate-600 hover:text-rose-500 transition-colors p-1"
                      title="Remove Item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Clear Cart button */}
            <div className="flex justify-between items-center pt-4">
              <button
                onClick={() => navigate('/shop')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase"
              >
                <ArrowLeft size={14} /> Continue Shopping
              </button>
              <button
                onClick={clearCart}
                className="text-xs font-bold text-slate-500 hover:text-rose-500 transition-colors uppercase tracking-wider"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Cart summary Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Promo Code Box */}
            <div className="glass-panel p-6 rounded-none border border-slate-900 text-left space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Tag size={12} /> Promo Code
              </h3>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Code (e.g. VELOCE15)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={promoApplied}
                  className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-2 px-3 flex-1 focus:outline-none focus:border-cyan-500/50 uppercase placeholder:text-slate-600 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={promoApplied}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 rounded-none hover:text-white hover:border-slate-700 disabled:opacity-50"
                >
                  Apply
                </button>
              </form>
              {promoApplied && (
                <p className="text-[10px] text-emerald-400 font-bold">15% Discount code active (VELOCE15)</p>
              )}
              {promoError && (
                <p className="text-[10px] text-rose-500 font-bold">{promoError}</p>
              )}
            </div>

            {/* Calculations Box */}
            <div className="glass-panel p-6 rounded-none border border-slate-900 text-left space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-900">
                Order Summary
              </h3>

              <div className="space-y-2.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="text-slate-200 font-medium">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Discount (15%)</span>
                    <span>-₹{discountCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-400 font-bold uppercase">FREE</span>
                  ) : (
                    <span className="text-slate-200 font-medium">₹{shippingCost.toLocaleString('en-IN')}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="text-slate-200 font-medium">₹{taxCost.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {shippingCost > 0 && (
                <div className="bg-slate-900/40 border border-slate-900 rounded-none p-3 text-[10px] text-slate-500 leading-relaxed">
                  💡 Add <span className="text-white font-bold">₹{(shippingThreshold - cartTotal).toLocaleString('en-IN')}</span> more to your order to unlock free express shipping!
                </div>
              )}

              <div className="pt-4 border-t border-slate-900 flex justify-between items-end">
                <span className="text-xs font-bold text-slate-400 uppercase">Total Cost</span>
                <span className="text-xl font-bold text-cyan-400 font-display">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-1.5 px-6 py-4 text-xs font-bold tracking-widest text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20 uppercase"
              >
                PROCEED TO CHECKOUT <ArrowRight size={14} />
              </button>
            </div>
          </aside>
        </div>
      )}

    </div>
  );
}
