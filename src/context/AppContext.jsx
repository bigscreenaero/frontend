import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts, categories as initialCategories } from '../data/products';

const AppContext = createContext(null);

// Default slides previously located inside HeroSlider
const defaultSlides = [
  {
    id: 'p1',
    badge: 'CINEMATIC HOME ENVIRONMENT',
    title: 'Transform Your',
    titleGlow: 'Home Cinema',
    description: 'An ultra short throw 4K laser projector producing a massive 120-inch display from just inches away, featuring 2500 ANSI lumens, HDR10, and Dolby Audio.',
    price: '₹74,900.00',
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=1600&auto=format&fit=crop',
    tag: 'BEST SELLER',
    link: '/product/p1',
    category: 'Projecters'
  },
  {
    id: 'p2',
    badge: 'QUANTUM DOT TECHNOLOGY',
    title: 'Immerse In',
    titleGlow: 'Vibrant Colors',
    description: 'Experience 65 inches of sheer clarity with a 120Hz native refresh rate, full-array local dimming, and Dolby Vision IQ.',
    price: '₹54,900.00',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1600&auto=format&fit=crop',
    tag: 'NEW ARRIVAL',
    link: '/product/p2',
    category: 'TV'
  },
  {
    id: 'p4',
    badge: 'AI SPEAKING FOCUS',
    title: 'Collaborate In',
    titleGlow: 'Ultra 4K HD',
    description: 'Enterprise-grade PTZ conference camera with 5x optical zoom, AI face auto-framing, and beamforming microphones.',
    price: '₹18,900.00',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=1600&auto=format&fit=crop',
    tag: 'HOT DEPOSIT',
    link: '/product/p4',
    category: 'VC Cameras'
  },
  {
    id: 'p5',
    badge: 'RETRO HI-FI VHS SYSTEM',
    title: 'Revive Classic',
    titleGlow: 'Tape Library',
    description: 'Classic 4-head VCR player with automatic head cleaning, upscaled 1080p HDMI output, and Hi-Fi stereo tracking.',
    price: '₹9,900.00',
    image: 'https://images.unsplash.com/photo-1601987177651-8edfe6c20009?q=80&w=1600&auto=format&fit=crop',
    tag: 'VINTAGE DROP',
    link: '/product/p5',
    category: 'Professional Audio'
  },
  {
    id: 'p6',
    badge: '8-CHANNEL SECURITY CORE',
    title: 'Protect With',
    titleGlow: '4K DVR Security',
    description: 'Secure continuous surveillance recorder with 2TB storage pre-installed, advanced H.265+ encoding, and real-time remote app alerts.',
    price: '₹24,900.00',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop',
    tag: 'SECURITY CORE',
    link: '/product/p6',
    category: 'Video Conferencing Equipments'
  }
];

// Default mock offer campaign configuration
const defaultOffer = {
  isOfferActive: true,
  code: 'NEOCINEMA30',
  discount: 30,
  hours: 4,
  minutes: 34,
  seconds: 12,
  title: 'Grand Opening: Get 30% OFF On Audio & Projectors',
  description: 'Elevate your home cinema setup today. Apply the code at checkout to claim premium discount benefits on active home theaters and high-resolution projectors.',
  buttonText: '50-80% OFF',
  image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop'
};

const BACKEND_URL = 'http://localhost:5000';

export const AppProvider = ({ children }) => {
  // 1. Products State
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('veloce_products');
    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      return parsed.map((p) => {
        const seed = initialProducts.find((ip) => ip.id === p.id);
        const images = p.images || (seed && seed.images) || (p.image ? [p.image] : []);
        return { ...p, images };
      });
    }
    return initialProducts;
  });

  // 2. Slider/Slides State
  const [slides, setSlides] = useState(() => {
    const savedSlides = localStorage.getItem('veloce_slides');
    return savedSlides ? JSON.parse(savedSlides) : defaultSlides;
  });

  // Fetch slides from MongoDB backend on mount
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/slides`);
        if (!response.ok) throw new Error('Failed to fetch slides');
        const data = await response.json();
        
        if (data && data.length > 0) {
          const resolvedSlides = data.map(slide => ({
            ...slide,
            id: slide._id,
            image: slide.image.startsWith('/uploads/') ? `${BACKEND_URL}${slide.image}` : slide.image
          }));
          setSlides(resolvedSlides);
        }
      } catch (err) {
        console.warn("Could not connect to backend slides database, using local storage slides as fallback:", err);
      }
    };
    
    fetchSlides();
  }, []);

  // Fetch products from MongoDB backend on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        
        if (data && data.length > 0) {
          const resolvedProducts = data.map(product => {
            const resolveImg = (imgUrl) => imgUrl.startsWith('/uploads/') ? `${BACKEND_URL}${imgUrl}` : imgUrl;
            return {
              ...product,
              id: product._id,
              image: resolveImg(product.image),
              images: product.images ? product.images.map(resolveImg) : []
            };
          });
          setProducts(resolvedProducts);
        }
      } catch (err) {
        console.warn("Could not connect to backend products database, using local storage products as fallback:", err);
      }
    };
    
    fetchProducts();
  }, []);

  // 3. Offers State
  const [offerSettings, setOfferSettings] = useState(() => {
    const savedOffers = localStorage.getItem('veloce_offers');
    return savedOffers ? JSON.parse(savedOffers) : defaultOffer;
  });

  // 4. Inquiries State
  const [inquiries, setInquiries] = useState(() => {
    const savedInquiries = localStorage.getItem('veloce_inquiries');
    return savedInquiries ? JSON.parse(savedInquiries) : [];
  });

  // 5. Orders State
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('veloce_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Categories are static
  const categories = initialCategories;

  // Sync state to local storage when state changes
  useEffect(() => {
    try {
      localStorage.setItem('veloce_products', JSON.stringify(products));
    } catch (e) {
      console.warn("LocalStorage quota exceeded, products list not cached locally:", e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('veloce_slides', JSON.stringify(slides));
    } catch (e) {
      console.warn("LocalStorage quota exceeded, slides not cached locally:", e);
    }
  }, [slides]);

  useEffect(() => {
    try {
      localStorage.setItem('veloce_offers', JSON.stringify(offerSettings));
    } catch (e) {
      console.warn("LocalStorage quota exceeded, offers not cached locally:", e);
    }
  }, [offerSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('veloce_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.warn("LocalStorage quota exceeded, inquiries not cached locally:", e);
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('veloce_orders', JSON.stringify(orders));
    } catch (e) {
      console.warn("LocalStorage quota exceeded, orders not cached locally:", e);
    }
  }, [orders]);

  // --- Functions/Mutations ---

  // Add a product to backend DB
  const addProduct = async (newProduct) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
      });
      if (!response.ok) throw new Error('Failed to create product');
      const savedProduct = await response.json();
      
      const resolveImg = (imgUrl) => imgUrl.startsWith('/uploads/') ? `${BACKEND_URL}${imgUrl}` : imgUrl;
      const formattedProduct = {
        ...savedProduct,
        id: savedProduct._id,
        image: resolveImg(savedProduct.image),
        images: savedProduct.images ? savedProduct.images.map(resolveImg) : []
      };
      
      setProducts((prev) => [...prev, formattedProduct]);
    } catch (err) {
      console.error("Failed to add product to backend:", err);
      // Fallback: add locally if backend is down
      setProducts((prev) => [
        ...prev,
        {
          ...newProduct,
          id: newProduct.id || 'p_' + Date.now(),
          rating: newProduct.rating || { rate: 5.0, count: 1 }
        }
      ]);
    }
  };

  // Delete a product from backend DB
  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/products/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete product');
    } catch (err) {
      console.error("Failed to delete product from backend:", err);
    }
    
    setProducts((prev) => prev.filter((p) => p.id !== id && p._id !== id));
  };

  // Add a slide to backend DB
  const addSlide = async (newSlide) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/slides`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newSlide)
      });
      if (!response.ok) throw new Error('Failed to create slide');
      const savedSlide = await response.json();
      
      const formattedSlide = {
        ...savedSlide,
        id: savedSlide._id,
        image: savedSlide.image.startsWith('/uploads/') ? `${BACKEND_URL}${savedSlide.image}` : savedSlide.image
      };
      
      setSlides((prev) => [formattedSlide, ...prev]);
    } catch (err) {
      console.error("Failed to add slide to backend:", err);
      // Fallback: add locally if backend is down
      setSlides((prev) => [
        {
          ...newSlide,
          id: 'slide_' + Date.now()
        },
        ...prev
      ]);
    }
  };

  // Delete a slide from backend DB
  const deleteSlide = async (id) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/slides/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete slide');
    } catch (err) {
      console.error("Failed to delete slide from backend:", err);
    }
    
    setSlides((prev) => prev.filter((s) => s.id !== id && s._id !== id));
  };

  // Update offer settings
  const updateOffer = (settings) => {
    setOfferSettings((prev) => ({
      ...prev,
      ...settings
    }));
  };

  // Add customer contact inquiry
  const addInquiry = (inquiry) => {
    setInquiries((prev) => [
      ...prev,
      {
        ...inquiry,
        id: 'inq_' + Date.now(),
        date: new Date().toLocaleString(),
        status: 'Unread'
      }
    ]);
  };

  // Delete or toggle resolved status of inquiry
  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  const toggleInquiryStatus = (id) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === id
          ? { ...inq, status: inq.status === 'Read' ? 'Unread' : 'Read' }
          : inq
      )
    );
  };

  const markAllInquiriesAsRead = () => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.status === 'Unread' ? { ...inq, status: 'Read' } : inq
      )
    );
  };

  // Add a new order placed by customer
  const addOrder = (orderData) => {
    setOrders((prev) => [
      ...prev,
      {
        ...orderData,
        id: orderData.id || 'ord_' + Date.now(),
        date: new Date().toLocaleString(),
        status: 'Pending'
      }
    ]);
  };

  // Update status of order (Accept/Reject)
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId ? { ...ord, status: newStatus } : ord
      )
    );
  };

  // Delete order record
  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((ord) => ord.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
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
        addInquiry,
        deleteInquiry,
        toggleInquiryStatus,
        markAllInquiriesAsRead,
        addOrder,
        updateOrderStatus,
        deleteOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
