import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useAuth } from '../../context/AuthContext';
import { Home, Search, Percent, Heart, ShoppingBag, User, LogIn } from 'lucide-react';

export const MobileBottomNav = () => {
  const { totalItemsCount, setIsCartDrawerOpen } = useCart();
  const { favoritesCount } = useFavorites();
  const { currentUser, isLoggedIn, openLoginModal, setIsProfileModalOpen } = useAuth();

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/search", label: "Search", icon: Search },
    { to: "/offers", label: "Offers", icon: Percent, badge: "NEW" },
    { to: "/favorites", label: "Favorites", icon: Heart, count: favoritesCount },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200/80 dark:border-slate-800/80 px-2 py-1.5 shadow-2xl safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? 'text-brand-500 font-bold scale-105'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {item.count > 0 && (
                      <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                        {item.count}
                      </span>
                    )}
                    {item.badge && (
                      <span className="absolute -top-1.5 -right-3 px-1 bg-amber-500 text-white text-[8px] font-black rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] mt-1 tracking-tight">{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-0.5"></span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        {/* Cart Item */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-brand-500 transition-all duration-200"
          aria-label="Cart"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-brand-500" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 px-1 min-w-[15px] h-3.5 bg-brand-500 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-sm">
                {totalItemsCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 font-bold text-slate-900 dark:text-white">Cart</span>
        </button>

        {/* User Account / Login Trigger */}
        <button
          onClick={() => {
            if (!isLoggedIn) {
              openLoginModal();
            } else {
              setIsProfileModalOpen(true);
            }
          }}
          className="relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-brand-500 transition-all duration-200"
          aria-label={isLoggedIn ? currentUser.name : "Login"}
        >
          {isLoggedIn ? (
            <div className="w-5 h-5 rounded-full overflow-hidden bg-brand-500 text-white flex items-center justify-center text-[10px] font-bold">
              {typeof currentUser?.avatar === 'string' && (currentUser.avatar.startsWith('data:') || currentUser.avatar.startsWith('http') || currentUser.avatar.startsWith('/') || currentUser.avatar.includes('.') || currentUser.avatar.startsWith('@fs') || currentUser.avatar.startsWith('blob:')) ? (
                <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
              ) : (
                currentUser.avatar || currentUser.name.charAt(0)
              )}
            </div>
          ) : (
            <LogIn className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          )}
          <span className="text-[10px] mt-1 font-medium truncate max-w-[46px] text-slate-700 dark:text-slate-300">
            {isLoggedIn ? currentUser.name.split(' ')[0] : 'Login'}
          </span>
        </button>
      </div>
    </nav>
  );
};
