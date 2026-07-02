import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  SlidersHorizontal, 
  ShoppingBag, 
  Tag, 
  Mail, 
  ClipboardList, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  TrendingUp, 
  Eye, 
  ShieldCheck, 
  Clock, 
  CheckSquare, 
  XSquare,
  ChevronDown
} from 'lucide-react';

export default function Admin() {
  const { 
    products, 
    categories, 
    slides, 
    offerSettings, 
    inquiries, 
    orders, 
    addProduct, 
    deleteProduct, 
    addSlide, 
    deleteSlide, 
    updateOffer, 
    deleteInquiry, 
    toggleInquiryStatus, 
    markAllInquiriesAsRead,
    updateOrderStatus, 
    deleteOrder 
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');

  // Automatically mark all inquiries as read when entering the inquiries tab
  useEffect(() => {
    if (activeTab === 'inquiries') {
      markAllInquiriesAsRead();
    }
  }, [activeTab]);

  // --- Slide Manager States ---
  const [slideForm, setSlideForm] = useState({
    badge: '',
    title: '',
    titleGlow: '',
    description: '',
    price: '',
    image: '',
    tag: '',
    link: ''
  });
  const [slideError, setSlideError] = useState('');
  const [slideSuccess, setSlideSuccess] = useState(false);

  // --- Product Manager States ---
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    price: '',
    images: ['', '', '', '', ''],
    description: '',
    features: '',
    specs: 'Warranty: 1 Year Limited\nPackaging: Retail Box',
    colors: 'Stealth Black:#0f172a,Core Silver:#94a3b8',
    sizes: '',
    featured: false
  });
  const [prodSearch, setProdSearch] = useState('');
  const [prodCategory, setProdCategory] = useState('all');
  const [prodError, setProdError] = useState('');
  const [prodSuccess, setProdSuccess] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const catDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (catDropdownRef.current && !catDropdownRef.current.contains(event.target)) {
        setIsCatDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // --- Offer Manager States ---
  const [offerForm, setOfferForm] = useState({
    isOfferActive: offerSettings.isOfferActive,
    code: offerSettings.code,
    discount: offerSettings.discount,
    hours: offerSettings.hours,
    minutes: offerSettings.minutes,
    seconds: offerSettings.seconds,
    title: offerSettings.title || '',
    description: offerSettings.description || '',
    buttonText: offerSettings.buttonText || '',
    image: offerSettings.image || ''
  });
  const [offerSuccess, setOfferSuccess] = useState(false);

  // Sync state if offerSettings loads or changes
  useEffect(() => {
    setOfferForm({
      isOfferActive: offerSettings.isOfferActive,
      code: offerSettings.code,
      discount: offerSettings.discount,
      hours: offerSettings.hours,
      minutes: offerSettings.minutes,
      seconds: offerSettings.seconds,
      title: offerSettings.title || '',
      description: offerSettings.description || '',
      buttonText: offerSettings.buttonText || '',
      image: offerSettings.image || ''
    });
  }, [offerSettings]);

  const compressImage = (file, maxWidth, maxHeight, quality, callback) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        callback(compressedDataUrl);
      };
    };
  };

  const handleOfferImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      compressImage(file, 1600, 900, 0.7, (compressedBase64) => {
        setOfferForm((prev) => ({ ...prev, image: compressedBase64 }));
      });
    }
  };

  // --- Campaign Product States & Handlers ---
  const [campProdForm, setCampProdForm] = useState({
    name: '',
    originalPrice: '',
    discountPercent: '',
    images: ['', '', '', '', ''],
    description: '',
    features: '',
    specs: 'Warranty: 1 Year Limited\nPackaging: Retail Box',
    colors: 'Stealth Black:#0f172a,Core Silver:#94a3b8',
    sizes: ''
  });
  const [campProdError, setCampProdError] = useState('');
  const [campProdSuccess, setCampProdSuccess] = useState(false);

  const handleCampProdImageFileChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      compressImage(file, 800, 800, 0.75, (compressedBase64) => {
        setCampProdForm((prev) => {
          const newImages = [...prev.images];
          newImages[index] = compressedBase64;
          return { ...prev, images: newImages };
        });
      });
    }
  };

  const handleCampProdSubmit = (e) => {
    e.preventDefault();
    const activeImages = campProdForm.images.filter((img) => img.trim() !== '');
    if (!campProdForm.name || !campProdForm.originalPrice || activeImages.length === 0) {
      setCampProdError('Name, Original Price, and at least one image are required.');
      return;
    }

    const featuresArr = campProdForm.features
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const specsObj = {};
    campProdForm.specs.split('\n').forEach(line => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        specsObj[parts[0].trim()] = parts.slice(1).join(':').trim();
      }
    });

    const colorsArr = campProdForm.colors
      .split(',')
      .map(c => {
        const parts = c.split(':');
        if (parts.length === 2) {
          return { name: parts[0].trim(), hex: parts[1].trim() };
        }
        return null;
      })
      .filter(c => c !== null);

    const sizesArr = campProdForm.sizes
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const origPrice = parseFloat(campProdForm.originalPrice) || 0;
    const discPercent = parseFloat(campProdForm.discountPercent) || 0;
    const finalPrice = Math.round(origPrice * (1 - discPercent / 100));

    const newProduct = {
      name: campProdForm.name,
      category: 'offers',
      price: finalPrice,
      originalPrice: origPrice,
      discountPercent: discPercent > 0 ? discPercent : null,
      images: activeImages,
      image: activeImages[0] || '',
      description: campProdForm.description || 'Campaign Offer Product',
      features: featuresArr.length > 0 ? featuresArr : ['Exclusive Offer Deal'],
      specs: Object.keys(specsObj).length > 0 ? specsObj : { 'Promo': 'Active Campaign Item' },
      colors: colorsArr,
      sizes: sizesArr,
      featured: true
    };

    addProduct(newProduct);
    setCampProdSuccess(true);
    setCampProdError('');
    setCampProdForm({
      name: '',
      originalPrice: '',
      discountPercent: '',
      images: ['', '', '', '', ''],
      description: '',
      features: '',
      specs: 'Warranty: 1 Year Limited\nPackaging: Retail Box',
      colors: 'Stealth Black:#0f172a,Core Silver:#94a3b8',
      sizes: ''
    });
    setTimeout(() => setCampProdSuccess(false), 3000);
  };

  // --- Helpers & Handlers ---

  const handleSlideImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      compressImage(file, 1600, 900, 0.75, (compressedBase64) => {
        setSlideForm((prev) => ({ ...prev, image: compressedBase64 }));
      });
    }
  };

  const handleProductImageFileChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      compressImage(file, 800, 800, 0.75, (compressedBase64) => {
        setProductForm((prev) => {
          const newImages = [...prev.images];
          newImages[index] = compressedBase64;
          return { ...prev, images: newImages };
        });
      });
    }
  };
  
  // Slide Upload Submit
  const handleSlideSubmit = (e) => {
    e.preventDefault();
    if (!slideForm.image) {
      setSlideError('Image URL or file upload is required.');
      return;
    }
    
    const newSlide = {
      badge: '',
      title: '',
      titleGlow: '',
      description: '',
      price: '',
      image: slideForm.image,
      tag: '',
      link: slideForm.link || '/shop'
    };

    addSlide(newSlide);
    setSlideSuccess(true);
    setSlideError('');
    setSlideForm({
      badge: '',
      title: '',
      titleGlow: '',
      description: '',
      price: '',
      image: '',
      tag: '',
      link: ''
    });
    setTimeout(() => setSlideSuccess(false), 3000);
  };

  // Product Add Submit
  const handleProductSubmit = (e) => {
    e.preventDefault();
    const activeImages = productForm.images.filter((img) => img.trim() !== '');
    if (!productForm.name || !productForm.category || !productForm.price || activeImages.length === 0) {
      setProdError('Name, Category, Price, and at least one image are required.');
      return;
    }

    // Parse features (one per line)
    const featuresArr = productForm.features
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    // Parse specs (Key: Value per line)
    const specsObj = {};
    productForm.specs.split('\n').forEach(line => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        specsObj[parts[0].trim()] = parts.slice(1).join(':').trim();
      }
    });

    // Parse colors (Format: Name:Hex, Name2:Hex2)
    const colorsArr = productForm.colors
      .split(',')
      .map(c => {
        const parts = c.split(':');
        if (parts.length === 2) {
          return { name: parts[0].trim(), hex: parts[1].trim() };
        }
        return null;
      })
      .filter(c => c !== null);

    // Parse sizes (Format: comma-separated)
    const sizesArr = productForm.sizes
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const newProduct = {
      name: productForm.name,
      category: productForm.category,
      price: parseFloat(productForm.price),
      images: activeImages,
      image: activeImages[0] || '', // backward compatibility
      description: productForm.description || 'No description available.',
      features: featuresArr.length > 0 ? featuresArr : ['Premium Build Quality'],
      specs: Object.keys(specsObj).length > 0 ? specsObj : { 'Quality': 'Standard Verified' },
      colors: colorsArr,
      sizes: sizesArr,
      featured: productForm.featured
    };

    addProduct(newProduct);
    setProdSuccess(true);
    setProdError('');
    setProductForm({
      name: '',
      category: '',
      price: '',
      images: ['', '', '', '', ''],
      description: '',
      features: '',
      specs: 'Warranty: 1 Year Limited\nPackaging: Retail Box',
      colors: 'Stealth Black:#0f172a,Core Silver:#94a3b8',
      sizes: '',
      featured: false
    });
    setTimeout(() => setProdSuccess(false), 3000);
  };

  // Offer Settings Submit
  const handleOfferSubmit = (e) => {
    e.preventDefault();
    updateOffer({
      isOfferActive: offerForm.isOfferActive,
      code: offerForm.code.toUpperCase().trim(),
      discount: parseInt(offerForm.discount) || 0,
      hours: parseInt(offerForm.hours) || 0,
      minutes: parseInt(offerForm.minutes) || 0,
      seconds: parseInt(offerForm.seconds) || 0,
      title: offerForm.title,
      description: offerForm.description,
      buttonText: offerForm.buttonText,
      image: offerForm.image
    });
    setOfferSuccess(true);
    setTimeout(() => setOfferSuccess(false), 3000);
  };

  // Filtered Products for admin display
  const adminFilteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(prodSearch.toLowerCase()) || 
                          p.category.toLowerCase().includes(prodSearch.toLowerCase());
    const matchesCat = prodCategory === 'all' || p.category === prodCategory;
    return matchesSearch && matchesCat;
  });

  // Math metrics
  const totalSalesVal = orders
    .filter(o => o.status === 'Accepted')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
  const unreadInquiriesCount = inquiries.filter(i => i.status === 'Unread').length;

  return (
    <div className="dark-accent-text min-h-screen bg-[#131921] py-8 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Banner */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#232f3e] pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase font-display flex items-center gap-2">
              <ShieldCheck size={28} className="text-indigo-400" /> Veloce Admin Panel
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Simulated database control room. Monitor sales, products, active campaigns, slider images, and orders.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#232f3e] px-4 py-2 border border-[#232f3e] text-xs font-bold tracking-widest text-[#007185] uppercase">
            <span className="h-2 w-2 rounded-none bg-emerald-500 animate-pulse"></span> DB Connection Active
          </div>
        </div>

        {/* Outer Frame Grid: Sidebar + Tabs Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT SIDEBAR NAVIGATION ================= */}
          <nav className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 lg:gap-1.5 bg-[#1a222d] border border-[#232f3e] p-2 rounded-none scrollbar-none">
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <LayoutDashboard size={16} /> Overview
            </button>

            <button
              onClick={() => setActiveTab('slides')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink ${
                activeTab === 'slides'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <SlidersHorizontal size={16} /> Sliders
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink ${
                activeTab === 'products'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <ShoppingBag size={16} /> Products
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink ${
                activeTab === 'offers'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <Tag size={16} /> Campaigns
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink relative ${
                activeTab === 'inquiries'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <Mail size={16} /> Inquiries
              {unreadInquiriesCount > 0 && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-cyan-400 text-[#131921] font-bold text-[9px] px-1.5 py-0.5 rounded-none">
                  {unreadInquiriesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2.5 px-4 py-3 text-xs font-bold tracking-wider uppercase rounded-none transition-all flex-shrink-0 lg:flex-shrink relative ${
                activeTab === 'orders'
                  ? 'bg-indigo-400 text-white border-l-4 border-cyan-400 pl-3'
                  : 'text-slate-400 hover:text-white hover:bg-[#232f3e]'
              }`}
            >
              <ClipboardList size={16} /> Orders Queue
              {pendingOrdersCount > 0 && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-rose-500 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-none">
                  {pendingOrdersCount}
                </span>
              )}
            </button>
          </nav>

          {/* ================= RIGHT TAB DETAILS CONTENT ================= */}
          <main className="lg:col-span-9 space-y-6">

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-scale">
                
                {/* Stats Widgets Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Widget 1: Revenue */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-5 rounded-none space-y-2 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Revenue (Approved)</span>
                    <h3 className="text-2xl font-black text-white font-display">₹{totalSalesVal.toLocaleString('en-IN')}</h3>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase">
                      <TrendingUp size={12} /> Syncing live
                    </div>
                  </div>

                  {/* Widget 2: Orders */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-5 rounded-none space-y-2 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Orders Logged</span>
                    <h3 className="text-2xl font-black text-white font-display">{orders.length}</h3>
                    <div className="text-[10px] text-slate-500">
                      <span className="text-cyan-400 font-bold">{pendingOrdersCount}</span> Pending checkouts
                    </div>
                  </div>

                  {/* Widget 3: Products */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-5 rounded-none space-y-2 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Products Count</span>
                    <h3 className="text-2xl font-black text-white font-display">{products.length}</h3>
                    <div className="text-[10px] text-slate-500">
                      Across <span className="text-white font-bold">{categories.length - 1}</span> active categories
                    </div>
                  </div>

                  {/* Widget 4: Messages */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-5 rounded-none space-y-2 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Customer Inquiries</span>
                    <h3 className="text-2xl font-black text-white font-display">{inquiries.length}</h3>
                    <div className="text-[10px] text-slate-500">
                      <span className="text-cyan-400 font-bold">{unreadInquiriesCount}</span> messages unread
                    </div>
                  </div>
                </div>

                {/* Dashboard layout: Recent Orders & Inquiries */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Recent Orders Box */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4 text-left">
                    <div className="flex justify-between items-center pb-2 border-b border-[#232f3e]">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Checkouts</h3>
                      <button onClick={() => setActiveTab('orders')} className="text-[10px] text-indigo-400 hover:underline font-bold uppercase">View All</button>
                    </div>
                    {orders.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">No orders logged in queue yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {orders.slice(-3).reverse().map((order) => (
                          <div key={order.id} className="p-3 bg-[#131921] border border-[#232f3e] flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-slate-300">{order.customerName}</p>
                              <p className="text-[10px] text-slate-500 mt-0.5">{order.date} • {order.items.length} items</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-white">₹{order.total.toLocaleString('en-IN')}</p>
                              <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 mt-1 rounded-none uppercase ${
                                order.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                order.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Recent Inquiries Box */}
                  <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4 text-left">
                    <div className="flex justify-between items-center pb-2 border-b border-[#232f3e]">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Inquiries</h3>
                      <button onClick={() => setActiveTab('inquiries')} className="text-[10px] text-indigo-400 hover:underline font-bold uppercase">View All</button>
                    </div>
                    {inquiries.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">No contact messages received.</p>
                    ) : (
                      <div className="space-y-3">
                        {inquiries.slice(-3).reverse().map((inq) => (
                          <div key={inq.id} className="p-3 bg-[#131921] border border-[#232f3e] space-y-1 text-xs">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-slate-300">{inq.name}</span>
                              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-none uppercase ${
                                inq.status === 'Read' ? 'bg-slate-800 text-slate-400' : 'bg-cyan-500/10 text-cyan-400'
                              }`}>
                                {inq.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 line-clamp-1">Subject: {inq.subject}</p>
                            <p className="text-[10px] text-slate-400 italic line-clamp-1 mt-1 font-sans">"{inq.message}"</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: SLIDER MANAGER */}
            {activeTab === 'slides' && (
              <div className="space-y-8 animate-scale text-left">
                
                {/* Add Slide Form */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Upload Banner Slider Image
                  </h3>

                  {slideError && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                      {slideError}
                    </div>
                  )}

                  {slideSuccess && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-1.5">
                      <Check size={14} /> Slide Banner added successfully! It is now active on the homepage Hero Slider.
                    </div>
                  )}

                  <form onSubmit={handleSlideSubmit} className="grid grid-cols-1 gap-4">
                    
                    {/* Image URL vs file picker row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Image URL (Optional if file uploaded)</label>
                        <input
                          type="text"
                          placeholder="https://images.unsplash.com/..."
                          value={slideForm.image.startsWith('data:') ? '' : slideForm.image}
                          onChange={(e) => setSlideForm({...slideForm, image: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Or Upload Slider Image File</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleSlideImageFileChange}
                          className="w-full bg-[#131921] border border-[#232f3e] text-[#94a3b8] text-xs rounded-none py-2 px-3 focus:outline-none file:mr-4 file:py-1 file:px-2 file:rounded-none file:border file:border-[#131921] file:bg-[#232f3e] file:text-[#ffffff] file:text-xs file:font-semibold hover:file:bg-[#1a222d] cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Image Preview Box */}
                    {slideForm.image && (
                      <div className="space-y-1.5 bg-[#131921] p-3 border border-[#232f3e] text-left">
                        <span className="text-[9px] text-slate-400 uppercase font-bold block">Image Preview:</span>
                        <div className="h-40 max-w-md bg-slate-950 border border-slate-800 overflow-hidden relative">
                          <img src={slideForm.image} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setSlideForm({...slideForm, image: ''})}
                            className="absolute top-2 right-2 h-6 w-6 bg-slate-950/80 border border-slate-700 text-white rounded-none hover:bg-rose-500 hover:text-white flex items-center justify-center cursor-pointer"
                            title="Clear Image"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Redirect link target */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Redirect Link Target (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. /shop or /product/p1 (Defaults to /shop)"
                        value={slideForm.link}
                        onChange={(e) => setSlideForm({...slideForm, link: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 text-center text-xs font-bold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-none transition-all cursor-pointer"
                      >
                        Deploy New Slide Banner
                      </button>
                    </div>
                  </form>
                </div>

                {/* Slides Listing */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Current Homepage Sliders ({slides.length})
                  </h3>

                  {slides.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">No slides found in the registry. Add one above.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {slides.map((slide) => (
                        <div key={slide.id} className="bg-[#131921] border border-[#232f3e] rounded-none overflow-hidden flex flex-col justify-between">
                          <div className="h-32 bg-slate-900 relative">
                            <img src={slide.image} alt="Slide Banner" className="w-full h-full object-cover" />
                            {slide.link && (
                              <span className="absolute bottom-2 left-2 text-[8px] bg-slate-950/80 px-2 py-0.5 border border-slate-800 text-slate-400 font-mono">
                                Target: {slide.link}
                              </span>
                            )}
                          </div>
                          <div className="p-3 flex justify-between items-center bg-[#1a222d] border-t border-[#232f3e]">
                            <span className="text-[10px] text-slate-500 font-bold uppercase">Image Slide</span>
                            <button
                              onClick={() => deleteSlide(slide.id)}
                              className="text-slate-500 hover:text-rose-500 transition-colors p-1.5 cursor-pointer"
                              title="Delete Slide"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 3: PRODUCT MANAGER */}
            {activeTab === 'products' && (
              <div className="space-y-8 animate-scale text-left">
                
                {/* Add Product Form */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Register New Store Product
                  </h3>

                  {prodError && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                      {prodError}
                    </div>
                  )}

                  {prodSuccess && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-1.5">
                      <Check size={14} /> Product added successfully! Check it out in the Shop Catalog.
                    </div>
                  )}

                  <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Product Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Veloce Quantum 65"
                        value={productForm.name}
                        onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Price (₹ INR)</label>
                      <input
                        type="number"
                        step="1"
                        required
                        placeholder="e.g. 54900"
                        value={productForm.price}
                        onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 relative" ref={catDropdownRef}>
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Category</label>
                      
                      {/* Custom Dropdown Trigger */}
                      <button
                        type="button"
                        onClick={() => setIsCatDropdownOpen(!isCatDropdownOpen)}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-300 text-xs rounded-none py-2.5 px-3 focus:outline-none flex justify-between items-center cursor-pointer text-left"
                      >
                        <span>
                          {categories.find(c => c.id === productForm.category)?.name || 'Select Category'}
                        </span>
                        <ChevronDown size={14} className={`text-slate-500 transition-transform duration-200 ${isCatDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Custom Dropdown Menu - Opens Downwards */}
                      {isCatDropdownOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#131921] border border-[#232f3e] max-h-60 overflow-y-auto z-50 rounded-none shadow-2xl divide-y divide-[#232f3e]/40 scrollbar-thin">
                          <div
                            onClick={() => {
                              setProductForm({ ...productForm, category: '' });
                              setIsCatDropdownOpen(false);
                            }}
                            className="px-3 py-2 text-xs text-slate-500 hover:bg-[#232f3e] hover:text-white cursor-pointer transition-colors"
                          >
                            Select Category
                          </div>
                          {categories.filter(c => c.id !== 'all').map((cat) => (
                            <div
                              key={cat.id}
                              onClick={() => {
                                setProductForm({ ...productForm, category: cat.id });
                                setIsCatDropdownOpen(false);
                              }}
                              className={`px-3 py-2 text-xs cursor-pointer transition-colors ${
                                productForm.category === cat.id
                                  ? 'bg-[#232f3e] text-indigo-400 font-bold'
                                  : 'text-slate-300 hover:bg-[#232f3e] hover:text-white'
                              }`}
                            >
                              {cat.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-3 space-y-3.5">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Product Images (Upload up to 5 images)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {[0, 1, 2, 3, 4].map((index) => {
                          const imgVal = productForm.images[index] || '';
                          const isBase64 = imgVal.startsWith('data:');
                          return (
                            <div key={index} className="bg-[#131921] border border-[#232f3e] p-3 rounded-none flex flex-col justify-between space-y-2.5">
                              <span className="text-[9px] text-slate-400 uppercase font-bold">Image Slot {index + 1} {index === 0 && <span className="text-cyan-400">(Main)</span>}</span>
                              
                              {/* Preview Thumbnail */}
                              <div className="h-24 w-full bg-slate-950 border border-slate-850 flex items-center justify-center overflow-hidden relative">
                                {imgVal ? (
                                  <>
                                    <img src={imgVal} alt={`Slot ${index + 1}`} className="w-full h-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setProductForm((prev) => {
                                          const newImages = [...prev.images];
                                          newImages[index] = '';
                                          return { ...prev, images: newImages };
                                        });
                                      }}
                                      className="absolute top-1 right-1 h-5 w-5 bg-slate-950/80 border border-slate-700 text-white rounded-none hover:bg-rose-500 hover:text-white flex items-center justify-center cursor-pointer"
                                      title="Clear Image"
                                    >
                                      <X size={10} />
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[9px] text-slate-600">Empty</span>
                                )}
                              </div>

                              {/* File Input */}
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleProductImageFileChange(e, index)}
                                className="w-full bg-[#1a222d] border border-slate-800 text-[10px] text-slate-400 rounded-none focus:outline-none file:mr-2 file:py-0.5 file:px-1.5 file:bg-[#232f3e] file:text-white file:border-0 file:text-[9px] cursor-pointer"
                              />

                              {/* URL Input */}
                              <input
                                type="text"
                                placeholder="Or image URL..."
                                value={isBase64 ? '' : imgVal}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setProductForm((prev) => {
                                    const newImages = [...prev.images];
                                    newImages[index] = val;
                                    return { ...prev, images: newImages };
                                  });
                                }}
                                className="w-full bg-[#1a222d] border border-slate-800 text-[10px] text-slate-200 rounded-none py-1 px-1.5 focus:outline-none placeholder:text-slate-600"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Description Summary</label>
                      <textarea
                        rows="2"
                        placeholder="Brief overview of specs and features..."
                        value={productForm.description}
                        onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Features (one per line)</label>
                      <textarea
                        rows="4"
                        placeholder="Quantum Dot QLED Panel&#10;120Hz native refresh rate&#10;Dolby Vision IQ"
                        value={productForm.features}
                        onChange={(e) => setProductForm({...productForm, features: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Specs (Key: Value per line)</label>
                      <textarea
                        rows="4"
                        placeholder="Panel Size: 65 inches&#10;Backlight: Full Array&#10;OS: Hub"
                        value={productForm.specs}
                        onChange={(e) => setProductForm({...productForm, specs: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Colors (Name:Hex, comma separated)</label>
                        <input
                          type="text"
                          placeholder="Stealth Black:#000000"
                          value={productForm.colors}
                          onChange={(e) => setProductForm({...productForm, colors: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none mb-2"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Sizes (comma-separated list)</label>
                        <input
                          type="text"
                          placeholder="1.5m, 2m, 3m"
                          value={productForm.sizes}
                          onChange={(e) => setProductForm({...productForm, sizes: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-3 flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={productForm.featured}
                        onChange={(e) => setProductForm({...productForm, featured: e.target.checked})}
                        className="accent-indigo-400 h-4 w-4 cursor-pointer"
                      />
                      <label htmlFor="featured" className="text-xs text-slate-300 font-bold select-none cursor-pointer">
                        Featured Campaign Product (Display on Homepage Trending section)
                      </label>
                    </div>

                    <div className="md:col-span-3 pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 text-center text-xs font-bold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-none transition-all"
                      >
                        Deploy New Product Module
                      </button>
                    </div>
                  </form>
                </div>

                {/* Product Database Table */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  
                  {/* Search and Filters */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#232f3e] gap-3">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Product Registry Table ({adminFilteredProducts.length})
                    </h3>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <input
                        type="text"
                        placeholder="Search product..."
                        value={prodSearch}
                        onChange={(e) => setProdSearch(e.target.value)}
                        className="bg-[#131921] border border-[#232f3e] text-slate-200 text-[10px] rounded-none py-1.5 px-2 focus:outline-none w-full sm:w-40"
                      />
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="bg-[#131921] border border-[#232f3e] text-slate-400 text-[10px] rounded-none py-1.5 px-2 focus:outline-none"
                      >
                        <option value="all">All</option>
                        {categories.filter(c => c.id !== 'all').map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {adminFilteredProducts.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">No products matching filters found.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-[#232f3e] text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                            <th className="pb-3 pr-2">Image</th>
                            <th className="pb-3 pr-4">Product Name</th>
                            <th className="pb-3 pr-4">Category</th>
                            <th className="pb-3 pr-4">Price</th>
                            <th className="pb-3 pr-4 text-center">Featured</th>
                            <th className="pb-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#232f3e]/40">
                          {adminFilteredProducts.map((prod) => (
                            <tr key={prod.id} className="hover:bg-[#1f2937]/20 transition-colors">
                              <td className="py-3 pr-2">
                                <img src={prod.image} alt={prod.name} className="h-8 w-8 object-cover rounded-none bg-slate-900 border border-[#232f3e]" />
                              </td>
                              <td className="py-3 pr-4 font-bold text-slate-200 max-w-[200px] truncate">{prod.name}</td>
                              <td className="py-3 pr-4 text-slate-400 capitalize">{prod.category}</td>
                              <td className="py-3 pr-4 font-bold text-white">₹{prod.price.toLocaleString('en-IN')}</td>
                              <td className="py-3 pr-4 text-center">
                                <span className={`inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-none uppercase ${
                                  prod.featured 
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                    : 'bg-slate-800 text-slate-500 border border-slate-700/50'
                                }`}>
                                  {prod.featured ? 'Yes' : 'No'}
                                </span>
                              </td>
                              <td className="py-3 text-right">
                                <button
                                  onClick={() => deleteProduct(prod.id)}
                                  className="text-slate-500 hover:text-rose-500 transition-colors p-1"
                                  title="Delete Product"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* TAB 4: OFFERS CAMPAIGN MANAGER */}
            {activeTab === 'offers' && (
              <div className="space-y-6 animate-scale text-left">
                
                {/* 1. Banner Settings Card */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Promo Flash Offer Campaign Settings
                  </h3>

                  {offerSuccess && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-1.5">
                      <Check size={14} /> Campaign settings successfully compiled and broadcasted.
                    </div>
                  )}

                  <form onSubmit={handleOfferSubmit} className="space-y-4">
                    
                    {/* Toggle Switch */}
                    <div className="flex items-center justify-between p-4 bg-[#131921] border border-[#232f3e]">
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Active Broadcast Status</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">Toggle this to show or hide the global marketing coupon banner on the website.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOfferForm({...offerForm, isOfferActive: !offerForm.isOfferActive})}
                        className={`px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase transition-all rounded-none border ${
                          offerForm.isOfferActive
                            ? 'bg-[#007185]/20 border-[#007185]/40 text-[#007185]'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        }`}
                      >
                        {offerForm.isOfferActive ? 'Active (ON)' : 'Inactive (OFF)'}
                      </button>
                    </div>

                    {/* IMAGE UPLOAD AT THE VERY TOP */}
                    <div className="space-y-1.5 bg-[#131921] border border-[#232f3e] p-4">
                      <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Banner Background Image</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleOfferImageFileChange}
                            className="text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:border-none file:text-[10px] file:font-bold file:uppercase file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700 cursor-pointer w-full"
                          />
                          <p className="text-[9px] text-slate-500 mt-1">Upload banner background image.</p>
                        </div>
                        {offerForm.image && (
                          <div className="relative h-24 w-full overflow-hidden border border-[#232f3e] bg-slate-950">
                            <img src={offerForm.image} alt="Banner Preview" className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setOfferForm({...offerForm, image: ''})}
                              className="absolute top-1 right-1 p-1 bg-rose-500 text-white rounded-none hover:bg-rose-600 transition-colors"
                              title="Clear Image"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Campaign Banner Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Grand Opening: Get 30% OFF On Audio & Projectors"
                          value={offerForm.title}
                          onChange={(e) => setOfferForm({...offerForm, title: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Button Text (CTA)</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 50-80% OFF"
                          value={offerForm.buttonText}
                          onChange={(e) => setOfferForm({...offerForm, buttonText: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Campaign Description</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Describe your campaign features..."
                        value={offerForm.description}
                        onChange={(e) => setOfferForm({...offerForm, description: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none leading-relaxed"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Global Coupon Promo Code</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. NEOCINEMA30"
                          value={offerForm.code}
                          onChange={(e) => setOfferForm({...offerForm, code: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none font-mono tracking-wider"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase font-bold">Discount Rate (%)</label>
                        <input
                          type="number"
                          required
                          min="1"
                          max="99"
                          placeholder="e.g. 30"
                          value={offerForm.discount}
                          onChange={(e) => setOfferForm({...offerForm, discount: e.target.value})}
                          className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-[#131921] border border-[#232f3e] space-y-3">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Clock size={12} /> Expiration Countdown Timer Parameters
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-slate-500 uppercase font-bold">Hours</label>
                          <input
                            type="number"
                            required
                            min="0"
                            value={offerForm.hours}
                            onChange={(e) => setOfferForm({...offerForm, hours: e.target.value})}
                            className="w-full bg-[#1a222d] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2 px-3 focus:outline-none text-center"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-slate-500 uppercase font-bold">Minutes</label>
                          <input
                            type="number"
                            required
                            min="0"
                            max="59"
                            value={offerForm.minutes}
                            onChange={(e) => setOfferForm({...offerForm, minutes: e.target.value})}
                            className="w-full bg-[#1a222d] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2 px-3 focus:outline-none text-center"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-slate-500 uppercase font-bold">Seconds</label>
                          <input
                            type="number"
                            required
                            min="0"
                            max="59"
                            value={offerForm.seconds}
                            onChange={(e) => setOfferForm({...offerForm, seconds: e.target.value})}
                            className="w-full bg-[#1a222d] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2 px-3 focus:outline-none text-center"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 text-center text-xs font-bold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-none transition-all cursor-pointer"
                      >
                        Deploy Offer Banner Campaign Updates
                      </button>
                    </div>
                  </form>
                </div>

                {/* 2. Upload Campaign Product Card */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Upload Campaign Offer Product
                  </h3>

                  {campProdError && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                      {campProdError}
                    </div>
                  )}

                  {campProdSuccess && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-1.5">
                      <Check size={14} /> Product uploaded and added to Offer category list!
                    </div>
                  )}

                  <form onSubmit={handleCampProdSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Product Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CinemaMax Audio Speaker"
                        value={campProdForm.name}
                        onChange={(e) => setCampProdForm({...campProdForm, name: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Original Price (₹ INR)</label>
                      <input
                        type="number"
                        step="1"
                        required
                        placeholder="e.g. 15900"
                        value={campProdForm.originalPrice}
                        onChange={(e) => setCampProdForm({...campProdForm, originalPrice: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Offer / Discount (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="99"
                        placeholder="e.g. 20"
                        value={campProdForm.discountPercent}
                        onChange={(e) => setCampProdForm({...campProdForm, discountPercent: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                      />
                      {campProdForm.originalPrice && (
                        <div className="text-[9px] text-cyan-400 mt-1 font-bold">
                          Final Price: ₹{
                            Math.round(
                              parseFloat(campProdForm.originalPrice) * 
                              (1 - (parseFloat(campProdForm.discountPercent) || 0) / 100)
                            ).toLocaleString('en-IN')
                          }
                        </div>
                      )}
                    </div>

                    {/* Image Upload Slots (Identical design to Register New Store Product) */}
                    <div className="md:col-span-3 space-y-3.5">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Product Images (Upload up to 5 images)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {[0, 1, 2, 3, 4].map((index) => {
                          const imgVal = campProdForm.images[index] || '';
                          const isBase64 = imgVal.startsWith('data:');
                          return (
                            <div key={index} className="bg-[#131921] border border-[#232f3e] p-3 rounded-none flex flex-col justify-between space-y-2.5">
                              <span className="text-[9px] text-slate-400 uppercase font-bold">Image Slot {index + 1} {index === 0 && <span className="text-cyan-400">(Main)</span>}</span>
                              
                              {/* Preview Thumbnail */}
                              <div className="h-24 w-full bg-slate-950 border border-slate-850 flex items-center justify-center overflow-hidden relative">
                                {imgVal ? (
                                  <>
                                    <img src={imgVal} alt={`Slot ${index + 1}`} className="w-full h-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCampProdForm((prev) => {
                                          const newImages = [...prev.images];
                                          newImages[index] = '';
                                          return { ...prev, images: newImages };
                                        });
                                      }}
                                      className="absolute top-1 right-1 h-5 w-5 bg-slate-950/80 border border-slate-700 text-white rounded-none hover:bg-rose-500 hover:text-white flex items-center justify-center cursor-pointer"
                                      title="Clear Image"
                                    >
                                      <X size={10} />
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[9px] text-slate-600">Empty</span>
                                )}
                              </div>

                              {/* File Input */}
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleCampProdImageFileChange(e, index)}
                                className="w-full bg-[#1a222d] border border-slate-800 text-[10px] text-slate-400 rounded-none focus:outline-none file:mr-2 file:py-0.5 file:px-1.5 file:bg-[#232f3e] file:text-white file:border-0 file:text-[9px] cursor-pointer"
                              />

                              {/* URL Input */}
                              <input
                                type="text"
                                placeholder="Or image URL..."
                                value={isBase64 ? '' : imgVal}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setCampProdForm((prev) => {
                                    const newImages = [...prev.images];
                                    newImages[index] = val;
                                    return { ...prev, images: newImages };
                                  });
                                }}
                                className="w-full bg-[#1a222d] border border-slate-800 text-[10px] text-slate-200 rounded-none py-1 px-1.5 focus:outline-none placeholder:text-slate-600"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-bold">Product Description</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Describe the product details..."
                        value={campProdForm.description}
                        onChange={(e) => setCampProdForm({...campProdForm, description: e.target.value})}
                        className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none leading-relaxed"
                      />
                    </div>

                    <div className="md:col-span-3 space-y-3.5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Product Features (One per line)</label>
                          <textarea
                            rows={4}
                            placeholder="Feature 1&#10;Feature 2"
                            value={campProdForm.features}
                            onChange={(e) => setCampProdForm({...campProdForm, features: e.target.value})}
                            className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none leading-normal font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Technical Specs (Key: Value per line)</label>
                          <textarea
                            rows={4}
                            placeholder="Warranty: 1 Year&#10;Model: M-300"
                            value={campProdForm.specs}
                            onChange={(e) => setCampProdForm({...campProdForm, specs: e.target.value})}
                            className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none resize-none leading-normal font-sans"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Colors (Format: Name:Hex, Name2:Hex2)</label>
                          <input
                            type="text"
                            placeholder="Stealth Black:#000000,Core Silver:#c0c0c0"
                            value={campProdForm.colors}
                            onChange={(e) => setCampProdForm({...campProdForm, colors: e.target.value})}
                            className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Sizes (Format: S,M,L - comma separated)</label>
                          <input
                            type="text"
                            placeholder="Standard, Deluxe"
                            value={campProdForm.sizes}
                            onChange={(e) => setCampProdForm({...campProdForm, sizes: e.target.value})}
                            className="w-full bg-[#131921] border border-[#232f3e] text-slate-200 text-xs rounded-none py-2.5 px-3 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-3 pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 text-center text-xs font-bold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-none transition-all cursor-pointer"
                      >
                        Upload & Add to Offers list
                      </button>
                    </div>
                  </form>
                </div>

                {/* 3. List of current offer products */}
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Current Offer Category Products
                  </h3>
                  
                  {products.filter(p => p.category === 'offers' || p.featured === true).length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">No products currently active in the Offer section.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[#232f3e] text-slate-400 uppercase text-[10px] tracking-wider">
                            <th className="pb-3 pr-4">Photo</th>
                            <th className="pb-3 pr-4">Product Name</th>
                            <th className="pb-3 pr-4">Category</th>
                            <th className="pb-3 pr-4">Price</th>
                            <th className="pb-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#232f3e]/40">
                          {products.filter(p => p.category === 'offers' || p.featured === true).map((prod) => (
                            <tr key={prod.id} className="hover:bg-[#1f2937]/20 transition-colors">
                              <td className="py-3 pr-2">
                                <img src={prod.image} alt={prod.name} className="h-8 w-8 object-cover rounded-none bg-slate-900 border border-[#232f3e]" />
                              </td>
                              <td className="py-3 pr-4 font-bold text-slate-200">{prod.name}</td>
                              <td className="py-3 pr-4 text-slate-400 capitalize">{prod.category}</td>
                              <td className="py-3 pr-4 text-slate-200">
                                {prod.originalPrice && prod.originalPrice > prod.price && (
                                  <span className="text-[10px] text-slate-500 line-through mr-1.5">
                                    ₹{prod.originalPrice.toLocaleString('en-IN')}
                                  </span>
                                )}
                                <span className="font-bold text-white">₹{prod.price.toLocaleString('en-IN')}</span>
                                {prod.discountPercent && (
                                  <span className="text-[9px] text-rose-400 font-bold ml-1.5">
                                    ({prod.discountPercent}% OFF)
                                  </span>
                                )}
                              </td>
                              <td className="py-3 text-right">
                                <button
                                  onClick={() => deleteProduct(prod.id)}
                                  className="text-slate-500 hover:text-rose-500 transition-colors p-1"
                                  title="Delete Product"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 5: INQUIRIES */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6 animate-scale text-left">
                
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Customer Contact Inquiries ({inquiries.length})
                  </h3>

                  {inquiries.length === 0 ? (
                    <p className="text-xs text-slate-500 py-12 text-center">No contact messages received yet from clients.</p>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-4 bg-[#131921] border border-[#232f3e] rounded-none space-y-3">
                          
                          {/* Top Row: Sender Info */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#232f3e]/40 pb-2.5">
                            <div>
                              <span className="font-bold text-slate-200 text-xs">{inq.name}</span>
                              <span className="text-[10px] text-slate-500 ml-2">&lt;{inq.email}&gt;</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-slate-500">{inq.date}</span>
                              <button
                                onClick={() => toggleInquiryStatus(inq.id)}
                                className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-none border transition-all ${
                                  inq.status === 'Read'
                                    ? 'bg-slate-800 text-slate-400 border-slate-700/50 hover:bg-slate-750'
                                    : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20'
                                }`}
                              >
                                Mark {inq.status === 'Read' ? 'Unread' : 'Read'}
                              </button>
                            </div>
                          </div>

                          {/* Message Body */}
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-slate-300">Subject: {inq.subject}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1 bg-[#1a222d] p-3 border border-[#232f3e]/20 italic">
                              "{inq.message}"
                            </p>
                          </div>

                          {/* Actions Row */}
                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => deleteInquiry(inq.id)}
                              className="text-slate-500 hover:text-rose-500 text-[10px] font-semibold flex items-center gap-1 uppercase transition-all"
                            >
                              <Trash2 size={12} /> Delete Message
                            </button>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 6: ORDERS QUEUE */}
            {activeTab === 'orders' && (
              <div className="space-y-6 animate-scale text-left">
                
                <div className="bg-[#1a222d] border border-[#232f3e] p-6 rounded-none space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#232f3e]">
                    Store Order Dispatches ({orders.length})
                  </h3>

                  {orders.length === 0 ? (
                    <p className="text-xs text-slate-500 py-12 text-center">No orders logged. Client checkout forms populate this queue live.</p>
                  ) : (
                    <div className="space-y-4">
                      {[...orders].reverse().map((order) => (
                        <div key={order.id} className="bg-[#131921] border border-[#232f3e] rounded-none p-5 space-y-4">
                          
                          {/* Order metadata header */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-[#232f3e]/40">
                            <div>
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Order Reference</span>
                              <h4 className="text-sm font-bold text-cyan-400 font-mono tracking-wider">{order.orderNumber}</h4>
                            </div>
                            <div className="text-left sm:text-right">
                              <span className="text-[10px] text-slate-500 block">{order.date}</span>
                              <span className={`inline-block text-[9px] font-bold px-2 py-0.5 mt-1 rounded-none uppercase ${
                                order.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                order.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                Status: {order.status}
                              </span>
                            </div>
                          </div>

                          {/* Client coordinates info */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-[#1a222d] p-3.5 border border-[#232f3e]/30">
                            <div>
                              <p className="font-bold text-slate-300 uppercase text-[9px] tracking-wider mb-1">Shipping Target Details</p>
                              <p className="font-bold text-slate-200">{order.customerName}</p>
                              <p className="text-slate-400">{order.email}</p>
                              <p className="text-slate-400 mt-1">{order.address}</p>
                            </div>
                            <div>
                              <p className="font-bold text-slate-300 uppercase text-[9px] tracking-wider mb-1">Billing Details</p>
                              <p className="text-slate-400">Gateway: <span className="text-slate-200 font-medium">{order.paymentMethod}</span></p>
                              <p className="text-slate-400 font-bold">Grand Charge: <span className="text-white">₹{order.total.toLocaleString('en-IN')}</span></p>
                            </div>
                          </div>

                          {/* Ordered products modules list */}
                          <div className="space-y-2">
                            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Cart Items Details</p>
                            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center bg-[#1a222d]/40 border border-[#232f3e]/20 p-2 text-xs">
                                  <div className="flex items-center gap-2">
                                    {item.image && (
                                      <img src={item.image} alt={item.name} className="h-6 w-6 object-cover bg-slate-950 border border-[#232f3e]" />
                                    )}
                                    <div>
                                      <span className="font-semibold text-slate-300">{item.name}</span>
                                      <span className="text-[9px] text-slate-500 ml-2">
                                        Qty: {item.quantity} {item.color && `| Color: ${item.color}`} {item.size && `| Size: ${item.size}`}
                                      </span>
                                    </div>
                                  </div>
                                  <span className="font-bold text-slate-300">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Actions / Dispatch controls */}
                          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center pt-2.5 border-t border-[#232f3e]/40 gap-3">
                            <button
                              onClick={() => deleteOrder(order.id)}
                              className="text-slate-500 hover:text-rose-500 text-[10px] font-semibold flex items-center justify-center sm:justify-start gap-1 uppercase transition-all"
                            >
                              <Trash2 size={12} /> Purge Order Record
                            </button>
                            <div className="flex gap-2">
                              <button
                                onClick={() => updateOrderStatus(order.id, 'Rejected')}
                                disabled={order.status === 'Rejected'}
                                className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-[10px] font-bold uppercase transition-all rounded-none disabled:opacity-40"
                              >
                                <XSquare size={13} /> Reject Order
                              </button>
                              <button
                                onClick={() => updateOrderStatus(order.id, 'Accepted')}
                                disabled={order.status === 'Accepted'}
                                className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase transition-all rounded-none disabled:opacity-40"
                              >
                                <CheckSquare size={13} /> Accept & Dispatch
                              </button>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
}
