import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { VegBadge } from '../common/VegBadge';
import { RatingBadge } from '../common/RatingBadge';
import { CustomizationModal } from './CustomizationModal';
import { Plus, Minus, Sparkles } from 'lucide-react';

export const DishCard = ({ dish, restaurant }) => {
  const { addToCart, updateQuantity, getItemQuantity, cartItems } = useCart();
  const [isCustomizing, setIsCustomizing] = useState(false);

  const quantityInCart = getItemQuantity(dish.id);

  const handleAddClick = () => {
    if (dish.isCustomizable) {
      setIsCustomizing(true);
    } else {
      addToCart(dish, restaurant, null);
    }
  };

  const handleCustomConfirm = (dishItem, rst, customizations) => {
    addToCart(dishItem, rst, customizations);
  };

  // Find direct item instance in cart for quantity modifier if not customized
  const standardCartItem = cartItems.find((item) => item.id === dish.id && !item.customizations);

  return (
    <>
      <div className="p-4 md:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col-reverse sm:flex-row items-start justify-between gap-4 group">
        {/* Left Info Column */}
        <div className="flex-1 space-y-2 min-w-0 pr-0 sm:pr-2">
          {/* Badges row */}
          <div className="flex items-center gap-2 flex-wrap">
            <VegBadge isVeg={dish.isVeg} size="md" />
            {dish.isBestseller && (
              <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800/40">
                <Sparkles className="w-3 h-3" /> BESTSELLER
              </span>
            )}
            {dish.rating && (
              <RatingBadge rating={dish.rating} size="sm" showTotal={dish.ratingCount} />
            )}
          </div>

          {/* Dish Name */}
          <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-500 transition-colors">
            {dish.name}
          </h4>

          {/* Pricing */}
          <div className="flex items-center gap-2">
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              ₹{dish.price}
            </span>
            {dish.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ₹{dish.originalPrice}
              </span>
            )}
            {dish.originalPrice && (
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                {Math.round(((dish.originalPrice - dish.price) / dish.originalPrice) * 100)}% OFF
              </span>
            )}
          </div>

          {/* Description */}
          {dish.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {dish.description}
            </p>
          )}
        </div>

        {/* Right Photo & Action Column */}
        <div className="relative w-full sm:w-36 md:w-40 shrink-0 flex flex-col items-center">
          {/* Image */}
          <div className="w-full h-36 sm:h-32 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner relative group-hover:shadow-md transition">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Add Button */}
          <div className="relative -mt-5 z-10 w-28 sm:w-32">
            {quantityInCart > 0 && standardCartItem ? (
              <div className="w-full h-10 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-brand-500 flex items-center justify-between px-2 text-brand-600 dark:text-brand-400 font-extrabold text-sm">
                <button
                  onClick={() => updateQuantity(standardCartItem.customKey, -1)}
                  className="p-1 hover:bg-brand-50 dark:hover:bg-brand-950 rounded-lg transition"
                  aria-label="Decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span>{quantityInCart}</span>
                <button
                  onClick={() => updateQuantity(standardCartItem.customKey, 1)}
                  className="p-1 hover:bg-brand-50 dark:hover:bg-brand-950 rounded-lg transition"
                  aria-label="Increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAddClick}
                className="w-full h-10 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/40 text-brand-600 dark:text-brand-400 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1 active:scale-95 transition-all duration-150"
              >
                <span>ADD</span>
                <Plus className="w-4 h-4" />
              </button>
            )}

            {dish.isCustomizable && (
              <p className="text-[10px] font-medium text-slate-400 text-center mt-1">
                Customisable
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Customization Modal */}
      {dish.isCustomizable && (
        <CustomizationModal
          dish={dish}
          restaurant={restaurant}
          isOpen={isCustomizing}
          onClose={() => setIsCustomizing(false)}
          onConfirm={handleCustomConfirm}
        />
      )}
    </>
  );
};
