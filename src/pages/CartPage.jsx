import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocation } from '../context/LocationContext';
import { VegBadge } from '../components/common/VegBadge';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  MapPin,
  Bike,
  Sparkles,
  Check,
  FileText
} from 'lucide-react';

export const CartPage = () => {
  const {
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
    deliveryInstructions,
    setDeliveryInstructions,
    FREE_DELIVERY_THRESHOLD,
    amountToFreeDelivery
  } = useCart();

  const { currentLocation, setIsLocationModalOpen } = useLocation();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const tipOptions = [10, 20, 30, 50];

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-4xl mb-4">
          🛒
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
          You haven't added any dishes yet. Discover top restaurants and add your favorite food!
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition"
        >
          Explore Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Review Your Order
        </h1>
        {activeRestaurant && (
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ordering from <strong className="text-slate-900 dark:text-white">{activeRestaurant.name}</strong> • {activeRestaurant.locality}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Items List & Instructions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Free Delivery Bar */}
          <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-900/40">
            {amountToFreeDelivery > 0 ? (
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Bike className="w-4 h-4 text-emerald-600" />
                    Add <strong>₹{amountToFreeDelivery}</strong> more to get FREE Delivery!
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
                <span>You've unlocked FREE Delivery on this order 🎉</span>
              </div>
            )}
          </div>

          {/* Cart Items Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Ordered Items ({cartItems.length})
              </h3>
              <button
                onClick={clearCart}
                className="text-xs text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Cart
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {cartItems.map((item) => (
                <div key={item.customKey} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="mt-1 shrink-0">
                      <VegBadge isVeg={item.isVeg} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {item.name}
                      </h4>
                      {item.customSummary && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.customSummary}
                        </p>
                      )}
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white mt-1">
                        ₹{item.finalPrice * item.quantity}
                      </p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1">
                    <button
                      onClick={() => updateQuantity(item.customKey, -1)}
                      className="text-slate-600 dark:text-slate-300 hover:text-brand-500"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-slate-900 dark:text-white min-w-[16px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.customKey, 1)}
                      className="text-slate-600 dark:text-slate-300 hover:text-brand-500"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cooking Instructions Note */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <FileText className="w-4 h-4 text-brand-500" />
              <span>Cooking Instructions for the Restaurant</span>
            </div>
            <textarea
              placeholder="e.g. Please make it less spicy, provide extra napkins & spoons..."
              value={deliveryInstructions}
              onChange={(e) => setDeliveryInstructions(e.target.value)}
              rows={2}
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 resize-none"
            />
          </div>
        </div>

        {/* Right Column: Address, Coupons & Bill Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          {/* Delivery Address Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>Delivery Address</span>
              </div>
              <button
                onClick={() => setIsLocationModalOpen(true)}
                className="text-xs text-brand-500 hover:underline font-bold"
              >
                Change
              </button>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                {currentLocation?.type || 'Current Location'}
              </h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {currentLocation?.name}, {currentLocation?.city}
              </p>
            </div>
          </div>

          {/* Coupon Box */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <Tag className="w-4 h-4 text-brand-500" />
              <span>Apply Promo Code</span>
            </div>

            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                      {appliedCouponCode} APPLIED
                    </span>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                      You saved ₹{couponDiscount} on this meal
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
                  placeholder="Enter code (FEAST50)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-1 px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 uppercase font-semibold"
                />
                <button
                  type="submit"
                  disabled={!couponInput.trim()}
                  className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  Apply
                </button>
              </form>
            )}
          </div>

          {/* Delivery Tip */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>🚴 Delivery Partner Tip</span>
              {deliveryTip > 0 && <span className="text-brand-500">₹{deliveryTip}</span>}
            </div>
            <div className="flex gap-2">
              {tipOptions.map((tip) => (
                <button
                  key={tip}
                  onClick={() => setDeliveryTip(deliveryTip === tip ? 0 : tip)}
                  className={`flex-1 py-2 rounded-xl border text-xs font-bold transition ${
                    deliveryTip === tip
                      ? 'bg-brand-500 border-brand-500 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  ₹{tip}
                </button>
              ))}
            </div>
          </div>

          {/* Bill Summary Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-slate-400">
              Bill Summary
            </h4>

            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Item Subtotal</span>
              <span className="font-semibold text-slate-900 dark:text-white">₹{subtotal}</span>
            </div>

            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                <span>Coupon Discount ({appliedCouponCode})</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${deliveryFee}`}</span>
            </div>

            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Platform Fee</span>
              <span>₹{platformFee}</span>
            </div>

            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Taxes & Restaurant GST</span>
              <span>₹{taxes}</span>
            </div>

            {deliveryTip > 0 && (
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Delivery Tip</span>
                <span>₹{deliveryTip}</span>
              </div>
            )}

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-base font-extrabold text-slate-900 dark:text-white">
              <span>Grand Total</span>
              <span className="text-xl text-brand-500">₹{grandTotal}</span>
            </div>

            {/* Proceed to Checkout CTA */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-4 flex items-center justify-between px-6 py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-extrabold text-sm shadow-xl shadow-brand-500/25 transition group"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
