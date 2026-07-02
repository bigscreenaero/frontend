import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  // Load initial cart and wishlist from localStorage if available
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('veloce_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('veloce_wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('veloce_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('veloce_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add to cart function
  const addToCart = (product, quantity = 1, color = null, size = null) => {
    // Resolve final color and size defaults first
    const resolvedColor = color || (product.colors && product.colors[0]) || null;
    const resolvedSize = size || (product.sizes && product.sizes[0]) || null;

    setCart((prevCart) => {
      // Find if item with same ID, resolved color, and resolved size is already in cart
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor?.name === resolvedColor?.name &&
          item.selectedSize === resolvedSize
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      }

      return [
        ...prevCart,
        {
          ...product,
          quantity,
          selectedColor: resolvedColor,
          selectedSize: resolvedSize,
        },
      ];
    });
  };

  // Remove from cart function
  const removeFromCart = (productId, colorName = null, sizeName = null) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.id === productId &&
            (item.selectedColor?.name || null) === (colorName || null) &&
            (item.selectedSize || null) === (sizeName || null)
          )
      )
    );
  };

  // Update item quantity
  const updateCartQuantity = (productId, colorName = null, sizeName = null, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, colorName, sizeName);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId &&
        (item.selectedColor?.name || null) === (colorName || null) &&
        (item.selectedSize || null) === (sizeName || null)
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear all cart contents
  const clearCart = () => {
    setCart([]);
  };

  // Wishlist toggle function
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  // Helper check
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Calculated values
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
