import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation as useRouteLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';

import { Navbar } from './components/layout/Navbar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { LocationModal } from './components/layout/LocationModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileModal } from './components/auth/ProfileModal';

import { HomePage } from './pages/HomePage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { SearchPage } from './pages/SearchPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { OffersPage } from './pages/OffersPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Scroll to top on route navigation
const ScrollToTop = () => {
  const { pathname } = useRouteLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('cravebite_dark_mode') === 'true';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cravebite_dark_mode', darkMode);
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      <ToastProvider>
        <AuthProvider>
          <LocationProvider>
            <FavoritesProvider>
              <CartProvider>
                <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
                  {/* Top Desktop & Tablet Header */}
                  <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

                  {/* Modals & Slide-over Drawers */}
                  <LocationModal />
                  <CartDrawer />
                  <AuthModal />
                  <ProfileModal />

                  {/* Main View Routes */}
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
                      <Route path="/search" element={<SearchPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/order-tracking/:orderId" element={<OrderTrackingPage />} />
                      <Route path="/offers" element={<OffersPage />} />
                      <Route path="/favorites" element={<FavoritesPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </main>

                  {/* Mobile Bottom Navigation Bar */}
                  <MobileBottomNav />

                  {/* Footer */}
                  <Footer />
                </div>
              </CartProvider>
            </FavoritesProvider>
          </LocationProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
};

export default App;
