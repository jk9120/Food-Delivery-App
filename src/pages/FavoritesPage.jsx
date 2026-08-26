import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/mockData';
import { useFavorites } from '../context/FavoritesContext';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { DishCard } from '../components/restaurant/DishCard';
import { Heart, Utensils, Sparkles, ArrowRight } from 'lucide-react';

export const FavoritesPage = () => {
  const { favoriteRestaurants, favoriteDishes } = useFavorites();
  const navigate = useNavigate();

  // Find restaurant objects
  const savedRestaurants = RESTAURANTS.filter((r) =>
    favoriteRestaurants.includes(r.id)
  );

  // Find dish objects
  const savedDishesList = [];
  RESTAURANTS.forEach((restaurant) => {
    restaurant.menuCategories.forEach((cat) => {
      cat.items.forEach((dish) => {
        if (favoriteDishes.includes(dish.id)) {
          savedDishesList.push({ dish, restaurant });
        }
      });
    });
  });

  const totalFavorites = savedRestaurants.length + savedDishesList.length;

  if (totalFavorites === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center text-4xl mb-4">
          <Heart className="w-10 h-10 fill-rose-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Your Wishlist is Empty
        </h2>
        <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
          Save your favorite restaurants and must-try dishes by clicking the heart icon anytime!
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-[75vh]">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Saved Favorites & Wishlist</span>
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Your handpicked collection of top dining spots and irresistible dishes
        </p>
      </div>

      {/* Saved Restaurants Section */}
      {savedRestaurants.length > 0 && (
        <section className="mb-12">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>Saved Restaurants ({savedRestaurants.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {savedRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </section>
      )}

      {/* Saved Dishes Section */}
      {savedDishesList.length > 0 && (
        <section>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-brand-500" />
            <span>Bookmarked Dishes ({savedDishesList.length})</span>
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {savedDishesList.map(({ dish, restaurant }) => (
              <div key={dish.id} className="relative">
                <DishCard dish={dish} restaurant={restaurant} />
                <div className="text-[11px] font-semibold text-slate-400 mt-1 pl-2">
                  From{' '}
                  <button
                    onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                    className="text-brand-500 hover:underline font-bold"
                  >
                    {restaurant.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
