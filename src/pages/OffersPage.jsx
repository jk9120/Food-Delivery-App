import React from 'react';
import { COUPONS } from '../data/coupons';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Tag, Sparkles, Copy, Check, Percent, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const OffersPage = () => {
  const { applyCoupon, appliedCouponCode } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      showToast(`Promo code "${code}" copied to clipboard! 📋`, "success");
    }
  };

  const handleApply = (code) => {
    applyCoupon(code);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 min-h-[75vh]">
      {/* Title */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-black uppercase tracking-wider mb-2">
          <Percent className="w-3.5 h-3.5" />
          <span>Mega Food Fest Deals</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Offers, Discounts & Bank Deals
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Apply active promo codes to save big on your delicious food orders
        </p>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {COUPONS.map((coupon) => {
          const isApplied = appliedCouponCode === coupon.code;
          return (
            <div
              key={coupon.code}
              className={`p-5 rounded-3xl border bg-white dark:bg-slate-900 transition-all duration-200 flex flex-col justify-between space-y-4 ${
                isApplied
                  ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-lg'
                  : 'border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-900/40">
                    {coupon.badge}
                  </span>
                  {isApplied && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Applied
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {coupon.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {coupon.description}
                </p>
              </div>

              {/* Action Strip */}
              <div className="pt-3 border-t border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <div
                  onClick={() => handleCopy(coupon.code)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer hover:bg-slate-200 transition"
                  title="Click to copy"
                >
                  <span>{coupon.code}</span>
                  <Copy className="w-3 h-3 text-slate-400" />
                </div>

                <button
                  onClick={() => handleApply(coupon.code)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-extrabold transition shadow-xs ${
                    isApplied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/20'
                  }`}
                >
                  {isApplied ? "Applied ✓" : "Apply Code"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bank Partner Offers */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 shadow-xl">
        <h3 className="text-lg sm:text-xl font-extrabold mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Payment Partner Cashback & Offers</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h5 className="font-bold text-amber-400 text-sm">HDFC Bank Cards</h5>
            <p className="text-slate-300">Get 15% instant cashback up to ₹150 on credit cards.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h5 className="font-bold text-emerald-400 text-sm">Paytm UPI</h5>
            <p className="text-slate-300">Flat ₹30 cashback on first 3 UPI transactions.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h5 className="font-bold text-sky-400 text-sm">CRED Pay</h5>
            <p className="text-slate-300">Win up to ₹100 cashback directly to your credit card.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
