import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RESTAURANTS, CUISINES } from '../data/mockData';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { DishCard } from '../components/restaurant/DishCard';
import { VegBadge } from '../components/common/VegBadge';
import { Search, X, TrendingUp, History, Sparkles, Utensils } from 'lucide-react';

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryParam = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'dishes', 'restaurants'
  const [vegOnly, setVegOnly] = useState(false);

  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('cravebite_recent_searches');
    return saved ? JSON.parse(saved) : ["Biryani", "Pizza", "Burgers", "Rolls", "Dosa"];
  });

  useEffect(() => {
    if (queryParam) {
      setSearchTerm(queryParam);
    }
  }, [queryParam]);

  const handleSearchSubmit = (term) => {
    if (!term.trim()) return;
    setSearchParams({ q: term.trim() });
    setSearchTerm(term.trim());

    // Update recent searches
    const updated = [term.trim(), ...recentSearches.filter((s) => s.toLowerCase() !== term.trim().toLowerCase())].slice(0, 8);
    setRecentSearches(updated);
    localStorage.setItem('cravebite_recent_searches', JSON.stringify(updated));
  };

  // Search Dishes & Restaurants
  const { matchedRestaurants, matchedDishes } = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return { matchedRestaurants: [], matchedDishes: [] };

    // Find restaurants
    const rsts = RESTAURANTS.filter((r) => {
      const matchName = r.name.toLowerCase().includes(term);
      const matchCuisine = r.cuisines.some((c) => c.toLowerCase().includes(term));
      const matchLocality = r.locality?.toLowerCase().includes(term);
      const matchVeg = vegOnly ? r.isVeg : true;
      return (matchName || matchCuisine || matchLocality) && matchVeg;
    });

    // Find dishes
    const dishes = [];
    RESTAURANTS.forEach((restaurant) => {
      restaurant.menuCategories.forEach((cat) => {
        cat.items.forEach((dish) => {
          const matchDishName = dish.name.toLowerCase().includes(term);
          const matchDesc = dish.description?.toLowerCase().includes(term);
          const matchCategory = cat.name.toLowerCase().includes(term);
          const matchVeg = vegOnly ? dish.isVeg : true;

          if ((matchDishName || matchDesc || matchCategory) && matchVeg) {
            dishes.push({ dish, restaurant });
          }
        });
      });
    });

    return { matchedRestaurants: rsts, matchedDishes: dishes };
  }, [searchTerm, vegOnly]);

  const totalResults = matchedRestaurants.length + matchedDishes.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-[75vh]">
      {/* Search Header Bar */}
      <div className="max-w-3xl mx-auto mb-8 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchSubmit(searchTerm);
          }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-500" />
          <input
            type="text"
            placeholder="Search for restaurants, dishes, cuisines or ingredients..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSearchParams({ q: e.target.value });
            }}
            className="w-full pl-12 pr-10 py-3.5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 focus:border-brand-500 rounded-2xl text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none shadow-md transition"
            autoFocus
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSearchParams({});
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        {/* Filter controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
                vegOnly
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <VegBadge isVeg={true} size="sm" />
              <span>Veg Only</span>
            </button>
          </div>

          {searchTerm && (
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1 rounded-lg transition ${
                  activeTab === 'all'
                    ? 'bg-white dark:bg-slate-700 text-brand-500 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                All ({totalResults})
              </button>
              <button
                onClick={() => setActiveTab('dishes')}
                className={`px-3 py-1 rounded-lg transition ${
                  activeTab === 'dishes'
                    ? 'bg-white dark:bg-slate-700 text-brand-500 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Dishes ({matchedDishes.length})
              </button>
              <button
                onClick={() => setActiveTab('restaurants')}
                className={`px-3 py-1 rounded-lg transition ${
                  activeTab === 'restaurants'
                    ? 'bg-white dark:bg-slate-700 text-brand-500 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Restaurants ({matchedRestaurants.length})
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Empty State / Suggestions when no search term */}
      {!searchTerm ? (
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                <History className="w-4 h-4" />
                <span>Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => handleSearchSubmit(term)}
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-brand-500 hover:text-brand-500 transition shadow-xs"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Cuisines Tags */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              <TrendingUp className="w-4 h-4 text-brand-500" />
              <span>Trending Searches</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CUISINES.slice(0, 8).map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSearchSubmit(c.name)}
                  className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 hover:border-brand-500 group transition shadow-xs text-left"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-10 h-10 rounded-full object-cover group-hover:scale-105 transition"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-500">
                      {c.name}
                    </h5>
                    <p className="text-[10px] text-slate-400">{c.tag}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : totalResults === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-3xl mb-3">
            🔎
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            No results found for "{searchTerm}"
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Check the spelling or try searching for popular foods like "Biryani", "Pizza", or "Burger".
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            {["Biryani", "Pizza", "Burger", "Noodles"].map((t) => (
              <button
                key={t}
                onClick={() => handleSearchSubmit(t)}
                className="px-3.5 py-1.5 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-bold border border-brand-200 dark:border-brand-900"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Dishes Section */}
          {(activeTab === 'all' || activeTab === 'dishes') && matchedDishes.length > 0 && (
            <section>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-brand-500" />
                <span>Dishes ({matchedDishes.length})</span>
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {matchedDishes.map(({ dish, restaurant }) => (
                  <div key={dish.id} className="relative">
                    <DishCard dish={dish} restaurant={restaurant} />
                    <div className="text-[11px] font-semibold text-slate-400 mt-1 pl-2">
                      From{' '}
                      <button
                        onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                        className="text-brand-500 hover:underline font-bold"
                      >
                        {restaurant.name}
                      </button>{' '}
                      • {restaurant.deliveryTime}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Restaurants Section */}
          {(activeTab === 'all' || activeTab === 'restaurants') && matchedRestaurants.length > 0 && (
            <section>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Restaurants ({matchedRestaurants.length})</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {matchedRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
