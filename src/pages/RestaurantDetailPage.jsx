import React, { useState, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { RestaurantHeader } from '../components/restaurant/RestaurantHeader';
import { DishCard } from '../components/restaurant/DishCard';
import { VegBadge } from '../components/common/VegBadge';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  X
} from 'lucide-react';

export const RestaurantDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { totalItemsCount, grandTotal, setIsCartDrawerOpen } = useCart();

  const [menuSearch, setMenuSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const restaurant = RESTAURANTS.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-4xl mb-4">
          🍽️
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Restaurant Not Found
        </h2>
        <p className="text-slate-500 mb-6 text-sm">
          The restaurant you are looking for does not exist or has closed.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-2xl bg-brand-500 text-white font-bold text-sm hover:bg-brand-600 transition shadow-lg shadow-brand-500/25"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // Filter Menu Categories & Dishes
  const filteredCategories = useMemo(() => {
    return restaurant.menuCategories
      .map((category) => {
        const filteredItems = category.items.filter((dish) => {
          if (vegOnly && !dish.isVeg) return false;
          if (
            menuSearch &&
            !dish.name.toLowerCase().includes(menuSearch.toLowerCase()) &&
            !dish.description?.toLowerCase().includes(menuSearch.toLowerCase())
          ) {
            return false;
          }
          return true;
        });

        return {
          ...category,
          items: filteredItems
        };
      })
      .filter((category) => category.items.length > 0);
  }, [restaurant, vegOnly, menuSearch]);

  const totalFilteredDishes = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-32">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 mb-4 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-brand-500 transition group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to All Restaurants</span>
      </button>

      {/* Restaurant Header */}
      <RestaurantHeader restaurant={restaurant} />

      {/* Menu Controls Bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md py-3 border-y border-slate-200/80 dark:border-slate-800/80 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 mb-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Menu Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={`Search in ${restaurant.name}...`}
              value={menuSearch}
              onChange={(e) => setMenuSearch(e.target.value)}
              className="w-full pl-10 pr-9 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
            />
            {menuSearch && (
              <button
                onClick={() => setMenuSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Veg Only Toggle */}
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                vegOnly
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <VegBadge isVeg={true} size="sm" />
              <span>Veg Only</span>
            </button>

            {/* Total count badge */}
            <span className="text-xs font-medium text-slate-400 hidden sm:inline">
              ({totalFilteredDishes} dishes found)
            </span>
          </div>
        </div>

        {/* Categories Horizontal Tabs */}
        {filteredCategories.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 mt-1 border-t border-slate-100 dark:border-slate-800">
            {filteredCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950/40 text-slate-700 dark:text-slate-300 transition"
              >
                {category.name} ({category.items.length})
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Menu Categories Accordion & Items Grid */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-3xl mb-3">
            🍲
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            No dishes found matching your criteria
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Try clearing the search or changing your vegetarian preference.
          </p>
          <button
            onClick={() => {
              setMenuSearch('');
              setVegOnly(false);
            }}
            className="px-4 py-2 rounded-xl bg-brand-500 text-white font-bold text-xs shadow-md shadow-brand-500/25"
          >
            Reset Menu Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredCategories.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-36">
              {/* Category Title */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-slate-200 dark:border-slate-800">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {category.name} ({category.items.length})
                </h3>
              </div>

              {/* Category Dishes List */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {category.items.map((dish) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    restaurant={restaurant}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Floating Bottom Cart Bar (if items in cart) */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-16 md:bottom-6 left-4 right-4 max-w-xl mx-auto z-40 animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/95 dark:bg-brand-950/95 backdrop-blur-xl border border-brand-500/40 text-white shadow-2xl shadow-black/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/40">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-brand-400 block tracking-wider">
                  {totalItemsCount} {totalItemsCount === 1 ? 'ITEM' : 'ITEMS'} ADDED
                </span>
                <span className="text-base font-extrabold text-white">
                  ₹{grandTotal}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-brand-500/30 transition"
            >
              <span>View Cart</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
