import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { VegBadge } from '../common/VegBadge';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  ShoppingBag,
  Bike,
  Sparkles,
  Check
} from 'lucide-react';

export const CartDrawer = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cartItems,
    activeRestaurant,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    platformFee,
    taxes,
    grandTotal,
    appliedCoupon,
    appliedCouponCode,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    deliveryTip,
    setDeliveryTip,
    FREE_DELIVERY_THRESHOLD,
    amountToFreeDelivery
  } = useCart();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setIsApplyingCoupon(true);
    setTimeout(() => {
      applyCoupon(couponInput);
      setIsApplyingCoupon(false);
      setCouponInput('');
    }, 400);
  };

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate('/checkout');
  };

  const tipOptions = [10, 20, 30, 50];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300 border-l border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-50 dark:bg-brand-950/60 flex items-center justify-center text-brand-500">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Your Food Cart
              </h3>
              {activeRestaurant ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                  From <span className="font-semibold text-slate-700 dark:text-slate-300">{activeRestaurant.name}</span>
                </p>
              ) : (
                <p className="text-xs text-slate-400">0 items</p>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-4xl mb-4">
                🍲
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Your cart is empty
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mb-6">
                Good food is always cooking! Explore our top restaurants and add delicious dishes to your feast.
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/');
                }}
                className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition"
              >
                Browse Restaurants
              </button>
            </div>
          ) : (
            <>
              {/* Free Delivery Bar */}
              <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-900/40">
                {amountToFreeDelivery > 0 ? (
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Bike className="w-3.5 h-3.5 text-emerald-600" />
                        Add <strong className="font-bold">₹{amountToFreeDelivery}</strong> more for FREE Delivery!
                      </span>
                    </div>
                    <div className="w-full bg-emerald-200 dark:bg-emerald-900/60 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, ((FREE_DELIVERY_THRESHOLD - amountToFreeDelivery) / FREE_DELIVERY_THRESHOLD) * 100)}%`
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <Sparkles className="w-4 h-4 text-emerald-500" />
                    <span>Yay! You've unlocked FREE Delivery on this order 🎉</span>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Items in Cart ({cartItems.length})
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>

                <div className="space-y-2.5">
                  {cartItems.map((item) => (
                    <div
                      key={item.customKey}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-start gap-3 justify-between"
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="mt-0.5 shrink-0">
                          <VegBadge isVeg={item.isVeg} size="sm" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {item.name}
                          </h5>
                          {item.customSummary && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                              {item.customSummary}
                            </p>
                          )}
                          <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mt-1">
                            ₹{item.finalPrice * item.quantity}
                            {item.quantity > 1 && (
                              <span className="text-[10px] font-normal text-slate-400 ml-1">
                                (₹{item.finalPrice} each)
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-1.5 bg-white dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 rounded-xl px-2 py-1 shadow-xs shrink-0">
                        <button
                          onClick={() => updateQuantity(item.customKey, -1)}
                          className="text-slate-600 dark:text-slate-300 hover:text-brand-500 p-0.5"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-slate-900 dark:text-white min-w-[14px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.customKey, 1)}
                          className="text-slate-600 dark:text-slate-300 hover:text-brand-500 p-0.5"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Code Section */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                  <Tag className="w-4 h-4 text-brand-500" />
                  <span>Coupons & Bank Offers</span>
                </div>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                          {appliedCouponCode} APPLIED
                        </span>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                          You saved ₹{couponDiscount} on this order!
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-rose-500 hover:text-rose-600 font-bold px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Try 'FEAST50' or 'WELCOME100'"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 px-3 py-2 text-xs bg-white dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 font-medium uppercase"
                    />
                    <button
                      type="submit"
                      disabled={isApplyingCoupon || !couponInput.trim()}
                      className="px-4 py-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition shadow-sm"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Delivery Tip Section */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    🚴 Tip your delivery partner
                  </span>
                  {deliveryTip > 0 && (
                    <span className="text-xs font-bold text-brand-500">₹{deliveryTip}</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  100% of the tip goes directly to your rider.
                </p>
                <div className="flex gap-2">
                  {tipOptions.map((tip) => (
                    <button
                      key={tip}
                      onClick={() => setDeliveryTip(deliveryTip === tip ? 0 : tip)}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold transition ${
                        deliveryTip === tip
                          ? 'bg-brand-500 border-brand-500 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-700/60 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-brand-300'
                      }`}
                    >
                      ₹{tip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bill Details Breakdown */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-2.5 text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Bill Summary
                </span>

                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Item Total</span>
                  <span className="font-semibold text-slate-900 dark:text-white">₹{subtotal}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Coupon Savings ({appliedCouponCode})</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Delivery Partner Fee</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Platform Fee</span>
                  <span>₹{platformFee}</span>
                </div>

                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>GST & Restaurant Charges</span>
                  <span>₹{taxes}</span>
                </div>

                {deliveryTip > 0 && (
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Delivery Tip</span>
                    <span>₹{deliveryTip}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-sm font-extrabold text-slate-900 dark:text-white">
                  <span>TO PAY</span>
                  <span className="text-base text-brand-500">₹{grandTotal}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Bar */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
            <button
              onClick={handleProceedToCheckout}
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition duration-200 group"
            >
              <div className="text-left">
                <span className="text-xs opacity-90 block">TOTAL TO PAY</span>
                <span className="text-base font-extrabold">₹{grandTotal}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
