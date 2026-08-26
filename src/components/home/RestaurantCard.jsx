import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { RatingBadge } from '../common/RatingBadge';
import { VegBadge } from '../common/VegBadge';
import { Clock, MapPin, Heart, Tag } from 'lucide-react';

export const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();
  const { isFavoriteRestaurant, toggleFavoriteRestaurant } = useFavorites();
  const isFavorite = isFavoriteRestaurant(restaurant.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavoriteRestaurant(restaurant.id, restaurant.name);
  };

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Favorite Heart Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 backdrop-blur-md text-white transition-transform active:scale-90 z-10"
          aria-label="Save to favorites"
        >
          <Heart
            className={`w-4 h-4 transition ${
              isFavorite ? 'text-rose-500 fill-rose-500 scale-110' : 'text-white/90 hover:text-rose-400'
            }`}
          />
        </button>

        {/* Veg or Promoted Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          {restaurant.isVeg && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/40">
              <VegBadge isVeg={true} size="sm" /> VEG
            </span>
          )}
          {restaurant.isPromoted && (
            <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-amber-300 text-[9px] font-black uppercase tracking-wider border border-amber-500/30">
              AD
            </span>
          )}
        </div>

        {/* Discount Overlay Tag */}
        {restaurant.discount && (
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-1.5 text-white">
            <span className="text-sm sm:text-base font-black tracking-tight drop-shadow-md truncate">
              {restaurant.discount}
            </span>
          </div>
        )}
      </div>

      {/* Body Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Restaurant Title & Rating */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-500 transition-colors truncate">
              {restaurant.name}
            </h4>
            <RatingBadge rating={restaurant.rating} size="sm" />
          </div>

          {/* Time & Distance Pill */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1 text-slate-900 dark:text-white font-bold">
              <Clock className="w-3.5 h-3.5 text-brand-500" />
              {restaurant.deliveryTime}
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-slate-500 dark:text-slate-400">
              {restaurant.distance}
            </span>
          </div>

          {/* Cuisines */}
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-1">
            {restaurant.cuisines.join(', ')}
          </p>
        </div>

        {/* Locality & Cost for Two */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            {restaurant.locality}
          </span>
          <span className="font-semibold text-slate-700 dark:text-slate-300 shrink-0">
            {restaurant.costForTwo}
          </span>
        </div>
      </div>
    </div>
  );
};
