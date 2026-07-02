import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, CreditCard, ShoppingBag, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { addOrder } = useApp();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'cod'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Calculations
  const shippingCost = cartTotal >= 1499 || cartTotal === 0 ? 0 : 150.00;
  const taxCost = cartTotal * 0.08;
  const grandTotal = cartTotal + shippingCost + taxCost;

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Cart Cache Cleared</h2>
        <p className="text-slate-500 text-sm mb-6">No pending orders found. Please add products to check out.</p>
        <Link
          to="/shop"
          className="px-5 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate payment encryption pipeline
    setTimeout(() => {
      const randomOrder = 'VLX-' + Math.floor(100000 + Math.random() * 900000) + '-SYS';
      
      const newOrder = {
        orderNumber: randomOrder,
        customerName: formData.fullName,
        email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
        paymentMethod: paymentMethod === 'card' ? 'Credit Card' : 'Cash on Delivery',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          color: item.selectedColor?.name || null,
          size: item.selectedSize || null,
          image: item.image
        })),
        total: grandTotal
      };

      addOrder(newOrder);

      setIsSubmitting(false);
      setIsSuccess(true);
      setOrderNumber(randomOrder);
      clearCart();
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      
      {/* SUCCESS OVERLAY PANEL */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md px-4">
          <div className="glass-panel max-w-md w-full p-8 rounded-none border border-cyan-500/20 text-center space-y-6 shadow-2xl relative overflow-hidden">
            
            {/* Background design glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl"></div>

            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle size={36} />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white font-display">TRANSACTION ENCRYPTED</h2>
              <p className="text-xs text-slate-400">
                Your order has been authorized and dispatched to the nearest modular logistics grid.
              </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-900 rounded-none p-4 space-y-2 text-left">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-semibold uppercase">Order Hash:</span>
                <span className="text-cyan-400 font-mono font-bold">{orderNumber}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-semibold uppercase">Dispatched To:</span>
                <span className="text-slate-200 font-medium">{formData.email}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-semibold uppercase">Grand Total:</span>
                <span className="text-slate-200 font-medium">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('/')}
                className="w-full py-3 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-none text-xs font-bold tracking-wider transition-colors shadow-lg shadow-cyan-500/20"
              >
                RETURN TO SYSTEM HOME
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="text-left mb-8 border-b border-slate-900 pb-6 flex items-center gap-4 justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-display uppercase">
            Order Secure Checkout
          </h1>
          <p className="text-xs text-slate-500">
            Provide details to encrypt and route your package dispatch.
          </p>
        </div>
        <Link
          to="/cart"
          className="text-xs font-bold text-slate-400 hover:text-cyan-400 flex items-center gap-1"
        >
          <ArrowLeft size={14} /> Back to Cart
        </Link>
      </div>

      {/* Grid: Forms + Summary */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Input fields form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Shipping Form Box */}
          <div className="glass-panel p-6 rounded-none border border-slate-900 text-left space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-900">
              1. Delivery Information
            </h2>
            
            <div className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-500 uppercase font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@domain.com"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-500 uppercase font-bold">Receiver Name</label>
                <input
                  type="text"
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Alex Mercer"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-500 uppercase font-bold">Shipping Address</label>
                <input
                  type="text"
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="District 9, Cyber Highway 42"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              {/* Grid: City + ZIP */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 uppercase font-bold">City</label>
                  <input
                    type="text"
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Neo-Tokyo"
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 uppercase font-bold">ZIP / Postal Code</label>
                  <input
                    type="text"
                    required
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="902-X4"
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form Box */}
          <div className="glass-panel p-6 rounded-none border border-slate-900 text-left space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-900">
              2. Secure Payment Gateway
            </h2>

            {/* Selector Toggles */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-4 rounded-none border text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-cyan-400 bg-cyan-400/5 text-cyan-400'
                    : 'border-slate-850 text-slate-400 hover:text-white hover:bg-slate-900/20'
                }`}
              >
                <CreditCard size={14} /> Credit Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`py-3 px-4 rounded-none border text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-cyan-400 bg-cyan-400/5 text-cyan-400'
                    : 'border-slate-850 text-slate-400 hover:text-white hover:bg-slate-900/20'
                }`}
              >
                <ShoppingBag size={14} /> Cash On Delivery
              </button>
            </div>

            {paymentMethod === 'card' ? (
              <div className="space-y-4 pt-2">
                {/* Card Number */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 uppercase font-bold">Card Number</label>
                  <input
                    type="text"
                    required
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-bold">Expiration Date</label>
                    <input
                      type="text"
                      required
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-bold">CVV Security Code</label>
                    <input
                      type="password"
                      required
                      name="cvv"
                      maxLength="3"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="•••"
                      className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-none py-3 px-4 focus:outline-none focus:border-cyan-500/50"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-none bg-slate-900/30 border border-slate-900 text-xs text-slate-400 leading-relaxed text-left">
                📦 Pay cash when the logistics operative deposits the physical module directly at your physical shipping coordinates. Extra handling protocols apply.
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary Review */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-none border border-slate-900 text-left space-y-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-900">
              Order Dispatch Queue
            </h2>

            {/* Items scroll area */}
            <div className="max-h-60 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor?.name}-${item.selectedSize}`}
                  className="flex gap-3 p-2 bg-slate-950/45 border border-slate-900/60 rounded-none"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 object-cover rounded-none bg-slate-900 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white line-clamp-1">{item.name}</h4>
                    <p className="text-[9px] text-slate-500 capitalize mt-0.5">
                      Qty: {item.quantity} {item.selectedColor && `• ${item.selectedColor.name}`} {item.selectedSize && `• Size: ${item.selectedSize}`}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-300">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals calculations */}
            <div className="space-y-2.5 text-xs text-slate-400 pt-2 border-t border-slate-900">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                {shippingCost === 0 ? (
                  <span className="text-emerald-400 font-bold uppercase text-[10px]">FREE</span>
                ) : (
                  <span>₹{shippingCost.toLocaleString('en-IN')}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span>Tax Allocation</span>
                <span>₹{taxCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-slate-900 text-sm font-bold text-white">
                <span>Total Charge</span>
                <span className="text-cyan-400 font-display">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Place Order Trigger */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-none text-xs font-bold tracking-widest transition-all shadow-lg shadow-cyan-500/15 disabled:bg-slate-900 disabled:text-slate-600 disabled:shadow-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> ENCRYPTING TRANSACTION...
                </>
              ) : (
                <>
                  <ShieldCheck size={16} /> DEPLOY SECURE ORDER
                </>
              )}
            </button>
          </div>
        </aside>

      </form>
    </div>
  );
}
