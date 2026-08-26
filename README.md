# 🍔 JGNBite - Modern Food Delivery Web Application

**JGNBite** is a full-featured, ultra-responsive food delivery web application built with **React**, **Vite**, **Tailwind CSS**, and **React Router DOM**. Inspired by modern apps like Swiggy, Zomato, and DoorDash with dynamic animations, live food filters, interactive cart drawer, coupons engine, multi-step checkout, and animated live GPS order tracking.

---

## ✨ Key Features

- **📱 100% Mobile & Device Responsive**: 
  - Mobile bottom app navigation bar (Home, Search, Offers, Favorites, Cart)
  - Horizontal swipeable cuisine categories & brand chain pills
  - Touch-friendly dish cards with instant add & quantity modifiers
  - Desktop expanded top navigation with location selector & command bar
- **🥘 Real Restaurant Discovery & Menu**:
  - Filter by Pure Veg, Fast Delivery (<30 mins), 4.0+ Star Ratings, and Active Offers
  - Sort by Relevance, High-to-Low Rating, Fastest Delivery, and Cost for Two
  - Restaurant detail page with category tabs, search within menu, and customizable portions & addons
- **🔍 Instant Live Search**:
  - Search across all dishes, ingredients, and restaurants simultaneously
  - Recent search history chips & trending search suggestions
  - Dual tab results: "Dishes (X)" vs "Restaurants (Y)"
- **🛒 Dynamic Cart & Slide-Over Drawer**:
  - Free delivery milestone progress tracker
  - Addon customization support (Size, Crust, Extra Toppings)
  - Delivery partner tip selector (100% goes to rider)
  - Restaurant mismatch detection & confirmation modal
- **🏷️ Deals & Promo Codes Engine**:
  - Coupons like `FEAST50`, `WELCOME100`, `FREEDELIVERY`, `CRAVE30` with instant discount calculation
  - 1-click apply from offers hub and restaurant banners
- **💳 Multi-Step Checkout Flow**:
  - Saved delivery address picker with Home / Work / GPS simulator
  - Standard Delivery (Free) vs Priority Express (+₹25)
  - Payment modes: UPI (Google Pay, PhonePe, Paytm), Credit/Debit Card, Net Banking, and Cash on Delivery
  - Delivery preference notes (e.g. "Leave at door", "Don't ring bell")
  - Confetti celebration upon placing order!
- **🚴 Live Animated Order Tracking**:
  - Real-time countdown timer to arrival
  - Simulated SVG road map with animated delivery bike moving along the route
  - 4-step progress tracker (Accepted -> Preparing -> Picked Up -> Delivered)
  - Delivery partner contact card (Call & Chat buttons)
- **🌙 Dark / Light Mode**:
  - Toggle between dark theme and clean light theme with local storage persistence
- **❤️ Favorites & Wishlist**:
  - Bookmark favorite dining spots and dishes with instant quick-add

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Production Build
```bash
npm run build
```

---

## 📂 Project Architecture

```
d:/Food/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   ├── CartContext.jsx         # Cart state, bill calculations, and modifiers
    │   ├── LocationContext.jsx     # Geolocation & saved addresses
    │   ├── FavoritesContext.jsx    # Wishlist for restaurants and dishes
    │   └── ToastContext.jsx        # Notification system
    ├── data/
    │   ├── mockData.js             # Cuisines, restaurants, menu items, reviews
    │   └── coupons.js              # Promo codes & discount logic
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx          # Header with location, search, dark mode
    │   │   ├── MobileBottomNav.jsx # Bottom navigation on mobile screens
    │   │   ├── Footer.jsx          # Comprehensive footer
    │   │   └── LocationModal.jsx   # Delivery location picker
    │   ├── home/
    │   │   ├── HeroBanner.jsx      # Promo carousel
    │   │   ├── CuisineCarousel.jsx # Circular category slider
    │   │   ├── TopBrands.jsx       # Featured brand chains
    │   │   ├── FilterBar.jsx       # Sticky filters & sort dropdown
    │   │   └── RestaurantCard.jsx  # Restaurant discovery card
    │   ├── restaurant/
    │   │   ├── RestaurantHeader.jsx# Hero banner & coupons strip
    │   │   ├── DishCard.jsx        # Menu item with photo & add button
    │   │   └── CustomizationModal.jsx # Addon & size modifier modal
    │   ├── cart/
    │   │   └── CartDrawer.jsx      # Slide-over quick cart drawer
    │   └── common/
    │       ├── RatingBadge.jsx     # Star rating badge
    │       └── VegBadge.jsx        # Standard green/red indicator
    └── pages/
        ├── HomePage.jsx            # Main discovery feed
        ├── RestaurantDetailPage.jsx# Restaurant menu & ordering
        ├── SearchPage.jsx          # Live search for food & places
        ├── CartPage.jsx            # Detailed cart & bill view
        ├── CheckoutPage.jsx        # Address, speed, payment, order place
        ├── OrderTrackingPage.jsx   # Animated live tracking & map
        ├── OffersPage.jsx          # Deals & promo codes hub
        ├── FavoritesPage.jsx       # Saved restaurants & dishes
        └── NotFoundPage.jsx        # 404 page
```
