import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, Trash2, Plus, Minus, ArrowRight, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart, removeFromCart, updateCartQuantity, cartCount, cartTotal } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Shop', path: '/shop' },
    { name: 'Offer', path: '/offer' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#131921] border-b border-[#232f3e] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold tracking-wider text-white font-display flex items-center gap-1">
                <span>Big Screen Concepts</span>
                {/* <span className="text-indigo-400 font-extrabold text-sm"></span> */}
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors duration-200 hover:text-white ${
                      isActive ? 'text-white font-bold border-b-2 border-indigo-400 pb-1' : 'text-gray-300'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Search, Wishlist, Cart & Mobile Menu Controls */}
            <div className="flex items-center gap-4">
              
              {/* Search Bar - Desktop */}
              <form onSubmit={handleSearchSubmit} className="hidden sm:flex relative items-center h-10 w-60 md:w-72">
                <input
                  type="text"
                  placeholder="Search Veloce..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white border-0 text-[#0f1111] text-xs rounded-none h-full py-1.5 pl-4 pr-12 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-gray-400"
                />
                <button type="submit" className="absolute right-0 top-0 bottom-0 bg-indigo-400 hover:bg-indigo-500 text-white rounded-none px-3.5 transition-colors flex items-center justify-center cursor-pointer">
                  <Search size={16} />
                </button>
              </form>

              {/* Wishlist Link */}
              <Link
                to="/wishlist"
                className="text-gray-300 hover:text-white transition-colors duration-200 p-1.5 rounded-none hover:bg-white/10"
              >
                <Heart size={20} />
              </Link>

              {/* Customer Login Button */}
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors duration-200 p-1.5 px-3 rounded-none hover:bg-white/10 text-xs font-semibold"
              >
                <User size={18} />
                <span className="hidden sm:inline">Login</span>
              </Link>

              {/* Cart Toggle Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-gray-300 hover:text-white transition-colors duration-200 p-1.5 rounded-none hover:bg-white/10"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-none bg-indigo-400 text-[10px] font-bold text-white shadow-md animate-scale">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-gray-300 hover:text-white p-1.5 rounded-none hover:bg-white/10"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#131921] border-b border-[#232f3e] px-4 pt-2 pb-4 space-y-3 shadow-2xl">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 text-sm font-medium tracking-wide ${
                    isActive ? 'text-cyan-400 font-bold' : 'text-gray-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Customer Login for Mobile */}
            <NavLink
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 py-2 text-sm font-medium tracking-wide ${
                  isActive ? 'text-cyan-400 font-bold' : 'text-gray-300'
                }`
              }
            >
              <User size={16} className="text-gray-300" /> Customer Login
            </NavLink>
            
            {/* Search Input for Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center mt-2">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border-0 text-[#0f1111] text-sm rounded-none py-2 pl-4 pr-10 w-full focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder:text-gray-400"
              />
              <button type="submit" className="absolute right-3 text-[#0f1111]">
                <Search size={16} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Cart Slider Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Overlay background */}
            <div
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
              onClick={() => setIsCartOpen(false)}
            ></div>

            {/* Cart Panel */}
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out">
                <div className="flex h-full flex-col bg-slate-950 border-l border-cyan-500/10 shadow-2xl">
                  
                  {/* Cart Header */}
                  <div className="flex items-center justify-between px-6 py-5 border-b border-cyan-500/10">
                    <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
                      <ShoppingBag className="text-cyan-400" size={20} />
                      Your Cart ({cartCount})
                    </h2>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-slate-400 hover:text-white transition-colors p-1"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Cart Items List */}
                  <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <div className="h-16 w-16 rounded-none bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-500 mb-4">
                          <ShoppingBag size={28} />
                        </div>
                        <p className="text-slate-400 font-medium">Your cart is empty</p>
                        <p className="text-slate-600 text-xs mt-1 max-w-[240px]">
                          Fill it with some high-tech gears to enhance your digital setup.
                        </p>
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate('/shop');
                          }}
                          className="mt-6 px-5 py-2 text-xs font-semibold tracking-wider text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
                        >
                          Explore Shop
                        </button>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={`${item.id}-${item.selectedColor?.name || 'none'}-${item.selectedSize || 'none'}`}
                          className="flex gap-4 p-3 rounded-none bg-slate-900/40 border border-slate-900 hover:border-slate-800 transition-all duration-300"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 object-cover rounded-none bg-slate-950 border border-slate-800 flex-shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors line-clamp-1">
                                  <Link
                                    to={`/product/${item.id}`}
                                    onClick={() => setIsCartOpen(false)}
                                  >
                                    {item.name}
                                  </Link>
                                </h3>
                                <button
                                  onClick={() => removeFromCart(item.id, item.selectedColor?.name, item.selectedSize)}
                                  className="text-slate-500 hover:text-rose-500 transition-colors p-1"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <p className="text-[10px] text-slate-500 mt-0.5 capitalize">
                                {item.selectedColor && (
                                  <span className="inline-flex items-center gap-1 mr-2">
                                    <span
                                      className="h-2 w-2 rounded-none"
                                      style={{ backgroundColor: item.selectedColor.hex }}
                                    ></span>
                                    {item.selectedColor.name}
                                  </span>
                                )}
                                {item.selectedSize && `Size: ${item.selectedSize}`}
                              </p>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity Controls */}
                              <div className="flex items-center gap-2 border border-slate-800 bg-slate-950/80 rounded-none px-2 py-0.5">
                                <button
                                  onClick={() => updateCartQuantity(item.id, item.selectedColor?.name, item.selectedSize, item.quantity - 1)}
                                  className="text-slate-400 hover:text-white transition-colors"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-xs font-semibold text-slate-200 w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateCartQuantity(item.id, item.selectedColor?.name, item.selectedSize, item.quantity + 1)}
                                  className="text-slate-400 hover:text-white transition-colors"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              
                              {/* Item Total Price */}
                              <span className="text-sm font-bold text-cyan-400">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Cart Footer */}
                  {cart.length > 0 && (
                    <div className="border-t border-cyan-500/10 bg-slate-900/20 px-6 py-6 space-y-4">
                      <div className="flex justify-between text-base font-medium text-slate-300">
                        <span>Subtotal</span>
                        <span className="text-white font-bold text-lg">₹{cartTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <p className="text-slate-500 text-[10px]">
                        Shipping, taxes, and discounts calculated at checkout.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate('/cart');
                          }}
                          className="flex items-center justify-center px-4 py-3 border border-slate-800 text-xs font-semibold text-slate-300 rounded-none hover:text-white hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900/60 transition-colors"
                        >
                          View Full Cart
                        </button>
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate('/checkout');
                          }}
                          className="flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold tracking-wider text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
                        >
                          Checkout <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
