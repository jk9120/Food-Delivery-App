import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favoriteRestaurants, setFavoriteRestaurants] = useState(() => {
    try {
      const saved = localStorage.getItem('cravebite_fav_restaurants');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 2 && parsed[0] === 'rst-1' && parsed[1] === 'rst-3' && !localStorage.getItem('cravebite_fav_user_set')) {
          return [];
        }
        return parsed;
      }
      return [];
    } catch {
      return [];
    }
  });

  const [favoriteDishes, setFavoriteDishes] = useState(() => {
    try {
      const saved = localStorage.getItem('cravebite_fav_dishes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 2 && parsed[0] === 'dish-101' && parsed[1] === 'dish-201' && !localStorage.getItem('cravebite_fav_user_set')) {
          return [];
        }
        return parsed;
      }
      return [];
    } catch {
      return [];
    }
  });

  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem('cravebite_fav_restaurants', JSON.stringify(favoriteRestaurants));
  }, [favoriteRestaurants]);

  useEffect(() => {
    localStorage.setItem('cravebite_fav_dishes', JSON.stringify(favoriteDishes));
  }, [favoriteDishes]);

  const toggleFavoriteRestaurant = (restaurantId, restaurantName = "Restaurant") => {
    localStorage.setItem('cravebite_fav_user_set', 'true');
    setFavoriteRestaurants((prev) => {
      const exists = prev.includes(restaurantId);
      if (exists) {
        showToast(`Removed "${restaurantName}" from favorites`, 'info');
        return prev.filter((id) => id !== restaurantId);
      } else {
        showToast(`Added "${restaurantName}" to favorites ❤️`, 'success');
        return [...prev, restaurantId];
      }
    });
  };

  const isFavoriteRestaurant = (restaurantId) => {
    return favoriteRestaurants.includes(restaurantId);
  };

  const toggleFavoriteDish = (dishId, dishName = "Dish") => {
    localStorage.setItem('cravebite_fav_user_set', 'true');
    setFavoriteDishes((prev) => {
      const exists = prev.includes(dishId);
      if (exists) {
        showToast(`Removed "${dishName}" from wishlist`, 'info');
        return prev.filter((id) => id !== dishId);
      } else {
        showToast(`Added "${dishName}" to wishlist ❤️`, 'success');
        return [...prev, dishId];
      }
    });
  };

  const isFavoriteDish = (dishId) => {
    return favoriteDishes.includes(dishId);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteRestaurants,
        favoriteDishes,
        toggleFavoriteRestaurant,
        isFavoriteRestaurant,
        toggleFavoriteDish,
        isFavoriteDish,
        favoritesCount: favoriteRestaurants.length + favoriteDishes.length
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
