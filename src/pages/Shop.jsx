import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid, List, Star, Heart, ShoppingCart, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { products, categories } = useApp();
  
  // State from URL or local defaults
  const searchUrlQuery = searchParams.get('search') || '';
  const categoryUrlQuery = searchParams.get('category') || 'all';

  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchUrlQuery);
  const [selectedCategory, setSelectedCategory] = useState(categoryUrlQuery);
  const [priceRange, setPriceRange] = useState(80000); // Max range limit
  const [sortOption, setSortOption] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating'
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Calculate dynamic maximum price limit from products catalog
  const maxPriceLimit = useMemo(() => {
    if (!products || products.length === 0) return 80000;
    return Math.max(...products.map(p => p.price), 80000);
  }, [products]);

  // Sync priceRange with max product price when products load
  useEffect(() => {
    if (products.length > 0) {
      setPriceRange(maxPriceLimit);
    }
  }, [products, maxPriceLimit]);

  // Sync state if URL changes
  useEffect(() => {
    setSearchQuery(searchUrlQuery);
  }, [searchUrlQuery]);

  useEffect(() => {
    setSelectedCategory(categoryUrlQuery);
  }, [categoryUrlQuery]);



  // Handle Search Input Change & Update URL
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    updateParams('search', query);
  };

  // Helper to update search params
  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'all') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    updateParams('category', catId);
  };

  // Filtered and Sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              product.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || 
                                (selectedCategory === 'offers' ? product.featured === true : product.category === selectedCategory);
        const matchesPrice = product.price <= priceRange;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortOption === 'price-low') return a.price - b.price;
        if (sortOption === 'price-high') return b.price - a.price;
        if (sortOption === 'rating') return b.rating.rate - a.rating.rate;
        // default featured/id
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, priceRange, sortOption]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange(maxPriceLimit);
    setSortOption('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title */}
      <div className="text-left mb-8 border-b border-[#d5d9d9] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f1111] font-display uppercase">
          Store Catalog
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Browse our curated professional electronics and workspace products.
        </p>
      </div>

      {/* Grid Layout: Sidebar + main Products list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8 bg-[#232f3e] border border-[#131921] dark-accent-text text-white p-6 rounded-none sticky top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-indigo-400" /> Filters
            </h2>
            <button
              onClick={clearAllFilters}
              className="text-[10px] font-bold text-slate-300 hover:text-indigo-300 transition-colors uppercase tracking-wider"
            >
              Clear All
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Search</h3>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Find item..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="bg-[#1a222d] border border-slate-700 text-white text-xs rounded-none py-2 pl-3 pr-8 w-full focus:outline-none focus:border-indigo-400"
              />
              <Search size={12} className="absolute right-3 text-slate-400" />
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Categories</h3>
            <ul className="space-y-1.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`w-full text-left text-xs py-1.5 px-3 rounded-none transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-indigo-500/20 text-indigo-300 font-bold border-l-2 border-indigo-400 pl-2'
                        : 'text-slate-300 hover:text-indigo-300 hover:bg-[#1a222d]'
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <h3 className="font-bold text-slate-300 uppercase tracking-wider">Max Price</h3>
              <span className="font-bold text-indigo-300 font-display">₹{priceRange.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="1000"
              max={maxPriceLimit}
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-1 bg-[#1a222d] rounded-none appearance-none cursor-pointer accent-indigo-400 focus:outline-none"
            />
            <div className="flex justify-between text-[9px] text-slate-400 font-bold">
              <span>₹1,000</span>
              <span>₹{maxPriceLimit.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </aside>

        {/* ================= MAIN PRODUCT GRID & CONTROLS ================= */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Controls Bar: Sort & mobile Filters Trigger */}
          <div className="flex items-center justify-between gap-4 red border border-[#e7e7e7] rounded-none p-4">
            
            {/* Left side: Results Count */}
            <p className="text-xs text-slate-400">
              Showing <span className="text-white font-bold">{filteredProducts.length}</span> results
            </p>

            {/* Right side: Sorting & Mobile Trigger */}
            <div className="flex items-center gap-3">
              
              {/* Sort Selector */}
              <div className="relative flex items-center">
                <span className="text-xs text-slate-500 hidden sm:inline mr-2">Sort:</span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-none py-1.5 px-3 focus:outline-none focus:border-cyan-500/50 cursor-pointer"
                >
                  <option value="featured">Featured Drops</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>

              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-none text-xs text-slate-300 hover:text-white"
              >
                <SlidersHorizontal size={12} /> Filters
              </button>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/10 border border-slate-900 rounded-none">
              <p className="text-slate-400 font-medium">No system matches found</p>
              <p className="text-slate-600 text-xs mt-1">
                Try widening your price range parameters or adjusting search query.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-6 px-5 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-none hover:bg-cyan-300 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isWish = isInWishlist(product.id);
                return (
                  <div
                    key={product.id}
                    className="group relative flex flex-col bg-[#d6ebf0] border border-[#aed6df] rounded-none p-4 transition-all duration-300 hover:shadow-md overflow-hidden"
                  >
                    {/* Image Container */}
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
                      <div className="space-y-1 text-left">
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
          )}
        </main>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Background overlay */}
            <div
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
              onClick={() => setIsMobileFiltersOpen(false)}
            ></div>

            {/* Filter Panel */}
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-xs transform transition duration-300">
                <div className="flex h-full flex-col bg-slate-950 border-l border-slate-900 shadow-2xl p-6 space-y-6">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-900">
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <SlidersHorizontal size={14} className="text-indigo-400" /> Filters
                    </h2>
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      className="text-slate-400 hover:text-white p-1"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Search */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Search</h3>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="bg-slate-900 border border-slate-850 text-slate-200 text-xs rounded-none py-2 pl-3 pr-8 w-full focus:outline-none"
                      />
                      <Search size={12} className="absolute right-3 text-slate-500" />
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Categories</h3>
                    <ul className="space-y-1">
                      {categories.map((cat) => (
                        <li key={cat.id}>
                          <button
                            onClick={() => {
                              handleCategorySelect(cat.id);
                              setIsMobileFiltersOpen(false);
                            }}
                            className={`w-full text-left text-xs py-2 px-3 rounded-none transition-colors ${
                              selectedCategory === cat.id
                                ? 'bg-indigo-500/10 text-indigo-400 font-semibold'
                                : 'text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/5'
                            }`}
                          >
                            {cat.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <h3 className="font-bold text-slate-400 uppercase tracking-wider">Max Price</h3>
                      <span className="font-bold text-indigo-400">₹{priceRange.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="80000"
                      step="1000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-indigo-400 cursor-pointer"
                    />
                  </div>

                  {/* Clear & Apply buttons */}
                  <div className="pt-6 border-t border-slate-900 grid grid-cols-2 gap-3 mt-auto">
                    <button
                      onClick={() => {
                        clearAllFilters();
                        setIsMobileFiltersOpen(false);
                      }}
                      className="py-2.5 bg-slate-900 border border-slate-800 rounded-none text-xs text-slate-400 hover:text-white"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      className="py-2.5 bg-indigo-400 dark-accent-text text-white rounded-none text-xs font-bold"
                    >
                      Apply
                    </button>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
