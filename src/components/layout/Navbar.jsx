import React, { useState } from 'react';
import { Link, useNavigate, useLocation as useRouteLocation } from 'react-router-dom';
import { useLocation } from '../../context/LocationContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  MapPin,
  ChevronDown,
  Search,
  Percent,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  User,
  Sparkles,
  UtensilsCrossed,
  LogIn,
  LogOut,
  Camera
} from 'lucide-react';

export const Navbar = ({ darkMode, setDarkMode }) => {
  const { currentLocation, setIsLocationModalOpen } = useLocation();
  const { totalItemsCount, grandTotal, setIsCartDrawerOpen } = useCart();
  const { favoritesCount } = useFavorites();
  const { currentUser, isLoggedIn, openLoginModal, logout, setIsProfileModalOpen } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const routeLocation = useRouteLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
    showToast('Logged out successfully. See you again! 👋', 'info');
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-nav border-b border-slate-200/80 dark:border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-2 md:gap-6">
          {/* Logo & Location */}
          <div className="flex items-center gap-3 md:gap-6 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-2 group shrink-0"
              aria-label="JGNBite Home"
            >
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform duration-200">
                <UtensilsCrossed className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                  JGN<span className="text-brand-500">Bite</span>
                  <span className="inline-block w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400 -mt-1 hidden sm:block tracking-wider uppercase">
                  Fast 25m Delivery
                </span>
              </div>
            </Link>

            {/* Desktop: Location Selector Button */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3 md:py-2 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs md:text-sm font-medium transition max-w-[150px] sm:max-w-[220px] md:max-w-[280px] truncate group border border-slate-200/50 dark:border-slate-700/50"
            >
              <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-500 shrink-0 group-hover:animate-bounce" />
              <span className="font-bold text-slate-900 dark:text-white truncate">
                {currentLocation?.locality || "Select Area"}
              </span>
              <span className="text-slate-400 hidden lg:inline truncate text-xs">
                , {currentLocation?.city}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-auto group-hover:text-brand-500 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-2">
            <div
              onClick={() => navigate('/search')}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-slate-400 cursor-pointer transition shadow-inner"
            >
              <Search className="w-4 h-4 text-brand-500 shrink-0" />
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400 truncate">
                Search for "Biryani", "Pizza", "Burgers"...
              </span>
              <kbd className="hidden lg:inline-block ml-auto text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-400 border border-slate-200 dark:border-slate-600 shadow-xs">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Navigation Links & Actions (Right side) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile: Dark Mode Toggle Button (Placed nicely on the right) */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex md:hidden p-2 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50 transition active:scale-95 shadow-xs shrink-0"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Mobile: Location Selector Button */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex md:hidden items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition max-w-[140px] sm:max-w-[180px] truncate group border border-slate-200/50 dark:border-slate-700/50 active:scale-95 shadow-xs"
              aria-label="Change Location"
            >
              <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0 group-hover:animate-bounce" />
              <span className="font-bold text-slate-900 dark:text-white truncate">
                {currentLocation?.locality || "Select Area"}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0 ml-0.5 group-hover:text-brand-500" />
            </button>

            {/* Offers Hub (Desktop) */}
            <Link
              to="/offers"
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold transition ${
                routeLocation.pathname === '/offers'
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Percent className="w-4 h-4 text-amber-500" />
              <span>Offers</span>
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs">
                NEW
              </span>
            </Link>

            {/* Favorites Wishlist (Desktop) */}
            <Link
              to="/favorites"
              className={`hidden md:flex relative p-2 rounded-xl transition ${
                routeLocation.pathname === '/favorites'
                  ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Favorites"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Desktop: Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="hidden md:flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* Cart Button (Desktop) */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="hidden md:flex relative items-center gap-2 px-3.5 py-2 md:px-4 md:py-2.5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition duration-200"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Cart</span>
              {totalItemsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-brand-600 text-xs font-black min-w-[20px] text-center shadow-xs">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* User Auth / Profile Section (Desktop) */}
            {!isLoggedIn ? (
              /* Non-Logged-in: Login Button */
              <button
                onClick={() => openLoginModal()}
                className="hidden md:flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-slate-100 hover:bg-brand-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 hover:border-brand-500/40 text-slate-800 dark:text-slate-100 font-bold text-xs sm:text-sm border border-slate-200/90 dark:border-slate-700 transition active:scale-95 shadow-xs group"
                aria-label="Login"
              >
                <LogIn className="w-4 h-4 text-brand-500 group-hover:translate-x-0.5 transition-transform" />
                <span>Login</span>
              </button>
            ) : (
              /* Logged-in: User Name & Profile Dropdown */
              <div className="relative hidden md:block">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl border-2 border-brand-500/30 bg-brand-50/50 dark:bg-brand-950/20 hover:border-brand-500 transition max-w-[180px] sm:max-w-[220px]"
                  aria-label="User Profile Menu"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden bg-gradient-to-tr from-brand-500 to-amber-500 flex items-center justify-center text-white text-xs sm:text-sm font-black shadow-xs shrink-0">
                    {typeof currentUser?.avatar === 'string' && (currentUser.avatar.startsWith('data:') || currentUser.avatar.startsWith('http') || currentUser.avatar.startsWith('/') || currentUser.avatar.includes('.') || currentUser.avatar.startsWith('@fs') || currentUser.avatar.startsWith('blob:')) ? (
                      <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                    ) : (
                      currentUser?.avatar || currentUser?.name?.charAt(0) || '👤'
                    )}
                  </div>
                  <div className="text-left hidden sm:block truncate">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate block">
                      {currentUser?.name}
                    </span>
                    <span className="text-[10px] text-brand-500 font-semibold truncate block -mt-0.5">
                      {currentUser?.tier?.split(' ')[0] || 'Member'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-0.5" />
                </button>

                {/* Profile Dropdown */}
                {isProfileOpen && (
                  <div
                    onMouseLeave={() => setIsProfileOpen(false)}
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-100 dark:border-slate-800 py-3 px-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                      {/* Avatar with Camera click */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileOpen(false);
                          setIsProfileModalOpen(true);
                        }}
                        className="relative group shrink-0"
                        title="Click to change photo"
                      >
                        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-brand-500 bg-gradient-to-tr from-brand-500 to-amber-500 flex items-center justify-center text-white font-bold text-base shadow-sm">
                          {typeof currentUser?.avatar === 'string' && (currentUser.avatar.startsWith('data:') || currentUser.avatar.startsWith('http') || currentUser.avatar.startsWith('/') || currentUser.avatar.includes('.') || currentUser.avatar.startsWith('@fs') || currentUser.avatar.startsWith('blob:')) ? (
                            <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>{currentUser?.avatar || currentUser?.name?.charAt(0) || '👤'}</span>
                          )}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-xs border border-white dark:border-slate-900">
                          <Camera className="w-2.5 h-2.5" />
                        </div>
                      </button>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {currentUser?.name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {currentUser?.email || currentUser?.phone}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsProfileOpen(false);
                            setIsProfileModalOpen(true);
                          }}
                          className="text-[11px] font-bold text-brand-500 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Camera className="w-3 h-3" />
                          <span>Change Photo</span>
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 space-y-1 text-sm font-medium">
                      {/* Edit Profile / Photo Option */}
                      <button
                        onClick={() => {
                          setIsProfileOpen(false);
                          setIsProfileModalOpen(true);
                        }}
                        className="w-full text-left flex items-center justify-between px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <span className="flex items-center gap-2">
                          <Camera className="w-4 h-4 text-brand-500" />
                          <span>Edit Photo & Profile</span>
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-500">EDIT</span>
                      </button>

                      <Link
                        to="/offers"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <span>My Coupons</span>
                        <span className="text-xs font-bold text-brand-500">4 Active</span>
                      </Link>
                      <Link
                        to="/favorites"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <span>Saved Favorites</span>
                        <span className="text-xs font-bold text-slate-400">{favoritesCount}</span>
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileOpen(false);
                          setIsLocationModalOpen(true);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        Manage Addresses
                      </button>

                      {/* Log Out Button */}
                      <div className="pt-1 mt-1 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-bold text-xs sm:text-sm transition group"
                        >
                          <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

