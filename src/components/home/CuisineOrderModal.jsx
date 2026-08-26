import React, { useState, useMemo } from 'react';
import { RESTAURANTS } from '../../data/mockData';
import { useCart } from '../../context/CartContext';
import { VegBadge } from '../common/VegBadge';
import { RatingBadge } from '../common/RatingBadge';
import { CustomizationModal } from '../restaurant/CustomizationModal';
import {
  X,
  Plus,
  Minus,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Store,
  Clock,
  Flame,
  Check
} from 'lucide-react';

export const CuisineOrderModal = ({ cuisine, isOpen, onClose, onExploreRestaurants }) => {
  const { addToCart, updateQuantity, getItemQuantity, cartItems, totalItemsCount, grandTotal, setIsCartDrawerOpen } = useCart();
  const [filterType, setFilterType] = useState('all'); // 'all' | 'veg' | 'bestseller'
  const [customizingDish, setCustomizingDish] = useState(null);

  // Extract all dishes for this cuisine from all restaurants
  const matchedDishes = useMemo(() => {
    if (!cuisine) return [];
    const cuisineName = cuisine.name.toLowerCase();
    const cuisineId = cuisine.id.toLowerCase();
    const results = [];

    RESTAURANTS.forEach((restaurant) => {
      const isRestaurantCuisineMatch = restaurant.cuisines.some(
        (c) =>
          c.toLowerCase().includes(cuisineName) ||
          cuisineName.includes(c.toLowerCase()) ||
          c.toLowerCase().includes(cuisineId)
      );

      restaurant.menuCategories.forEach((category) => {
        category.items.forEach((item) => {
          const itemText = `${item.name} ${item.description || ''} ${category.name}`.toLowerCase();
          const matchesDirectly =
            itemText.includes(cuisineId) ||
            itemText.includes(cuisineName.split(' ')[0].toLowerCase()) ||
            (cuisineId === 'burgers' && (itemText.includes('burger') || itemText.includes('fries'))) ||
            (cuisineId === 'pizza' && (itemText.includes('pizza') || itemText.includes('garlic bread'))) ||
            (cuisineId === 'biryani' && itemText.includes('biryani')) ||
            (cuisineId === 'rolls' && (itemText.includes('roll') || itemText.includes('wrap'))) ||
            (cuisineId === 'north-indian' && (itemText.includes('chicken') || itemText.includes('dal') || itemText.includes('naan') || itemText.includes('paneer') || itemText.includes('curry'))) ||
            (cuisineId === 'chinese' && (itemText.includes('noodle') || itemText.includes('momo') || itemText.includes('chilli') || itemText.includes('rice'))) ||
            (cuisineId === 'healthy' && (itemText.includes('bowl') || itemText.includes('salad') || itemText.includes('quinoa') || itemText.includes('smoothie'))) ||
            (cuisineId === 'south-indian' && (itemText.includes('dosa') || itemText.includes('idli') || itemText.includes('coffee') || itemText.includes('vada'))) ||
            (cuisineId === 'cakes' && (itemText.includes('waffle') || itemText.includes('cake') || itemText.includes('pastry') || itemText.includes('dessert'))) ||
            (cuisineId === 'pasta' && (itemText.includes('pasta') || itemText.includes('penne') || itemText.includes('alfredo'))) ||
            (cuisineId === 'beverages' && (itemText.includes('shake') || itemText.includes('coffee') || itemText.includes('smoothie') || itemText.includes('drink'))) ||
            (cuisineId === 'ice-cream' && (itemText.includes('ice cream') || itemText.includes('shake') || itemText.includes('waffle') || itemText.includes('dessert')));

          if (matchesDirectly || isRestaurantCuisineMatch) {
            if (!results.some((r) => r.dish.id === item.id)) {
              results.push({
                dish: item,
                restaurant: {
                  id: restaurant.id,
                  name: restaurant.name,
                  rating: restaurant.rating,
                  deliveryTime: restaurant.deliveryTime,
                  distance: restaurant.distance,
                  image: restaurant.image,
                  locality: restaurant.locality
                }
              });
            }
          }
        });
      });
    });

    return results;
  }, [cuisine]);

  // Filter dishes based on active tab
  const filteredDishes = useMemo(() => {
    return matchedDishes.filter(({ dish }) => {
      if (filterType === 'veg') return dish.isVeg;
      if (filterType === 'bestseller') return dish.isBestseller || dish.rating >= 4.7;
      return true;
    });
  }, [matchedDishes, filterType]);

  if (!isOpen || !cuisine) return null;

  const handleAddClick = (dish, restaurant) => {
    if (dish.isCustomizable) {
      setCustomizingDish({ dish, restaurant });
    } else {
      addToCart(dish, restaurant, null);
    }
  };

  const handleCustomConfirm = (dishItem, rst, customizations) => {
    addToCart(dishItem, rst, customizations);
    setCustomizingDish(null);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200">
        {/* Backdrop */}
        <div className="fixed inset-0" onClick={onClose} />

        {/* Modal Container */}
        <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col max-h-[90vh] z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-brand-50/70 via-white to-amber-50/50 dark:from-brand-950/30 dark:via-slate-900 dark:to-slate-900 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-brand-500 shadow-md shadow-brand-500/20 shrink-0">
                <img
                  src={cuisine.image}
                  alt={cuisine.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white truncate">
                    Order {cuisine.name}
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-brand-500 text-white shadow-xs">
                    <Sparkles className="w-3 h-3" /> Quick Order
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {cuisine.tag || "Fresh & delicious"} • {matchedDishes.length} popular dishes available
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition shrink-0 ml-2"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Pills Bar */}
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition duration-150 shrink-0 ${
                filterType === 'all'
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 border border-slate-200/80 dark:border-slate-600'
              }`}
            >
              All Items ({matchedDishes.length})
            </button>
            <button
              onClick={() => setFilterType('veg')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition duration-150 flex items-center gap-1.5 shrink-0 ${
                filterType === 'veg'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 border border-slate-200/80 dark:border-slate-600'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-400" />
              <span>Pure Veg Only</span>
            </button>
            <button
              onClick={() => setFilterType('bestseller')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition duration-150 flex items-center gap-1.5 shrink-0 ${
                filterType === 'bestseller'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 border border-slate-200/80 dark:border-slate-600'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Top Rated & Bestsellers</span>
            </button>
          </div>

          {/* Dishes List / Grid */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 sm:space-y-4">
            {filteredDishes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-sm font-bold text-slate-500">No dishes match the selected filter.</p>
                <button
                  onClick={() => setFilterType('all')}
                  className="mt-2 text-xs font-extrabold text-brand-500 hover:underline"
                >
                  View All Dishes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {filteredDishes.map(({ dish, restaurant }) => {
                  const quantityInCart = getItemQuantity(dish.id);
                  const standardCartItem = cartItems.find(
                    (item) => item.id === dish.id && !item.customizations
                  );

                  return (
                    <div
                      key={`${restaurant.id}-${dish.id}`}
                      className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 hover:border-brand-500/50 shadow-xs hover:shadow-md transition-all duration-200 flex items-start justify-between gap-3 group"
                    >
                      {/* Left: Dish & Restaurant Info */}
                      <div className="flex-1 min-w-0 pr-1">
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          <VegBadge isVeg={dish.isVeg} size="sm" />
                          {dish.isBestseller && (
                            <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800/40">
                              BESTSELLER
                            </span>
                          )}
                          {dish.rating && (
                            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-0.5">
                              ★ {dish.rating}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-500 transition-colors line-clamp-1">
                          {dish.name}
                        </h4>

                        {/* Restaurant Tag */}
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                          <Store className="w-3 h-3 text-brand-500 shrink-0" />
                          <span className="truncate">{restaurant.name}</span>
                          <span className="shrink-0">• {restaurant.deliveryTime}</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm font-black text-slate-900 dark:text-white">
                            ₹{dish.price}
                          </span>
                          {dish.originalPrice && (
                            <span className="text-[11px] text-slate-400 line-through">
                              ₹{dish.originalPrice}
                            </span>
                          )}
                          {dish.originalPrice && (
                            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                              {Math.round(((dish.originalPrice - dish.price) / dish.originalPrice) * 100)}% OFF
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Right: Dish Photo & Add Button */}
                      <div className="relative w-24 sm:w-28 shrink-0 flex flex-col items-center">
                        <div className="w-full h-20 sm:h-22 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-700 shadow-inner">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = cuisine.image;
                            }}
                          />
                        </div>

                        {/* Add Button */}
                        <div className="relative -mt-4 z-10 w-20 sm:w-24">
                          {quantityInCart > 0 && standardCartItem ? (
                            <div className="w-full h-8 rounded-lg bg-white dark:bg-slate-800 shadow-md border border-brand-500 flex items-center justify-between px-1.5 text-brand-600 dark:text-brand-400 font-black text-xs">
                              <button
                                onClick={() => updateQuantity(standardCartItem.customKey, -1)}
                                className="p-1 hover:bg-brand-50 dark:hover:bg-brand-950 rounded transition"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="tabular-nums">{quantityInCart}</span>
                              <button
                                onClick={() => updateQuantity(standardCartItem.customKey, 1)}
                                className="p-1 hover:bg-brand-50 dark:hover:bg-brand-950 rounded transition"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleAddClick(dish, restaurant)}
                              className="w-full h-8 rounded-lg bg-white dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-brand-950/60 active:scale-95 text-brand-600 dark:text-brand-400 border border-brand-500/70 font-black text-xs shadow-md transition flex items-center justify-center gap-1 group/btn"
                            >
                              <span>ADD</span>
                              <Plus className="w-3 h-3 group-hover/btn:scale-125 transition-transform" />
                            </button>
                          )}
                          {dish.isCustomizable && (
                            <span className="block text-[8px] text-center text-slate-400 -mt-0.5 font-medium">
                              Customizable
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-800/90 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
            {/* View full restaurants link */}
            <button
              onClick={() => {
                onClose();
                if (typeof onExploreRestaurants === 'function') {
                  onExploreRestaurants(cuisine.name);
                }
              }}
              className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-brand-500 flex items-center gap-1 transition"
            >
              <span>Explore all {cuisine.name} restaurants</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Cart checkout quick button if items in cart */}
            {totalItemsCount > 0 ? (
              <button
                onClick={() => {
                  onClose();
                  setIsCartDrawerOpen(true);
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>View Cart ({totalItemsCount} items • ₹{grandTotal})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                ⚡ Add your favorite items to cart for instant ordering
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Customization Modal */}
      {customizingDish && (
        <CustomizationModal
          dish={customizingDish.dish}
          restaurant={customizingDish.restaurant}
          isOpen={!!customizingDish}
          onClose={() => setCustomizingDish(null)}
          onConfirm={handleCustomConfirm}
        />
      )}
    </>
  );
};
