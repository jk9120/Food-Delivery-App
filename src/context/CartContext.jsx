import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { calculateCouponDiscount } from '../data/coupons';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cravebite_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeRestaurant, setActiveRestaurant] = useState(() => {
    const saved = localStorage.getItem('cravebite_cart_restaurant');
    return saved ? JSON.parse(saved) : null;
  });

  const [appliedCouponCode, setAppliedCouponCode] = useState(() => {
    return localStorage.getItem('cravebite_coupon') || "FEAST50";
  });

  const [deliveryTip, setDeliveryTip] = useState(20);
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [mismatchModal, setMismatchModal] = useState({ isOpen: false, pendingItem: null, pendingRestaurant: null });

  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem('cravebite_cart', JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      setActiveRestaurant(null);
      localStorage.removeItem('cravebite_cart_restaurant');
    }
  }, [cartItems]);

  useEffect(() => {
    if (activeRestaurant) {
      localStorage.setItem('cravebite_cart_restaurant', JSON.stringify(activeRestaurant));
    }
  }, [activeRestaurant]);

  useEffect(() => {
    if (appliedCouponCode) {
      localStorage.setItem('cravebite_coupon', appliedCouponCode);
    } else {
      localStorage.removeItem('cravebite_coupon');
    }
  }, [appliedCouponCode]);

  // Compute Subtotal
  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
  }, [cartItems]);

  const totalItemsCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  // Delivery Fee Calculation (Free over 299)
  const FREE_DELIVERY_THRESHOLD = 299;
  const baseDeliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : 35;
  const platformFee = subtotal > 0 ? 6 : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST

  // Coupon calculation
  const couponResult = useMemo(() => {
    return calculateCouponDiscount(appliedCouponCode, subtotal);
  }, [appliedCouponCode, subtotal]);

  const couponDiscount = couponResult.valid ? couponResult.discount : 0;
  const finalDeliveryFee = appliedCouponCode === "FREEDELIVERY" ? 0 : baseDeliveryFee;

  const grandTotal = Math.max(
    0,
    subtotal - couponDiscount + finalDeliveryFee + platformFee + taxes + (subtotal > 0 ? deliveryTip : 0)
  );

  // Helper to generate unique customization key
  const getCustomKey = (dishId, customizations) => {
    if (!customizations) return dishId;
    const size = customizations.size?.name || "";
    const addons = (customizations.addons || []).map(a => a.name).sort().join(",");
    return `${dishId}-${size}-${addons}`;
  };

  const addItemToCartInternal = (dish, restaurant, customizations = null) => {
    let itemPrice = dish.price;
    let customSummary = [];

    if (customizations?.size) {
      itemPrice += customizations.size.price || 0;
      customSummary.push(customizations.size.name);
    }
    if (customizations?.addons && customizations.addons.length > 0) {
      const addonsPrice = customizations.addons.reduce((sum, a) => sum + (a.price || 0), 0);
      itemPrice += addonsPrice;
      customSummary.push(...customizations.addons.map(a => a.name));
    }

    const customKey = getCustomKey(dish.id, customizations);

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.customKey === customKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        const newItem = {
          id: dish.id,
          customKey,
          name: dish.name,
          basePrice: dish.price,
          finalPrice: itemPrice,
          image: dish.image,
          isVeg: dish.isVeg,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          customizations,
          customSummary: customSummary.join(", "),
          quantity: 1
        };
        return [...prev, newItem];
      }
    });

    setActiveRestaurant({
      id: restaurant.id,
      name: restaurant.name,
      locality: restaurant.locality || restaurant.address,
      image: restaurant.image
    });

    showToast(`Added "${dish.name}" to cart! 🍽️`, 'success');
  };

  const addToCart = (dish, restaurant, customizations = null) => {
    // Check if cart has items from another restaurant
    if (activeRestaurant && activeRestaurant.id !== restaurant.id && cartItems.length > 0) {
      setMismatchModal({
        isOpen: true,
        pendingItem: { dish, customizations },
        pendingRestaurant: restaurant
      });
      return;
    }

    addItemToCartInternal(dish, restaurant, customizations);
  };

  const confirmReplaceCart = () => {
    if (mismatchModal.pendingItem && mismatchModal.pendingRestaurant) {
      setCartItems([]);
      addItemToCartInternal(
        mismatchModal.pendingItem.dish,
        mismatchModal.pendingRestaurant,
        mismatchModal.pendingItem.customizations
      );
    }
    setMismatchModal({ isOpen: false, pendingItem: null, pendingRestaurant: null });
  };

  const cancelReplaceCart = () => {
    setMismatchModal({ isOpen: false, pendingItem: null, pendingRestaurant: null });
  };

  const updateQuantity = (customKey, delta) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.customKey === customKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (customKey) => {
    setCartItems(prev => prev.filter(item => item.customKey !== customKey));
    showToast("Item removed from cart", 'info');
  };

  const clearCart = () => {
    setCartItems([]);
    setActiveRestaurant(null);
    setAppliedCouponCode("");
    setDeliveryTip(0);
    localStorage.removeItem('cravebite_cart');
    localStorage.removeItem('cravebite_cart_restaurant');
    localStorage.removeItem('cravebite_coupon');
  };

  const applyCoupon = (code) => {
    const result = calculateCouponDiscount(code, subtotal);
    if (result.valid) {
      setAppliedCouponCode(code.toUpperCase().trim());
      showToast(result.message, 'success');
      return { success: true, message: result.message };
    } else {
      showToast(result.message, 'error');
      return { success: false, message: result.message };
    }
  };

  const removeCoupon = () => {
    setAppliedCouponCode("");
    showToast("Coupon removed", 'info');
  };

  const getItemQuantity = (dishId) => {
    return cartItems
      .filter(item => item.id === dishId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        activeRestaurant,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
        subtotal,
        totalItemsCount,
        deliveryFee: finalDeliveryFee,
        platformFee,
        taxes,
        grandTotal,
        appliedCouponCode,
        appliedCoupon: couponResult.valid ? couponResult.coupon : null,
        couponDiscount,
        couponResult,
        applyCoupon,
        removeCoupon,
        deliveryTip,
        setDeliveryTip,
        deliveryInstructions,
        setDeliveryInstructions,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        FREE_DELIVERY_THRESHOLD,
        amountToFreeDelivery: Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
      }}
    >
      {children}

      {/* Restaurant Mismatch Modal */}
      {mismatchModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-3xl">
              🍲
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Replace Cart Items?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Your cart currently contains dishes from <strong className="text-slate-900 dark:text-white">"{activeRestaurant?.name}"</strong>.
              Do you want to discard them and start a new order from <strong className="text-brand-500">"{mismatchModal.pendingRestaurant?.name}"</strong>?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={cancelReplaceCart}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                No, Keep
              </button>
              <button
                onClick={confirmReplaceCart}
                className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/25 transition"
              >
                Yes, Start Fresh
              </button>
            </div>
          </div>
        </div>
      )}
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
