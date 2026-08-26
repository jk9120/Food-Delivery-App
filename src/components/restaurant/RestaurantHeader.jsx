import React from 'react';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import { RatingBadge } from '../common/RatingBadge';
import { VegBadge } from '../common/VegBadge';
import {
  Clock,
  MapPin,
  Heart,
  Share2,
  Tag,
  Sparkles,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const RestaurantHeader = ({ restaurant }) => {
  const { isFavoriteRestaurant, toggleFavoriteRestaurant } = useFavorites();
  const { applyCoupon, appliedCouponCode } = useCart();
  const { showToast } = useToast();

  const isFavorite = isFavoriteRestaurant(restaurant.id);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Restaurant link copied to clipboard! 📋", "info");
    } else {
      showToast("Link ready to share!", "info");
    }
  };

  return (
    <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden mb-8">
      {/* Cover Image Banner */}
      <div className="h-48 sm:h-64 w-full relative overflow-hidden bg-slate-800">
        <img
          src={restaurant.bannerImage || restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

        {/* Top Badges & Actions */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            {restaurant.isPromoted && (
              <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-400 text-xs font-black uppercase tracking-wider border border-amber-500/30">
                PROMOTED
              </span>
            )}
            {restaurant.isVeg && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-xs font-bold flex items-center gap-1.5 border border-emerald-500/40">
                <VegBadge isVeg={true} size="sm" /> PURE VEG
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 backdrop-blur-md text-white transition shadow-md"
              aria-label="Share restaurant"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleFavoriteRestaurant(restaurant.id, restaurant.name)}
              className="p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 backdrop-blur-md text-white transition shadow-md group"
              aria-label="Favorite restaurant"
            >
              <Heart
                className={`w-4 h-4 transition ${
                  isFavorite ? 'text-rose-500 fill-rose-500 scale-110' : 'group-hover:text-rose-400'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Section */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
              {restaurant.name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
              {restaurant.cuisines.join(' • ')}
            </p>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{restaurant.address}, {restaurant.locality}</span>
            </div>
          </div>

          {/* Quick Metrics Pill */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center p-3 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 shrink-0">
            <RatingBadge rating={restaurant.rating} size="lg" showTotal={restaurant.ratingCount} />
            <span className="text-xs text-slate-400 mt-1">Delivery Rating</span>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="flex items-center gap-6 sm:gap-10 py-4 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-50 dark:bg-orange-950/50 flex items-center justify-center text-brand-500">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white block">
                {restaurant.deliveryTime}
              </span>
              <span className="text-[11px] text-slate-400">Delivery Time</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-500">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white block">
                {restaurant.distance}
              </span>
              <span className="text-[11px] text-slate-400">Distance</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-500">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white block">
                {restaurant.costForTwo}
              </span>
              <span className="text-[11px] text-slate-400">Approx Cost</span>
            </div>
          </div>
        </div>

        {/* Active Offers Strip */}
        <div className="pt-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white mb-3">
            <Tag className="w-4 h-4 text-brand-500" />
            <span>Available Deals at this Restaurant:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {/* Offer 1 */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border border-orange-200/70 dark:border-orange-900/40 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-extrabold text-orange-950 dark:text-orange-300 block truncate">
                  50% OFF up to ₹120
                </span>
                <span className="text-[10px] text-orange-700/80 dark:text-orange-400">
                  Use code <strong className="font-bold">FEAST50</strong>
                </span>
              </div>
              <button
                onClick={() => applyCoupon("FEAST50")}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition shrink-0 ${
                  appliedCouponCode === "FEAST50"
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 border border-orange-300 dark:border-orange-800/60 hover:bg-orange-50'
                }`}
              >
                {appliedCouponCode === "FEAST50" ? "Applied ✓" : "Apply"}
              </button>
            </div>

            {/* Offer 2 */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-200/70 dark:border-emerald-900/40 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-extrabold text-emerald-950 dark:text-emerald-300 block truncate">
                  FREE Delivery on this order
                </span>
                <span className="text-[10px] text-emerald-700/80 dark:text-emerald-400">
                  Use code <strong className="font-bold">FREEDELIVERY</strong>
                </span>
              </div>
              <button
                onClick={() => applyCoupon("FREEDELIVERY")}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition shrink-0 ${
                  appliedCouponCode === "FREEDELIVERY"
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800/60 hover:bg-emerald-50'
                }`}
              >
                {appliedCouponCode === "FREEDELIVERY" ? "Applied ✓" : "Apply"}
              </button>
            </div>

            {/* Offer 3 */}
            <div className="hidden md:flex p-3 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 border border-purple-200/70 dark:border-purple-900/40 items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-xs font-extrabold text-purple-950 dark:text-purple-300 block truncate">
                  Flat ₹100 Cashback
                </span>
                <span className="text-[10px] text-purple-700/80 dark:text-purple-400">
                  Use code <strong className="font-bold">WELCOME100</strong>
                </span>
              </div>
              <button
                onClick={() => applyCoupon("WELCOME100")}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition shrink-0 ${
                  appliedCouponCode === "WELCOME100"
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 border border-purple-300 dark:border-purple-800/60 hover:bg-purple-50'
                }`}
              >
                {appliedCouponCode === "WELCOME100" ? "Applied ✓" : "Apply"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
